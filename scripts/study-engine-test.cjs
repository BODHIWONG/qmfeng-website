const assert=require("node:assert/strict"),q=require("../public/study-engine.js");
const r=q.calculate({"year":"丙午","month":"庚子","day":"庚申","hour":"辛巳","term":"大雪"});
assert.equal(r.fu,"己未");assert.equal(r.yuanName,"下元");assert.equal(r.ju,1);assert.equal(r.yang,false);
assert.equal(r.chiefStar,"天英");assert.equal(r.target,7);assert.equal(r.chiefDoor,"景门");assert.equal(r.doorTarget,2);assert.equal(r.hr.head,"甲戌");assert.deepEqual(r.hr.void,["申","酉"]);assert.deepEqual(r.dr.void,["子","丑"]);assert.equal(r.horse,"亥");
const expected={1:["九地","开门","天柱","辛","戊"],2:["螣蛇","景门","天辅","丁","乙"],3:["白虎","生门","天蓬","戊","丙"],4:["六合","伤门","天任","庚","丁"],5:["","","","","癸"],6:["九天","惊门","天芮、天禽","乙、癸","壬"],7:["值符","死门","天英","己","辛"],8:["玄武","休门","天心","壬","庚"],9:["太阴","杜门","天冲","丙","己"]};
for(const c of r.cells)assert.deepEqual([c.god,c.door,c.stars.join("、"),c.heaven.join("、"),c.ground],expected[c.n],"宫"+c.n);
assert.equal(q.hourPillar("庚申",10),"辛巳");
for(const term of q.termNames)for(const day of q.cycle)for(let hour=0;hour<24;hour+=2){const x=q.calculate({year:"丙午",month:"庚子",day,hour:q.hourPillar(day,hour),term});assert.equal(new Set(x.cells.map(c=>c.ground)).size,9);assert.equal(x.cells.flatMap(c=>c.stars).length,9);assert.equal(new Set(x.cells.flatMap(c=>c.stars)).size,9);assert.equal(new Set(x.cells.filter(c=>c.door).map(c=>c.door)).size,8);assert.equal(new Set(x.cells.filter(c=>c.god).map(c=>c.god)).size,8);assert.equal(x.cells[x.target-1].god,"值符");assert.equal(x.cells[x.doorTarget-1].door,x.chiefDoor)}
console.log("PASS full handbook example, 9 palaces and 17,280 structural combinations");

// Independent user-provided Congzhen Qimen screenshot, 2026-12-07 19:52.
// Screenshot displays Tianqin before Tianrui; normalize the paired symbols without changing stem association.
const ref=q.calculate({year:"丙午",month:"庚子",day:"乙卯",hour:"丙戌",term:"大雪"});
assert.equal(q.hourPillar("乙卯",19),"丙戌");
assert.equal(ref.fu,"甲寅");assert.equal(ref.yuanName,"中元");assert.equal(ref.ju,7);assert.equal(ref.yang,false);
assert.equal(ref.hr.head,"甲申");assert.equal(ref.hr.instrument,"庚");assert.equal(ref.source,5);assert.equal(ref.chiefStar,"天禽");assert.equal(ref.target,9);assert.equal(ref.chiefDoor,"死门");assert.equal(ref.doorRaw,3);assert.equal(ref.doorTarget,3);
assert.deepEqual(ref.dr.void,["子","丑"]);assert.deepEqual(ref.hr.void,["午","未"]);assert.equal(ref.horse,"申");assert.equal(ref.dayHorse,"巳");
const screenshot={4:["螣蛇","惊门","天英","丙","辛"],9:["值符","开门","天芮、天禽","癸、庚","丙"],2:["九天","休门","天柱","戊","癸"],3:["太阴","死门","天辅","辛","壬"],5:["","","","","庚"],7:["九地","生门","天心","己","戊"],8:["六合","景门","天冲","壬","乙"],1:["白虎","杜门","天任","乙","丁"],6:["玄武","伤门","天蓬","丁","己"]};
for(const c of ref.cells)assert.deepEqual([c.god,c.door,c.stars.join("、"),c.heaven.join("、"),c.ground],screenshot[c.n],"从真奇门宫"+c.n);
assert.ok(ref.cells[8].marks.includes("时空午"));assert.ok(ref.cells[1].marks.includes("时空未"));assert.ok(ref.cells[1].marks.includes("时马申"));
console.log("PASS Congzhen reference chart: nine palaces, central chief Tianqin, day/time void and horse");

const expectedHidden={1:"戊",2:"乙",3:"丙",4:"丁",5:"癸",6:"壬",7:"辛",8:"庚",9:"己"};
for(const c of ref.cells)assert.equal(c.hidden,expectedHidden[c.n],"从真奇门暗干宫"+c.n);
assert.equal(ref.hiddenStart,3);assert.equal(ref.hiddenProvisional,false);
console.log("PASS Congzhen nine hidden stems");
