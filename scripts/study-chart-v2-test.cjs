// Run against a local Next server (after npm run build), or serve public/ after
// node scripts/prepare-qimen-wasm.cjs. Uses the real pinned browser-local engine.
// QIMING_CHART_BASE=http://127.0.0.1:3000 node scripts/study-chart-v2-test.cjs
const { chromium }=require(process.env.QIMING_PLAYWRIGHT_PATH||"playwright");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const base=process.env.QIMING_CHART_BASE||"http://127.0.0.1:3000";
const order=[4,9,2,3,5,7,8,1,6];
const stems=Object.fromEntries("jia yi bing ding wu ji geng xin ren gui".split(" ").map((x,i)=>[x,"甲乙丙丁戊己庚辛壬癸"[i]]));
const stars=Object.fromEntries("tian_peng tian_rui tian_chong tian_fu tian_qin tian_xin tian_zhu tian_ren tian_ying".split(" ").map((x,i)=>[x,["天蓬","天芮","天冲","天辅","天禽","天心","天柱","天任","天英"][i]]));
const doors=Object.fromEntries("xiu si shang du kai jing sheng scene".split(" ").map((x,i)=>[x,["休门","死门","伤门","杜门","开门","惊门","生门","景门"][i]]));
const gods=Object.fromEntries("zhi_fu teng_she tai_yin liu_he bai_hu xuan_wu jiu_di jiu_tian".split(" ").map((x,i)=>[x,["值符","螣蛇","太阴","六合","白虎","玄武","九地","九天"][i]]));
const reference={4:["螣蛇","天英","丙","惊门","辛"],9:["值符","禽芮","癸","开门","丙"],2:["九天","天柱","戊","休门","癸"],3:["太阴","天辅","辛","死门","壬"],5:["","","","","庚"],7:["九地","天心","己","生门","戊"],8:["六合","天冲","壬","景门","乙"],1:["白虎","天任","乙","杜门","丁"],6:["玄武","天蓬","丁","伤门","己"]};
const selectors=["[data-god-label]","[data-star-label]","[data-plate=heaven]","[data-door-label]","[data-plate=earth]","[data-plate=heaven-host]","[data-plate=earth-host]","[data-plate=hidden]"];
async function readCell(page,n){
 return page.locator('[data-auto-palace="'+n+'"]').evaluate((cell,selectors)=>selectors.map(selector=>{const node=cell.querySelector(selector).cloneNode(true);node.querySelectorAll(".chart-badge").forEach(x=>x.remove());return node.textContent.trim()}),selectors);
}
async function open(page,date,time,boundary="zi_start",extra=""){
 await page.goto(base+"/study-auto.html?date="+date+"&time="+time+"&boundary="+boundary+extra);
 await page.locator("[data-auto-palace]").first().waitFor();
 assert.deepEqual(await page.locator("[data-auto-palace]").evaluateAll(xs=>xs.map(x=>Number(x.dataset.autoPalace))),order);
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.QIMING_CHROMIUM_PATH?{executablePath:process.env.QIMING_CHROMIUM_PATH}:{}),args:["--no-sandbox"]});
 try{
  for(const [width,height] of [[320,800],[390,844],[768,1024],[1024,768]]){
   const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on("pageerror",e=>errors.push(String(e)));
   try{
    await open(page,"2026-12-07","19:52");
    const logo=page.locator(".chart-brand img");
    assert.equal(await logo.getAttribute("src"),"/qiming-chart-logo-20261228.webp");
    await page.waitForFunction(()=>{const img=document.querySelector(".chart-brand img");return img?.complete&&img.naturalWidth===1254&&img.naturalHeight===1254});
    for(const n of order)assert.deepEqual((await readCell(page,n)).slice(0,5),reference[n],"reference palace "+n);
    assert.equal((await readCell(page,9))[5],"庚");
    assert.equal((await readCell(page,2))[6],"庚");
    assert.equal(await page.locator('[data-auto-palace="9"] .chief-mark').count(),1);
    assert.equal(await page.locator('[data-auto-palace="3"] .envoy-mark').count(),1);
    await page.locator("#chart-day-horse").check();
    assert.equal(await page.locator('[data-auto-palace="4"] .day-horse').count(),1);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.deepEqual(await page.locator(".chart-cell").evaluateAll(xs=>xs.flatMap(x=>[...x.querySelectorAll(".chart-heading,.chart-row")].filter(y=>y.scrollWidth>y.clientWidth+1).map(y=>x.dataset.autoPalace))),[]);
    await page.locator("#auto-mask").click();
    assert.equal((await readCell(page,1))[2],"？");
    await page.locator('[data-mask-layer="stars"]').check();
    assert.equal((await readCell(page,9))[1],"？");
    await page.locator('[data-auto-palace="9"]').click();
    assert.equal((await readCell(page,9))[1],"禽芮");
    assert.equal((await readCell(page,1))[2],"？");
    await page.locator("#chart-reset").click();assert.equal((await readCell(page,9))[1],"？");
    await page.locator("#chart-reveal").click();assert.equal((await readCell(page,1))[2],"乙");
    await page.locator("#auto-mask").click();
    await page.locator('[data-auto-palace="1"]').click();assert.match(await page.locator("#auto-detail").innerText(),/坎一/);
    await page.locator("#chart-close-detail").click();
    assert.equal(await page.locator("#auto-detail").count(),0);
    assert.deepEqual(errors,[]);
    console.log("PASS reference + interaction + layout",width,height);
   }finally{await page.close()}
  }
  // Validate display mapping against raw pinned WASM results over both seasonal
  // regimes, a term crossing, adjacent double-hours and both day boundaries.
  const wasm=await import("../public/vendor/qimen-0.2.1/qimen_wasm.js");
  await wasm.default({module_or_path:fs.readFileSync("public/vendor/qimen-0.2.1/qimen_wasm_bg.wasm")});
  for(const [date,time,boundary] of [["2026-12-07","19:52","zi_start"],["2026-12-07","21:40","zi_start"],["2026-12-22","04:49","zi_start"],["2026-12-22","04:51","zi_start"],["2026-12-28","23:01","zi_start"],["2026-12-28","23:01","midnight"],["2027-06-21","12:30","zi_start"]]){
   const [year,month,day]=date.split("-").map(Number),[hour,minute]=time.split(":").map(Number);
   const raw=wasm.calculate({year,month,day,hour,minute,second:0,utc_offset_minutes:480,day_boundary:boundary,extensions:{hidden_stems:"duty_door_hour_stem_with_center_fallback",day_horse:"day_branch_three_harmony"}});
   const page=await browser.newPage({viewport:{width:390,height:844}});
   try{
    await open(page,date,time,boundary);
    for(const n of order){
     const p=raw.palaces.find(x=>x.number===n),hidden=raw.extensions.hidden_stems.palaces.find(x=>x.palace===n);
     const expected=[gods[p.deity]||"",p.stars.includes("tian_qin")?"禽芮":p.stars.map(x=>stars[x]).join("、"),stems[p.heaven_stems.find(x=>!x.is_center_hosted)?.stem]||"",doors[p.door]||"",stems[p.earth_stem]||"",stems[p.heaven_stems.find(x=>x.is_center_hosted)?.stem]||"",stems[p.hosted_earth_stem]||"",stems[hidden.stem]||""];
     assert.deepEqual(await readCell(page,n),expected,date+" "+time+" palace "+n);
    }
    console.log("PASS raw WASM mapping",date,time,boundary);
   }finally{await page.close()}
  }
  const en=await browser.newPage({viewport:{width:390,height:844}});
  try{await open(en,"2026-12-07","19:52","zi_start","&lang=en");assert.match(await en.locator("#auto-mask").innerText(),/Browse/);assert.equal((await readCell(en,9))[1],"禽芮");assert.ok(await en.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));console.log("PASS English mode");}finally{await en.close()}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
