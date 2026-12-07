// Independent screenshot fixtures; this script does not alter the production engine.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {calculate}=require(process.env.QIMING_RS_PACKAGE||"@spensercai/qimen-rs");
const stems=Object.fromEntries("jia yi bing ding wu ji geng xin ren gui".split(" ").map((x,i)=>[x,"甲乙丙丁戊己庚辛壬癸"[i]]));
const branches=Object.fromEntries("zi chou yin mao chen si wu wei shen you xu hai".split(" ").map((x,i)=>[x,"子丑寅卯辰巳午未申酉戌亥"[i]]));
const stars=Object.fromEntries("tian_peng tian_rui tian_chong tian_fu tian_qin tian_xin tian_zhu tian_ren tian_ying".split(" ").map((x,i)=>[x,["天蓬","天芮","天冲","天辅","天禽","天心","天柱","天任","天英"][i]]));
const doors=Object.fromEntries("xiu si shang du kai jing sheng scene".split(" ").map((x,i)=>[x,["休门","死门","伤门","杜门","开门","惊门","生门","景门"][i]]));
const gods=Object.fromEntries("zhi_fu teng_she tai_yin liu_he bai_hu xuan_wu jiu_di jiu_tian".split(" ").map((x,i)=>[x,["值符","螣蛇","太阴","六合","白虎","玄武","九地","九天"][i]]));
const pillar=p=>stems[p.stem]+branches[p.branch];
const request={year:2026,month:12,day:7,second:0,utc_offset_minutes:480,day_boundary:"zi_start",extensions:{hidden_stems:"duty_door_hour_stem_with_center_fallback",day_horse:"day_branch_three_harmony"}};
// Each row: earth, heaven (main then hosted), deity, stars (main then hosted), door, hidden.
// Transcribed independently from the two user-provided screenshots.
const fixtures=[
{hour:19,minute:52,timePillar:"丙戌",starPalace:9,doorPalace:3,horse:"申",horsePalace:2,rows:{
1:["丁","乙","白虎","天任","杜门","戊"],2:["癸","戊","九天","天柱","休门","乙"],3:["壬","辛","太阴","天辅","死门","丙"],4:["辛","丙","螣蛇","天英","惊门","丁"],5:["庚","","","","","癸"],6:["己","丁","玄武","天蓬","伤门","壬"],7:["戊","己","九地","天心","生门","辛"],8:["乙","壬","六合","天冲","景门","庚"],9:["丙","癸、庚","值符","天芮、天禽","开门","己"]}},
{hour:21,minute:40,timePillar:"丁亥",starPalace:1,doorPalace:2,horse:"巳",horsePalace:4,rows:{
1:["丁","癸、庚","值符","天芮、天禽","休门","丙"],2:["癸","壬","六合","天冲","死门","丁"],3:["壬","己","九地","天心","伤门","癸"],4:["辛","丁","玄武","天蓬","杜门","壬"],5:["庚","","","","","辛"],6:["己","丙","螣蛇","天英","开门","庚"],7:["戊","辛","太阴","天辅","惊门","己"],8:["乙","戊","九天","天柱","生门","戊"],9:["丙","乙","白虎","天任","景门","乙"]}}];
const evidence={engine:"@spensercai/qimen-rs@0.2.1",fixtures:[],checks:[],failures:[]};
function check(name,actual,expected){evidence.checks.push(name);try{assert.deepEqual(actual,expected);console.log("PASS",name)}catch(e){evidence.failures.push({name,actual,expected});console.error("FAIL",name,JSON.stringify(actual),JSON.stringify(expected))}}
for(const f of fixtures){
const c=calculate({...request,hour:f.hour,minute:f.minute}),id=f.hour+":"+f.minute;
evidence.fixtures.push({id,raw:c});
check(id+" pillars",Object.values(c.calendar.four_pillars).map(pillar),["丙午","庚子","乙卯",f.timePillar]);
check(id+" solar term",c.calendar.solar_term.name,"大雪");
check(id+" term minute",[c.calendar.solar_term.start.hour,c.calendar.solar_term.start.minute],[10,52]);
check(id+" lunar",[c.calendar.lunar_date.month,c.calendar.lunar_date.day],[10,29]);
check(id+" method",c.method,"shi_jia_chai_bu_zhuan_pan");
check(id+" ju/yuan/dun",[c.ju,c.yuan,c.dun],[7,"middle","yin"]);
check(id+" yuan head",pillar(c.yuan_head),"甲寅");
check(id+" xun",[pillar(c.xun.head),stems[c.xun.hidden_stem]],["甲申","庚"]);
check(id+" leaders",[stars[c.leaders.star],doors[c.leaders.door],c.leaders.original_palace,c.leaders.star_palace,c.leaders.door_palace],["天禽","死门",5,f.starPalace,f.doorPalace]);
check(id+" voids",[c.pillar_voids.day.map(b=>branches[b]).join(""),c.xun.void_branches.map(b=>branches[b]).join("")],["子丑","午未"]);
check(id+" horse",[branches[c.horse.branch],c.horse.palace],[f.horse,f.horsePalace]);
check(id+" day horse",[branches[c.extensions.day_horse.horse.branch],c.extensions.day_horse.horse.palace],["巳",4]);
check(id+" hosted earth",stems[c.palaces.find(p=>p.number===2).hosted_earth_stem],"庚");
for(const p of c.palaces){const h=c.extensions.hidden_stems.palaces.find(h=>h.palace===p.number);check(id+" palace "+p.number,[stems[p.earth_stem],p.heaven_stems.map(s=>stems[s.stem]).join("、"),gods[p.deity]||"",p.stars.map(s=>stars[s]).join("、"),doors[p.door]||"",stems[h.stem]],f.rows[p.number]);}
}
const b=calculate({...request,hour:10,minute:51}),a=calculate({...request,hour:10,minute:53});
check("solar term boundary before/after",[b.calendar.solar_term.name,a.calendar.solar_term.name],["小雪","大雪"]);
check("solar term boundary ju",[b.ju,a.ju],[8,7]);
const late=calculate({...request,hour:23,minute:0}),midnight=calculate({...request,hour:23,minute:0,day_boundary:"midnight"});
check("explicit day boundary",[pillar(late.calendar.four_pillars.day),pillar(midnight.calendar.four_pillars.day)],["丙辰","乙卯"]);
fs.mkdirSync("qa-evidence",{recursive:true});fs.writeFileSync("qa-evidence/qimen-rs-evaluation.json",JSON.stringify(evidence,null,2));console.log("RESULT",evidence.checks.length-evidence.failures.length+"/"+evidence.checks.length);if(evidence.failures.length)process.exitCode=1;
