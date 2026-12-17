# @finos/legend-extension-store-graphql

## 0.1.13

## 0.1.12

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 0.1.11

## 0.1.10

## 0.1.9

## 0.1.8

## 0.1.7

## 0.1.6

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#5900](https://github.com/finos/legend-studio/pull/5900) [`655b368`](https://github.com/finos/legend-studio/commit/655b3686eaef0706de076d9ca55b8812d8cc88f5) ([@marsah-gs](https://github.com/marsah-gs)) - Add initial Legend Studio support for the GraphQL store (`@finos/legend-extension-store-graphql`): grammar-text element/mapping editing, a connection form for picking the store and endpoint URL, and a "Generate from Schema" wizard that asks the engine to introspect the endpoint and adds the generated classes, binding and mapping (and the store's schema) to the project. Store schema and connection `authenticationSpecification` round-trip opaquely, since auth is resolved server-side.
