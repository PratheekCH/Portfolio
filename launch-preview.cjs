const { spawn } = require("node:child_process");
const net = require("node:net");
function start(port) {
  const probe = net.createServer();
  probe.once("error", error => {
    if (error.code === "EADDRINUSE" && port < 3099) start(port + 1);
    else throw error;
  });
  probe.listen(port, "127.0.0.1", () => probe.close(() => {
    const url = "http://127.0.0.1:" + port + "/";
    const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--webpack", "--hostname", "127.0.0.1", "--port", String(port)], {stdio:"inherit"});
    child.on("exit", code => process.exit(code ?? 0));
    const check = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) { console.error("The page returned HTTP", response.status, "at", url); return; }
        await response.text();
        console.log("Portfolio ready at", url);
        spawn("rundll32.exe", ["url.dll,FileProtocolHandler", url], {windowsHide:true,stdio:"ignore"}).on("error",()=>console.log("Open the address above in your browser."));
      } catch { setTimeout(check, 700); }
    };
    check();
  }));
}
start(3001);
