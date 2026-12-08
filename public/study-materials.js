// Tables transcribed from the Qiming Dunjia foundation course slides.
const studyReferenceTables = {
  "六十甲子": [
    ["六旬","遁仪","旬空","甲","乙","丙","丁","戊","己","庚","辛","壬","癸"],
    ["甲子旬","遁戊","戌亥","甲子","乙丑","丙寅","丁卯","戊辰","己巳","庚午","辛未","壬申","癸酉"],
    ["甲戌旬","遁己","申酉","甲戌","乙亥","丙子","丁丑","戊寅","己卯","庚辰","辛巳","壬午","癸未"],
    ["甲申旬","遁庚","午未","甲申","乙酉","丙戌","丁亥","戊子","己丑","庚寅","辛卯","壬辰","癸巳"],
    ["甲午旬","遁辛","辰巳","甲午","乙未","丙申","丁酉","戊戌","己亥","庚子","辛丑","壬寅","癸卯"],
    ["甲辰旬","遁壬","寅卯","甲辰","乙巳","丙午","丁未","戊申","己酉","庚戌","辛亥","壬子","癸丑"],
    ["甲寅旬","遁癸","子丑","甲寅","乙卯","丙辰","丁巳","戊午","己未","庚申","辛酉","壬戌","癸亥"]
  ],
  "八神": [
    ["八神","五行","基本象意"],
    ["值符","木","统领、主事、权贵"],
    ["螣蛇","火","缠绕、反复、虚惊、变化"],
    ["太阴","金","隐密、细致、暗中筹划"],
    ["六合","木","聚合、媒介、联络、协作"],
    ["白虎","金","强硬、冲突、压力"],
    ["玄武","水","隐情、模糊、遗漏"],
    ["九地","土","低处、沉稳、积累"],
    ["九天","金","高处、远方、拓展"]
  ],
  "九星": [
    ["九星","本宫","五行","基本象意"],
    ["天蓬","坎一","水","胆略、冒险、承担风险"],
    ["天芮","坤二","土","问题、负担、学习"],
    ["天冲","震三","木","启动、速度、行动"],
    ["天辅","巽四","木","文教、辅导、辅助"],
    ["天禽","中五","土","居中、协调、统筹"],
    ["天心","乾六","金","谋划、判断、精细"],
    ["天柱","兑七","金","言说、争辩、表达"],
    ["天任","艮八","土","承担、稳定、持久"],
    ["天英","离九","火","显耀、文采、展示"]
  ],
  "八门": [
    ["八门","本宫","五行","基本象意"],
    ["休门","坎一","水","休息、调和、往来"],
    ["生门","艮八","土","生长、收益、经营、产业"],
    ["伤门","震三","木","竞争、冲撞、损伤"],
    ["杜门","巽四","木","闭藏、阻隔、保密、专技"],
    ["景门","离九","火","显现、文书、展示"],
    ["死门","坤二","土","终止、停滞、收尾"],
    ["惊门","兑七","金","惊疑、消息、口舌"],
    ["开门","乾六","金","开启、公开、通行、办事"]
  ],
  "节气定局": [
    ["阳遁节气","上、中、下元","阴遁节气","上、中、下元"],
    ["冬至、惊蛰","一、七、四","夏至、白露","九、三、六"],
    ["小寒","二、八、五","小暑","八、二、五"],
    ["大寒、春分","三、九、六","大暑、秋分","七、一、四"],
    ["立春","八、五、二","立秋","二、五、八"],
    ["雨水","九、六、三","处暑","一、四、七"],
    ["清明、立夏","四、一、七","寒露、立冬","六、九、三"],
    ["谷雨、小满","五、二、八","霜降、小雪","五、八、二"],
    ["芒种","六、三、九","大雪","四、七、一"]
  ]
};

const studyReferenceTopics = [
  ["六十甲子旬首", "Six Cycle Heads", "六十甲子"],
  ["时支查驿马", "Travel Horse by Hour Branch", "时支查驿马"],
  ["八神", "Eight Deities", "八神"],
  ["九星", "Nine Stars", "九星"],
  ["八门", "Eight Gates", "八门"],
  ["十干克应", "Stem Combinations", "十干克应"],
  ["节气定局", "Solar Terms & Formation", "节气定局"],
];

const studyMeaningEnglish = {
  八神: [
    "Leadership, responsibility, authority", "Entanglement, repetition, false alarms, change",
    "Discretion, attention to detail, planning behind the scenes", "Gathering, mediation, contacts, collaboration",
    "Firmness, conflict, pressure", "Hidden details, ambiguity, omissions",
    "Low places, stability, accumulation", "High places, distance, expansion",
  ],
  九星: [
    "Courage, adventure, risk-taking", "Problems, burdens, learning",
    "Initiation, speed, action", "Education, guidance, assistance",
    "Central coordination, integration", "Planning, judgment, precision",
    "Speech, debate, expression", "Responsibility, stability, endurance", "Prominence, literary talent, presentation",
  ],
  八门: [
    "Rest, harmony, exchanges", "Growth, returns, operations, industry",
    "Competition, collisions, injury", "Closure, barriers, confidentiality, specialist skills",
    "Visibility, documents, presentation", "Termination, stagnation, winding down",
    "Doubt, news, verbal disputes", "Opening, publicity, passage, getting things done",
  ],
};

