// Build-only isolated dependency install. No remote runtime scripts or fallback to guessed charts.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os"),cp=require("node:child_process");
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"qiming-wasm-"));const target=path.resolve("public/vendor/qimen-0.2.1");
try{cp.execFileSync("npm",["install","--prefix",dir,"--no-audit","--no-fund","--ignore-scripts","--save-exact","@spensercai/qimen-wasm@0.2.1","lunar-javascript@1.7.8"],{stdio:"inherit"});
const lunarSrc=path.join(dir,"node_modules/lunar-javascript");
const lunarTarget=path.resolve("public/vendor/lunar-1.7.8");
fs.mkdirSync(lunarTarget,{recursive:true});
for(const name of ["lunar.js","LICENSE"])fs.copyFileSync(path.join(lunarSrc,name),path.join(lunarTarget,name));
const src=path.join(dir,"node_modules/@spensercai/qimen-wasm");const metadata=JSON.parse(fs.readFileSync(path.join(src,"package.json"),"utf8"));if(metadata.version!=="0.2.1")throw Error("Unexpected version");
fs.mkdirSync(target,{recursive:true});for(const name of ["qimen_wasm.js","qimen_wasm_bg.wasm","LICENSE"]){fs.copyFileSync(path.join(src,name),path.join(target,name))}
fs.copyFileSync(path.join(dir,"package-lock.json"),path.join(target,"upstream-lock.json"));console.log("Pinned qimen-wasm 0.2.1 assets ready");
}finally{fs.rmSync(dir,{recursive:true,force:true})}
