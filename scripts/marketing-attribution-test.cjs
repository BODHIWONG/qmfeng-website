const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = (() => { try { return require("typescript"); } catch { return null; } })();
function load(p, globals) {
  const src=fs.readFileSync(p,"utf8").replace(/^import .*;\s*$/gm,"").replace(/export function /g,"function ");
  const js=ts ? ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText : require("node:module").stripTypeScriptTypes(src,{mode:"transform"});
  return vm.createContext({...globals,URL,URLSearchParams,Date,console, Object,JSON,Math});
}
function run(p, globals, suffix) {
  const ctx=load(p,globals);
  const src=fs.readFileSync(p,"utf8").replace(/^import .*;\s*$/gm,"").replace(/export function /g,"function ");
  const js=ts ? ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText : require("node:module").stripTypeScriptTypes(src,{mode:"transform"});
  vm.runInContext(js+"\n"+suffix,ctx);return ctx;
}
const link=run("lib/campaign-landing.ts",{NextResponse:{redirect:(url,status)=>({url,status,headers:new Map()})}},"this.fn=campaignLanding;");
const url=new URL("https://www.qmfeng.com/qiye?lang=en&src=fb&gclid=a%2Bb&custom=1&custom=2&gad_source=1");
url.clone=()=>new URL(url);
const res=link.fn({nextUrl:url},"commercial-feng-shui");
assert.equal(res.status,307);assert.equal(res.url.pathname,"/en/commercial-feng-shui");assert.equal(res.url.searchParams.get("gclid"),"a+b");assert.deepEqual(res.url.searchParams.getAll("custom"),["1","2"]);assert.equal(res.url.searchParams.get("gad_source"),"1");assert.equal(res.url.searchParams.get("utm_source"),"fb");
const values=new Map();const storage={getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
const w={location:new URL("https://www.qmfeng.com/en/commercial-feng-shui?gclid=first&utm_medium=cpc&utm_source=google")};
const attr=run("lib/consultation/attribution.ts",{window:w,sessionStorage:storage,document:{referrer:""}}, "this.capture=captureCampaignAttribution;this.collect=collectBrowserAttribution;");
assert.equal(attr.capture().gclid,"first");
w.location=new URL("https://www.qmfeng.com/appointment");
assert.equal(attr.collect().gclid,"first");assert.equal(attr.collect().utmMedium,"cpc");
w.location=new URL("https://www.qmfeng.com/en?utm_source=facebook");
assert.equal(attr.capture().gclid,undefined);
w.location=new URL("https://www.qmfeng.com/appointment");
assert.equal(attr.collect().utmSource,"facebook");assert.equal(attr.collect().gclid,"");
for(const [k,v] of values){const old=JSON.parse(v);old.at=Date.now()-31*60*1000;values.set(k,JSON.stringify(old));}
assert.equal(attr.collect().utmSource,"");
console.log("PASS marketing attribution: full query passthrough, duplicate parameters, cross-page capture, new campaign replaces old, 30-minute expiry.");
