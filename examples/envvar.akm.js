AKM.module({
    name: "envvar_demo",
    version: "1.0.0",
    description: "Environment variable API smoke test",
    author: "aOS Developer",
    license: "MIT"
});

function cmdSetenv(args) {
    AKM.setenv("AKM_EXAMPLE", "enabled");
    AKM.info("envvar_demo: set AKM_EXAMPLE=enabled");
    return 0;
}

function cmdGetenv(args) {
    const value = AKM.getenv("AKM_EXAMPLE");
    AKM.info("envvar_demo: queried AKM_EXAMPLE");
    AKM.print(value);
    return 0;
}

function cmdUnsetenv(args) {
    AKM.unsetenv("AKM_EXAMPLE");
    AKM.info("envvar_demo: unset AKM_EXAMPLE");
    return 0;
}

AKM.command({
    name: "envset",
    syntax: "envset",
    description: "Set AKM_EXAMPLE",
    category: "Environment"
}, cmdSetenv);

AKM.command({
    name: "envget",
    syntax: "envget",
    description: "Get AKM_EXAMPLE",
    category: "Environment"
}, cmdGetenv);

AKM.command({
    name: "envunset",
    syntax: "envunset",
    description: "Unset AKM_EXAMPLE",
    category: "Environment"
}, cmdUnsetenv);

function init(ctx) {
    AKM.info("envvar_demo: module loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("envvar_demo: module unloaded");
}

export { init, exit };
