import {solarControls} from "./study-solar-time.js";
import {pillarReading} from "./study-pillars.js";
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
const full = new Intl.DateTimeFormat(locale,{dateStyle:"full",timeZone:"Asia/Singapore"});
const monthName = new Intl.DateTimeFormat(locale,{month:"short",timeZone:"UTC"});
const weekday = new Intl.DateTimeFormat(locale,{weekday:"short",timeZone:"UTC"});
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
window.I18n.setLanguage("chs");
get("yi-label").textContent=t("宜","Favourable");
get("ji-label").textContent=t("忌","Avoid");
function monthLabel(l){
  return english?(l.getMonth()<0?"Leap month ":"Month ")+Math.abs(l.getMonth()):l.getMonthInChinese()+"月";
}
const activityLabels = {
  "Consecretion":"Consecration","Smash house":"Dismantling","Enter house":"Moving into a new home",
  "Bed placing":"Setting up a bed","Sacrifice":"Making ritual offerings","Expel the flame":"Moving the ceremonial flame",
  "Break ground":"Breaking ground for construction","Hang plaque":"Hanging a signboard","Body placing":"Placing the deceased in a coffin",
  "Break earth":"Breaking ground for burial","Feed livestock":"Acquiring livestock","Marriage":"Holding a wedding",
  "Opening":"Opening a business","Make stove":"Installing a stove","Buy property":"Buying property",
  "Beam construction":"Making roof beams","Lumbering":"Felling trees"
};
function activityLabel(value){return english?(activityLabels[value]||value):value;}
const solar=solarControls(params,english,updateDetail);
function showAlmanac(year,month,day,time,clock){
  const [hour,minute]=(time||"12:00").split(":").map(Number);
  const l=window.Solar.fromYmdHms(year,month,day,hour,minute,0).getLunar();
  get("lunar").textContent=t("农历 · ","Lunar date · ")+monthLabel(l)+(english?" · Day "+l.getDay():l.getDayInChinese());
  const e=clock?.effective;
  const local=e?window.Solar.fromYmdHms(Number(e.slice(0,4)),Number(e.slice(5,7)),Number(e.slice(8,10)),Number(e.slice(11,13)),Number(e.slice(14,16)),0).getLunar():l;
  const pillars=[[t("年柱","Year"),l.getYearInGanZhiExact()],[t("月柱","Month"),l.getMonthInGanZhiExact()],[t("日柱","Day"),local.getDayInGanZhiExact()],[t("时柱","Hour"),time?local.getTimeInGanZhi():"—"]];
  get("pillars").replaceChildren(...pillars.map(([label,value])=>{
    const box=document.createElement("div"),caption=document.createElement("small"),mark=document.createElement("strong");
    box.className="pillar";caption.textContent=label;mark.textContent=solar.active&&!clock?"—":value;box.append(caption,mark);
    if(english&&mark.textContent!=="—"){
      const reading=document.createElement("small");reading.textContent=pillarReading(value);box.append(reading);
    }
    return box;
  }));
  if(english)window.I18n.setLanguage("en");
  try{
    get("yi").textContent=l.getDayYi().map(activityLabel).join(t("、",", "));
  get("ji").textContent=l.getDayJi().map(activityLabel).join(t("、",", "));
  }finally{if(english)window.I18n.setLanguage("chs");}
}
function updateDetail(){
  const time=get("time").value;
  const query=new URLSearchParams({date:selected,time,lang:english?"en":"zh"});
  solar.query(query);
  const clock=solar.resolve(selected+"T"+time,480);
  history.replaceState(null,"","?"+query);
  get("language").href="?"+new URLSearchParams({...Object.fromEntries(query),lang:english?"zh":"en"});
  if(clock)get("chart").href="/study-auto.html?"+query;
  else get("chart").removeAttribute("href");
  get("term").textContent="";
  showAlmanac(...selected.split("-").map(Number),time,clock);
  if(!time)return;
  const [year,month,day]=selected.split("-").map(Number),[hour,minute]=time.split(":").map(Number);
  try{
    const l=window.Solar.fromYmdHms(year,month,day,hour,minute,0).getLunar();
    const format=q=>{const name=q.getName();return t(name,terms[name]||name)+" · "+q.getSolar().toYmdHms();};
    get("term").textContent=t("当前节气：","Current solar term: ")+format(l.getPrevJieQi(false))+"\n"+t("下一节气：","Next solar term: ")+format(l.getNextJieQi(false))+"\n"+t("新加坡时间（UTC+8）","Singapore time (UTC+8)");
  }catch(e){console.error("Solar term",e);get("term").textContent=t("此日期的节气暂不可用。","Solar term unavailable for this date.");}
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
    const l=window.Solar.fromYmd(y,m,d).getLunar();
    const button=document.createElement("button"),small=document.createElement("small");
    small.textContent=english?"L"+l.getDay():(l.getDay()===1?monthLabel(l):l.getDayInChinese());
    const stemDay=document.createElement("small");stemDay.textContent=l.getDayInGanZhi();
    button.className="day";button.dataset.date=iso;button.textContent=d;button.append(small,stemDay);
    const term=l.getJieQi();
    if(term){const mark=document.createElement("small");mark.className="solar-term";mark.textContent=t(term,terms[term]||term);button.append(mark);}
    button.setAttribute("aria-label",full.format(date)+" · "+small.textContent+" · "+stemDay.textContent+(term?" · "+t(term,terms[term]||term):""));
    button.setAttribute("aria-pressed",String(iso===selected));if(iso===today)button.setAttribute("aria-current","date");
    grid.append(button);
  }
  const date=new Date(selected+"T04:00Z");
  get("date").textContent=full.format(date);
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
