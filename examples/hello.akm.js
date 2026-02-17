AKM.module({
    name: "hello",
    version: "1.0.0",
    description: "Simple hello-world kernel module",
    author: "aOS Developer",
    license: "MIT"
});

function init(ctx) {
    AKM.info("hello: module initialized");
    AKM.info("hello: greetings from AKM bytecode");
    return 0;
}

function exit(ctx) {
    AKM.info("hello: module unloaded");
}

export { init, exit };
