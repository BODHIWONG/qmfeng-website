(function(){
"use strict";
const q=window.QimingChart;
if(!q)return;
const {year,month,day,term,date}=studyTeachingDemo;
const chartExample=q.calculate({year,month,day,term,hour:q.hourPillar(day,Number(date.slice(11,13)))});
const reference=Object.fromEntries(chartExample.cells.map(c=>[c.n,[
  c.ground,c.heaven.join("、"),c.god,c.stars.join("、"),c.door,c.hidden
]]));
const displayDate=date.replace(/^(\d+)-(\d+)-(\d+)T/,"$1年$2月$3日 ");
const formation=(chartExample.yang?"阳遁":"阴遁")+chartExample.ju+"局";
const layers=[
  {title:"排地盘",hint:"戊入"+chartExample.ju+"宫，按宫数"+(chartExample.yang?"顺":"逆")+"排：戊己庚辛壬癸丁丙乙。"},
  {title:"排天盘",hint:"时旬首"+chartExample.hr.head+"遁"+chartExample.hr.instrument+"。由原宫"+chartExample.source+"转至"+chartExample.target+"宫，其余天盘干随转。"},
  {title:"排八神",hint:"值符神从"+chartExample.target+"宫起，沿外圈"+(chartExample.yang?"顺":"逆")+"排八神。"},
  {title:"排九星",hint:"值符"+chartExample.chiefStar+"落"+chartExample.target+"宫。天禽随天芮同宫。"},
  {title:"排八门",hint:"值使"+chartExample.chiefDoor+"落"+chartExample.doorTarget+"宫，其余七门依外圈原序排布。"},
  {title:"排暗干",hint:"暗干从"+chartExample.hiddenStart+"宫起，按宫数"+(chartExample.yang?"顺":"逆")+"飞布。"}
].map((layer,i)=>({...layer,tokens:Object.values(reference).map(values=>values[i]).filter(Boolean)}));
const layout=[[4,"巽四"],[9,"离九"],[2,"坤二"],[3,"震三"],[5,"中五"],[7,"兑七"],[8,"艮八"],[1,"坎一"],[6,"乾六"]];
const newRound=()=>({answers:{},graded:false,hint:false,message:""});
const rounds=layers.map(newRound);
const completed=new Set();
let level=0,selected="",mode="guided",started=false;
const playable=n=>Boolean(reference[n][level]);
const correct=n=>reference[n][level];
const total=()=>layout.filter(([n])=>playable(n)).length;
const count=()=>layout.filter(([n])=>playable(n)&&rounds[level].answers[n]===correct(n)).length;
function changeLevel(nextLevel){
  level=nextLevel;
  selected="";
}
function renderCell(n,name){
  const {answers,graded}=rounds[level];
  const active=playable(n);
  const value=answers[n]||"";
  const status=graded&&active?(value===correct(n)?" ✓":" ×"):"";
  const previous=[];
  for(let i=0;i<level;i++){
    const priorValue=rounds[i].answers[n];
    if(completed.has(i)&&priorValue) previous.push([layers[i].title.slice(1),priorValue]);
  }
  const history=previous.map(([label,priorValue])=>
    '<span class="workshop-layer"><span>'+label+'</span> <b>'+priorValue+'</b></span>'
  ).join("");
  const description=[name,...previous.map(([label,priorValue])=>label+" "+priorValue),
    ...(active?[layers[level].title.slice(1)+" "+(value||"未填")]:[])].join("，");
  const feedback=graded&&active?(value===correct(n)?"background:#dce6d9;":"background:#f5e0d9;"):"";
  return '<button type="button" class="cell workshop-cell" data-game-cell="'+n+'" '+(!active?"disabled":"")+
    ' aria-label="'+description+'" style="'+feedback+'"><span class="num">'+name+'</span>'+
    (history?'<span class="workshop-history">'+history+'</span>':"")+
    '<span class="workshop-current">'+(level>0?'<span class="workshop-current-label">'+layers[level].title.slice(1)+'</span> ':"")+
    '<b>'+(active?value||"＋":"—")+'</b></span>'+
    (status?'<span class="symbol">'+status+'</span>':"")+'</button>';
}
function renderGame(){const el=document.getElementById("interactive-workshop");if(!el||!started)return;el.hidden=false;const l=layers[level];const {answers,graded,hint,message}=rounds[level];const done=count()===total();el.innerHTML='<div class="eyebrow">INTERACTIVE / 实盘闯关</div><h2>亲手排出一张奇门盘</h2><p class="small">教材示范：'+displayDate+' · '+[year,month,day,chartExample.input.hour].join(" ")+' · '+term+chartExample.yuanName+' · '+formation+'。</p><div class="row between"><b>第 '+(level+1)+' / 6 关 · '+l.title+'</b><span class="small">已通关 '+completed.size+'/6</span></div><div class="progress"><div style="width:'+completed.size/6*100+'%"></div></div><div class="tabs"><button data-game-mode="guided" aria-pressed="'+(mode==="guided")+'">跟练 · 即时反馈</button><button data-game-mode="exam" aria-pressed="'+(mode==="exam")+'">挑战 · 统一核对</button></div><div class="tabs">'+layers.map((x,i)=>'<button data-game-level="'+i+'" aria-pressed="'+(level===i)+'">'+(completed.has(i)?"✓ ":"")+(i+1)+" "+x.title+'</button>').join("")+'</div><p class="small">先选下方符号，再点击九宫放置；同一符号只能占一个宫。点击可移除本关已填符号。前面已通关的内容保留在同一九宫。</p><div class="direction">南 · SOUTH</div><div class="board" role="group" aria-label="互动九宫">'+layout.map(([n,name])=>renderCell(n,name)).join("")+'</div><div class="direction">北 · NORTH</div><div class="tabs" aria-label="待放置符号">'+l.tokens.map(v=>'<button data-game-token="'+v+'" draggable="true" aria-pressed="'+(selected===v)+'" style="min-height:44px;'+(Object.values(answers).includes(v)?"opacity:.55;":"")+'">'+v+'</button>').join("")+'</div><p class="small">已放置 '+Object.keys(answers).length+'/'+total()+(mode==="guided"||graded?" · 正确 "+count()+"/"+total():"")+'</p><div class="row"><button class="btn" data-game-check>核对本关</button><button class="btn secondary" data-game-hint '+(mode==="exam"?"disabled":"")+'>口诀提示</button><button class="btn secondary" data-game-reset>重练</button>'+(done&&(mode==="guided"||graded)?'<button class="btn gold" data-game-next>'+ (level===5?"完成研习":"下一关 →")+'</button>':"")+'</div>'+(hint&&mode==="guided"?'<p class="notice" style="margin-top:12px">'+l.hint+'</p>':"")+'<p role="status" style="margin-top:12px">'+message+'</p>'+(graded&&!done?'<p class="small">标 × 的宫位请重新推演。'+(mode==="guided"?l.hint:"挑战模式不显示答案。")+'</p>':"")+(completed.size===6?'<div class="notice"><b>六关全部完成！</b> 本次教材示范盘的六层已完成。</div>':"");}
function place(n,value){
  if(!playable(n))return;
  const round=rounds[level];
  const {answers}=round;
  if(!value){
    if(!answers[n])return;
    delete answers[n];
    round.message="已移除 "+layout.find(x=>x[0]===n)[1]+" 的符号。";
  }else{
    if(!layers[level].tokens.includes(value))return;
    if(mode==="guided"&&value!==correct(n)){
      round.message="此位置不正确，再按口诀推演一次。";
      round.hint=true;
      renderGame();
      return;
    }
    for(const key of Object.keys(answers))if(answers[key]===value)delete answers[key];
    answers[n]=value;
    selected="";
    round.message=mode==="guided"?"放置正确。":"已放置。";
  }
  round.graded=false;
  completed.delete(level);
  renderGame();
}
const prevChart=chart;
chart=function(){return prevChart()+'<section class="card section" id="interactive-workshop" hidden></section>'};
const prevRender=render;render=function(){prevRender();renderGame()};
document.addEventListener("click",e=>{
  const button=e.target.closest("button");
  if(!button)return;
  const d=button.dataset;
  if("openWorkshop"in d){
    started=true;
    renderGame();
    document.getElementById("interactive-workshop")?.scrollIntoView();
    return;
  }
  const round=rounds[level];
  if(d.gameMode){
    mode=d.gameMode;
    selected="";
    round.message="";
  }else if(d.gameLevel!==undefined){
    changeLevel(Number(d.gameLevel));
  }else if(d.gameToken){
    selected=selected===d.gameToken?"":d.gameToken;
  }else if(d.gameCell){
    place(Number(d.gameCell),selected);
    return;
  }else if("gameCheck"in d){
    round.graded=true;
    if(count()===total()){
      completed.add(level);
      round.message="本关全部正确！";
    }else round.message="本关尚未完成：正确 "+count()+"/"+total()+"。";
  }else if("gameHint"in d&&mode==="guided"){
    round.hint=!round.hint;
  }else if("gameReset"in d){
    rounds[level]=newRound();
    completed.delete(level);
    selected="";
  }else if("gameNext"in d&&count()===total()&&(mode==="guided"||round.graded)){
    completed.add(level);
    if(level<layers.length-1)changeLevel(level+1);
    else round.message="本次六层练盘已完成。";
  }else return;
  renderGame();
});
document.addEventListener("dragstart",e=>{const v=e.target.closest("[data-game-token]")?.dataset.gameToken;if(v)e.dataTransfer.setData("text/plain",v)});
document.addEventListener("dragover",e=>{if(e.target.closest("[data-game-cell]"))e.preventDefault()});
document.addEventListener("drop",e=>{const c=e.target.closest("[data-game-cell]");if(c){e.preventDefault();place(Number(c.dataset.gameCell),e.dataTransfer.getData("text/plain"))}});
render();
})();