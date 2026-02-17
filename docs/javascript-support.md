# JavaScript Support Matrix

This file documents the **current compiler behavior** in `akmcc/src/parser.js`.

## Supported Reliably

- Function declarations.
- `export function ...` declarations.
- Top-level `AKM.module({...})` metadata declaration.
- Top-level `AKM.command({...}, handler)` declarations.
- Inside function bodies:
  - `VariableDeclaration` (`const` / `let` / `var`) with initializer.
  - `ExpressionStatement`.
  - `ReturnStatement`.
  - `BlockStatement`.
- Expressions:
  - Numeric/string literals.
  - Identifier reads (locals, params, function references).
  - `AKM.<api>(...)` calls.
  - Binary operators: `+ - * / % & | ^ << >> == != < <= > >=`.
  - Unary operators: `- ~ !`.

## High-Impact Limitations

These are critical when writing real modules.

### 1) No JS control-flow lowering

`if`, `else`, `for`, `while`, `do`, `switch`, `try/catch` are not lowered by the current parser.

Impact:

- Code may parse, compile, and load.
- Logic may be silently dropped.

### 2) No generic JS function calls

Only `AKM.<api>(...)` call expressions are compiled.

Calling your own helper function from within another function is currently not emitted as a VM call by the parser.

### 3) Assignment expression support is limited

`x = y` as an expression statement is not a supported lowering path.

Prefer initializing locals once and keeping handlers linear.

### 4) Member expressions are limited

- `AKM.<api>` call target is supported.
- Most other property reads are not lowered as expected.

### 5) Imports/modules bundling behavior

`akmcc` compiles one JS input file. Multi-file module code must be flattened to one final `.akm.js` source that respects this subset.

## Practical Authoring Rules

To avoid runtime surprises:

1. Use regular function declarations, not advanced patterns.
2. Keep each command handler linear and side-effect driven.
3. Use `AKM.getArgs()` for shell arguments.
4. Use `AKM.getenv`/`AKM.setenv` for simple state sharing.
5. Avoid dynamic JS features (classes, async/await, proxies, etc.).
6. Put behavior inside functions (`init`, `exit`, command handlers), not top-level statements.

## Safe Pattern

```javascript
function cmdExample(args) {
    const raw = AKM.getArgs();
    const ticks = AKM.getTicks();
    const ticksStr = AKM.itoa(ticks);

    AKM.setenv("EXAMPLE_RAW", raw);
    AKM.print("example: saved input");
    AKM.print(ticksStr);

    AKM.free(ticksStr);
    return 0;
}
```

## Unsafe Pattern (Current Compiler)

```javascript
function helper() {
    AKM.print("helper");
}

function cmdBroken(args) {
    if (AKM.strlen(AKM.getArgs()) > 0) {
        helper();
    }
    return 0;
}
```

Why unsafe right now:

- `if` lowering is not implemented.
- Non-`AKM.*` function call lowering is not implemented.
