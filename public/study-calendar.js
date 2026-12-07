const params = new URLSearchParams(location.search);
const english = params.get("lang") === "en";
const t = (zh, en) => english ? en : zh;
const locale = t("zh-CN", "en-SG");
const get = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const singaporeNow = new Date(Date.now() + 8 * 3600000).toISOString();
const today = singaporeNow.slice(0,10);
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= "1900-01-01" && value <= "2100-12-31" && new Date(value+"T12:00Z").toJSON()?.startsWith(value);
let selected = validDate(params.get("date")) ? params.get("date") : today;
let engine;
const lunar = new Intl.DateTimeFormat(locale+"-u-ca-chinese",{year:"numeric",month:"long",day:"numeric",timeZone:"Asia/Singapore"});
const full = new Intl.DateTimeFormat(locale,{dateStyle:"full",timeZone:"Asia/Singapore"});
const monthName = new Intl.DateTimeFormat(locale,{month:"short",timeZone:"UTC"});
const weekday = new Intl.DateTimeFormat(locale,{weekday:"short",timeZone:"UTC"});
const dayNames = ["初一","初二","初三","初四","初五","初六","初七","初八","初九","初十","十一","十二","十三","十四","十五","十六","十七","十八","十九","二十","廿一","廿二","廿三","廿四","廿五","廿六","廿七","廿八","廿九","三十"];
const termNames = "小寒:Minor Cold|大寒:Major Cold|立春:Start of Spring|雨水:Rain Water|惊蛰:Awakening of Insects|春分:Spring Equinox|清明:Clear and Bright|谷雨:Grain Rain|立夏:Start of Summer|小满:Grain Buds|芒种:Grain in Ear|夏至:Summer Solstice|小暑:Minor Heat|大暑:Major Heat|立秋:Start of Autumn|处暑:End of Heat|白露:White Dew|秋分:Autumn Equinox|寒露:Cold Dew|霜降:Frost’s Descent|立冬:Start of Winter|小雪:Minor Snow|大雪:Major Snow|冬至:Winter Solstice";
const terms = Object.fromEntries(termNames.split("|").map(item=>item.split(":")));
document.documentElement.lang=t("zh-Hans","en");document.title=t("万年历 · 启明遁甲","Chinese Calendar · Qiming Dunjia");
get("title").textContent=t("万年历","Chinese Calendar");
get("back").textContent=t("← 奇门学堂","← Academy");get("back").href="/study.html"+(english?"?lang=en":"");
get("today").textContent=t("今天","Today");get("timeLabel").textContent=t("新加坡时间","Singapore time");
get("chart").textContent=t("用此日期排盘 →","Chart this date →");get("language").textContent=t("English","中文");
for(const [id,label] of [["prev",t("上个月","Previous month")],["next",t("下个月","Next month")],["year",t("年份","Year")],["month",t("月份","Month")]])get(id).setAttribute("aria-label",label);
for(let y=1900;y<=2100;y++)get("year").add(new Option(String(y),String(y)));
for(let m=1;m<=12;m++)get("month").add(new Option(monthName.format(Date.UTC(2026,m-1,1)),String(m)));
get("time").value=/^([01]\d|2[0-3]):[0-5]\d$/.test(params.get("time"))?params.get("time"):singaporeNow.slice(11,16);
function updateDetail(){
  const time=get("time").value;
  const query=new URLSearchParams({date:selected,time,lang:english?"en":"zh"});
  history.replaceState(null,"","?"+query);
  get("language").href="?"+new URLSearchParams({...Object.fromEntries(query),lang:english?"zh":"en"});
  if(time)get("chart").href="/study-auto.html?"+query;
  else get("chart").removeAttribute("href");
  get("term").textContent="";
  if(!engine||!time)return;
  const [year,month,day]=selected.split("-").map(Number),[hour,minute]=time.split(":").map(Number);
  try{
    const result=engine({year,month,day,hour,minute,second:0,utc_offset_minutes:480,day_boundary:"zi_start"});
    const term=result.calendar.solar_term.name;
    get("term").textContent=t("节气 · "+term,"Solar term · "+(terms[term]||term));
  }catch{get("term").textContent=t("此日期的节气暂不可用。","Solar term unavailable for this date.");}
}
function render(){
  const [y,m]=selected.split("-").map(Number);
  get("year").value=y;get("month").value=m;
  get("prev").disabled=selected.startsWith("1900-01");get("next").disabled=selected.startsWith("2100-12");
  const grid=get("grid");grid.replaceChildren();
  for(let i=0;i<7;i++){const el=document.createElement("span");el.textContent=weekday.format(Date.UTC(2024,0,1+i));grid.append(el);}
  const start=new Date(Date.UTC(y,m-1,1));
  for(let i=0;i<(start.getUTCDay()+6)%7;i++)grid.append(document.createElement("i"));
  for(let d=1;d<=new Date(Date.UTC(y,m,0)).getUTCDate();d++){
    const date=new Date(Date.UTC(y,m-1,d,4)),iso=date.toISOString().slice(0,10);
    const parts=Object.fromEntries(lunar.formatToParts(date).map(part=>[part.type,part.value]));
    const button=document.createElement("button"),small=document.createElement("small");
    small.textContent=english?("L"+parts.day):(+parts.day===1?parts.month:dayNames[+parts.day-1]);
    button.className="day";button.dataset.date=iso;button.textContent=d;button.append(small);
    button.setAttribute("aria-label",full.format(date)+" · "+lunar.format(date));
    button.setAttribute("aria-pressed",String(iso===selected));if(iso===today)button.setAttribute("aria-current","date");
    grid.append(button);
  }
  const date=new Date(selected+"T04:00Z");
  get("date").textContent=full.format(date);
  const lunarLabel=lunar.formatToParts(date).map(part=>!english&&part.type==="day"?dayNames[Number(part.value)-1]:part.value).join("");
  get("lunar").textContent=t("农历 · ","Lunar date · ")+lunarLabel;
  updateDetail();
}
function changeMonth(y,m){
  const last=new Date(Date.UTC(y,m,0)),d=Math.min(Number(selected.slice(-2)),last.getUTCDate());
  selected=last.toISOString().slice(0,8)+pad(d);render();
}
get("prev").onclick=()=>changeMonth(+get("year").value,+get("month").value-1);
get("next").onclick=()=>changeMonth(+get("year").value,+get("month").value+1);
get("month").onchange=get("year").onchange=()=>changeMonth(+get("year").value,+get("month").value);
get("today").onclick=()=>{selected=today;render()};
get("grid").onclick=e=>{const b=e.target.closest("[data-date]");if(b){selected=b.dataset.date;render();get("grid").querySelector('[aria-pressed="true"]').focus({preventScroll:true});}};
get("time").oninput=updateDetail;
render();
try{const wasm=await import("./vendor/qimen-0.2.1/qimen_wasm.js");await wasm.default();engine=wasm.calculate;updateDetail();}
catch{get("term").textContent=t("节气暂不可用。","Solar term unavailable.");}
