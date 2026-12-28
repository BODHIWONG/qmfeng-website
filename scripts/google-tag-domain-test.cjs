const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const layout = fs.readFileSync("app/layout.tsx", "utf8");
const source = layout.match(/const googleTagInit = `([\s\S]+?)`;/)?.[1];
assert.ok(source, "Google tag bootstrap is present");
function run(hostname, protocol = "https:") {
  const appended = [];
  const window = { location: { hostname, protocol } };
  const document = {
    createElement: tag => ({ tag }),
    head: { appendChild: script => appended.push(script) },
  };
  vm.runInNewContext(source, { window, document });
  return { window, appended };
}
for (const host of ["www.qmfeng.com", "qmfeng.com"]) {
  const { window, appended } = run(host);
  const configs = Array.from(window.dataLayer, x => Array.from(x))
    .filter(x => x[0] === "config").map(x => x[1]);
  assert.deepEqual(configs, ["AW-17926881970", "G-D2Y8103TK2"]);
  assert.equal(appended.length, 1);
  assert.equal(appended[0].src, "https://www.googletagmanager.com/gtag/js?id=AW-17926881970");
}
for (const host of ["qmfeng-website-preview.vercel.app", "qmfeng-website.vercel.app", "localhost", "127.0.0.1", "test.qmfeng.com", "www.qmfeng.com.example.org"]) {
  const { window, appended } = run(host);
  assert.equal(window.gtag, undefined, host);
  assert.equal(window.dataLayer, undefined, host);
  assert.equal(appended.length, 0, host);
}
assert.equal(run("www.qmfeng.com", "http:").appended.length, 0);
console.log("PASS Google tag: two HTTPS production hosts only; preview and local hosts send no Google events.");
