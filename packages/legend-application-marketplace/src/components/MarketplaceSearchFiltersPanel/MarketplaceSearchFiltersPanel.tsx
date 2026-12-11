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

import { observer } from 'mobx-react-lite';
import { useState, useCallback, useMemo } from 'react';
import {
  Checkbox,
  Chip,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import {
  ChevronDownIcon,
  ChevronRightIcon,
  CubesLoadingIndicator,
  CubesLoadingIndicatorIcon,
  InfoCircleIcon,
  SearchIcon,
  TimesIcon,
} from '@finos/legend-art';
import type { TaxonomyNode } from '@finos/legend-server-marketplace';
import {
  DataProductLicenseFilter,
  type SourceFilterableSearchStore,
  type TaxonomyFilterableSearchStore,
  DataProductSourceFilter,
  SOURCE_FILTER_COUNT_KEY,
  getDataProductLicenseDisplayLabel,
  getDataProductLicenseTooltip,
} from '../../stores/lakehouse/LegendMarketplaceSearchResultsStore.js';
import { LegendMarketplaceTelemetryHelper } from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import { useLegendMarketplaceBaseStore } from '../../application/providers/LegendMarketplaceFrameworkProvider.js';
import {
  buildUndefinedTaxonomyNode,
  matchesUndefinedTaxonomyNode,
} from './MarketplaceSearchFiltersPanelHelper.js';

interface FlatSearchGroup {
  parentPath: string | undefined;
  matches: TaxonomyNode[];
}

const buildFlatSearchResults = (
  nodes: TaxonomyNode[],
  searchTerm: string,
): FlatSearchGroup[] => {
  if (!searchTerm.trim()) {
    return [];
  }
  const lowerTerm = searchTerm.toLowerCase();
  const groupMap = new Map<string, FlatSearchGroup>();

  const findMatches = (
    currentNodes: TaxonomyNode[],
    ancestorLabels: string[],
  ): void => {
    for (const node of currentNodes) {
      if (node.label.toLowerCase().includes(lowerTerm)) {
        const key =
          ancestorLabels.length > 0 ? ancestorLabels.join('.') : '__root__';
        let group = groupMap.get(key);
        if (!group) {
          group = {
            parentPath:
              ancestorLabels.length > 0 ? ancestorLabels.join('.') : undefined,
            matches: [],
          };
          groupMap.set(key, group);
        }
        group.matches.push(node);
      }
      findMatches(node.children, [...ancestorLabels, node.label]);
    }
  };

  findMatches(nodes, []);
  return Array.from(groupMap.values());
};

const TaxonomyTreeNode: React.FC<{
  node: TaxonomyNode;
  store: TaxonomyFilterableSearchStore;
  depth: number;
  onFilterChange: () => void;
}> = observer(({ node, store, depth, onFilterChange }) => {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = node.children.length > 0;
  const isSelected = store.selectedTaxonomyNodeIds.has(node.id);

  // Taxonomy counts from the API are not filtered by source or license.
  // Hide counts only for expanded parent nodes to avoid double-counting with children.
  const showCount = node.count > 0 && !(hasChildren && expanded);

  const handleToggleExpand = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setExpanded(!expanded);
    },
    [expanded],
  );

  const handleCheckboxChange = useCallback(() => {
    store.toggleTaxonomyNode(node.id);
    onFilterChange();
  }, [store, node.id, onFilterChange]);

  const renderExpandIcon = (): React.ReactNode => {
    if (!hasChildren) {
      return (
        <span className="marketplace-search-filters-panel__tree-node__expand-icon--spacer" />
      );
    }
    return expanded ? <ChevronDownIcon /> : <ChevronRightIcon />;
  };

  return (
    <div className="marketplace-search-filters-panel__tree-node">
      <div
        className="marketplace-search-filters-panel__tree-node__row"
        style={{ paddingLeft: `${depth * 1.6}rem` }}
        role="button"
        tabIndex={0}
        onClick={handleCheckboxChange}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCheckboxChange();
          }
        }}
      >
        <button
          className="marketplace-search-filters-panel__tree-node__expand-icon"
          onClick={hasChildren ? handleToggleExpand : undefined}
        >
          {renderExpandIcon()}
        </button>
        <Checkbox
          checked={isSelected}
          onChange={handleCheckboxChange}
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
          size="small"
          sx={{
            padding: '0.2rem',
            '& .MuiSvgIcon-root': { fontSize: '2rem' },
          }}
        />
        <Typography
          className="marketplace-search-filters-panel__tree-node__label"
          title={node.label}
        >
          {node.label}
        </Typography>
        {showCount && (
          <span className="marketplace-search-filters-panel__count">
            {node.count}
          </span>
        )}
      </div>
      {hasChildren && expanded && (
        <div className="marketplace-search-filters-panel__tree-node__children">
          {node.children.map((child) => (
            <TaxonomyTreeNode
              key={child.id}
              node={child}
              store={store}
              depth={depth + 1}
              onFilterChange={onFilterChange}
            />
          ))}
        </div>
      )}
    </div>
  );
});