// Heaven stems run down the rows, Earth stems across the columns.
const stemPatternRows = [
  "日奇伏吟 奇仪顺遂 奇仪相佐 利阴害阳 日奇入雾 日奇被刑 青龙逃走 日奇入地 奇逢罗网",
  "日月并行 月奇悖师 星奇朱雀 飞鸟跌穴 火孛入刑 荧入太白 月奇遇合 火入天罗 华盖孛师",
  "人遁 星随月转 奇入太阴 青龙转光 火入勾陈 年月日时格 朱雀入狱 五神互合 朱雀投江",
  "青龙合灵 青龙返首 青龙耀明 伏吟 贵人入狱 值符飞宫 青龙折足 龙入天牢 青龙华盖",
  "墓神不明 火孛地户 朱雀入墓 犬遇青龙 地户逢鬼 刑格 游魂入墓 地网高张 地刑玄武",
  "太白逢星 太白入荧 亭亭之格 天乙伏宫 官符刑格 战格 白虎干格 上格 大格",
  "白虎猖狂 干合悖师 狱神得奇 困龙被伤 入狱自刑 白虎出力 伏吟天庭 凶蛇入狱 天牢盖",
  "小蛇 水蛇入火 干合蛇刑 蛇化龙 凶蛇入狱 太白擒蛇 螣蛇相缠 蛇入地罗 幼女奸淫（古称）",
  "华盖蓬星 华盖孛师 螣蛇天矫 天乙会合 华盖地户 太白入网 网盖天牢 复见螣蛇 天网四张",
];
function stemReference(query, copy, table, empty) {
  const stems = Array.from("乙丙丁戊己庚辛壬癸");
  const term = query.trim().replace(/\s/g, "").replace(/[＋+]/g, "加");
  const groups = stemPatternRows.map((line, i) => {
    const rows = line.split(" ").map((name, j) => [stems[i] + "加" + stems[j], name])
      .filter(([pair, name]) => pair.includes(term) || name.includes(term));
    if (!rows.length) return "";
    return `<details ${term || i === 0 ? "open" : ""}><summary style="cursor:pointer;padding:.7em 0"><b>${copy("天盘", "Heaven stem ")}${stems[i]}</b></summary>${table(copy(["天地盘组合","传统格名"],["Heaven + Earth","Traditional Chinese name"]),rows)}</details>`;
  }).join("");
  return `<p>${copy("同宫先读天盘，再读地盘。甲藏六仪，盘上九干相配，共八十一组。", "Read the Heaven stem first and the Earth stem second in the same palace. Jia is hidden, leaving nine visible stems and 81 ordered pairs.")}</p>
  <h3>${copy("看图像，记顺序","Picture the order")}</h3>
  <p>${copy("戊加丙，龙回头；丙加戊，鸟归巢。先想一条龙回头望，再想一只鸟落回窝。回头记「青龙返首」，归巢记「飞鸟跌穴」。", "Wu over Bing: picture a dragon looking back (青龙返首). Reverse the stems: a bird drops into its nest (飞鸟跌穴).")}</p>
  <p>${copy("再记一对动态相反的画面：乙加辛，青龙逃走；辛加乙，白虎猖狂。一退一进，次序就有了画面。", "Yi over Xin: a green dragon flees. Xin over Yi: a white tiger charges. Retreat and advance give the two orders distinct images.")}</p>
  <p class="small">${copy("查格可输入「戊加丙」「戊+丙」或「青龙」。格名是读盘线索，实际还须看门、星、落宫。例如戊加丙遇迫、墓、刑，原有吉意可变。", "Search by Chinese pair or name, such as 戊+丙 or 青龙. Check gates, stars and palace conditions before interpreting a name. Pressure, tomb or punishment can modify 戊加丙.")}</p>
  ${groups || empty}
  <p class="small">${copy("据《奇门遁甲秘笈大全·十干克应诀》，参校《奇门遁甲入门基础》卷下。不同本子有异名，如乙加己又作「日奇入墓」。丁加乙条题「人遁」，完整遁格须另核成格条件。旧格名供识读，不据此指认现实人物行为。", "Names follow the cited editions. Editions differ, for example 日奇入墓 for 乙加己. A full Ren Dun formation requires additional conditions. Historical labels alone do not establish anyone’s conduct.")}</p>`;
}

