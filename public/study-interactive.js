(function(){
"use strict";
// Fixed answers independently transcribed from the supplied Congzhen screenshot.
// No generated or provisional charts are used as grading keys.
const reference={1:["丁","乙","白虎","天任","杜门","戊"],2:["癸","戊","九天","天柱","休门","乙"],3:["壬","辛","太阴","天辅","死门","丙"],4:["辛","丙","螣蛇","天英","惊门","丁"],5:["庚","","","","","癸"],6:["己","丁","玄武","天蓬","伤门","壬"],7:["戊","己","九地","天心","生门","辛"],8:["乙","壬","六合","天冲","景门","庚"],9:["丙","癸、庚","值符","天芮、天禽","开门","己"]};
const layers=[{title:"排地盘",hint:"阴遁七局，戊从兑七起，按九宫数序逆排。固定次序：戊己庚辛壬癸丁丙乙。",tokens:[..."戊己庚辛壬癸丁丙乙"]},{title:"排天盘",hint:"甲申庚在中五，天禽随天芮寄坤二。时干丙在离九，禽芮携原宫干转入离九。",tokens:["戊","己","辛","壬","癸、庚","丁","丙","乙"]},{title:"排八神",hint:"值符神从离九起。沿外圈阴遁逆排：值符、螣蛇、太阴、六合、白虎、玄武、九地、九天。",tokens:["值符","螣蛇","太阴","六合","白虎","玄武","九地","九天"]},{title:"排九星",hint:"天禽与天芮同宫；其余九星保持本位的外圈次序整体转动。",tokens:["天蓬","天任","天冲","天辅","天英","天芮、天禽","天柱","天心"]},{title:"排八门",hint:"旬首遁仪庚在中五，丙戌距甲申两步，阴遁逆数到震三。死门在震三，其余七门依本位次序。",tokens:["休门","生门","伤门","杜门","景门","死门","惊门","开门"]},{title:"排暗干",hint:"本对照盘时干丙加值使所在震三，依三奇六仪次序阴遁逆飞。此处仅练习已核对盘例。",tokens:[..."戊己庚辛壬癸丁丙乙"]}];
const layout=[[4,"巽四"],[9,"离九"],[2,"坤二"],[3,"震三"],[5,"中五"],[7,"兑七"],[8,"艮八"],[1,"坎一"],[6,"乾六"]];
const newRound=()=>({answers:{},graded:false,hint:false,message:""});
const rounds=layers.map(newRound);
const completed=new Set();
let level=0,selected="",mode="guided";
const playable=n=>n!==5||level===0||level===5;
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
function renderGame(){const el=document.getElementById("interactive-workshop");if(!el)return;const l=layers[level];const {answers,graded,hint,message}=rounds[level];const done=count()===total();el.innerHTML='<div class="eyebrow">INTERACTIVE / 实盘闯关</div><h2>亲手排出一张奇门盘</h2><p class="small">标准盘：2026年12月7日19:52 · 丙午 庚子 乙卯 丙戌 · 大雪中元 · 阴遁七局。答案来自导师提供的从真奇门实盘，非程序自行生成。</p><div class="row between"><b>第 '+(level+1)+' / 6 关 · '+l.title+'</b><span class="small">已通关 '+completed.size+'/6</span></div><div class="progress"><div style="width:'+completed.size/6*100+'%"></div></div><div class="tabs"><button data-game-mode="guided" aria-pressed="'+(mode==="guided")+'">跟练 · 即时反馈</button><button data-game-mode="exam" aria-pressed="'+(mode==="exam")+'">挑战 · 统一核对</button></div><div class="tabs">'+layers.map((x,i)=>'<button data-game-level="'+i+'" aria-pressed="'+(level===i)+'">'+(completed.has(i)?"✓ ":"")+(i+1)+" "+x.title+'</button>').join("")+'</div><p class="small">先选下方符号，再点击九宫放置；同一符号只能占一个宫。点击可移除本关已填符号。前面已通关的内容保留在同一九宫。</p><div class="direction">南 · SOUTH</div><div class="board" role="group" aria-label="互动九宫">'+layout.map(([n,name])=>renderCell(n,name)).join("")+'</div><div class="direction">北 · NORTH</div><div class="tabs" aria-label="待放置符号">'+l.tokens.map(v=>'<button data-game-token="'+v+'" draggable="true" aria-pressed="'+(selected===v)+'" style="min-height:44px;'+(Object.values(answers).includes(v)?"opacity:.55;":"")+'">'+v+'</button>').join("")+'</div><p class="small">已放置 '+Object.keys(answers).length+'/'+total()+(mode==="guided"||graded?" · 正确 "+count()+"/"+total():"")+'</p><div class="row"><button class="btn" data-game-check>核对本关</button><button class="btn secondary" data-game-hint '+(mode==="exam"?"disabled":"")+'>口诀提示</button><button class="btn secondary" data-game-reset>重练</button>'+(done&&(mode==="guided"||graded)?'<button class="btn gold" data-game-next>'+ (level===5?"完成研习":"下一关 →")+'</button>':"")+'</div>'+(hint&&mode==="guided"?'<p class="notice" style="margin-top:12px">'+l.hint+'</p>':"")+'<p role="status" style="margin-top:12px">'+message+'</p>'+(graded&&!done?'<p class="small">标 × 的宫位请重新推演。'+(mode==="guided"?l.hint:"挑战模式不显示答案。")+'</p>':"")+(completed.size===6?'<div class="notice"><b>六关全部完成！</b> 本次标准盘的地盘、天盘、神、星、门、暗干均已完成。日空子丑、日马巳；时空午未、时马申。继续复盘时注意区分日空与时空。</div>':"");}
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
const prevChart=chart;chart=function(){return '<section class="card section" style="border-top:4px solid #a78d5b"><div class="eyebrow">01 / CHECK YOUR CHART</div><h1>自动排盘 · 学员核对</h1><p>先完成手工排盘，再输入同一日期和时间，一键生成完整九宫盘，逐项核对。</p><a class="btn" data-chart-auto-entry href="/study-auto.html">一键自动排盘 →</a><p class="small" style="margin-top:10px">时家转盘拆补法 · 校准测试版 · 默认UTC+8</p></section><section class="card section" id="interactive-workshop"></section>'+prevChart()};
const prevRender=render;render=function(){prevRender();renderGame()};
document.addEventListener("click",e=>{
  const button=e.target.closest("button");
  if(!button)return;
  const d=button.dataset;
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