export const FilterSection: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="marketplace-search-filters-panel__section">
    <Typography className="marketplace-search-filters-panel__section__title">
      {title}
    </Typography>
    <div className="marketplace-search-filters-panel__section__options">
      {children}
    </div>
  </div>
);

export const FilterCheckboxOption: React.FC<{
  label: string;
  checked: boolean;
  onChange: () => void;
  count?: number;
  tooltip?: string;
}> = observer(({ label, checked, onChange, count, tooltip }) => (
  <div
    className="marketplace-search-filters-panel__section__option"
    role="button"
    tabIndex={0}
    onClick={onChange}
    onKeyDown={(e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onChange();
      }
    }}
  >
    <Checkbox
      checked={checked}
      onChange={onChange}
      onClick={(e: React.MouseEvent) => e.stopPropagation()}
      size="small"
      sx={{
        padding: '0.2rem',
        '& .MuiSvgIcon-root': { fontSize: '2rem' },
      }}
    />
    <Typography className="marketplace-search-filters-panel__section__option__label">
      {label}
    </Typography>
    {tooltip !== undefined && (
      <InfoCircleIcon
        className="marketplace-search-filters-panel__section__option__info"
        title={tooltip}
      />
    )}
    {count !== undefined && count > 0 && (
      <span className="marketplace-search-filters-panel__count">{count}</span>
    )}
  </div>
));

