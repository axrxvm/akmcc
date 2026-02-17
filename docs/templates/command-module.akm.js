AKM.module({
    name: "template_module",
    version: "1.0.0",
    description: "Template AKM command module",
    author: "Your Name",
    license: "MIT"
});

function cmdTemplate(args) {
    const rawArgs = AKM.getArgs();
    const ticks = AKM.getTicks();
    const ticksStr = AKM.itoa(ticks);

    AKM.print("template_module: args");
    AKM.print(rawArgs);
    AKM.print("template_module: ticks");
    AKM.print(ticksStr);

    AKM.free(ticksStr);
    return 0;
}

AKM.command({
    name: "template-cmd",
    syntax: "template-cmd <text>",
    description: "Template command",
    category: "Template"
}, cmdTemplate);

function init(ctx) {
    AKM.info("template_module: loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("template_module: unloaded");
}

export { init, exit };
