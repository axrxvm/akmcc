AKM.module({
    name: "timertest",
    version: "1.0.0",
    description: "Timer API smoke test",
    author: "aOS Developer",
    license: "MIT"
});

function timerCallback(data) {
    AKM.info("timertest: callback fired");
}

function cmdTimerTest(args) {
    const timerId = AKM.createTimer(1000, timerCallback, 0);
    AKM.startTimer(timerId);
    AKM.stopTimer(timerId);
    AKM.destroyTimer(timerId);
    AKM.info("timertest: created/started/stopped/destroyed timer");
    return 0;
}

AKM.command({
    name: "timertest",
    syntax: "timertest",
    description: "Run timer API smoke test",
    category: "Test"
}, cmdTimerTest);

function init(ctx) {
    AKM.info("timertest: module loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("timertest: module unloaded");
}

export { init, exit };
