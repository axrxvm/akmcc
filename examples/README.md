# AKMCC Examples

These examples are validated against the current aOS AKM v2 bytecode VM and are intentionally written using the compiler's supported feature set.

## Build All Examples

```bash
for f in akmcc/examples/*.akm.js; do
  node akmcc/bin/akmcc.js "$f"
done
```

## Modules

- `hello.akm.js`
  - Module lifecycle logging.
- `command.akm.js`
  - Registers useful session note commands: `note-save`, `note-show`, `note-clear`.
- `memory.akm.js`
  - Memory API smoke test via `memtest`.
- `envvar.akm.js`
  - Environment variable API smoke test via `envset`, `envget`, `envunset`.
- `sysinfo.akm.js`
  - Kernel version/ticks/sysinfo API smoke test via `sysinfo`.
- `timer.akm.js`
  - Timer API smoke test via `timertest`.
- `http-request.akm.js`
  - HTTP GET demo via `http-get <url>`; prints return code, HTTP status, and body.

## Load/Run In aOS

```text
modload /path/to/<module>.akm
```

Then execute the command listed above for that module (if it registers one).
