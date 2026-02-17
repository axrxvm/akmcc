AKM.module({
    name: "sysinfo",
    version: "1.0.0",
    description: "System info API smoke test",
    author: "aOS Developer",
    license: "MIT"
});

function cmdSysinfo(args) {
    const kernelVersion = AKM.getKernelVersion();
    const ticks = AKM.getTicks();
    const info = AKM.getSysinfo();

    AKM.print("sysinfo: kernelVersion ptr/value = ");
    AKM.print(AKM.itoa(kernelVersion));
    AKM.print("sysinfo: tick counter = ");
    AKM.print(AKM.itoa(ticks));
    AKM.print("sysinfo: sysinfo struct pointer = ");
    AKM.print(AKM.itoa(info));
    return 0;
}

AKM.command({
    name: "sysinfo",
    syntax: "sysinfo",
    description: "Run system info API calls",
    category: "System"
}, cmdSysinfo);

function init(ctx) {
    AKM.info("sysinfo: module loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("sysinfo: module unloaded");
}

export { init, exit };
