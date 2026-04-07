/**
 * Constants for the AKM Compiler
 */

// Capability flags (must match kmodule_api.h)
const CAPABILITIES = {
    NONE:       0x00000000,
    COMMAND:    0x00000001,
    DRIVER:     0x00000002,
    FILESYSTEM: 0x00000004,
    NETWORK:    0x00000008,
    ENVVAR:     0x00000010,
    PROCESS:    0x00000020,
    MEMORY:     0x00000040,
    IRQ:        0x00000080,
    IO_PORT:    0x00000100,
    PCI:        0x00000200,
    TIMER:      0x00000400,
    LOG:        0x00000800,
    SYSINFO:    0x00001000,
    USER:       0x00002000,
    SECURITY:   0x00004000,
    PANIC:      0x00008000,
    DEBUG:      0x00010000,
    IPC:        0x00020000,
    CRYPTO:     0x00040000,
    ACPI:       0x00080000,
    ALL:        0xFFFFFFFF
};

// Capability combinations
CAPABILITIES.BASIC = CAPABILITIES.LOG | CAPABILITIES.MEMORY | CAPABILITIES.SYSINFO;
CAPABILITIES.DEVICE_DRIVER = CAPABILITIES.BASIC | CAPABILITIES.DRIVER | CAPABILITIES.IRQ | CAPABILITIES.IO_PORT | CAPABILITIES.PCI;
CAPABILITIES.NET_DRIVER = CAPABILITIES.DEVICE_DRIVER | CAPABILITIES.NETWORK;
CAPABILITIES.FS_MODULE = CAPABILITIES.BASIC | CAPABILITIES.FILESYSTEM;
CAPABILITIES.SHELL_MODULE = CAPABILITIES.BASIC | CAPABILITIES.COMMAND | CAPABILITIES.ENVVAR;

