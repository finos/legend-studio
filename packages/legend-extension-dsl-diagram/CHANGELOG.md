# @finos/legend-extension-dsl-diagram

## 8.1.292

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 8.1.291

## 8.1.290

## 8.1.289

## 8.1.288

## 8.1.287

## 8.1.286

## 8.1.285

## 8.1.284

## 8.1.283

## 8.1.282

## 8.1.281

## 8.1.280

## 8.1.279

## 8.1.278

## 8.1.277

## 8.1.276

## 8.1.275

## 8.1.274

## 8.1.273

## 8.1.272

## 8.1.271

## 8.1.270

## 8.1.269

### Patch Changes

- [#5542](https://github.com/finos/legend-studio/pull/5542) [`8d8cf1e`](https://github.com/finos/legend-studio/commit/8d8cf1edc623669a797b6d11fab5bb84e3cd2b74) ([@jackp5150](https://github.com/jackp5150)) - Adds a new single collapse class 'CollapseState' to provide apis to wiki sections to toggle collapsing. Added a component to bundle all collapsing functionality into the chevron icon.

  Deduplicate dataspace functions by having DataSpaceViewerState extend BaseViewerState.

## 8.1.268

## 8.1.267

## 8.1.266

## 8.1.265

### Patch Changes

- [#5504](https://github.com/finos/legend-studio/pull/5504) [`18e2d85`](https://github.com/finos/legend-studio/commit/18e2d8516c5c5739250599495cc1ccb22c1aa240) ([@jackp5150](https://github.com/jackp5150)) - Adds a CollapseState to DataSpaceLayoutState which is accessible by each wiki section through the DataSpaceViewerState. This class manages the collapse state for each wiki section of the DataSpaceViewer.

## 8.1.264

## 8.1.263

## 8.1.262

## 8.1.261

## 8.1.260

## 8.1.259

## 8.1.258

## 8.1.257

## 8.1.256

## 8.1.255

## 8.1.254

## 8.1.253

## 8.1.252

## 8.1.251

## 8.1.250

## 8.1.249

## 8.1.248

### Patch Changes

- [#5299](https://github.com/finos/legend-studio/pull/5299) [`d0887f7`](https://github.com/finos/legend-studio/commit/d0887f7ed749ceb55926087226f4cb565f0ec18a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the class editor's diagram preview showing the themed app background (white in light theme, near-black in dark theme) in areas the diagram canvas hasn't covered yet — e.g. while resizing the editor panel. The preview container now uses the same fixed gray as the diagram canvas so uncovered areas blend with the diagram.

## 8.1.247

## 8.1.246

## 8.1.245

## 8.1.244

## 8.1.243

## 8.1.242

## 8.1.241

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 8.1.240

## 8.1.239

## 8.1.238

## 8.1.237

## 8.1.236

## 8.1.235

## 8.1.234

## 8.1.233

## 8.1.232

## 8.1.231

## 8.1.230

## 8.1.229

## 8.1.228

## 8.1.227

## 8.1.226

## 8.1.225

## 8.1.224

## 8.1.223

## 8.1.222

### Patch Changes

- [#4985](https://github.com/finos/legend-studio/pull/4985) [`f962216`](https://github.com/finos/legend-studio/commit/f96221649fd8b3c231de9a572d98ea2bd858e472) ([@yash0024](https://github.com/yash0024)) - Created a diagram layout algorithm using BFS to place classView-rectangles
  in Manhattan style

## 8.1.221

## 8.1.220

## 8.1.219

## 8.1.218

## 8.1.217

## 8.1.216

## 8.1.215

## 8.1.214

## 8.1.213

## 8.1.212

## 8.1.211

## 8.1.210

## 8.1.209

## 8.1.208

## 8.1.207

## 8.1.206

## 8.1.205

## 8.1.204

### Patch Changes

- [#4755](https://github.com/finos/legend-studio/pull/4755) [`8336e04`](https://github.com/finos/legend-studio/commit/8336e0483fc0fb8e67e34aae06757f7b3840c31c) ([@yash0024](https://github.com/yash0024)) - Add optional title to DiagramViewer

## 8.1.203

## 8.1.202

## 8.1.201

## 8.1.200

## 8.1.199

## 8.1.198

## 8.1.197

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 8.1.196

### Patch Changes

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Added general diagram viewer/state components

## 8.1.195

## 8.1.194

## 8.1.193

## 8.1.192

## 8.1.191

## 8.1.190

## 8.1.189

## 8.1.188

## 8.1.187

## 8.1.186

## 8.1.185

## 8.1.184

## 8.1.183

## 8.1.182

## 8.1.181

## 8.1.180

## 8.1.179

## 8.1.178

## 8.1.177

## 8.1.176

## 8.1.175

## 8.1.174

## 8.1.173

## 8.1.172

## 8.1.171

## 8.1.170

## 8.1.169

## 8.1.168

## 8.1.167

## 8.1.166

## 8.1.165

## 8.1.164

## 8.1.163

## 8.1.162

## 8.1.161

## 8.1.160

## 8.1.159

## 8.1.158

## 8.1.157

## 8.1.156

## 8.1.155

## 8.1.154

## 8.1.153

## 8.1.152

## 8.1.151

## 8.1.150

## 8.1.149

## 8.1.148

## 8.1.147

## 8.1.146

## 8.1.145

## 8.1.144

## 8.1.143

## 8.1.142

## 8.1.141

## 8.1.140

## 8.1.139

## 8.1.138

## 8.1.137

## 8.1.136

## 8.1.135

## 8.1.134

## 8.1.133

## 8.1.132

## 8.1.131

## 8.1.130

## 8.1.129

## 8.1.128

## 8.1.127

## 8.1.126

## 8.1.125

## 8.1.124

## 8.1.123

## 8.1.122

## 8.1.121

## 8.1.120

## 8.1.119

## 8.1.118

## 8.1.117

## 8.1.116

## 8.1.115

## 8.1.114

## 8.1.113

## 8.1.112

## 8.1.111

## 8.1.110

## 8.1.109

## 8.1.108

## 8.1.107

## 8.1.106

## 8.1.105

## 8.1.104

## 8.1.103

## 8.1.102

## 8.1.101

## 8.1.100

## 8.1.99

## 8.1.98

## 8.1.97

## 8.1.96

## 8.1.95

## 8.1.94

## 8.1.93

## 8.1.92

## 8.1.91

## 8.1.90

## 8.1.89

## 8.1.88

## 8.1.87

## 8.1.86

## 8.1.85

## 8.1.84

## 8.1.83

## 8.1.82

## 8.1.81

## 8.1.80

## 8.1.79

## 8.1.78

## 8.1.77

## 8.1.76

## 8.1.75

## 8.1.74

## 8.1.73

## 8.1.72

## 8.1.71

## 8.1.70

## 8.1.69

## 8.1.68

## 8.1.67

## 8.1.66

## 8.1.65

## 8.1.64

## 8.1.63

## 8.1.62

## 8.1.61

## 8.1.60

## 8.1.59

## 8.1.58

## 8.1.57

## 8.1.56

## 8.1.55

## 8.1.54

## 8.1.53

## 8.1.52

## 8.1.51

## 8.1.50

## 8.1.49

## 8.1.48

## 8.1.47

## 8.1.46

## 8.1.45

## 8.1.44

## 8.1.43

## 8.1.42

## 8.1.41

## 8.1.40

## 8.1.39

## 8.1.38

## 8.1.37

## 8.1.36

## 8.1.35

## 8.1.34

## 8.1.33

## 8.1.32

## 8.1.31

## 8.1.30

## 8.1.29

## 8.1.28

## 8.1.27

## 8.1.26

## 8.1.25

## 8.1.24

## 8.1.23

## 8.1.22

## 8.1.21

## 8.1.20

## 8.1.19

## 8.1.18

## 8.1.17

## 8.1.16

## 8.1.15

## 8.1.14

## 8.1.13

## 8.1.12

## 8.1.11

## 8.1.10

## 8.1.9

## 8.1.8

## 8.1.7

## 8.1.6

## 8.1.5

## 8.1.4

## 8.1.3

## 8.1.2

## 8.1.1

## 8.1.0

### Minor Changes

- [#3479](https://github.com/finos/legend-studio/pull/3479) [`a2de995`](https://github.com/finos/legend-studio/commit/a2de995b15cf12b838d2d6b3094b5ea9e5261f24) ([@sameersaini](https://github.com/sameersaini)) - added DiagramEditor to vscode-extension-deps

## 8.0.216

## 8.0.215

## 8.0.214

## 8.0.213

## 8.0.212

## 8.0.211

## 8.0.210

## 8.0.209

## 8.0.208

## 8.0.207

## 8.0.206

## 8.0.205

## 8.0.204

## 8.0.203

## 8.0.202

## 8.0.201

## 8.0.200

## 8.0.199

## 8.0.198

## 8.0.197

## 8.0.196

## 8.0.195

## 8.0.194

## 8.0.193

## 8.0.192

## 8.0.191

## 8.0.190

## 8.0.189

## 8.0.188

## 8.0.187

### Patch Changes

- [#3292](https://github.com/finos/legend-studio/pull/3292) [`253986c`](https://github.com/finos/legend-studio/commit/253986ca79f2fd8ad97974da04f517b3152be11b) ([@sameersaini](https://github.com/sameersaini)) - add new packages/legend-vscode-extension-dependencies

## 8.0.186

## 8.0.185

## 8.0.184

## 8.0.183

## 8.0.182

## 8.0.181

### Patch Changes

- [#3269](https://github.com/finos/legend-studio/pull/3269) [`d0ec1a3`](https://github.com/finos/legend-studio/commit/d0ec1a3eeb4cb648d55f1475d1c24a98fd482110) ([@sameersaini](https://github.com/sameersaini)) - add new packages/legend-vscode-extension-dependencies

## 8.0.180

## 8.0.179

## 8.0.178

## 8.0.177

## 8.0.176

## 8.0.175

## 8.0.174

## 8.0.173

## 8.0.172

## 8.0.171

## 8.0.170

## 8.0.169

## 8.0.168

## 8.0.167

## 8.0.166

## 8.0.165

## 8.0.164

## 8.0.163

## 8.0.162

## 8.0.161

## 8.0.160

## 8.0.159

## 8.0.158

## 8.0.157

## 8.0.156

## 8.0.155

## 8.0.154

## 8.0.153

## 8.0.152

## 8.0.151

## 8.0.150

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 8.0.149

## 8.0.148

## 8.0.147

## 8.0.146

## 8.0.145

## 8.0.144

## 8.0.143

## 8.0.142

## 8.0.141

## 8.0.140

## 8.0.139

## 8.0.138

## 8.0.137

## 8.0.136

## 8.0.135

## 8.0.134

## 8.0.133

## 8.0.132

## 8.0.131

## 8.0.130

## 8.0.129

## 8.0.128

## 8.0.127

## 8.0.126

## 8.0.125

## 8.0.124

## 8.0.123

## 8.0.122

## 8.0.121

## 8.0.120

## 8.0.119

## 8.0.118

## 8.0.117

## 8.0.116

## 8.0.115

## 8.0.114

## 8.0.113

## 8.0.112

## 8.0.111

## 8.0.110

## 8.0.109

## 8.0.108

## 8.0.107

## 8.0.106

## 8.0.105

## 8.0.104

## 8.0.103

## 8.0.102

## 8.0.101

## 8.0.100

## 8.0.99

## 8.0.98

## 8.0.97

## 8.0.96

## 8.0.95

## 8.0.94

## 8.0.93

## 8.0.92

## 8.0.91

## 8.0.90

## 8.0.89

## 8.0.88

## 8.0.87

## 8.0.86

## 8.0.85

## 8.0.84

## 8.0.83

## 8.0.82

## 8.0.81

## 8.0.80

## 8.0.79

## 8.0.78

## 8.0.77

## 8.0.76

## 8.0.75

## 8.0.74

## 8.0.73

## 8.0.72

## 8.0.71

## 8.0.70

## 8.0.69

## 8.0.68

## 8.0.67

## 8.0.66

## 8.0.65

## 8.0.64

## 8.0.63

## 8.0.62

## 8.0.61

## 8.0.60

## 8.0.59

## 8.0.58

## 8.0.57

## 8.0.56

## 8.0.55

## 8.0.54

## 8.0.53

## 8.0.52

## 8.0.51

## 8.0.50

## 8.0.49

## 8.0.48

## 8.0.47

## 8.0.46

## 8.0.45

## 8.0.44

## 8.0.43

## 8.0.42

## 8.0.41

## 8.0.40

## 8.0.39

## 8.0.38

## 8.0.37

## 8.0.36

## 8.0.35

## 8.0.34

## 8.0.33

## 8.0.32

## 8.0.31

## 8.0.30

## 8.0.29

## 8.0.28

## 8.0.27

## 8.0.26

## 8.0.25

## 8.0.24

## 8.0.23

## 8.0.22

## 8.0.21

## 8.0.20

## 8.0.19

## 8.0.18

## 8.0.17

## 8.0.16

## 8.0.15

## 8.0.14

## 8.0.13

## 8.0.12

## 8.0.11

## 8.0.10

## 8.0.9

## 8.0.8

## 8.0.7

## 8.0.6

## 8.0.5

## 8.0.4

## 8.0.3

## 8.0.2

## 8.0.1

## 8.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Partition exports into separate paths, `/graph` for graph and graph manager extensions, `/application` for generic application extensions, `/application-studio` for `Legend Studio` specific application extensions, and `/application-query` for `Legend Query` specific application extensions.

## 7.1.56

## 7.1.55

## 7.1.54

## 7.1.53

## 7.1.52

## 7.1.51

## 7.1.50

## 7.1.49

## 7.1.48

## 7.1.47

## 7.1.46

## 7.1.45

## 7.1.44

## 7.1.43

## 7.1.42

## 7.1.41

## 7.1.40

## 7.1.39

## 7.1.38

## 7.1.37

## 7.1.36

## 7.1.35

## 7.1.34

## 7.1.33

## 7.1.32

## 7.1.31

## 7.1.30

## 7.1.29

## 7.1.28

## 7.1.27

## 7.1.26

## 7.1.25

## 7.1.24

## 7.1.23

## 7.1.22

## 7.1.21

## 7.1.20

## 7.1.19

## 7.1.18

## 7.1.17

## 7.1.16

## 7.1.15

## 7.1.14

## 7.1.13

## 7.1.12

## 7.1.11

## 7.1.10

### Patch Changes

- [#1747](https://github.com/finos/legend-studio/pull/1747) [`65cae8687`](https://github.com/finos/legend-studio/commit/65cae8687c5a35371438d372f18a41f4c7df549f) ([@akphi](https://github.com/akphi)) - Handle touch-pad zoom and horizontal scrolling in diagram renderer.

## 7.1.9

## 7.1.8

## 7.1.7

## 7.1.6

## 7.1.5

## 7.1.4

## 7.1.3

## 7.1.2

## 7.1.1

## 7.1.0

### Minor Changes

- [#1677](https://github.com/finos/legend-studio/pull/1677) [`45962dcc8`](https://github.com/finos/legend-studio/commit/45962dcc8dedbc72af1bb9f598e2380d6d1c037c) ([@akphi](https://github.com/akphi)) - Support rendering property aggregation kind (composite, shared, none) in diagram.

### Patch Changes

- [#1684](https://github.com/finos/legend-studio/pull/1684) [`0135a9d0f`](https://github.com/finos/legend-studio/commit/0135a9d0f6ccb223e9f8a531ac2509d6702fe5e9) ([@gayathrir11](https://github.com/gayathrir11)) - Fix a bug with diagram property view referencing association ([#1593](https://github.com/finos/legend-studio/issues/1593)).

## 7.0.12

## 7.0.11

## 7.0.10

## 7.0.9

## 7.0.8

## 7.0.7

## 7.0.6

## 7.0.5

## 7.0.4

## 7.0.3

## 7.0.2

## 7.0.1

## 7.0.0

### Major Changes

- [#1519](https://github.com/finos/legend-studio/pull/1519) [`b2e14b15`](https://github.com/finos/legend-studio/commit/b2e14b15379eef36e39d906d315fd4fb96472cd6) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Renamed plugins and presets to use the prefix `DSL_Diagram` instead of `DSLDiagram`

## 6.0.3

## 6.0.2

## 6.0.1

## 6.0.0

### Major Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `DSLDiagram_LegendStudioApplicationPlugin_Extension`.

## 5.0.11

## 5.0.10

## 5.0.9

## 5.0.8

## 5.0.7

## 5.0.6

## 5.0.5

## 5.0.4

## 5.0.3

## 5.0.2

## 5.0.1

## 5.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `*_GraphPreset` to `*_GraphManagerPreset`

## 4.1.7

## 4.1.6

## 4.1.5

## 4.1.4

## 4.1.3

## 4.1.2

## 4.1.1

## 4.1.0

### Minor Changes

- [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - Support `align` and `distribute spacing` operators (e.g. align left, align right, distribute spacing horizontally etc.) when selecting multiple class views.

## 4.0.2

## 4.0.1

## 4.0.0

### Major Changes

- [#1223](https://github.com/finos/legend-studio/pull/1223) [`f5f72a2d`](https://github.com/finos/legend-studio/commit/f5f72a2de0a1bacd1d614ea1e3ecb782fce15bf8) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `RelationshipEdgeView` to `RelationshipViewEnd`.

## 3.0.0

### Major Changes

- [#1190](https://github.com/finos/legend-studio/pull/1190) [`4c076c98`](https://github.com/finos/legend-studio/commit/4c076c985b5efd0da3ec2f141ddc9cd53f0ba8f6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `NodeNext` (`ESM` module resolution strategy for `Typescript`). Read more about this [here](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#esm-nodejs). This transition would be relatively smooth, except that we must use `ESM`-styled import (with extensions) for relative path. For example:

  ```ts
  // before
  import { someFunction } from './Utils';
  // after
  import { someFunction } from './Utils.js';
  ```

### Patch Changes

- [#1201](https://github.com/finos/legend-studio/pull/1201) [`b700e876`](https://github.com/finos/legend-studio/commit/b700e8765b4a7411b751dba3bb3a7f8df533d527) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix class's association property edges getting dropped when cleaning up the diagram. ([#1200](https://github.com/finos/legend-studio/issues/1200)).

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#1113](https://github.com/finos/legend-studio/pull/1113) [`e35042ba`](https://github.com/finos/legend-studio/commit/e35042bacf7999e8a5d9836fa6b31cf89cc66237) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Adopt `ESM` styled exports: i.e. we now make use of `exports` field (and removed `main` field) in `package.json`.

### Minor Changes

- [#962](https://github.com/finos/legend-studio/pull/962) [`9ba53bc7`](https://github.com/finos/legend-studio/commit/9ba53bc7f2fead23efb1fe061dff94d4f4c73beb) ([@akphi](https://github.com/akphi)) - Add documentation and example code snippets when creating diagram in text-mode

## 1.0.36

## 1.0.35

## 1.0.34

## 1.0.33

## 1.0.32

## 1.0.31

## 1.0.30

### Patch Changes

- [#1000](https://github.com/finos/legend-studio/pull/1000) [`4f7d04c5`](https://github.com/finos/legend-studio/commit/4f7d04c52fc8d52b87251bcf04ec971afe8d3218) ([@akphi](https://github.com/akphi)) - Improve document around the logic of diagram relationship views' path management.

## 1.0.29

## 1.0.28

## 1.0.27

## 1.0.26

## 1.0.25

## 1.0.24

## 1.0.23

## 1.0.22

## 1.0.21

## 1.0.20

## 1.0.19

## 1.0.18

## 1.0.17

## 1.0.16

## 1.0.15

## 1.0.14

## 1.0.13

## 1.0.12

## 1.0.11

## 1.0.10

## 1.0.9

## 1.0.8

## 1.0.7

## 1.0.6

### Patch Changes

- [#738](https://github.com/finos/legend-studio/pull/738) [`2f239197`](https://github.com/finos/legend-studio/commit/2f23919725f3b103ab2208f26bdbb482ef40186b) ([@akphi](https://github.com/akphi)) - Make the `onDoubleClick` event handlers optional: when they are not set, we nolonger call `noop()` but actually will ignore the events.

## 1.0.5

## 1.0.4

## 1.0.3

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#692](https://github.com/finos/legend-studio/pull/692) [`caab0e67`](https://github.com/finos/legend-studio/commit/caab0e6772181e514b246fe6030a02e7169952cc) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `LegendStudioPreset` and `LegendQueryPreset` and expose `LegendStudioPlugin` and `LegendQueryPlugin` respectively as we now prefer the usage of `@finos/legend-graph-extension-collection` to better manage graph presets.

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#584](https://github.com/finos/legend-studio/pull/584) [`b32e834b`](https://github.com/finos/legend-studio/commit/b32e834ba037658de53632403c79aa0f0f651971) ([@akphi](https://github.com/akphi)) - Support context menu for class views. Cleanup diagram renderer event handlers: they now align with the events that trigger them, not their purpose, e.g. we changed `handleEditClassView` to `onClassViewDoubleClick`.

## 0.0.13

## 0.0.12

## 0.0.11

## 0.0.10

## 0.0.9

## 0.0.8

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2

## 0.0.1

### Patch Changes

- [#444](https://github.com/finos/legend-studio/pull/444) [`9c6c7386`](https://github.com/finos/legend-studio/commit/9c6c7386bb5c884fdf0077a1dcba6b46dfa840ce) ([@akphi](https://github.com/akphi)) - Move `DSL Diagram` logic to a new separate extension package `@finos/legend-extension-dsl-diagram`.
