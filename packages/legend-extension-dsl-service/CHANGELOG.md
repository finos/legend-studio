# @finos/legend-extension-dsl-service

## 1.0.544

## 1.0.543

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 1.0.542

## 1.0.541

## 1.0.540

## 1.0.539

## 1.0.538

## 1.0.537

## 1.0.536

## 1.0.535

## 1.0.534

## 1.0.533

## 1.0.532

## 1.0.531

## 1.0.530

### Patch Changes

- [#5890](https://github.com/finos/legend-studio/pull/5890) [`c23fe91`](https://github.com/finos/legend-studio/commit/c23fe91e4612eaaf750be637b20506142faf99e2) ([@gs-gunjan](https://github.com/gs-gunjan)) - Query productionizer in Studio now honors `engine.useCookieAuthOnly`, authenticating Engine calls via the session cookie instead of an `Authorization: Bearer` header.

## 1.0.529

## 1.0.528

## 1.0.527

## 1.0.526

## 1.0.525

## 1.0.524

## 1.0.523

## 1.0.522

## 1.0.521

## 1.0.520

## 1.0.519

## 1.0.518

## 1.0.517

## 1.0.516

### Patch Changes

- [#5582](https://github.com/finos/legend-studio/pull/5582) [`a4ca606`](https://github.com/finos/legend-studio/commit/a4ca60613a7f2a1ea3a9b9805a15d35f47f374fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Studio telemetry so each launch ends in exactly one terminal event:

  - **Global generation** (`editor.generation.*`): `generateModels` / `generateArtifacts` / the deprecated file generation now return their (already handled) errors instead of emitting their own failure events, and `globalGenerate` emits a single `success` or `failure`. Previously a failed run emitted a `failure` and then a `success`.
  - **Workflow job cancel** (`workflow-manager.job-action.*`): the cancel call is now awaited, so a rejected cancel reports `failure` instead of an unconditional `success` and an unhandled rejection.
  - **Service registration** (`editor.service-editor.registration.*`): success / failure payloads now carry `registeredCount` / `failedCount` (and `activationFailedCount` for bulk). A bulk run where no service registered emits `failure` instead of `success`. Bulk post-registration activations are now awaited (`Promise.allSettled`) instead of fire-and-forget.
  - **Registration precheck** (`editor.service-editor.registration-check.*`): per-env errors are aggregated into `errorCount` / `failedEnvs`; `failure` is emitted once per run, only when no env could be probed, instead of once per failing env.
  - **Form-mode compilation** (`editor.form-mode.compilation.failure`): non-engine errors now emit a failure with `errorKind: 'other'` before being re-thrown, and the failure is emitted before the text-mode fallback runs so it is recorded even if the mode switch fails.

## 1.0.515

### Patch Changes

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Structure service-registration telemetry so registration success rate, latency, and error rate are measurable per entry point.

  - New `editor.service-editor.registration.launch` and `editor.service-editor.registration.success` events. Both carry `sourceInfo?`, `trigger` (`single` / `bulk` / `service-query-editor`), `executionMode?` (raw `ServiceExecutionMode`), `serviceCount`, and `activatePostRegistration`. Success additionally carries `durationMs` (activation call included when opted in).
  - The existing `editor.service-editor.registration.failure` string constant is now emitted through the telemetry service (in addition to the developer-console `logService.error` call), with the same structured payload plus `errorMessage`.
  - Wired into all three registration codepaths: `ServiceRegistrationState.registerService` (`single`), `BulkServiceRegistrationState.registerServices` (`bulk`), and `ServiceQueryEditorStore.registerService` in the `dsl-service` extension (`service-query-editor`).

  Enum `SERVICE_REGISTRATION_TRIGGER` is exported from `@finos/legend-application-studio` for downstream consumers.

## 1.0.514

## 1.0.513

### Patch Changes

- [#5549](https://github.com/finos/legend-studio/pull/5549) [`d8c44ce`](https://github.com/finos/legend-studio/commit/d8c44cea8c3089330cc58db7a42730add381740d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `queryClientName` to `ServerClientConfig`/`V1_EngineServerClient`: when set, it's attached as a `client_name` query parameter on requests made against `queryBaseUrl` (not `baseUrl`), letting a deployment select a specific pac4j client on the query-server (e.g. `onegsauthaws`) without affecting main engine calls. Wired through each app's config (`engine.queryClientName`, resolved to `engineQueryClientName`) and every call site that builds `clientConfig` for `graphManager.initialize()`/`V1_RemoteEngine` across Query, DataCube, and Studio (including its `legend-extension-dsl-data-space-studio` and `legend-extension-dsl-service` call sites). Not added to Marketplace — it never calls a query-server endpoint today, so `queryBaseUrl` there is already unused.

## 1.0.512

### Patch Changes

- [#5525](https://github.com/finos/legend-studio/pull/5525) [`bd8848b`](https://github.com/finos/legend-studio/commit/bd8848b11cbafc853f068f5ca8509ec4660a6c21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Disable unsupported export actions for Data Product and Ingest queries, and allow export actions to provide context-specific disabled messages in the query results menu.

## 1.0.511

## 1.0.510

## 1.0.509

## 1.0.508

## 1.0.507

## 1.0.506

## 1.0.505

## 1.0.504

## 1.0.503

## 1.0.502

## 1.0.501

## 1.0.500

## 1.0.499

## 1.0.498

## 1.0.497

## 1.0.496

## 1.0.495

## 1.0.494

## 1.0.493

## 1.0.492

## 1.0.491

## 1.0.490

## 1.0.489

## 1.0.488

## 1.0.487

## 1.0.486

## 1.0.485

## 1.0.484

## 1.0.483

## 1.0.482

### Patch Changes

- [#5236](https://github.com/finos/legend-studio/pull/5236) [`27c60b9`](https://github.com/finos/legend-studio/commit/27c60b9c3253acd4cbb0dcc3cb146c9c4584aabf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - feat: add `excludeTag` parameter to `SDLCServerClient.getProjects` and exclude sandbox projects from project search

  `SDLCServerClient.getProjects` now accepts an `excludeTag: string[] | undefined` parameter (positioned between `tag` and `limit`) which filters out projects carrying any of the given SDLC tags.

  Workspace setup, query productionization, and update-project-service-query flows now pass `[SANDBOX_SDLC_TAG]` as `excludeTag` so that other users' sandbox projects no longer appear in the main project search/typeahead. The current user's own sandbox project is still fetched via the dedicated sandbox lookup and is now pinned to the top of the workspace setup project picker with a `(sandbox)` label suffix.

## 1.0.481

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 1.0.480

## 1.0.479

## 1.0.478

## 1.0.477

## 1.0.476

## 1.0.475

## 1.0.474

## 1.0.473

## 1.0.472

## 1.0.471

## 1.0.470

## 1.0.469

## 1.0.468

## 1.0.467

## 1.0.466

## 1.0.465

## 1.0.464

### Patch Changes

- [#4998](https://github.com/finos/legend-studio/pull/4998) [`a77054d`](https://github.com/finos/legend-studio/commit/a77054d48c6108d5c58120bcedfae7d37b22c757) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: adding title to service specification

## 1.0.463

## 1.0.462

## 1.0.461

## 1.0.460

## 1.0.459

## 1.0.458

## 1.0.457

## 1.0.456

## 1.0.455

## 1.0.454

## 1.0.453

## 1.0.452

## 1.0.451

## 1.0.450

## 1.0.449

## 1.0.448

## 1.0.447

## 1.0.446

## 1.0.445

## 1.0.444

## 1.0.443

## 1.0.442

## 1.0.441

## 1.0.440

## 1.0.439

## 1.0.438

## 1.0.437

## 1.0.436

## 1.0.435

## 1.0.434

## 1.0.433

## 1.0.432

## 1.0.431

## 1.0.430

## 1.0.429

## 1.0.428

## 1.0.427

## 1.0.426

## 1.0.425

## 1.0.424

## 1.0.423

## 1.0.422

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 1.0.421

## 1.0.420

## 1.0.419

## 1.0.418

## 1.0.417

## 1.0.416

## 1.0.415

## 1.0.414

## 1.0.413

## 1.0.412

## 1.0.411

## 1.0.410

## 1.0.409

## 1.0.408

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 1.0.407

## 1.0.406

## 1.0.405

## 1.0.404

## 1.0.403

## 1.0.402

## 1.0.401

## 1.0.400

## 1.0.399

## 1.0.398

## 1.0.397

## 1.0.396

## 1.0.395

## 1.0.394

## 1.0.393

## 1.0.392

## 1.0.391

## 1.0.390

## 1.0.389

## 1.0.388

## 1.0.387

## 1.0.386

## 1.0.385

## 1.0.384

## 1.0.383

## 1.0.382

## 1.0.381

## 1.0.380

## 1.0.379

## 1.0.378

## 1.0.377

## 1.0.376

## 1.0.375

## 1.0.374

## 1.0.373

## 1.0.372

## 1.0.371

## 1.0.370

## 1.0.369

## 1.0.368

## 1.0.367

## 1.0.366

## 1.0.365

## 1.0.364

## 1.0.363

## 1.0.362

## 1.0.361

## 1.0.360

## 1.0.359

## 1.0.358

## 1.0.357

## 1.0.356

## 1.0.355

## 1.0.354

## 1.0.353

## 1.0.352

## 1.0.351

## 1.0.350

## 1.0.349

## 1.0.348

## 1.0.347

## 1.0.346

## 1.0.345

## 1.0.344

## 1.0.343

## 1.0.342

## 1.0.341

## 1.0.340

## 1.0.339

## 1.0.338

## 1.0.337

## 1.0.336

## 1.0.335

## 1.0.334

## 1.0.333

## 1.0.332

## 1.0.331

## 1.0.330

## 1.0.329

## 1.0.328

## 1.0.327

## 1.0.326

## 1.0.325

## 1.0.324

## 1.0.323

## 1.0.322

## 1.0.321

## 1.0.320

## 1.0.319

## 1.0.318

## 1.0.317

## 1.0.316

## 1.0.315

## 1.0.314

## 1.0.313

## 1.0.312

## 1.0.311

## 1.0.310

## 1.0.309

## 1.0.308

## 1.0.307

## 1.0.306

## 1.0.305

## 1.0.304

### Patch Changes

- [#3948](https://github.com/finos/legend-studio/pull/3948) [`47c9874`](https://github.com/finos/legend-studio/commit/47c9874ade0e23843be8d21d5b995dedfbe946bb) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up Hosted DataCube workflow on Query

## 1.0.303

## 1.0.302

## 1.0.301

## 1.0.300

## 1.0.299

## 1.0.298

## 1.0.297

## 1.0.296

## 1.0.295

## 1.0.294

## 1.0.293

## 1.0.292

## 1.0.291

## 1.0.290

## 1.0.289

## 1.0.288

## 1.0.287

## 1.0.286

## 1.0.285

## 1.0.284

## 1.0.283

## 1.0.282

## 1.0.281

## 1.0.280

## 1.0.279

## 1.0.278

## 1.0.277

## 1.0.276

## 1.0.275

## 1.0.274

## 1.0.273

## 1.0.272

## 1.0.271

## 1.0.270

## 1.0.269

## 1.0.268

## 1.0.267

## 1.0.266

## 1.0.265

## 1.0.264

## 1.0.263

## 1.0.262

## 1.0.261

## 1.0.260

## 1.0.259

## 1.0.258

## 1.0.257

## 1.0.256

## 1.0.255

## 1.0.254

## 1.0.253

## 1.0.252

## 1.0.251

## 1.0.250

## 1.0.249

## 1.0.248

## 1.0.247

## 1.0.246

## 1.0.245

## 1.0.244

## 1.0.243

## 1.0.242

## 1.0.241

## 1.0.240

## 1.0.239

## 1.0.238

## 1.0.237

## 1.0.236

## 1.0.235

## 1.0.234

## 1.0.233

## 1.0.232

## 1.0.231

## 1.0.230

## 1.0.229

## 1.0.228

## 1.0.227

## 1.0.226

## 1.0.225

## 1.0.224

## 1.0.223

## 1.0.222

## 1.0.221

## 1.0.220

## 1.0.219

## 1.0.218

## 1.0.217

## 1.0.216

## 1.0.215

## 1.0.214

## 1.0.213

## 1.0.212

## 1.0.211

### Patch Changes

- [#3435](https://github.com/finos/legend-studio/pull/3435) [`fa6a2f2`](https://github.com/finos/legend-studio/commit/fa6a2f287c06740748c87a7d056ad6da8c0469a2) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix project search dropdown in the query-to-service productionization flow

## 1.0.210

## 1.0.209

## 1.0.208

## 1.0.207

## 1.0.206

## 1.0.205

## 1.0.204

## 1.0.203

## 1.0.202

## 1.0.201

## 1.0.200

## 1.0.199

## 1.0.198

## 1.0.197

## 1.0.196

## 1.0.195

## 1.0.194

## 1.0.193

## 1.0.192

## 1.0.191

## 1.0.190

## 1.0.189

## 1.0.188

## 1.0.187

## 1.0.186

## 1.0.185

## 1.0.184

## 1.0.183

## 1.0.182

## 1.0.181

## 1.0.180

## 1.0.179

## 1.0.178

## 1.0.177

## 1.0.176

## 1.0.175

## 1.0.174

## 1.0.173

## 1.0.172

## 1.0.171

## 1.0.170

## 1.0.169

### Patch Changes

- [#3094](https://github.com/finos/legend-studio/pull/3094) [`1289579`](https://github.com/finos/legend-studio/commit/12895798774e0123463a96d94799bc676020ec1f) ([@travisstebbins](https://github.com/travisstebbins)) - Disable productionize query and register dev service buttons if query can't be built

## 1.0.168

## 1.0.167

## 1.0.166

## 1.0.165

## 1.0.164

## 1.0.163

## 1.0.162

## 1.0.161

## 1.0.160

## 1.0.159

## 1.0.158

## 1.0.157

## 1.0.156

## 1.0.155

## 1.0.154

## 1.0.153

## 1.0.152

## 1.0.151

## 1.0.150

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 1.0.149

## 1.0.148

## 1.0.147

## 1.0.146

## 1.0.145

## 1.0.144

## 1.0.143

## 1.0.142

## 1.0.141

## 1.0.140

## 1.0.139

## 1.0.138

## 1.0.137

## 1.0.136

## 1.0.135

## 1.0.134

## 1.0.133

## 1.0.132

## 1.0.131

## 1.0.130

## 1.0.129

## 1.0.128

## 1.0.127

## 1.0.126

## 1.0.125

## 1.0.124

## 1.0.123

## 1.0.122

## 1.0.121

## 1.0.120

## 1.0.119

## 1.0.118

## 1.0.117

## 1.0.116

## 1.0.115

## 1.0.114

## 1.0.113

## 1.0.112

## 1.0.111

## 1.0.110

## 1.0.109

## 1.0.108

## 1.0.107

## 1.0.106

## 1.0.105

## 1.0.104

## 1.0.103

## 1.0.102

## 1.0.101

## 1.0.100

## 1.0.99

## 1.0.98

## 1.0.97

## 1.0.96

## 1.0.95

## 1.0.94

## 1.0.93

## 1.0.92

## 1.0.91

## 1.0.90

## 1.0.89

## 1.0.88

## 1.0.87

## 1.0.86

## 1.0.85

## 1.0.84

## 1.0.83

## 1.0.82

## 1.0.81

## 1.0.80

## 1.0.79

## 1.0.78

## 1.0.77

## 1.0.76

## 1.0.75

## 1.0.74

## 1.0.73

## 1.0.72

## 1.0.71

## 1.0.70

## 1.0.69

## 1.0.68

## 1.0.67

## 1.0.66

## 1.0.65

## 1.0.64

## 1.0.63

## 1.0.62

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

## 1.0.49

## 1.0.48

## 1.0.47

## 1.0.46

## 1.0.45

## 1.0.44

## 1.0.43

## 1.0.42

## 1.0.41

## 1.0.40

### Patch Changes

- [#2370](https://github.com/finos/legend-studio/pull/2370) [`3d079af2a`](https://github.com/finos/legend-studio/commit/3d079af2a71d41084570a19c9a9d5f2e268c107d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Generate valid service url that has query params

## 1.0.39

## 1.0.38

## 1.0.37

## 1.0.36

## 1.0.35

## 1.0.34

## 1.0.33

## 1.0.32

## 1.0.31

## 1.0.30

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

## 1.0.5

## 1.0.4

## 1.0.3

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Partition exports into separate paths, `/graph` for graph and graph manager extensions, `/application` for generic application extensions, `/application-studio` for `Legend Studio` specific application extensions, and `/application-query` for `Legend Query` specific application extensions.

## 0.1.52

## 0.1.51

## 0.1.50

## 0.1.49

## 0.1.48

## 0.1.47

## 0.1.46

## 0.1.45

## 0.1.44

## 0.1.43

## 0.1.42

## 0.1.41

## 0.1.40

## 0.1.39

## 0.1.38

## 0.1.37

## 0.1.36

## 0.1.35

## 0.1.34

## 0.1.33

## 0.1.32

## 0.1.31

## 0.1.30

### Patch Changes

- [#1939](https://github.com/finos/legend-studio/pull/1939) [`a6cb0d1c7`](https://github.com/finos/legend-studio/commit/a6cb0d1c7b35ac0b71fd29473d3e84d0bf2161e6) ([@xannem](https://github.com/xannem)) - Increase readability of query builder icon option buttons

## 0.1.29

## 0.1.28

## 0.1.27

## 0.1.26

## 0.1.25

## 0.1.24

## 0.1.23

## 0.1.22

## 0.1.21

## 0.1.20

## 0.1.19

## 0.1.18

### Patch Changes

- [#1834](https://github.com/finos/legend-studio/pull/1834) [`eb28388b2`](https://github.com/finos/legend-studio/commit/eb28388b213ce8e75baeca64888f7433d5af8b27) ([@gayathrir11](https://github.com/gayathrir11)) - Support semi-interactive registration of services from Standalone query

## 0.1.17

## 0.1.16

### Patch Changes

- [#1685](https://github.com/finos/legend-studio/pull/1685) [`50120dbef`](https://github.com/finos/legend-studio/commit/50120dbef670a71010726f44dfb03b8a65b9b5ff) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support a searchable dropdown for adding service owners ([#1683](https://github.com/finos/legend-studio/issues/1683)).

## 0.1.15

## 0.1.14

## 0.1.13

## 0.1.12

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

- [#1511](https://github.com/finos/legend-studio/pull/1511) [`9311cd4ba`](https://github.com/finos/legend-studio/commit/9311cd4bab703c65e590f1b1eed6cd89a5387d4d) ([@gayathrir11](https://github.com/gayathrir11)) - Improve user experience when they import gitlab projects in studio

## 0.0.18

## 0.0.17

## 0.0.16

## 0.0.15

## 0.0.14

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
