# legend-lite performance models

Two synthetic Pure models for timing Studio's parse, compose and compile, on legend-engine and on legend-lite (the
WebAssembly planner Studio's local mode runs in the browser, and the legend-lite server).

| File                       | Elements | Characters | Contents                                      |
| -------------------------- | -------- | ---------- | --------------------------------------------- |
| `model-601-elements.pure`  | 601      | 161,000    | 500 classes, 100 functions, 1 section index   |
| `model-2401-elements.pure` | 2,401    | 647,650    | 2,000 classes, 400 functions, 1 section index |

These are for review and measurement only; this folder is not meant to be merged.

## What is in a model

- `n` classes in 20 packages (`gen::p0` … `gen::p19`). Each class has:
  - 8 optional `String` properties;
  - `n: Integer[1]`;
  - `next`, a link to the following class;
  - a derived property, `label()`.
- `n / 5` functions, each `$xs->filter(x|$x.n > i)->map(x|$x.label())`.
- No dependencies, stores, mappings or runtimes. The models stress size, not the variety of a real project.

## Where they come from

They are the models legend-lite's probe generates and times: `synth(500)` and `synth(2000)` in
`docs/legend-studio-text-mode-homework/probe.mjs` of neema2/legend-lite#134. The same probe is in GS legend-lite at
commit `37e704103`.

To regenerate them, save this as `generate-model.mjs` and run `node generate-model.mjs 2000 > model-2401-elements.pure`
(or `500`):

```js
const n = Number(process.argv[2] ?? 2000);
let s = '';
for (let i = 0; i < n; i++) {
  s += `Class gen::p${i % 20}::C${i}\n{\n`;
  for (let k = 0; k < 8; k++) s += `  s${k}: String[0..1];\n`;
  s += `  n: Integer[1];\n  next: gen::p${(i + 1) % 20}::C${(i + 1) % n}[0..1];\n`;
  s += `  label() {$this.s0->toOne() + '-' + $this.n->toString()}: String[1];\n}\n\n`;
}
for (let i = 0; i < n / 5; i++) {
  s += `function gen::fn${i}(xs: gen::p${i % 20}::C${i}[*]): String[*]\n{\n  $xs->filter(x|$x.n > ${i})->map(x|$x.label())\n}\n\n`;
}
process.stdout.write(s);
```
