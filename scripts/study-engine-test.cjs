const assert=require("node:assert/strict"),q=require("../public/study-engine.js");
const r=q.calculate({"year":"丙午","month":"庚子","day":"庚申","hour":"辛巳","term":"大雪"});
assert.equal(r.fu,"己未");assert.equal(r.yuanName,"下元");assert.equal(r.ju,1);assert.equal(r.yang,false);
assert.equal(r.chiefStar,"天英");assert.equal(r.target,7);assert.equal(r.chiefDoor,"景门");assert.equal(r.doorTarget,2);assert.equal(r.hr.head,"甲戌");assert.deepEqual(r.hr.void,["申","酉"]);assert.deepEqual(r.dr.void,["子","丑"]);assert.equal(r.horse,"亥");
const expected={1:["九地","开门","天柱","辛","戊"],2:["螣蛇","景门","天辅","丁","乙"],3:["白虎","生门","天蓬","戊","丙"],4:["六合","伤门","天任","庚","丁"],5:["","","","","癸"],6:["九天","惊门","天芮、天禽","乙、癸","壬"],7:["值符","死门","天英","己","辛"],8:["玄武","休门","天心","壬","庚"],9:["太阴","杜门","天冲","丙","己"]};
for(const c of r.cells)assert.deepEqual([c.god,c.door,c.stars.join("、"),c.heaven.join("、"),c.ground],expected[c.n],"宫"+c.n);
assert.equal(q.hourPillar("庚申",10),"辛巳");
for(const term of q.termNames)for(const day of q.cycle)for(let hour=0;hour<24;hour+=2){const x=q.calculate({year:"丙午",month:"庚子",day,hour:q.hourPillar(day,hour),term});assert.equal(new Set(x.cells.map(c=>c.ground)).size,9);assert.equal(x.cells.flatMap(c=>c.stars).length,9);assert.equal(new Set(x.cells.flatMap(c=>c.stars)).size,9);assert.equal(new Set(x.cells.filter(c=>c.door).map(c=>c.door)).size,8);assert.equal(new Set(x.cells.filter(c=>c.god).map(c=>c.god)).size,8);assert.equal(x.cells[x.target-1].god,"值符");assert.equal(x.cells[x.doorTarget-1].door,x.chiefDoor)}
console.log("PASS full handbook example, 9 palaces and 17,280 structural combinations");
