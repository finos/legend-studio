/**
 * Copyright (c) 2026-present, Goldman Sachs
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {
  DataProductAccessPointSource,
  DataSpaceSource,
  FunctionSource,
  getLiteralText,
  getRelationalDisplayName,
  IngestDatasetSource,
  isIncompleteError,
  isSchemasError,
  isTypingError,
  type Query,
  type QueryNode,
  RelationalTableSource,
  RelationFunction,
  ServiceSource,
} from '@finos/legend-cube';
import { type Edge, MarkerType, type Node, Position } from '@xyflow/react';
import type { CubeEditorState } from '../../stores/CubeEditorState.js';
import {
  CUBE_CANVAS_NODE_HEIGHT,
  CUBE_CANVAS_NODE_WIDTH,
  CUBE_CANVAS_NOTE_HEIGHT,
  type CubeCanvasContainerPlace,
  type CubeCanvasLayout,
  type CubeCanvasPosition,
} from './CubeCanvasLayout.js';

// The query as React Flow draws it: one node per query node, one edge per
// connection. Rebuilt from the query on every change; React Flow keeps no
// state of its own that matters (PLAN §7.2)

export const CUBE_CANVAS_NODE_TYPE = 'cube';
export const CUBE_CANVAS_EDGE_TYPE = 'cube';
/** An open container's frame, drawn behind its steps (PLAN §11.28) */
export const CUBE_CANVAS_CONTAINER_TYPE = 'cubeContainer';
/** A folded container's box, in its steps' place */
export const CUBE_CANVAS_FOLDED_CONTAINER_TYPE = 'cubeFoldedContainer';
/** The one output of every node; its inputs are named by its ports */
export const CUBE_OUTPUT_HANDLE_ID = 'output';
/** A folded container's one input, which every line into its steps comes to */
export const CUBE_FOLDED_INPUT_HANDLE_ID = 'input';

/** Shown when a node has no validity entry at all, which inference never leaves out */
export const MISSING_VALIDITY_TOOLTIP =
  'This node depends on some invalid inputs.';

export type CubeCanvasNodeData = {
  readonly node: QueryNode;
  /** Its note, shown under it (PLAN §11.31) */
  readonly note?: string | undefined;
};
export type CubeCanvasEdgeData = {
  readonly label: string | undefined;
  /** The lanes it crosses the columns it skips in, left to right (`layoutCubeQuery`) */
  readonly lanes: readonly CubeCanvasPosition[];
};
export type CubeCanvasContainerData = {
  readonly place: CubeCanvasContainerPlace;
};
export type CubeCanvasStepNode = Node<CubeCanvasNodeData, 'cube'>;
export type CubeCanvasContainerNode = Node<
  CubeCanvasContainerData,
  'cubeContainer' | 'cubeFoldedContainer'
>;
export type CubeCanvasFlowNode = CubeCanvasStepNode | CubeCanvasContainerNode;
export type CubeCanvasFlowEdge = Edge<CubeCanvasEdgeData, 'cube'>;
type CubeCanvasHandle = NonNullable<Node['handles']>[number];

/** How far down the node's left side each input handle sits: evenly spaced, in port order */
export const getInputHandleOffset = (index: number, count: number): number =>
  (CUBE_CANVAS_NODE_HEIGHT * (index + 1)) / (count + 1);

/**
 * Where the node's handles are, so edges are drawn without measuring the DOM:
 * its inputs down its left side in port order (a Join's Left above its
 * Right), its output in the middle of its right side. New objects each time:
 * React Flow writes into them.
 */
export const getCubeCanvasHandles = (node: QueryNode): CubeCanvasHandle[] => [
  ...node.ports.map((port, index) => ({
    id: port,
    type: 'target' as const,
    position: Position.Left,
    x: 0,
    y: getInputHandleOffset(index, node.ports.length),
  })),
  {
    id: CUBE_OUTPUT_HANDLE_ID,
    type: 'source' as const,
    position: Position.Right,
    x: CUBE_CANVAS_NODE_WIDTH,
    y: CUBE_CANVAS_NODE_HEIGHT / 2,
  },
];

/**
 * The steps shown, a step with a note taller by its line, under it: a
 * folded container's steps have no place
 */