function renderStudyReference(topicLabel, query) {
  const topic=studyReferenceTopics.find(([label])=>label===topicLabel);
  if(!topic)return "";
  const [zhTitle,enTitle,key]=topic;
  const english=academyLocale==="en";
  const copy=(zh,en)=>english?en:zh;
  const [sourceHeaders,...sourceRows]=studyReferenceTables[key] || [];
  const elementEnglish={木:"Wood",火:"Fire",土:"Earth",金:"Metal",水:"Water"};
  const toNumber={一:"1",二:"2",三:"3",四:"4",五:"5",六:"6",七:"7",八:"8",九:"9"};
  const normalize=value=>value.trim().toLowerCase();
  const matches=(source,shown)=>[...source,...shown].some(value=>normalize(value).includes(normalize(query)));
  const empty=`<p class="small">${copy("未找到相关知识点。","No matching entries.")}</p>`;
  function table(headers,rows){
    if(!rows.length)return empty;
    const thead=headers.map(label=>`<th scope="col">${esc(label)}</th>`).join("");
    const body=rows.map(([label,...cells])=>
      `<tr><th scope="row">${esc(label)}</th>${cells.map(cell=>Array.isArray(cell)
        ?`<td><span class="material-pairs">${cell.map(pair=>`<span>${esc(pair)}</span>`).join("")}</span></td>`
        :`<td>${esc(cell)}</td>`).join("")}</tr>`).join("");
    return `<table class="material-table"><thead><tr>${thead}</tr></thead><tbody>${body}</tbody></table>`;
  }
  let contents;
  if(key==="十干克应"){
    contents=stemReference(query, copy, table, empty);
  }else if(key==="时支查驿马"){
    const horseGroups=[
      ["寅、午、戌","申","Yin, Wu, Xu","Shen"],
      ["巳、酉、丑","亥","Si, You, Chou","Hai"],
      ["亥、卯、未","巳","Hai, Mao, Wei","Si"],
      ["申、子、辰","寅","Shen, Zi, Chen","Yin"],
    ];
    const rows=horseGroups.filter(group=>matches(group,[])).map(([hours,horse,romanHours,romanHorse])=>
      english?[`${hours} (${romanHours})`,`${horse} (${romanHorse})`]:[hours,horse]);
    contents=`<p>${copy("取时柱的地支，在左栏找到该时支，右栏即为驿马（马星）。","Find the branch of the hour pillar in the left column, then read its Travel Horse branch on the right.")}</p>`
      +table(copy(["时支","驿马（马星）"],["Hour branch","Travel Horse"]),rows)
      +`<p class="small material-note">${copy("例：丙午时，时支为午。午在「寅、午、戌」一组，马星为申。","Example: In a Bing-Wu hour, Wu belongs to the Yin–Wu–Xu group, so the Travel Horse is Shen.")}</p>`;
  }else if(key==="六十甲子"){
    const rows=sourceRows.filter(row=>matches(row,row)).map(([head,hidden,voids,...pairs])=>[head,hidden,voids,pairs]);
    contents=table(copy(["旬首","遁仪","旬空","旬内十组干支"],["Cycle head","Hidden stem","Void branches","Ten stem–branch pairs"]),rows);
    contents+=`<p class="small material-note">${copy("时干由日干起子时顺推。","Derive the hour stem from the day stem, beginning at the Zi hour.")}</p>`;
  }else if(key==="节气定局"){
    const panels=[0,2].map(offset=>{
      const name=offset===0?copy("阳遁节气","Yang Dun Solar Terms"):copy("阴遁节气","Yin Dun Solar Terms");
      const rows=sourceRows.map(source=>{
        const terms=source[offset],formations=source[offset+1];
        const shown=english?[academyText(terms),formations.split("、").map(n=>toNumber[n]).join(" / ")]:[terms,formations];
        return {source:[terms,formations],shown};
      }).filter(row=>matches(row.source,row.shown)).map(row=>row.shown);
      return rows.length?table([name,copy("上、中、下元","Upper / Middle / Lower")],rows):"";
    }).filter(Boolean).join("");
    const note=copy(
      "日符头为本日或此前最近的甲日、己日。子午卯酉上元，寅申巳亥中元，辰戌丑未下元。",
      "The day marker is the current or most recent Jia or Ji day. Zi, Wu, Mao and You mark the upper yuan. Yin, Shen, Si and Hai mark the middle yuan. Chen, Xu, Chou and Wei mark the lower yuan."
    );
    contents=`<p class="small">${note}</p><div class="material-solar">${panels||empty}</div>`;
  }else{
    const headers=english?(key==="八神"?[enTitle,"Element","Basic meanings"]:[enTitle,"Home palace","Element","Basic meanings"]):sourceHeaders;
    const rows=sourceRows.map((source,i)=>{
      const shown=[...source];
      if(english){shown[shown.length-2]=elementEnglish[shown.at(-2)];shown[shown.length-1]=studyMeaningEnglish[key][i];}
      return {source,shown};
    }).filter(row=>matches(row.source,row.shown)).map(row=>row.shown);
    contents=table(headers,rows);
    if(key==="八神")contents+=`<p class="small material-note">${copy("五行归属沿用本课件口径。","Element assignments follow this course’s convention.")}</p>`;
  }
  return `<section class="material-reference" translate="no" lang="${english?"en":"zh-Hans"}"><h2>${copy(zhTitle,enTitle)}</h2>${contents}</section>`;
}
