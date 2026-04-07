AKM.module({
    name: "http_request",
    version: "1.0.0",
    description: "HTTP request demo module",
    author: "axrxvm",
    license: "MIT"
});

function cmdHttpGet(args) {
    const url = AKM.getArgs();
    const resp = AKM.httpResponseCreate();

    AKM.print("http-request: requesting URL");
    AKM.print(url);

    const rc = AKM.httpGet(url, resp);
    const status = AKM.httpResponseGetStatus(resp);
    const statusText = AKM.httpStatusText(status);
    const body = AKM.httpResponseGetBody(resp);
    const rcStr = AKM.itoa(rc);
    const statusStr = AKM.itoa(status);

    AKM.print("http-request: httpGet return code");
    AKM.print(rcStr);
    AKM.print("http-request: status code");
    AKM.print(statusStr);
    AKM.print("http-request: status text");
    AKM.print(statusText);
    AKM.print("http-request: response body");
    AKM.print(body);

    AKM.free(rcStr);
    AKM.free(statusStr);
    AKM.httpResponseFree(resp);
    return rc;
}

AKM.command({
    name: "http-get",
    syntax: "http-get <url>",
    description: "Send HTTP GET request and print status/body",
    category: "Network"
}, cmdHttpGet);

function init(ctx) {
    AKM.info("http-request: module loaded");
    return 0;
}

function exit(ctx) {
    AKM.info("http-request: module unloaded");
}

export { init, exit };