export const buildCubeCanvasNodes = (
  query: Query,
  positions: ReadonlyMap<string, CubeCanvasPosition>,
  getNote: (stepId: string) => string | undefined = () => undefined,
): CubeCanvasStepNode[] =>
  query.nodes.flatMap((node) => {
    const position = positions.get(node.id);
    const note = getNote(node.id);
    return position
      ? [
          {
            id: node.id,
            type: CUBE_CANVAS_NODE_TYPE,
            position: { ...position },
            width: CUBE_CANVAS_NODE_WIDTH,
            height:
              CUBE_CANVAS_NODE_HEIGHT +
              (note === undefined ? 0 : CUBE_CANVAS_NOTE_HEIGHT),
            // picked in Cube, not selected in React Flow (`CubeCanvas`)
            selectable: false,
            handles: getCubeCanvasHandles(node),
            data: note === undefined ? { node } : { node, note },
          },
        ]
      : [];
  });

/**
 * A container's node on the canvas, under an id no step's is (steps are
 * named by their type, e.g. `group101` for a Group): its frame's, or its
 * folded box's, another node, so folding it changes no node's type
 */
export const getCubeCanvasContainerNodeId = (
  containerId: string,
  folded: boolean,
): string => `${folded ? 'folded-container' : 'container'}:${containerId}`;

/**
 * The containers' frames, to go first, behind the steps, and the folded
 * containers' boxes; none of them selectable, as no node is
 */
export const buildCubeCanvasContainerNodes = (
  places: readonly CubeCanvasContainerPlace[],
): CubeCanvasContainerNode[] =>
  places.map((place) => ({
    id: getCubeCanvasContainerNodeId(
      place.container.id,
      place.container.folded,
    ),
    type: place.container.folded
      ? CUBE_CANVAS_FOLDED_CONTAINER_TYPE
      : CUBE_CANVAS_CONTAINER_TYPE,
    position: { x: place.x, y: place.y },
    width: place.width,
    height: place.height,
    selectable: false,
    // behind the lines and the steps, and the canvas's to press, but its head
    ...(place.container.folded
      ? {}
      : { zIndex: -1, style: { pointerEvents: 'none' as const } }),
    // a folded box opens on Enter, as a step's editor does (`CubeCanvas`)
    focusable: place.container.folded,
    handles: place.container.folded
      ? [
          {
            id: CUBE_FOLDED_INPUT_HANDLE_ID,
            type: 'target' as const,
            position: Position.Left,
            x: 0,
            y: place.height / 2,
          },
          {
            id: CUBE_OUTPUT_HANDLE_ID,
            type: 'source' as const,
            position: Position.Right,
            x: place.width,
            y: place.height / 2,
          },
        ]
      : [],
    data: { place },
  }));

/**
 * Each connection, labelled with its port's label when the target has one,
 * e.g. Left and Right on a Join, with the lanes the layout gives it. A line
 * into or out of a folded container's steps comes to or goes from its box;
 * one inside it isn't drawn.
 */
export const buildCubeCanvasEdges = (
  query: Query,
  lanes: CubeCanvasLayout['lanes'] = new Map(),
  containers: readonly CubeCanvasContainerPlace[] = [],
): CubeCanvasFlowEdge[] => {
  const boxOf = new Map(
    containers
      .filter((place) => place.container.folded)
      .flatMap((place) =>
        place.steps.map((id) => [
          id,
          getCubeCanvasContainerNodeId(place.container.id, true),
        ]),
      ),
  );
  return query.connections.flatMap((connection) => {
    const sourceBox = boxOf.get(connection.source);
    const targetBox = boxOf.get(connection.target);
    if (sourceBox !== undefined && sourceBox === targetBox) {
      return [];
    }
    const target = query.getNode(connection.target);
    const label =
      targetBox === undefined
        ? target?.portLabels[target.ports.indexOf(connection.port)]
        : undefined;
    return [
      {
        id: connection.toString(),
        type: CUBE_CANVAS_EDGE_TYPE,
        source: sourceBox ?? connection.source,
        target: targetBox ?? connection.target,
        sourceHandle: CUBE_OUTPUT_HANDLE_ID,
        targetHandle:
          targetBox === undefined
            ? connection.port
            : CUBE_FOLDED_INPUT_HANDLE_ID,
        // the canvas lets a box be drawn, which selects no line
        selectable: false,
        markerEnd: { type: MarkerType.ArrowClosed },
        data: { label, lanes: lanes.get(connection.toString()) ?? [] },
      },
    ];
  });
};

/** How a node looks on the canvas (spec §17.3): each state is its own class modifier */
export interface CubeCanvasNodeStatus {
  /** Execute runs the query up to this node */
  readonly isCapture: boolean;
  /** It has errors of its own, the query rules' included; not the engine's */
  readonly isInvalid: boolean;
  /** An input is missing, or an input is invalid */
  readonly isIncomplete: boolean;
  /** The engine is typing its table */
  readonly isResolving: boolean;
  /** The last run failed on it */
  readonly hasEngineError: boolean;
  /** It has a warning, stored (a table that changed) or derived (a lost sort order) */
  readonly hasWarnings: boolean;
  /**
   * Its errors, then its warnings and its description, one a line; not its
   * id, which is internal (UX audit A5, 2026-10-11)
   */
  readonly tooltip: string;
}

