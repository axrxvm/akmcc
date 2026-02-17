AKM.module({
    name: "memtest",
    version: "1.0.0",
    description: "Simple memory API smoke test",
    author: "aOS Developer",
    license: "MIT"
});

function cmdMemtest(args) {
    const ptr = AKM.malloc(1024);
    AKM.free(ptr);
    AKM.info("memtest: allocated and freed 1024 bytes");
    return 0;
}

AKM.command({
    name: "memtest",
    syntax: "memtest",
    description: "Run memory allocator smoke test",
    category: "Test"
}, cmdMemtest);

function init(ctx) {
    AKM.info("memtest: module loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("memtest: module unloaded");
}

export { init, exit };