// API functions and their required capabilities
const API_FUNCTIONS = {
    // Logging
    log:        { capability: CAPABILITIES.LOG, argCount: 2 },
    info:       { capability: CAPABILITIES.LOG, argCount: 1 },
    warn:       { capability: CAPABILITIES.LOG, argCount: 1 },
    error:      { capability: CAPABILITIES.LOG, argCount: 1 },
    debug:      { capability: CAPABILITIES.DEBUG, argCount: 1 },
    hexdump:    { capability: CAPABILITIES.DEBUG, argCount: 2 },

    // Memory
    malloc:     { capability: CAPABILITIES.MEMORY, argCount: 1 },
    calloc:     { capability: CAPABILITIES.MEMORY, argCount: 2 },
    realloc:    { capability: CAPABILITIES.MEMORY, argCount: 2 },
    free:       { capability: CAPABILITIES.MEMORY, argCount: 1 },
    allocPage:  { capability: CAPABILITIES.MEMORY, argCount: 0 },
    freePage:   { capability: CAPABILITIES.MEMORY, argCount: 1 },

    // Commands
    registerCommand:    { capability: CAPABILITIES.COMMAND, argCount: 1 },
    unregisterCommand:  { capability: CAPABILITIES.COMMAND, argCount: 1 },

    // Environment
    getenv:     { capability: CAPABILITIES.ENVVAR, argCount: 1 },
    setenv:     { capability: CAPABILITIES.ENVVAR, argCount: 2 },
    unsetenv:   { capability: CAPABILITIES.ENVVAR, argCount: 1 },

    // Drivers
    registerDriver:     { capability: CAPABILITIES.DRIVER, argCount: 1 },
    unregisterDriver:   { capability: CAPABILITIES.DRIVER, argCount: 1 },

    // Filesystem
    registerFS:     { capability: CAPABILITIES.FILESYSTEM, argCount: 1 },
    unregisterFS:   { capability: CAPABILITIES.FILESYSTEM, argCount: 1 },
    open:           { capability: CAPABILITIES.FILESYSTEM, argCount: 2 },
    close:          { capability: CAPABILITIES.FILESYSTEM, argCount: 1 },
    read:           { capability: CAPABILITIES.FILESYSTEM, argCount: 3 },
    write:          { capability: CAPABILITIES.FILESYSTEM, argCount: 3 },
    seek:           { capability: CAPABILITIES.FILESYSTEM, argCount: 3 },

    // Network
    registerNetif:      { capability: CAPABILITIES.NETWORK, argCount: 2 },
    unregisterNetif:    { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netifReceive:       { capability: CAPABILITIES.NETWORK, argCount: 3 },

    // IRQ
    registerIRQ:    { capability: CAPABILITIES.IRQ, argCount: 3 },
    unregisterIRQ:  { capability: CAPABILITIES.IRQ, argCount: 1 },
    enableIRQ:      { capability: CAPABILITIES.IRQ, argCount: 1 },
    disableIRQ:     { capability: CAPABILITIES.IRQ, argCount: 1 },

    // I/O Ports
    outb:       { capability: CAPABILITIES.IO_PORT, argCount: 2 },
    outw:       { capability: CAPABILITIES.IO_PORT, argCount: 2 },
    outl:       { capability: CAPABILITIES.IO_PORT, argCount: 2 },
    inb:        { capability: CAPABILITIES.IO_PORT, argCount: 1 },
    inw:        { capability: CAPABILITIES.IO_PORT, argCount: 1 },
    inl:        { capability: CAPABILITIES.IO_PORT, argCount: 1 },
    ioWait:     { capability: CAPABILITIES.IO_PORT, argCount: 0 },

    // PCI
    pciFindDevice:  { capability: CAPABILITIES.PCI, argCount: 2 },
    pciFindClass:   { capability: CAPABILITIES.PCI, argCount: 2 },
    pciReadConfig:  { capability: CAPABILITIES.PCI, argCount: 2 },
    pciWriteConfig: { capability: CAPABILITIES.PCI, argCount: 3 },
    pciEnableBusmaster: { capability: CAPABILITIES.PCI, argCount: 1 },

    // Timers
    createTimer:    { capability: CAPABILITIES.TIMER, argCount: 3 },
    startTimer:     { capability: CAPABILITIES.TIMER, argCount: 1 },
    stopTimer:      { capability: CAPABILITIES.TIMER, argCount: 1 },
    destroyTimer:   { capability: CAPABILITIES.TIMER, argCount: 1 },
    getTicks:       { capability: CAPABILITIES.TIMER, argCount: 0 },
    sleep:          { capability: CAPABILITIES.TIMER, argCount: 1 },

    // Process
    spawn:          { capability: CAPABILITIES.PROCESS, argCount: 3 },
    kill:           { capability: CAPABILITIES.PROCESS, argCount: 2 },
    getpid:         { capability: CAPABILITIES.PROCESS, argCount: 0 },
    yield:          { capability: CAPABILITIES.PROCESS, argCount: 0 },

    // System Info
    getSysinfo:     { capability: CAPABILITIES.SYSINFO, argCount: 0 },
    getKernelVersion: { capability: CAPABILITIES.SYSINFO, argCount: 0 },

    // IPC
    ipcSend:        { capability: CAPABILITIES.IPC, argCount: 3 },
    ipcReceive:     { capability: CAPABILITIES.IPC, argCount: 2 },
    ipcCreateChannel:   { capability: CAPABILITIES.IPC, argCount: 1 },
    ipcDestroyChannel:  { capability: CAPABILITIES.IPC, argCount: 1 },

    // Crypto
    sha256:         { capability: CAPABILITIES.CRYPTO, argCount: 2 },
    randomBytes:    { capability: CAPABILITIES.CRYPTO, argCount: 2 },

    // User
    getCurrentUID:  { capability: CAPABILITIES.USER, argCount: 0 },
    getUsername:    { capability: CAPABILITIES.USER, argCount: 1 },
    checkPermission: { capability: CAPABILITIES.USER, argCount: 2 },

    // Command helpers (for bytecode modules)
    getArgs:        { capability: CAPABILITIES.COMMAND, argCount: 0 },
    print:          { capability: CAPABILITIES.LOG, argCount: 1 },

    // String operations (require MEMORY for malloc)
    strcat:         { capability: CAPABILITIES.LOG | CAPABILITIES.MEMORY, argCount: 2 },
    itoa:           { capability: CAPABILITIES.LOG | CAPABILITIES.MEMORY, argCount: 1 },
    strlen:         { capability: CAPABILITIES.LOG, argCount: 1 },

    // Networking stack
    socketCreate:   { capability: CAPABILITIES.NETWORK, argCount: 3 },
    socketBind:     { capability: CAPABILITIES.NETWORK, argCount: 3 },
    socketListen:   { capability: CAPABILITIES.NETWORK, argCount: 2 },
    socketAccept:   { capability: CAPABILITIES.NETWORK, argCount: 1 },
    socketConnect:  { capability: CAPABILITIES.NETWORK, argCount: 3 },
    socketSend:     { capability: CAPABILITIES.NETWORK, argCount: 4 },
    socketRecv:     { capability: CAPABILITIES.NETWORK, argCount: 4 },
    socketClose:    { capability: CAPABILITIES.NETWORK, argCount: 1 },
    dnsResolve:     { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netPoll:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netInterfaceCount: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netInterfaceGet: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netInterfaceGetByIndex: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netInterfaceUp: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netInterfaceDown: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netInterfaceSetIp: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    netPacketAlloc: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netPacketFree:  { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netTransmitPacket: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    netReceivePacket: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    ipToString:     { capability: CAPABILITIES.NETWORK, argCount: 1 },
    stringToIp:     { capability: CAPABILITIES.NETWORK, argCount: 1 },
    ethReceive:     { capability: CAPABILITIES.NETWORK, argCount: 2 },
    ethTransmit:    { capability: CAPABILITIES.NETWORK, argCount: 5 },
    macToString:    { capability: CAPABILITIES.NETWORK, argCount: 2 },
    macCompare:     { capability: CAPABILITIES.NETWORK, argCount: 2 },
    arpInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    arpSendRequest: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    arpSendReply:   { capability: CAPABILITIES.NETWORK, argCount: 3 },
    arpCacheLookup: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    arpCacheAdd:    { capability: CAPABILITIES.NETWORK, argCount: 2 },
    arpCacheClear:  { capability: CAPABILITIES.NETWORK, argCount: 0 },
    arpCacheGetEntries: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    ipv4Init:       { capability: CAPABILITIES.NETWORK, argCount: 0 },
    ipv4Send:       { capability: CAPABILITIES.NETWORK, argCount: 5 },
    ipv4Route:      { capability: CAPABILITIES.NETWORK, argCount: 3 },
    ipv4ProcessPending: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    ipv4ResolveArp: { capability: CAPABILITIES.NETWORK, argCount: 4 },
    icmpInit:       { capability: CAPABILITIES.NETWORK, argCount: 0 },
    icmpSendEchoRequest: { capability: CAPABILITIES.NETWORK, argCount: 5 },
    dnsInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    dnsSetServer:   { capability: CAPABILITIES.NETWORK, argCount: 2 },
    dnsGetServers:  { capability: CAPABILITIES.NETWORK, argCount: 2 },
    dnsSetTimeout:  { capability: CAPABILITIES.NETWORK, argCount: 1 },
    dnsSetRetryCount: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    dnsCacheClear:  { capability: CAPABILITIES.NETWORK, argCount: 0 },
    dnsCacheLookup: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    dnsCacheAdd:    { capability: CAPABILITIES.NETWORK, argCount: 3 },
    dnsCacheGetEntries: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    dhcpInit:       { capability: CAPABILITIES.NETWORK, argCount: 0 },
    dhcpDiscover:   { capability: CAPABILITIES.NETWORK, argCount: 1 },
    dhcpDiscoverTimed: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    dhcpConfigureInterface: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    dhcpGetConfig:  { capability: CAPABILITIES.NETWORK, argCount: 0 },
    socketSendto:   { capability: CAPABILITIES.NETWORK, argCount: 6 },
    socketRecvfrom: { capability: CAPABILITIES.NETWORK, argCount: 6 },
    tcpInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    tcpSocketCreate: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    tcpSocketBind:  { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tcpSocketListen: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    tcpSocketAccept: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    tcpSocketConnect: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tcpSocketSend:  { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tcpSocketRecv:  { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tcpSocketClose: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    tcpSocketConnectBlocking: { capability: CAPABILITIES.NETWORK, argCount: 4 },
    tcpSocketRecvBlocking: { capability: CAPABILITIES.NETWORK, argCount: 4 },
    tcpStateToString: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    udpInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    udpSocketCreate: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    udpSocketBind:  { capability: CAPABILITIES.NETWORK, argCount: 3 },
    udpSocketConnect: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    udpSocketSendto: { capability: CAPABILITIES.NETWORK, argCount: 5 },
    udpSocketRecvfrom: { capability: CAPABILITIES.NETWORK, argCount: 5 },
    udpSocketClose: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    udpSend:        { capability: CAPABILITIES.NETWORK, argCount: 3 },
    httpInit:       { capability: CAPABILITIES.NETWORK, argCount: 0 },
    httpGet:        { capability: CAPABILITIES.NETWORK, argCount: 2 },
    httpPost:       { capability: CAPABILITIES.NETWORK, argCount: 4 },
    httpSend:       { capability: CAPABILITIES.NETWORK, argCount: 2 },
    httpDownload:   { capability: CAPABILITIES.NETWORK, argCount: 2 },
    httpStatusText: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    httpRequestCreate: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    httpRequestFree: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    httpRequestAddHeader: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    httpRequestSetBody: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    httpResponseCreate: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    httpResponseFree: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    httpResponseGetHeader: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    tlsInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    tlsSessionCreate: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    tlsHandshake:   { capability: CAPABILITIES.NETWORK, argCount: 1 },
    tlsSend:        { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tlsRecv:        { capability: CAPABILITIES.NETWORK, argCount: 3 },
    tlsSessionClose: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    tlsSessionFree: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    tlsSetVerify:   { capability: CAPABILITIES.NETWORK, argCount: 2 },
    natInit:        { capability: CAPABILITIES.NETWORK, argCount: 0 },
    natEnable:      { capability: CAPABILITIES.NETWORK, argCount: 1 },
    natDisable:     { capability: CAPABILITIES.NETWORK, argCount: 0 },
    natIsEnabled:   { capability: CAPABILITIES.NETWORK, argCount: 0 },
    natSetInternalInterface: { capability: CAPABILITIES.NETWORK, argCount: 3 },
    natSetExternalInterface: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    natSetExternalIp: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    natProcessOutgoing: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    natProcessIncoming: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    natAddPortForward: { capability: CAPABILITIES.NETWORK, argCount: 5 },
    natRemovePortForward: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    natListPortForwards: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    natGetStats:    { capability: CAPABILITIES.NETWORK, argCount: 1 },
    natGetConfig:   { capability: CAPABILITIES.NETWORK, argCount: 0 },
    natDumpTable:   { capability: CAPABILITIES.NETWORK, argCount: 0 },
    natTimerTick:   { capability: CAPABILITIES.NETWORK, argCount: 0 },
    loopbackInit:   { capability: CAPABILITIES.NETWORK, argCount: 0 },
    loopbackGetInterface: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netconfigInit:  { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netconfigGet:   { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigSet:   { capability: CAPABILITIES.NETWORK, argCount: 2 },
    netconfigSetStatic: { capability: CAPABILITIES.NETWORK, argCount: 5 },
    netconfigSetDhcp: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigApply: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigSave:  { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigLoad:  { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigGetHostname: { capability: CAPABILITIES.NETWORK, argCount: 0 },
    netconfigSetHostname: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    netconfigSetDns: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    netconfigGetDns: { capability: CAPABILITIES.NETWORK, argCount: 2 },
    httpResponseGetStatus: { capability: CAPABILITIES.NETWORK, argCount: 1 },
    httpResponseGetBody: { capability: CAPABILITIES.NETWORK, argCount: 1 }
};

// AKM bytecode opcodes
const OPCODES = {
    // Stack operations
    NOP:        0x00,
    PUSH:       0x01,
    PUSH_STR:   0x02,
    PUSH_ARG:   0x03,
    POP:        0x04,
    DUP:        0x05,
    SWAP:       0x06,

    // Load/Store
    LOAD_LOCAL:     0x10,
    STORE_LOCAL:    0x11,
    LOAD_GLOBAL:    0x12,
    STORE_GLOBAL:   0x13,

    // Arithmetic
    ADD:        0x20,
    SUB:        0x21,
    MUL:        0x22,
    DIV:        0x23,
    MOD:        0x24,
    NEG:        0x25,
    INC:        0x26,
    DEC:        0x27,

    // Bitwise
    AND:        0x30,
    OR:         0x31,
    XOR:        0x32,
    NOT:        0x33,
    SHL:        0x34,
    SHR:        0x35,

    // Comparison
    EQ:         0x40,
    NE:         0x41,
    LT:         0x42,
    LE:         0x43,
    GT:         0x44,
    GE:         0x45,

    // Control flow
    JMP:        0x50,
    JZ:         0x51,
    JNZ:        0x52,
    CALL:       0x53,
    CALL_API:   0x54,
    RET:        0x55,

    // Memory
    LOAD8:      0x60,
    LOAD16:     0x61,
    LOAD32:     0x62,
    STORE8:     0x63,
    STORE16:    0x64,
    STORE32:    0x65,

    // Special
    SYSCALL:    0x70,
    BREAKPOINT: 0x71,
    HALT:       0x7F
};

// AKM file format constants
const AKM_FORMAT = {
    MAGIC_V1: 0x004D4B41,   // "AKM\0"
    MAGIC_V2: 0x324D4B41,   // "AKM2"
    FORMAT_VERSION: 2,
    HEADER_SIZE: 512,

    // Section types
    SECTION_CODE:   1,
    SECTION_DATA:   2,
    SECTION_RODATA: 3,
    SECTION_BSS:    4,
    SECTION_SYMTAB: 5,
    SECTION_STRTAB: 6,
    SECTION_RELTAB: 7,

    // Symbol types
    SYM_NOTYPE: 0,
    SYM_FUNC:   1,
    SYM_DATA:   2,
    SYM_SECTION: 3,

    // Symbol bindings
    BIND_LOCAL:     0,
    BIND_GLOBAL:    1,
    BIND_WEAK:      2,

    // Module flags
    FLAG_DEBUG:     0x0001,
    FLAG_NATIVE:    0x0002,
    FLAG_REQUIRED:  0x0004,
    FLAG_AUTOLOAD:  0x0008,
    FLAG_HOTPLUG:   0x0010
};

// License strings
const LICENSES = {
    PROPRIETARY: 'Proprietary',
    GPL: 'GPL',
    BSD: 'BSD',
    MIT: 'MIT',
    CCBYNC: 'CC-BY-NC-4.0',
    DUAL: 'Dual BSD/GPL'
};

module.exports = {
    CAPABILITIES,
    API_FUNCTIONS,
    OPCODES,
    AKM_FORMAT,
    LICENSES
};
