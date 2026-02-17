# AKMCC JavaScript Developer Docs

This documentation is for developers writing `.akm.js` kernel modules for aOS using `akmcc`.

Use this doc set as the canonical workflow for both small modules (single command) and larger modules (multiple commands/features).

## Read In This Order

1. `quickstart.md`
   - First module, compile, load, run.
2. `javascript-support.md`
   - Exact JS subset supported by the current compiler.
3. `api-reference.md`
   - All `AKM.*` APIs, capabilities, and runtime notes.
4. `build-and-scale.md`
   - Build flags, release checks, and patterns for bigger modules.
5. `troubleshooting.md`
   - Fast diagnosis of common compile/runtime failures.

## Important Reality

`akmcc` currently compiles a constrained subset of JavaScript to AKM VM bytecode.

If you skip `javascript-support.md`, you can write code that parses but does not behave as expected at runtime.

## Quick Commands

```bash
# Compile one module
node akmcc/bin/akmcc.js mymodule.akm.js -o mymodule.akm

# Validate parse only
node akmcc/bin/akmcc.js mymodule.akm.js --dry-run

# Emit IR for inspection
node akmcc/bin/akmcc.js mymodule.akm.js --emit-ir -o mymodule.akm

# Inspect compiled binary metadata
node akmcc/bin/akmcc.js mymodule.akm --info
```

## Recommended Starting Template

See `templates/command-module.akm.js`.
