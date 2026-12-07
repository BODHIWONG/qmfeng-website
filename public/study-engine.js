/* Qiming teaching rules: 2026-12-06 manual chart handout.
   Calendar inputs must be verified externally; no approximate solar-term dates. */
(function(root){
"use strict";
const G="甲乙丙丁戊己庚辛壬癸",B="子丑寅卯辰巳午未申酉戌亥",S="戊己庚辛壬癸丁丙乙",ring=[1,8,3,4,9,2,7,6],stars=["天蓬","天任","天冲","天辅","天英","天芮","天柱","天心"],doors=["休门","生门","伤门","杜门","景门","死门","惊门","开门"],gods=["值符","螣蛇","太阴","六合","白虎","玄武","九地","九天"],branchPalace=[1,8,8,3,4,4,9,2,2,7,6,6];
const terms={冬至:[1,7,4],小寒:[2,8,5],大寒:[3,9,6],立春:[8,5,2],雨水:[9,6,3],惊蛰:[1,7,4],春分:[3,9,6],清明:[4,1,7],谷雨:[5,2,8],立夏:[4,1,7],小满:[5,2,8],芒种:[6,3,9],夏至:[9,3,6],小暑:[8,2,5],大暑:[7,1,4],立秋:[2,5,8],处暑:[1,4,7],白露:[9,3,6],秋分:[7,1,4],寒露:[6,9,3],霜降:[5,8,2],立冬:[6,9,3],小雪:[5,8,2],大雪:[4,7,1]};
const termNames=Object.keys(terms),mod=(n,m)=>((n%m)+m)%m,p9=n=>mod(n-1,9)+1,cycle=Array.from({length:60},(_,i)=>G[i%10]+B[i%12]);
function index(s){const i=cycle.indexOf(s);if(i<0)throw Error("干支不在六十甲子中："+s);return i}
function hourPillar(day,hour){const d=index(day);if(!Number.isInteger(hour)||hour<0||hour>23)throw Error("请输入有效小时");const z=Math.floor((hour+1)/2)%12;return G[((d%10)%5*2+z)%10]+B[z]}
function xun(s){const i=index(s),n=Math.floor(i/10),step=i%10;return {head:cycle[n*10],instrument:S[n],step,void:[B[mod(n*10+10,12)],B[mod(n*10+11,12)]]}}
function calculate(input){const day=index(input.day),hour=index(input.hour);index(input.year);index(input.month);if(!terms[input.term])throw Error("请选择已核实的节气");const hourBranch=B.indexOf(input.hour[1]);if(hourPillar(input.day,(hourBranch*2)%24)!==input.hour)throw Error("时柱与日干五鼠遁不一致");
const back=day%5,fu=cycle[mod(day-back,60)],yuan=["子午卯酉","寅申巳亥","辰戌丑未"].findIndex(a=>a.includes(fu[1])),yang=termNames.indexOf(input.term)<12,ju=terms[input.term][yuan],sign=yang?1:-1;
const cells=Array.from({length:10},(_,n)=>({n,ground:"",heaven:[],stars:[],god:"",door:"",marks:[]}));for(let i=0;i<9;i++)cells[p9(ju+sign*i)].ground=S[i];
const find=s=>cells.find(c=>c.ground===s).n,host=n=>n===5?2:n,hr=xun(input.hour),dr=xun(input.day),source=find(hr.instrument),sourceHost=host(source),target=host(find(input.hour[0]==="甲"?hr.instrument:input.hour[0])),srcIndex=ring.indexOf(sourceHost),dstIndex=ring.indexOf(target);
for(let i=0;i<8;i++){const from=ring[i],to=ring[mod(i-srcIndex+dstIndex,8)];cells[to].stars.push(stars[i]);cells[to].heaven.push(cells[from].ground);if(from===2){cells[to].stars.push("天禽");cells[to].heaven.push(cells[5].ground)}}
for(let i=0;i<8;i++)cells[ring[mod(dstIndex+sign*i,8)]].god=gods[i];
const doorRaw=p9(source+sign*hr.step),doorTarget=host(doorRaw),doorIndex=ring.indexOf(doorTarget);for(let i=0;i<8;i++)cells[ring[mod(doorIndex+i-srcIndex,8)]].door=doors[i];
// Reference convention: value-door origin, numeric palace flight. Special cases remain provisional.
const hiddenStem=input.hour[0]==="甲"?hr.instrument:input.hour[0],hiddenStart=cells[doorTarget].ground===hiddenStem?5:doorTarget;
for(let i=0;i<9;i++)cells[p9(hiddenStart+sign*i)].hidden=S[mod(S.indexOf(hiddenStem)+i,9)];
for(const b of dr.void)cells[branchPalace[B.indexOf(b)]].marks.push("日空"+b);for(const b of hr.void)cells[branchPalace[B.indexOf(b)]].marks.push("时空"+b);const horse=["寅","亥","申","巳"][hourBranch%4],dayHorse=["寅","亥","申","巳"][B.indexOf(input.day[1])%4]; // 子辰申 -> 寅; 丑巳酉 -> 亥; 寅午戌 -> 申; 卯未亥 -> 巳
cells[branchPalace[B.indexOf(horse)]].marks.push("时马"+horse);
return {input,fu,back,yuan,yuanName:["上元","中元","下元"][yuan],yang,ju,hr,dr,source,target,doorRaw,doorTarget,chiefStar:source===5?"天禽":stars[srcIndex],chiefDoor:doors[srcIndex],horse,hiddenStart,hiddenProvisional:hiddenStart===5||input.hour[0]==="甲"||doorRaw===5,dayHorse,dayHorsePalace:branchPalace[B.indexOf(dayHorse)],cells:cells.slice(1)}}
root.QimingChart={calculate,hourPillar,cycle,terms,termNames};if(typeof module!=="undefined")module.exports=root.QimingChart;
})(typeof globalThis!=="undefined"?globalThis:this);
