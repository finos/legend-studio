# @finos/legend-extension-dsl-data-quality

## 2.1.115

## 2.1.114

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 2.1.113

## 2.1.112

## 2.1.111

## 2.1.110

## 2.1.109

## 2.1.108

## 2.1.107

## 2.1.106

## 2.1.105

## 2.1.104

## 2.1.103

## 2.1.102

## 2.1.101

## 2.1.100

## 2.1.99

### Patch Changes

- [#5869](https://github.com/finos/legend-studio/pull/5869) [`5f7c276`](https://github.com/finos/legend-studio/commit/5f7c276e126dcfdbc3e944abd02279be6404b6b8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Data quality relation validations and relation comparisons are model generations, as they are in engine's protocol: they extend `ModelGenerationSpecification`, show up in the generation specification editor and can be dragged into it from the project explorer. A relation validation no longer extends `DataQualityValidationConfiguration`.

## 2.1.98

## 2.1.97

## 2.1.96

## 2.1.95

### Patch Changes

- [#5757](https://github.com/finos/legend-studio/pull/5757) [`bfcea9e`](https://github.com/finos/legend-studio/commit/bfcea9e2161d8b61bf598c67e2f96587fae4e24d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace hardcoded dark palette colors with theme tokens so the light theme no longer shows dark blocks in the data space execution contexts and executables, the function editor result grid, the data product access point group tabs and test parameters, the AI suggestion dismiss buttons, and the data quality row limit and Suggest Validations button. The data space Mapping / Mapping Provider toggle's active tab is now legible in both themes.

## 2.1.94

### Patch Changes

- [#5729](https://github.com/finos/legend-studio/pull/5729) [`17a4261`](https://github.com/finos/legend-studio/commit/17a4261c79e7d020e695f8399a50ae41da530c5a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Count numbers and booleans in hashes: `hashValue` gave every number and boolean the hash of the empty string, so change detection missed edits to fields such as a hosted service's `autoActivateUpdates`. Fix the data quality relation comparison hashes, whose protocol and metamodel sides only matched because of it.

## 2.1.93

## 2.1.92

## 2.1.91

## 2.1.90

## 2.1.89

## 2.1.88

## 2.1.87

## 2.1.86

## 2.1.85

## 2.1.84

## 2.1.83

### Patch Changes

- [#5544](https://github.com/finos/legend-studio/pull/5544) [`9d74066`](https://github.com/finos/legend-studio/commit/9d74066d8df963ee0b40f6e5f6661fb7b77533d1) ([@dramala](https://github.com/dramala)) - Support the new `additionalColumnsToPersist` field on `DataQualityRelationComparison`: columns are persisted in the reconciliation output with `_SOURCE`/`_TARGET` suffixes and are excluded from the hash, keys, and join. Adds a matching multi-select in the Relation Comparison editor.

## 2.1.82

## 2.1.81

## 2.1.80

## 2.1.79

### Patch Changes

- [#5506](https://github.com/finos/legend-studio/pull/5506) [`635a4c7`](https://github.com/finos/legend-studio/commit/635a4c7c2e83feca23070999c30cd7d2cd8def2d) ([@sahil37](https://github.com/sahil37)) - feat: add persistence strategy to data quality relational comparison element

## 2.1.78

## 2.1.77

## 2.1.76

## 2.1.75

## 2.1.74

## 2.1.73

## 2.1.72

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Only offer Data Products with a mapping-based default execution context when creating data-space-based Data Quality validations, so a Lakehouse-style Data Product elsewhere in the project no longer breaks the selector.

## 2.1.71

## 2.1.70

## 2.1.69

## 2.1.68

## 2.1.67

## 2.1.66

## 2.1.65

## 2.1.64

## 2.1.63

## 2.1.62

## 2.1.61

## 2.1.60

## 2.1.59

## 2.1.58

## 2.1.57

## 2.1.56

## 2.1.55

## 2.1.54

## 2.1.53

## 2.1.52

## 2.1.51

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 2.1.50

## 2.1.49

## 2.1.48

## 2.1.47

## 2.1.46

## 2.1.45

## 2.1.44

## 2.1.43

## 2.1.42

## 2.1.41

## 2.1.40

## 2.1.39

## 2.1.38

## 2.1.37

## 2.1.36

## 2.1.35

## 2.1.34

### Patch Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

## 2.1.33

### Patch Changes

- [#5059](https://github.com/finos/legend-studio/pull/5059) [`6a949b4`](https://github.com/finos/legend-studio/commit/6a949b45ae38e68027f004d138e14ec7a86eeb85) ([@aormerod-gs](https://github.com/aormerod-gs)) - Add TDS cell selection stats bar to the query builder results grid. When two or
  more cells are selected in the results grid, a stats bar is shown below the
  grid displaying count, unique count, empty count, and type-specific statistics
  (min, max, sum, avg for numeric; min/max dates for date columns; min/max length
  for string columns) along with an inline distribution histogram.

## 2.1.32

### Patch Changes

- [#5015](https://github.com/finos/legend-studio/pull/5015) [`e50bb22`](https://github.com/finos/legend-studio/commit/e50bb22dcecb663286775480744e859573b9fcf4) ([@codrex](https://github.com/codrex)) - add toOne function support to DQ-validation-ui

## 2.1.31

## 2.1.30

## 2.1.29

## 2.1.28

## 2.1.27

## 2.1.26

## 2.1.25

## 2.1.24

## 2.1.23

## 2.1.22

## 2.1.21

## 2.1.20

## 2.1.19

## 2.1.18

## 2.1.17

## 2.1.16

## 2.1.15

## 2.1.14

### Patch Changes

- [#4870](https://github.com/finos/legend-studio/pull/4870) [`53dc394`](https://github.com/finos/legend-studio/commit/53dc394b673c91aa895f71422744de5a498f236b) ([@codrex](https://github.com/codrex)) - Add DQ validations form

## 2.1.13

## 2.1.12

### Patch Changes

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DepotEntityWithOrigin for entities being fetched from metadata server

## 2.1.11

## 2.1.10

## 2.1.9

## 2.1.8

## 2.1.7

### Patch Changes

- [#4802](https://github.com/finos/legend-studio/pull/4802) [`e7e25c1`](https://github.com/finos/legend-studio/commit/e7e25c1d16f13c5b93c95e137884a8d13769c869) ([@dramala](https://github.com/dramala)) - Data quality validation: Make relation validation default when creating data quality validation

## 2.1.6

## 2.1.5

## 2.1.4

## 2.1.3

## 2.1.2

## 2.1.1

## 2.1.0

### Minor Changes

- [#4721](https://github.com/finos/legend-studio/pull/4721) [`00cc910`](https://github.com/finos/legend-studio/commit/00cc9109c53c268fcbbdf0502db98f3f5aa411bf) ([@dramala](https://github.com/dramala)) - Added functionality to do data profiling for data quality lambda query.

## 2.0.174

### Patch Changes

- [#4722](https://github.com/finos/legend-studio/pull/4722) [`9f69a15`](https://github.com/finos/legend-studio/commit/9f69a150871356b25e003ee75489e7f12426b044) ([@sahil37](https://github.com/sahil37)) - remove default dq relation validation

## 2.0.173

## 2.0.172

## 2.0.171

## 2.0.170

## 2.0.169

## 2.0.168

## 2.0.167

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 2.0.166

### Patch Changes

- [#4667](https://github.com/finos/legend-studio/pull/4667) [`5738848`](https://github.com/finos/legend-studio/commit/5738848da777210eb70d98799924626970fd8b47) ([@viju4076](https://github.com/viju4076)) - default rule validation value for data quality relation validation

## 2.0.165

## 2.0.164

## 2.0.163

## 2.0.162

## 2.0.161

## 2.0.160

## 2.0.159

## 2.0.158

## 2.0.157

## 2.0.156

## 2.0.155

## 2.0.154

## 2.0.153

## 2.0.152

## 2.0.151

## 2.0.150

## 2.0.149

## 2.0.148

## 2.0.147

## 2.0.146

## 2.0.145

## 2.0.144

## 2.0.143

## 2.0.142

## 2.0.141

## 2.0.140

## 2.0.139

## 2.0.138

## 2.0.137

## 2.0.136

## 2.0.135

## 2.0.134

## 2.0.133

## 2.0.132

## 2.0.131

## 2.0.130

## 2.0.129

## 2.0.128

## 2.0.127

## 2.0.126

## 2.0.125

## 2.0.124

### Patch Changes

- [#4374](https://github.com/finos/legend-studio/pull/4374) [`4d5fcea`](https://github.com/finos/legend-studio/commit/4d5fcea3dfe5b340916803c2f7c2f6f30155a575) ([@viju4076](https://github.com/viju4076)) - all validations checkbox in data quality relation validations trial runs

## 2.0.123

## 2.0.122

## 2.0.121

## 2.0.120

## 2.0.119

## 2.0.118

## 2.0.117

## 2.0.116

## 2.0.115

### Patch Changes

- [#4314](https://github.com/finos/legend-studio/pull/4314) [`d7a9977`](https://github.com/finos/legend-studio/commit/d7a9977ac0c4ae224b410ae131924f277b68ce0d) ([@sahil37](https://github.com/sahil37)) - Fix classifier paths for data quality elements

## 2.0.114

## 2.0.113

## 2.0.112

## 2.0.111

## 2.0.110

## 2.0.109

## 2.0.108

## 2.0.107

## 2.0.106

## 2.0.105

## 2.0.104

## 2.0.103

## 2.0.102

## 2.0.101

## 2.0.100

## 2.0.99

## 2.0.98

## 2.0.97

## 2.0.96

## 2.0.95

### Patch Changes

- [#4188](https://github.com/finos/legend-studio/pull/4188) [`8ce4474`](https://github.com/finos/legend-studio/commit/8ce44743da46b8ea4ffba310abdcdde519bb743f) ([@viju4076](https://github.com/viju4076)) - making type as optional in data quality relation validations

## 2.0.94

## 2.0.93

## 2.0.92

## 2.0.91

## 2.0.90

## 2.0.89

## 2.0.88

## 2.0.87

## 2.0.86

## 2.0.85

## 2.0.84

## 2.0.83

## 2.0.82

## 2.0.81

## 2.0.80

## 2.0.79

## 2.0.78

## 2.0.77

## 2.0.76

## 2.0.75

## 2.0.74

## 2.0.73

## 2.0.72

## 2.0.71

## 2.0.70

## 2.0.69

## 2.0.68

## 2.0.67

## 2.0.66

## 2.0.65

## 2.0.64

## 2.0.63

## 2.0.62

### Patch Changes

- [#4020](https://github.com/finos/legend-studio/pull/4020) [`20fe447`](https://github.com/finos/legend-studio/commit/20fe447c42d95187610c9582d99e2c732163475f) ([@keenkeystrokes](https://github.com/keenkeystrokes)) - validation editor bug fix for data quality tds validation

## 2.0.61

## 2.0.60

## 2.0.59

## 2.0.58

## 2.0.57

## 2.0.56

## 2.0.55

## 2.0.54

## 2.0.53

## 2.0.52

## 2.0.51

## 2.0.50

### Patch Changes

- [#3953](https://github.com/finos/legend-studio/pull/3953) [`19f95da`](https://github.com/finos/legend-studio/commit/19f95da5d7ff92da6b0030f593998e5032228249) ([@keenkeystrokes](https://github.com/keenkeystrokes)) - support runtime field in dq relation validation protocol

## 2.0.49

## 2.0.48

## 2.0.47

## 2.0.46

## 2.0.45

## 2.0.44

## 2.0.43

## 2.0.42

## 2.0.41

## 2.0.40

## 2.0.39

## 2.0.38

## 2.0.37

## 2.0.36

## 2.0.35

## 2.0.34

### Patch Changes

- [#3852](https://github.com/finos/legend-studio/pull/3852) [`9d93dbe`](https://github.com/finos/legend-studio/commit/9d93dbee8540e7d6cd124c28c2370367a83ff3eb) ([@keenkeystrokes](https://github.com/keenkeystrokes)) - support for type and removal row mapper in dataquality aggregate relation validations

## 2.0.33

## 2.0.32

## 2.0.31

## 2.0.30

## 2.0.29

## 2.0.28

## 2.0.27

## 2.0.26

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 2.0.25

## 2.0.24

## 2.0.23

## 2.0.22

## 2.0.21

## 2.0.20

## 2.0.19

## 2.0.18

### Patch Changes

- [#3772](https://github.com/finos/legend-studio/pull/3772) [`de26c72`](https://github.com/finos/legend-studio/commit/de26c72023903036a9cbda48ec16f9b69535bd0d) ([@viju4076](https://github.com/viju4076)) - export feature in data quality relation validation

## 2.0.17

## 2.0.16

## 2.0.15

## 2.0.14

## 2.0.13

## 2.0.12

### Patch Changes

- [#3704](https://github.com/finos/legend-studio/pull/3704) [`13b6146`](https://github.com/finos/legend-studio/commit/13b6146a73a97389e95fe65a9c5f91721f88af61) ([@viju4076](https://github.com/viju4076)) - data quality relation validation screen enhancements and css fixes

## 2.0.11

## 2.0.10

## 2.0.9

## 2.0.8

## 2.0.7

## 2.0.6

## 2.0.5

## 2.0.4

## 2.0.3

## 2.0.2

### Patch Changes

- [#3683](https://github.com/finos/legend-studio/pull/3683) [`42b374c`](https://github.com/finos/legend-studio/commit/42b374c56646f89003d49201efcafb69f5555d1d) ([@kelly-thai](https://github.com/kelly-thai)) - Changing instances of Data Space to Data Product in UI

## 2.0.1

## 2.0.0

### Major Changes

- [#3672](https://github.com/finos/legend-studio/pull/3672) [`6f193a4`](https://github.com/finos/legend-studio/commit/6f193a453678bcd34f1734ecd7387bbb543ce677) ([@viju4076](https://github.com/viju4076)) - data quality relation validation element

## 1.0.61

## 1.0.60

## 1.0.59

## 1.0.58

## 1.0.57

## 1.0.56

## 1.0.55

## 1.0.54

## 1.0.53

## 1.0.52

## 1.0.51

## 1.0.50

### Patch Changes

- [#3610](https://github.com/finos/legend-studio/pull/3610) [`12ae1f7`](https://github.com/finos/legend-studio/commit/12ae1f70f47a133ee38b3fe89b769009b82577ae) ([@viju4076](https://github.com/viju4076)) - subtypes support in data quality class validation

## 1.0.49

## 1.0.48

## 1.0.47

## 1.0.46

## 1.0.45

## 1.0.44

### Patch Changes

- [#3553](https://github.com/finos/legend-studio/pull/3553) [`ed4abf7`](https://github.com/finos/legend-studio/commit/ed4abf74e827d9fcefd4a835695c205aa7d96c7d) ([@travisstebbins](https://github.com/travisstebbins)) - Allow plugging in different engine implementations into into V1_PureGraphManager

## 1.0.43

## 1.0.42

## 1.0.41

## 1.0.40

## 1.0.39

### Patch Changes

- [#3534](https://github.com/finos/legend-studio/pull/3534) [`22f8e5e`](https://github.com/finos/legend-studio/commit/22f8e5e628b999671f393551cea4a55ae5d7c324) ([@viju4076](https://github.com/viju4076)) - ability to select business or processing date for milestoned class in dq class validation

## 1.0.38

## 1.0.37

### Patch Changes

- [#3525](https://github.com/finos/legend-studio/pull/3525) [`8894c63`](https://github.com/finos/legend-studio/commit/8894c637a2dfd3cc5b7ab8758dda907e95804c9b) ([@viju4076](https://github.com/viju4076)) - data quality class validation roundtrip grammar test

## 1.0.36

## 1.0.35

## 1.0.34

## 1.0.33

## 1.0.32

## 1.0.31

## 1.0.30

## 1.0.29

## 1.0.28

### Patch Changes

- [#3478](https://github.com/finos/legend-studio/pull/3478) [`fdfb9f4`](https://github.com/finos/legend-studio/commit/fdfb9f41c57ac382531d7ffdb09f9576b8b249fc) ([@viju4076](https://github.com/viju4076)) - dq validation element fix to create element with default values and enhancement to select or deselect all constraints of a class at once

## 1.0.27

## 1.0.26

## 1.0.25

## 1.0.24

### Patch Changes

- [#3457](https://github.com/finos/legend-studio/pull/3457) [`3a5c562`](https://github.com/finos/legend-studio/commit/3a5c562f8279875f9034c8d6db9b9c7d3b940929) ([@viju4076](https://github.com/viju4076)) - Enhancement to show constraints for each class present in hierarchy. Bug fix in DQ Validation element, the result was not getting showed after doing trial runs

## 1.0.23

## 1.0.22

## 1.0.21

## 1.0.20

## 1.0.19

## 1.0.18

## 1.0.17

### Patch Changes

- [#3425](https://github.com/finos/legend-studio/pull/3425) [`66b7195`](https://github.com/finos/legend-studio/commit/66b71959d2a314405bd857a137a24c268486817e) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with unwrapping executionResult from ExecutionResultWithMetadata

## 1.0.16

## 1.0.15

## 1.0.14

### Patch Changes

- [#3400](https://github.com/finos/legend-studio/pull/3400) [`f7fa59c`](https://github.com/finos/legend-studio/commit/f7fa59c5b69fcbc488a5023bb9e6fe092bfb6cd3) ([@viju4076](https://github.com/viju4076)) - scroll fix for constraints selection and structural validations

## 1.0.13

### Patch Changes

- [#3398](https://github.com/finos/legend-studio/pull/3398) [`35d659f`](https://github.com/finos/legend-studio/commit/35d659f9a4f5f9b4e1f3799ca30a1ee3bc224d62) ([@viju4076](https://github.com/viju4076)) - warning message addition on nested constraints selection in data quality class validation

## 1.0.12

## 1.0.11

### Patch Changes

- [#3381](https://github.com/finos/legend-studio/pull/3381) [`3b251e0`](https://github.com/finos/legend-studio/commit/3b251e05a51349c42f24c05ec8b80961267e035e) ([@viju4076](https://github.com/viju4076)) - bug fix to reset result panel of dq validation element, after user executes validation and it fails to execute

## 1.0.10

## 1.0.9

## 1.0.8

## 1.0.7

## 1.0.6

## 1.0.5

## 1.0.4

## 1.0.3

## 1.0.2

## 1.0.1

### Patch Changes

- [#3326](https://github.com/finos/legend-studio/pull/3326) [`4fc2e94`](https://github.com/finos/legend-studio/commit/4fc2e94e90947a351b76e220825967922d0bf3a6) ([@viju4076](https://github.com/viju4076)) - dq validation bug fix

## 1.0.0

### Major Changes

- [#3320](https://github.com/finos/legend-studio/pull/3320) [`4029e17`](https://github.com/finos/legend-studio/commit/4029e17217a01fa011752b5cdecca5b19b3d0488) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - data quality validations module
