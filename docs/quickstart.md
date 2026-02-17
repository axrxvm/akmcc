# Quickstart

## 1. Prerequisites

- aOS source tree checked out.
- Node.js available.
- `akmcc` dependencies installed.

```bash
cd akmcc
npm install
```

## 2. Create A Module

Create `hello.akm.js`:

```javascript
AKM.module({
    name: "hello",
    version: "1.0.0",
    description: "Minimal module",
    author: "Your Name",
    license: "MIT"
});

function cmdHello(args) {
    AKM.print("hello: command reached");
    return 0;
}

AKM.command({
    name: "hello",
    syntax: "hello",
    description: "Print hello",
    category: "Demo"
}, cmdHello);

function init(ctx) {
    AKM.info("hello: loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("hello: unloaded");
}

export { init, exit };
```

## 3. Compile

```bash
node akmcc/bin/akmcc.js hello.akm.js -o hello.akm -v
```

## 4. Load In aOS

```text
modload /path/to/hello.akm
hello
```

## 5. Unload

```text
modunload hello
```

## 6. Fast Validation Loop

```bash
# 1) Syntax + parser validation only
node akmcc/bin/akmcc.js hello.akm.js --dry-run

# 2) Build release artifact
node akmcc/bin/akmcc.js hello.akm.js -O -o hello.akm

# 3) Inspect binary header
node akmcc/bin/akmcc.js hello.akm --info
```

## 7. Capability Strategy

Default behavior:

- `akmcc` infers capabilities from used `AKM.*` APIs.
- `AKM.command(...)` implies `COMMAND` capability.
- Logging capability is always included.

Optional override:

```bash
node akmcc/bin/akmcc.js hello.akm.js -c COMMAND,LOG,SYSINFO
# or
node akmcc/bin/akmcc.js hello.akm.js -c 0x00001801
```

If `-c/--caps` is passed, it overrides module-declared capabilities.
