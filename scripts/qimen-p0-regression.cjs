// Independent hand-derived regression fixture; do not regenerate from the engine.
// Run after scripts/prepare-qimen-wasm.cjs with Node 22+.
// This is a candidate fixture pending instructor sign-off, not full certification.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const fixture = {
  input: {year:2026,month:12,day:9,hour:16,minute:0,second:0,utc_offset_minutes:480,day_boundary:"zi_start",extensions:{hidden_stems:"duty_door_hour_stem_with_center_fallback",day_horse:"day_branch_three_harmony"}},
  // Opposite-palace rotation of the eight outer palaces; center stem follows Tian Rui.
  palaces: {
    1:["ding",["bing"],["tian_ying"],"sheng","jiu_di"],
    2:["gui",["yi"],["tian_ren"],"jing","teng_she"],
    3:["ren",["wu"],["tian_zhu"],"du","bai_hu"],
    4:["xin",["ji"],["tian_xin"],"scene","liu_he"],
    6:["ji",["xin"],["tian_fu"],"xiu","jiu_tian"],
    7:["wu",["ren"],["tian_chong"],"kai","zhi_fu"],
    8:["yi",["gui","geng"],["tian_rui","tian_qin"],"shang","xuan_wu"],
    9:["bing",["ding"],["tian_peng"],"si","tai_yin"]
  }
};
function check(chart) {
  assert.equal(chart.method,"shi_jia_chai_bu_zhuan_pan");
  assert.equal(chart.dun,"yin"); assert.equal(chart.ju,7); assert.equal(chart.yuan,"middle");
  assert.equal(chart.xun.hidden_stem,"ren");
  assert.deepEqual([chart.leaders.star,chart.leaders.star_palace,chart.leaders.door,chart.leaders.door_palace],["tian_chong",7,"shang",8]);
  assert.equal(chart.palaces.length,9);
  assert.equal(new Set(chart.palaces.map(p=>p.number)).size,9);
  const actual = new Map(chart.palaces.map(p=>[p.number,p]));
  assert.equal(actual.get(5).earth_stem,"geng");
  assert.equal(actual.get(2).hosted_earth_stem,"geng");
  const sorted = a=>[...a].sort();
  for (const [number,[earth,heaven,stars,door,god]] of Object.entries(fixture.palaces)) {
    const p=actual.get(Number(number)), label="palace "+number;
    assert.equal(p.earth_stem,earth,label+" earth");
    assert.deepEqual(sorted(p.heaven_stems.map(x=>x.stem)),sorted(heaven),label+" heaven");
    assert.deepEqual(sorted(p.stars),sorted(stars),label+" stars");
    assert.equal(p.door,door,label+" door");
    assert.equal(p.deity,god,label+" deity");
  }
  assert.deepEqual(sorted(chart.xun.void_branches),["mao","yin"]);
  assert.equal(chart.horse.branch,"yin");
}
async function main(){
  const folder=path.resolve(__dirname,"../public/vendor/qimen-0.2.1");
  const engine=await import(pathToFileURL(path.join(folder,"qimen_wasm.js")).href);
  const bytes=fs.readFileSync(path.join(folder,"qimen_wasm_bg.wasm"));
  await engine.default({module_or_path:bytes});
  check(engine.calculate(fixture.input));
  console.log("Candidate regression fixture passed: 2026-12-09 16:00 UTC+08; not full certification.");
}
main().catch(e=>{console.error(e);process.exitCode=1});
