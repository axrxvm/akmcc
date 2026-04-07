# AKM JavaScript API Reference

This reflects current API names in `@akmcc/src/constants.js` and VM dispatch in `@aos-source/src/kernel/akm_vm.c`.

## Capability Constants

Use these names with `-c/--caps` (CLI) or as numeric literals in module metadata:

- `COMMAND` `0x00000001`
- `DRIVER` `0x00000002`
- `FILESYSTEM` `0x00000004`
- `NETWORK` `0x00000008`
- `ENVVAR` `0x00000010`
- `PROCESS` `0x00000020`
- `MEMORY` `0x00000040`
- `IRQ` `0x00000080`
- `IO_PORT` `0x00000100`
- `PCI` `0x00000200`
- `TIMER` `0x00000400`
- `LOG` `0x00000800`
- `SYSINFO` `0x00001000`
- `USER` `0x00002000`
- `SECURITY` `0x00004000`
- `PANIC` `0x00008000`
- `DEBUG` `0x00010000`
- `IPC` `0x00020000`
- `CRYPTO` `0x00040000`
- `ACPI` `0x00080000`

## Logging

- `AKM.log(level, message)`
- `AKM.info(message)`
- `AKM.warn(message)`
- `AKM.error(message)`
- `AKM.debug(message)`
- `AKM.hexdump(dataPtrOrStringPtr, length)`

## Memory

- `AKM.malloc(size)` -> pointer or `0`
- `AKM.calloc(count, size)` -> pointer or `0`
- `AKM.realloc(ptr, newSize)` -> pointer or `0`
- `AKM.free(ptr)`
- `AKM.allocPage()` -> page pointer or `0`
- `AKM.freePage(pagePtr)`

## Command APIs

- `AKM.registerCommand(name, syntax, desc, category, handlerPtr)`
- `AKM.unregisterCommand(name)`

Notes:

- Usually you should use declarative `AKM.command({...}, handlerFn)` at top-level.
- Compiler injects registrations into `init()` automatically.

## Environment

- `AKM.getenv(name)` -> string pointer or `0`
- `AKM.setenv(name, value)` -> status code
- `AKM.unsetenv(name)` -> status code

## Driver / Filesystem Registration APIs

- `AKM.registerDriver(name, type, vendorId, deviceId)`
- `AKM.unregisterDriver(name)`
- `AKM.registerFS(name)`
- `AKM.unregisterFS(name)`

Runtime note:

- These are currently VM registry bookkeeping operations.
- They do not fully bind real kernel driver/filesystem implementations by themselves.
- Use primitive arguments for `registerDriver` currently; object-style wrappers are not guaranteed by the JS subset.

## File I/O

- `AKM.open(path, flags)` -> fd / negative error
- `AKM.close(fd)` -> status
- `AKM.read(fd, bufPtr, size)` -> bytes / negative error
- `AKM.write(fd, bufPtr, size)` -> bytes / negative error
- `AKM.seek(fd, offset, whence)` -> new pos / negative error

## Network

- `AKM.registerNetif(name, ops)` -> interface handle/index
- `AKM.unregisterNetif(iface)`
- `AKM.netifReceive(iface, packetPtr, length)` -> status
- `AKM.socketCreate(domain, type, protocol)` -> socket fd / negative error
- `AKM.socketBind(sockfd, ip, port)` -> status
- `AKM.socketListen(sockfd, backlog)` -> status
- `AKM.socketAccept(sockfd)` -> accepted socket fd / negative error
- `AKM.socketConnect(sockfd, ip, port)` -> status
- `AKM.socketSend(sockfd, dataPtr, len, flags)` -> bytes / negative error
- `AKM.socketRecv(sockfd, bufPtr, len, flags)` -> bytes / negative error
- `AKM.socketClose(sockfd)` -> status
- `AKM.dnsResolve(hostname)` -> IPv4 address (`uint32`) or negative error
- `AKM.netPoll()` -> runs one cooperative network poll pass

Socket constants are available under `AKM.NET`:

- `AKM.NET.AF_INET`
- `AKM.NET.SOCK_STREAM`
- `AKM.NET.SOCK_DGRAM`
- `AKM.NET.SOCK_RAW`

Runtime note:

- `registerNetif`/`unregisterNetif` are registry-level handles.
- `netifReceive` is wired and dispatches packet processing via kernel net stack for registered interface name.

## IRQ

- `AKM.registerIRQ(irq, handlerPtr, dataPtr)`
- `AKM.unregisterIRQ(irq)`
- `AKM.enableIRQ(irq)`
- `AKM.disableIRQ(irq)`

## I/O Ports

- `AKM.outb(port, val)`
- `AKM.outw(port, val)`
- `AKM.outl(port, val)`
- `AKM.inb(port)`
- `AKM.inw(port)`
- `AKM.inl(port)`
- `AKM.ioWait()`

## PCI

- `AKM.pciFindDevice(vendorId, deviceId)` -> `kmod_pci_device_t*` pointer
- `AKM.pciFindClass(classCode, subclass)` -> `kmod_pci_device_t*` pointer
- `AKM.pciReadConfig(devPtr, offset)` -> `uint32`
- `AKM.pciWriteConfig(devPtr, offset, value)`
- `AKM.pciEnableBusmaster(devPtr)`

## Timers

- `AKM.createTimer(intervalMs, callbackPtr, dataPtr)` -> timer id / negative error
- `AKM.startTimer(timerId)`
- `AKM.stopTimer(timerId)`
- `AKM.destroyTimer(timerId)`
- `AKM.getTicks()` -> tick count
- `AKM.sleep(ms)`

Runtime note:

- Module timers are now serviced from scheduler tick and invoke callback pointers.

## Process

- `AKM.spawn(name, entryPtr, priority)` -> pid / negative error
- `AKM.kill(pid, signal)` -> status
- `AKM.getpid()` -> pid
- `AKM.yield()`

## System Info

- `AKM.getSysinfo()` -> pointer to `kmod_sysinfo_t`
- `AKM.getKernelVersion()` -> packed kernel version number

Runtime note:

- In current JS subset, struct field dereference ergonomics are limited; treat pointer-return APIs as low-level.

## IPC

- `AKM.ipcSend(fdOrChannel, dataPtr, size)`
- `AKM.ipcReceive(fdOrChannel, bufPtr, size)`
- `AKM.ipcCreateChannel(nameOrFlags)`
- `AKM.ipcDestroyChannel(channel)`

## Crypto

- `AKM.sha256(dataPtr, len, outHashPtr)`
- `AKM.randomBytes(bufPtr, len)`

## User / Permission

- `AKM.getCurrentUID()` -> current UID
- `AKM.getUsername(uid)` -> username string pointer or `0`
- `AKM.checkPermission(resourcePath, checkType)` -> permission status

`checkType` values match `access_check_t`:

- `0` = view
- `1` = modify
- `2` = run
- `3` = delete
- `4` = own

## Command Helper APIs

- `AKM.getArgs()` -> current command raw args string pointer
- `AKM.print(message)` -> print string
- `AKM.strcat(a, b)` -> newly allocated string pointer (free it)
- `AKM.itoa(value)` -> newly allocated string pointer (free it)
- `AKM.strlen(str)` -> length

## Pointer/String Rules

In VM dispatch, many string-accepting APIs pass arguments through `akm_vm_get_string`.

That function accepts either:

1. String-table offsets from compiled literals.
2. Direct string pointers returned by other APIs.

For dynamically allocated strings (`itoa`, `strcat`), call `AKM.free(...)` when done.
