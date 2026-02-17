# Troubleshooting

## Compile-Time Errors

### `Module must have a name`

Cause:

- Missing `AKM.module({...})` or missing `name` key.

Fix:

- Add top-level `AKM.module({ name: "...", version: "..." })`.

### `Module must have an init() function`

Cause:

- `init` function not declared.

Fix:

- Add `function init(ctx) { ... return 0; }`.

### `Module must have an exit() function`

Cause:

- `exit` function not declared.

Fix:

- Add `function exit(ctx) { ... }`.

### `Unknown API method: AKM.<name>` warning

Cause:

- Typo or unsupported API name.

Fix:

- Use names from `api-reference.md` exactly.

## Module Loads But Behavior Is Wrong

### Symptom: command runs but logic seems skipped

Likely cause:

- Unsupported JS constructs (`if`, loops, assignments, helper function calls).

Fix:

1. Rewrite handler as linear sequence.
2. Rebuild with `--emit-ir` and inspect emitted instructions.
3. Follow `javascript-support.md` strictly.

### Symptom: prints `0` / `null` unexpectedly

Likely causes:

- API returned a pointer and code expects structured JS object.
- String pointer came from invalid source.

Fix:

- Treat pointer-return APIs as low-level values.
- Use `AKM.itoa` and `AKM.print` to inspect values.
- Ensure string arguments are literals or valid pointers from APIs.

### Symptom: random memory growth

Likely cause:

- Missing `AKM.free` for strings returned by `AKM.itoa` or `AKM.strcat`.

Fix:

- Free every temporary dynamic string when done.

## Runtime API Caveats

- Driver/filesystem/netif registration APIs are not full subsystem binders by themselves; some are registry-level bookkeeping.
- `getSysinfo` returns a pointer to a struct, not a JS object with fields.

## Debugging Workflow

1. Build with `-d -v`.
2. Rebuild with `--emit-ir`.
3. Inspect `.akm` with `--info`.
4. Run in aOS and verify lifecycle logs from `init`/`exit`.
5. Reduce module to minimal reproducer when uncertain.

## Stability Checklist For CI

```bash
set -e
node akmcc/bin/akmcc.js module.akm.js --dry-run
node akmcc/bin/akmcc.js module.akm.js -O -o build/module.akm
node akmcc/bin/akmcc.js build/module.akm --info > build/module.info.txt
```
