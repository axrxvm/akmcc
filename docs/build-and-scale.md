# Build, Scale, And Release

## CLI Options

```text
-o, --output <file>   Output .akm file
-v, --verbose         Verbose compile logs
-d, --debug           Set debug flag in AKM header
-O, --optimize        Enable optimizer passes
-c, --caps <caps>     Override capabilities
-i, --info            Inspect compiled .akm header
--dry-run             Parse/validate only
--emit-ir             Emit parser IR JSON
```

## Recommended Dev Loop

```bash
# 1) Validate syntax + parser lowering assumptions
node akmcc/bin/akmcc.js module.akm.js --dry-run

# 2) Build debug artifact
node akmcc/bin/akmcc.js module.akm.js -d -v -o build/module.debug.akm

# 3) Emit IR when behavior is suspicious
node akmcc/bin/akmcc.js module.akm.js --emit-ir -o build/module.akm

# 4) Build release artifact
node akmcc/bin/akmcc.js module.akm.js -O -o build/module.akm

# 5) Sanity-check binary header
node akmcc/bin/akmcc.js build/module.akm --info
```

## Build All Example Modules

```bash
for f in akmcc/examples/*.akm.js; do
  node akmcc/bin/akmcc.js "$f" -O
done
```

## Designing Small Modules

Small module profile:

- 1-3 commands.
- Linear command handlers.
- Env vars for simple state.

Checklist:

1. Keep commands idempotent where possible.
2. Return `0` on success from handlers.
3. Free temporary strings from `AKM.itoa` and `AKM.strcat`.
4. Log lifecycle in `init` and `exit`.

## Designing Bigger Modules

The compiler consumes one source file. For larger projects, use a prebuild step that emits one final `*.akm.js` file in a deterministic order.
Keep the emitted file within the supported JS subset (no module import graph at compile stage).

### Suggested Source Layout

```text
modules/my_mod/
  src/
    00-meta.js
    10-commands.js
    20-storage.js
    90-init-exit.js
  build/
    my_mod.akm.js
    my_mod.akm
```

### Simple Concatenation Prebuild

```bash
cat modules/my_mod/src/00-meta.js \
    modules/my_mod/src/10-commands.js \
    modules/my_mod/src/20-storage.js \
    modules/my_mod/src/90-init-exit.js \
  > modules/my_mod/build/my_mod.akm.js

node akmcc/bin/akmcc.js modules/my_mod/build/my_mod.akm.js \
  -O -o modules/my_mod/build/my_mod.akm
```

## Capability Planning For Large Modules

1. Start with inferred capabilities (no `-c`).
2. Inspect compile output and module behavior.
3. Lock explicit capability mask with `-c` once stable.
4. Track capability changes in review notes.

## Release Gate Checklist

Before shipping a module:

1. `--dry-run` passes.
2. Release build (`-O`) succeeds.
3. `--info` shows expected name/version/capabilities.
4. Module loads with `modload` on target aOS build.
5. Core commands run and print expected output.
6. Module unload path (`exit`) is clean.