const renderTaxonomySearchResults = (
  flatSearchResults: FlatSearchGroup[],
  filterSearchTerm: string,
  store: TaxonomyFilterableSearchStore,
  triggerSearch: () => void,
): React.ReactNode => {
  if (flatSearchResults.length === 0) {
    return (
      <div className="marketplace-search-filters-panel__empty">
        No categories match &quot;{filterSearchTerm}&quot;
      </div>
    );
  }
  return (
    <div className="marketplace-search-filters-panel__tree">
      {flatSearchResults.map((group, idx) => (
        <div
          key={group.parentPath ?? `__root__${String(idx)}`}
          className="marketplace-search-filters-panel__tree-node"
        >
          {group.parentPath !== undefined && (
            <div
              className="marketplace-search-filters-panel__tree-node__row"
              style={{ opacity: 0.7 }}
            >
              <span className="marketplace-search-filters-panel__tree-node__expand-icon--spacer" />
              <Typography
                className="marketplace-search-filters-panel__tree-node__label"
                style={{ fontWeight: 600 }}
                title={group.parentPath}
              >
                {group.parentPath}
              </Typography>
            </div>
          )}
          {group.matches.map((matchNode) => {
            const handleFlatNodeToggle = (): void => {
              store.simpleToggleTaxonomyNode(matchNode.id);
              triggerSearch();
            };
            return (
              <div
                key={matchNode.id}
                className="marketplace-search-filters-panel__tree-node__row"
                role="button"
                tabIndex={0}
                style={{
                  paddingLeft:
                    group.parentPath === undefined ? undefined : '1.6rem',
                }}
                onClick={handleFlatNodeToggle}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFlatNodeToggle();
                  }
                }}
              >
                <span className="marketplace-search-filters-panel__tree-node__expand-icon--spacer" />
                <Checkbox
                  checked={store.selectedTaxonomyNodeIds.has(matchNode.id)}
                  onChange={handleFlatNodeToggle}
                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                  size="small"
                  sx={{
                    padding: '0.2rem',
                    '& .MuiSvgIcon-root': {
                      fontSize: '2rem',
                    },
                  }}
                />
                <Typography
                  className="marketplace-search-filters-panel__tree-node__label"
                  title={matchNode.label}
                >
                  {matchNode.label}
                </Typography>
                {matchNode.count > 0 && (
                  <span className="marketplace-search-filters-panel__count">
                    {matchNode.count}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const renderTaxonomyTree = (
  store: TaxonomyFilterableSearchStore,
  triggerSearch: () => void,
): React.ReactNode => {
  const undefinedNode = buildUndefinedTaxonomyNode();
  return (
    <div className="marketplace-search-filters-panel__tree">
      {store.taxonomyTree.map((node) => (
        <TaxonomyTreeNode
          key={node.id}
          node={node}
          store={store}
          depth={0}
          onFilterChange={triggerSearch}
        />
      ))}
      <TaxonomyTreeNode
        key={undefinedNode.id}
        node={undefinedNode}
        store={store}
        depth={0}
        onFilterChange={triggerSearch}
      />
    </div>
  );
};

/**
 * "Filters" title plus the "Clear all" link, shared by every search experience's
 * filters panel so the chrome around the filter sections isn't copy-pasted per panel.
 */
export const FiltersPanelHeader: React.FC<{
  hasActiveFilters: boolean;
  onClearAll: () => void;
}> = observer(({ hasActiveFilters, onClearAll }) => (
  <div className="marketplace-search-filters-panel__header">
    <Typography className="marketplace-search-filters-panel__header__title">
      Filters
    </Typography>
    {hasActiveFilters && (
      <Typography
        className="marketplace-search-filters-panel__header__clear"
        onClick={onClearAll}
        role="button"
      >
        Clear all
      </Typography>
    )}
  </div>
));

/**
 * The "Source" filter section, shared by every search experience's filters panel —
 * telemetry for the toggle lives on the store's `toggleSource` action, so this
 * component (and its callers) don't need to know about telemetry at all.
 */
export const SourceFilterSection: React.FC<{
  store: SourceFilterableSearchStore;
  onFilterChange: () => void;
}> = observer(({ store, onFilterChange }) => (
  <FilterSection title="Source">
    {Object.values(DataProductSourceFilter).map((value) => (
      <FilterCheckboxOption
        key={value}
        label={value}
        checked={store.selectedSources.has(value)}
        count={store.filterCounts[SOURCE_FILTER_COUNT_KEY[value]]}
        onChange={() => {
          store.toggleSource(value);
          onFilterChange();
        }}
      />
    ))}
  </FilterSection>
));

/**
 * Topics are typed in (comma-separated) and applied on Enter only: applying on blur
 * would apply half-typed text when tabbing away, or clicking "Clear all" mid-edit.
 */
const TopicsFilterSection: React.FC<{
  store: TaxonomyFilterableSearchStore;
  onFilterChange: () => void;
}> = observer(({ store, onFilterChange }) => {
  const [topicInput, setTopicInput] = useState('');

  const handleApplyTopic = (): void => {
    if (topicInput.trim().length === 0) {
      return;
    }
    const hasChanged = store.addTopic(topicInput);
    setTopicInput('');
    if (hasChanged) {
      onFilterChange();
    }
  };

  return (
    <FilterSection title="Topics">
      <TextField
        value={topicInput}
        onChange={(event) => setTopicInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            handleApplyTopic();
          }
        }}
        placeholder="Type a topic, press Enter"
        size="small"
        fullWidth={true}
        slotProps={{
          htmlInput: { 'aria-label': 'Topics' },
        }}
      />
      {store.selectedTopics.size > 0 && (
        <div className="marketplace-search-filters-panel__chips">
          {Array.from(store.selectedTopics).map((topic) => (
            <Chip
              key={topic}
              label={topic}
              size="small"
              onDelete={() => {
                if (store.removeTopic(topic)) {
                  onFilterChange();
                }
              }}
            />
          ))}
        </div>
      )}
    </FilterSection>
  );
});

export const MarketplaceSearchFiltersPanel: React.FC<{
  store: TaxonomyFilterableSearchStore;
  /**
   * Invoked whenever a filter changes. The owning page decides how to re-run its
   * own search — the panel deliberately knows nothing about search modes or auth.
   */
  onFiltersChanged: () => void;
}> = observer(({ store, onFiltersChanged }) => {
  const isFirstLoad = store.isFirstLoad;
  const hasTree = store.taxonomyTree.length > 0;
  const baseStore = useLegendMarketplaceBaseStore();
  const [filterSearchTerm, setFilterSearchTerm] = useState('');

  const flatSearchResults = useMemo(
    () => buildFlatSearchResults(store.taxonomyTree, filterSearchTerm),
    [store.taxonomyTree, filterSearchTerm],
  );
  const isSearchActive = filterSearchTerm.trim().length > 0;

  const triggerSearch = useCallback(() => {
    store.setPage(1);
    onFiltersChanged();
  }, [store, onFiltersChanged]);

  const handleClearAll = useCallback(() => {
    store.clearAllFilters();
    setFilterSearchTerm('');
    LegendMarketplaceTelemetryHelper.logEvent_ClearSearchFilters(
      baseStore.applicationStore.telemetryService,
      store.searchQuery,
    );
    triggerSearch();
  }, [store, baseStore, triggerSearch]);

  return (
    <div className="marketplace-search-filters-panel">
      <FiltersPanelHeader
        hasActiveFilters={store.hasActiveFilters}
        onClearAll={handleClearAll}
      />
      <div className="marketplace-search-filters-panel__content">
        {isFirstLoad ? (
          <CubesLoadingIndicator
            isLoading={true}
            className="marketplace-search-filters-panel__loading"
          >
            <CubesLoadingIndicatorIcon />
          </CubesLoadingIndicator>
        ) : (
          <>
            <SourceFilterSection store={store} onFilterChange={triggerSearch} />
            <FilterSection title="Access">
              {Object.values(DataProductLicenseFilter).map((value) => (
                <FilterCheckboxOption
                  key={value}
                  label={getDataProductLicenseDisplayLabel(value)}
                  checked={store.selectedLicenses.has(value)}
                  tooltip={getDataProductLicenseTooltip(value)}
                  onChange={() => {
                    store.toggleLicense(value);
                    triggerSearch();
                  }}
                />
              ))}
            </FilterSection>
            <TopicsFilterSection store={store} onFilterChange={triggerSearch} />
            {hasTree && (
              <FilterSection title="Taxonomy">
                <div className="marketplace-search-filters-panel__search">
                  <TextField
                    className="marketplace-search-filters-panel__search__input"
                    placeholder="Search taxonomy..."
                    value={filterSearchTerm}
                    onChange={(e) => setFilterSearchTerm(e.target.value)}
                    size="small"
                    fullWidth={true}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon />
                          </InputAdornment>
                        ),
                        endAdornment: isSearchActive ? (
                          <InputAdornment position="end">
                            <TimesIcon
                              className="marketplace-search-filters-panel__search__clear"
                              onClick={() => setFilterSearchTerm('')}
                            />
                          </InputAdornment>
                        ) : undefined,
                      },
                    }}
                  />
                </div>
                {isSearchActive ? (
                  <>
                    {renderTaxonomySearchResults(
                      flatSearchResults,
                      filterSearchTerm,
                      store,
                      triggerSearch,
                    )}
                    {matchesUndefinedTaxonomyNode(filterSearchTerm) && (
                      <div className="marketplace-search-filters-panel__tree">
                        <TaxonomyTreeNode
                          node={buildUndefinedTaxonomyNode()}
                          store={store}
                          depth={0}
                          onFilterChange={triggerSearch}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  renderTaxonomyTree(store, triggerSearch)
                )}
              </FilterSection>
            )}
          </>
        )}
      </div>
    </div>
  );
});
