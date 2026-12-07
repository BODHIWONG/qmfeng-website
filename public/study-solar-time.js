// NOAA General Solar Position Calculations, fractional-year approximation.
// Both pages operate at minute precision. Shift clock and offset together so
// solar-term comparisons still use the original astronomical instant.
export function clockForChart(civil, offset, longitude){
  if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(civil)||!Number.isInteger(offset)||Math.abs(offset)>840)return null;
  const stamp=new Date(civil+":00Z");
  if(!Number.isFinite(stamp.getTime())||stamp.toISOString().slice(0,16)!==civil)return null;
  let correction=0;
  if(longitude!==null){
    if(String(longitude).trim()===""||!Number.isFinite(Number(longitude))||Math.abs(Number(longitude))>180)return null;
    const year=stamp.getUTCFullYear(),start=Date.UTC(year,0,1);
    const gamma=2*Math.PI*(stamp.getTime()-start-12*3600000)/(Date.UTC(year+1,0,1)-start);
    const equation=229.18*(0.000075+0.001868*Math.cos(gamma)-0.032077*Math.sin(gamma)-0.014615*Math.cos(2*gamma)-0.040849*Math.sin(2*gamma));
    correction=Math.round(4*Number(longitude)-offset+equation);
  }
  const effective=new Date(stamp.getTime()+correction*60000).toISOString().slice(0,16);
  if(effective.slice(0,4)<"1900"||effective.slice(0,4)>"2100")return null;
  return {effective,offset:offset+correction,correction};
}
export function solarControls(params,english,onChange){
  const t=(zh,en)=>english?en:zh;
  const root=document.getElementById("solar-settings");
  root.innerHTML='<label><input id="solar-mode" type="checkbox"> '+t("使用真太阳时","Use apparent solar time")+'</label><div id="solar-options" hidden><label>'+t("经度（东经为正，西经为负）","Longitude (east positive, west negative)")+' <input id="solar-longitude" type="number" min="-180" max="180" step="any"></label><small>'+t("新加坡参考经度 103.82°E","Singapore reference longitude 103.82°E")+'</small><p id="solar-summary" aria-live="polite"></p></div>';
  const mode=root.querySelector("#solar-mode"),lon=root.querySelector("#solar-longitude"),options=root.querySelector("#solar-options");
  mode.checked=params.get("basis")==="solar";lon.value=params.get("lon")??"103.82";
  options.hidden=!mode.checked;
  mode.onchange=()=>{options.hidden=!mode.checked;onChange()};
  lon.oninput=onChange;
  return {
    get active(){return mode.checked},
    reset(){mode.checked=false;options.hidden=true},
    query(query){if(mode.checked){query.set("basis","solar");query.set("lon",lon.value)}},
    resolve(civil,offset){
      const result=clockForChart(civil,offset,mode.checked?lon.value:null);
      if(mode.checked)root.querySelector("#solar-summary").textContent=result?
        t("民用时间 ","Civil time ")+civil.replace("T"," ")+" → "+t("真太阳时 ","Apparent solar time ")+result.effective.replace("T"," ")+" ("+(result.correction>=0?"+":"")+result.correction+t(" 分钟"," min")+")":
        t("请检查日期、时间、经度和时区。","Check the date, time, longitude and UTC offset.");
      return result;
    }
  };
}