export const getCubeCanvasNodeStatus = (
  editorState: CubeEditorState,
  node: QueryNode,
): CubeCanvasNodeStatus => {
  const ownErrors = editorState.analysis.validity.get(node.id);
  // the tooltip adds the engine's error; the states keep it apart
  const errors = editorState.getNodeErrors(node.id);
  const warnings = editorState.getNodeWarnings(node);
  return {
    isCapture: editorState.document.query.selected === node.id,
    isInvalid: (ownErrors ?? []).some(
      (error) =>
        !isIncompleteError(error) &&
        !isSchemasError(error) &&
        !isTypingError(error),
    ),
    isIncomplete: (ownErrors ?? []).some(
      (error) => isIncompleteError(error) || isSchemasError(error),
    ),
    // a source typed again, or an Extend waiting for its columns' types
    isResolving:
      editorState.isPendingSource(node) || editorState.isTypingNode(node),
    hasEngineError: editorState.hostIssues.has(node.id),
    hasWarnings: warnings.length > 0,
    tooltip: [
      ...(ownErrors ? [] : [MISSING_VALIDITY_TOOLTIP]),
      ...errors,
      ...warnings,
      // a node not set yet has no description to add (the review of the demo)
      ...(node.isUnset() ? [] : [node.describe()]),
    ].join('\n'),
  };
};

/** What a node not set yet shows under its type's name */
export const CUBE_NODE_NOT_SET_LABEL = 'Not set';

/**
 * What a node shows on the canvas: a source shows its name, with where it
 * comes from as a muted second line (`TRADES`, from `TRADES_SAMPLE`); every
 * other node, and a source not resolved yet, its description, but on a
 * definition flow, which names a source whose columns aren't known. The
 * tooltip keeps the full description (UX audit B9, 2026-10-11).
 */
export const getCubeCanvasNodeLabel = (
  node: QueryNode,
  /** The node type's name, e.g. "Join Another Input", shown on a node not set yet */
  typeLabel?: string | undefined,
  options: {
    /** Whether a source not resolved shows its name, as on a definition flow */
    readonly namesUnresolvedSources?: boolean | undefined;
  } = {},
): { title: string; detail?: string | undefined } => {
  if (node.isUnset() && typeLabel !== undefined) {
    // "Join Another Input", then a muted "Not set", in place of "Join additional input"
    return { title: typeLabel, detail: CUBE_NODE_NOT_SET_LABEL };
  }
  if (
    !options.namesUnresolvedSources &&
    (node instanceof RelationalTableSource ||
      node instanceof DataProductAccessPointSource ||
      node instanceof IngestDatasetSource ||
      node instanceof ServiceSource ||
      node instanceof FunctionSource ||
      node instanceof DataSpaceSource) &&
    node.resolution.kind === 'unresolved'
  ) {
    return { title: node.describe() };
  }
  if (node instanceof RelationalTableSource) {
    return {
      title: getRelationalDisplayName(node.table),
      detail: getRelationalDisplayName(node.schema),
    };
  }
  if (node instanceof DataProductAccessPointSource) {
    return { title: node.accessPoint, detail: node.dataProductName };
  }
  if (node instanceof IngestDatasetSource) {
    // with a qualifier, `#I{…|metadata}#`, e.g. "TRADES metadata"
    return {
      title:
        node.qualifier === undefined
          ? node.dataSet
          : `${node.dataSet} ${node.qualifier}`,
      detail: node.ingestDefinitionName,
    };
  }
  if (node instanceof FunctionSource) {
    // its values, as the call takes them: `100000, (none)`
    return {
      title: node.functionName,
      detail: node.values.length
        ? node.values
            .map((value) =>
              value === undefined
                ? '(none)'
                : value.kind === 'invalid'
                  ? value.text
                  : getLiteralText(value),
            )
            .join(', ')
        : undefined,
    };
  }
  if (node instanceof ServiceSource) {
    return { title: node.serviceName, detail: node.pattern };
  }
  if (node instanceof RelationFunction) {
    // its values after its relations, as Pure prints them: a condition, a date
    return {
      title: node.title,
      detail: node.values.length ? node.values.join(', ') : undefined,
    };
  }
  if (node instanceof DataSpaceSource && node.entityName !== undefined) {
    return { title: node.entityName, detail: node.dataSpaceName };
  }
  return { title: node.describe() };
};
