const { chromium } = require(process.env.QIMING_PLAYWRIGHT_PATH || "playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const base = "http://127.0.0.1:3000";
const out = "qa-evidence";
fs.mkdirSync(out, {recursive:true});
const results=[];
async function check(name,fn){
  try{await fn();results.push({name,pass:true});console.log("PASS",name);}
  catch(e){results.push({name,pass:false,error:String(e)});console.error("FAIL",name,String(e));}
}
(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    for(const lang of ["zh","en"]){
      for(const width of [320,390,768,1024,1280,1440]){
        const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
        page.setDefaultTimeout(12000);
        await check(lang+" homepage "+width+"px",async()=>{
          const response=await page.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});
          assert.equal(response.status(),200);
          await page.locator("main h1").waitFor();
          await page.waitForFunction(l=>document.documentElement.lang===l+"-SG",lang);
          await page.evaluate(()=>document.fonts.ready);
          const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
          assert.ok(dimensions.scroll<=dimensions.viewport+2,JSON.stringify(dimensions));
          const header=page.locator("header").first();
          const seal=header.locator("[data-nav-seal]");
          await seal.waitFor({state:"visible"});
          await seal.evaluate(el=>el.decode());
          assert.ok(await seal.evaluate(el=>el.naturalWidth>0));
          assert.equal(await seal.getAttribute("src"),"/qiming-nav-round-wood-fire.webp");
          const headerSize=await header.evaluate(el=>({scroll:el.scrollWidth,width:el.clientWidth}));
          assert.ok(headerSize.scroll<=headerSize.width+2,JSON.stringify(headerSize));
          const hero=page.locator('img[alt*="Huang Qiming"],img[alt*="黄启明"]').first();
          await hero.waitFor({state:"visible"});
          await hero.evaluate(el=>el.decode());
          assert.ok(await hero.evaluate(el=>el.naturalWidth>0));
          const services=page.locator("#services");
          assert.equal(await services.locator("article").count(),2);
          assert.equal(await services.locator('img[src*="Strategic.png"],img[src*="Space.png"]').count(),0);
          const servicePhoto=services.locator("img").first();
          await servicePhoto.scrollIntoViewIfNeeded();
          await servicePhoto.evaluate(el=>el.decode());
          assert.ok(await servicePhoto.evaluate(el=>el.naturalWidth>0));
          await page.evaluate(()=>window.scrollTo(0,0));
          if(width===390){const photoTop=await hero.evaluate(el=>el.getBoundingClientRect().top+window.scrollY); assert.ok(photoTop<=680,"Mobile portrait begins too late: "+photoTop);console.log("METRIC",lang,"390 portrait top",Math.round(photoTop));}
          if([390,1440].includes(width)){
            await page.screenshot({path:out+"/"+lang+"-"+width+"-hero.png",animations:"disabled"});
            await page.locator("#decision-models").scrollIntoViewIfNeeded();
            await page.screenshot({path:out+"/"+lang+"-"+width+"-models.png",animations:"disabled"});
            await page.locator("#decision-models").getByRole("button",{name:lang==="zh"?/命中/:/Precision/}).click();
            await page.locator("#decision-models").getByRole("button",{name:lang==="zh"?/命中/:/Precision/}).getAttribute("aria-pressed").then(v=>assert.equal(v,"true"));
            await page.screenshot({path:out+"/"+lang+"-"+width+"-target-final.png",animations:"disabled"});
            if(width===390){await services.screenshot({path:out+"/"+lang+"-390-services.png",animations:"disabled"});}
            if(width===1440){for(const id of ["services","approach","cases","founder","enquiry"]){await page.locator("#"+id).scrollIntoViewIfNeeded();await page.locator("#"+id).screenshot({path:out+"/"+lang+"-"+id+".png",animations:"disabled"});}}
          }
        });
        if(lang==="zh"&&width===390){
          await check("mobile menu opens and closes via Escape",async()=>{
            await page.evaluate(()=>window.scrollTo(0,0));
            const menu=page.getByRole("button",{name:"打开菜单"});
            await menu.click();
            await page.locator("#mobile-navigation").waitFor({state:"visible"});
            assert.equal(await page.locator("#mobile-navigation").getByRole("link",{name:/企业案例/}).count(),1);
            await page.screenshot({path:out+"/zh-mobile-menu.png",animations:"disabled"});
            await page.keyboard.press("Escape");
            await page.locator("#mobile-navigation").waitFor({state:"hidden"});
          });
          await check("invalid consultation submission stays local",async()=>{
            let posted=false;
            await page.route("**/api/contact",r=>{posted=true;return r.abort()});
            await page.getByRole("button",{name:"提交私密咨询"}).click();
            await page.locator('input[name="phone"][aria-invalid="true"]').waitFor();
            assert.ok(await page.locator("#error-phone").isVisible());
            assert.ok(await page.locator("#error-consultationType").isVisible());
            assert.ok(await page.locator("#error-consent").isVisible());
            assert.equal(posted,false);
          });
          await check("language switch preserves home route",async()=>{
            await page.getByRole("button",{name:"Switch to English"}).click();
            await page.waitForURL("**/en");
            await page.waitForFunction(()=>document.documentElement.lang==="en-SG");
          });
        }
        await page.close();
      }
    }
    const animationPage=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
    animationPage.setDefaultTimeout(20000);
    await check("animated target auto-advances and stops at precision",async()=>{
      await animationPage.goto(base+"/en",{waitUntil:"domcontentloaded"});
      const target=animationPage.locator("#decision-models article").first();
      await target.scrollIntoViewIfNeeded();
      const precision=target.getByRole("button",{name:/Precision/});
      await animationPage.waitForFunction(()=>Array.from(document.querySelectorAll("#decision-models article:first-child button")).some(b=>b.textContent.includes("Precision")&&b.getAttribute("aria-pressed")==="true"),null,{timeout:25000});
      assert.equal(await precision.getAttribute("aria-pressed"),"true");
      await target.getByRole("button",{name:"Replay"}).waitFor();
    });
    await check("gyroscope runs and returns to stable axis",async()=>{
      const gyro=animationPage.locator("#decision-models article").nth(1);
      const button=gyro.getByRole("button",{name:"Simulate change"});
      await button.click();
      await gyro.getByText("CALIBRATING",{exact:true}).waitFor();
      await gyro.getByText("AXIS ALIGNED",{exact:true}).waitFor({timeout:12000});
      assert.equal(await button.isEnabled(),true);
    });
    await animationPage.close();
    const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"reduce"});
    for(const lang of ["zh","en"])for(const route of ["personal-advisory","feng-shui-planning","case-studies","founder","insights","contact"]){
      await check(lang+"/"+route+" route",async()=>{
        if(route==="contact"){
          const response=await page.request.get(base+"/"+lang+"/"+route,{maxRedirects:0});
          assert.ok([301,302,303,307,308].includes(response.status()),"Expected WhatsApp redirect: "+response.status());
          assert.equal(response.headers().location,"https://wa.me/6589418791");
          return;
        }
        const response=await page.goto(base+"/"+lang+"/"+route,{waitUntil:"domcontentloaded"});
        assert.equal(response.status(),200);
        await page.locator("h1").first().waitFor();
        const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
        if(route==="case-studies"){
          assert.equal(await page.locator("#leoch").count(),1);
          assert.equal(await page.locator("#singapore-sme").count(),1);
        }
      });
    }
    await page.close();
    for(const lang of ["zh","en"])for(const width of [390,1440]){
      const interactive=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      await check(lang+" interactive advisory "+width+"px",async()=>{
        await interactive.goto(base+"/"+lang+"/personal-advisory",{waitUntil:"domcontentloaded"});
        await interactive.locator("[data-tier='1']").click();
        assert.equal(await interactive.locator("[data-tier='1']").getAttribute("aria-pressed"),"true");
        await interactive.locator("[data-card-topic='1-1']").click();
        assert.equal(await interactive.locator("[data-builder-topic='1']").getAttribute("aria-pressed"),"true");
        await interactive.locator("[data-goal='2']").click();
        await interactive.locator("[data-context]").fill("QA sample");
        const url=new URL(await interactive.locator("[data-enquiry-link]").getAttribute("href"));
        assert.equal(url.hostname,"wa.me");assert.equal(url.pathname,"/6589418791");
        assert.ok(url.searchParams.get("text").includes(lang==="zh"?"合作伙伴评估":"Partner assessment"));
        assert.ok(url.searchParams.get("text").includes("QA sample"));
        await interactive.locator("#consultation-builder").screenshot({path:out+"/"+lang+"-"+width+"-interactive-advisory.png",animations:"disabled"});
        await interactive.locator("[data-builder-tier='2']").click();
        assert.equal(await interactive.locator("[data-enquiry-disabled]").isDisabled(),true);
        await interactive.getByRole("button",{name:lang==="zh"?"重新选择":"Reset",exact:true}).click();
        assert.equal(await interactive.locator("[data-context]").inputValue(),"");
        const size=await interactive.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
      });
      await interactive.close();
    }
    for(const lang of ["zh","en"])for(const width of [390,1440]){
      const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      await check(lang+" interactive spatial explorer "+width+"px",async()=>{
        await p.goto(base+"/"+lang+"/feng-shui-planning",{waitUntil:"domcontentloaded"});
        await p.locator("[data-space-property='0']").click();
        await p.locator("[data-space-zone='0']").click();
        await p.locator("[data-space-zone='1']").click();
        assert.equal(await p.locator("[data-space-zone='1']").getAttribute("aria-pressed"),"true");
        await p.locator("[data-space-zone='0']").click();
        assert.equal(await p.locator("[data-space-zone='0']").getAttribute("aria-pressed"),"false");
        await p.locator("[data-space-kind='1']").click();
        assert.equal(await p.locator("[data-space-disabled]").isDisabled(),true);
        assert.equal(await p.locator("[data-space-zone='1']").getAttribute("aria-pressed"),"false");
        await p.locator("[data-space-property='0']").click();
        await p.locator("[data-space-zone='0']").click();
        await p.locator("[data-space-zone='2']").click();
        await p.locator("[data-space-phase='1']").click();
        await p.locator("[data-space-goal='2']").click();
        await p.locator("[data-space-plan='0']").click();
        await p.locator("[data-space-context]").fill("QA example");
        const url=new URL(await p.locator("[data-space-enquiry]").getAttribute("href"));
        assert.equal(url.hostname,"wa.me");assert.equal(url.pathname,"/6589418791");
        assert.ok(url.searchParams.get("text").includes(lang==="zh"?"管理者空间":"Leadership"));
        assert.ok(url.searchParams.get("text").includes("QA example"));
        await p.locator("#space-explorer").screenshot({path:out+"/"+lang+"-"+width+"-spatial-explorer.png",animations:"disabled"});
        await p.locator("[data-space-reset]").click();
        assert.equal(await p.locator("[data-space-disabled]").isDisabled(),true);
        assert.equal(await p.locator("[data-space-context]").inputValue(),"");
        const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
      });
      await p.close();
    }
    for(const lang of ["zh","en"])for(const width of [320,390,1280,1440]){
      const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      await p.context().route(/googletagmanager\.com|googleadservices\.com|doubleclick\.net|bzrcdn\.openai\.com|wa\.me/,route=>route.abort());
      await check(lang+" course pathway "+width+"px",async()=>{
        const response=await p.goto(base+"/"+lang+"/courses",{waitUntil:"domcontentloaded"});
        assert.equal(response.status(),200);
        assert.ok(!/(?:S\$|SGD)\s*\d/i.test(await p.locator("main").innerText()),"Public course fee displayed");
        await p.locator("[data-palace='9']").click();
        assert.equal(await p.locator("[data-palace='9']").getAttribute("aria-pressed"),"true");
        assert.ok((await p.locator("[data-palace-title]").innerText()).includes(lang==="zh"?"离":"Li"));
        await p.locator("[data-course-case-option='1']").click();
        await p.locator("[data-course-case-feedback]").waitFor({state:"visible"});
        const portrait=p.locator("#course-mentor img");
        await portrait.scrollIntoViewIfNeeded();
        await portrait.evaluate(el=>el.decode());
        assert.ok(await portrait.evaluate(el=>el.naturalWidth>0));
        await p.locator("[data-course-experience='0']").click();
        await p.locator("[data-course-goal='3']").click();
        assert.equal(await p.locator("[data-recommended-level]").getAttribute("data-recommended-level"),"0");
        await p.locator("[data-apply-recommendation]").click();
        assert.equal(await p.locator("[data-enquiry-level='0']").getAttribute("aria-pressed"),"true");
        await p.locator("[data-course-reset]").click();
        await p.locator("[data-course-level='3']").click();
        assert.equal(await p.locator("[data-enquiry-level='3']").getAttribute("aria-pressed"),"true");
        await p.locator("[data-course-experience='2']").click();
        await p.locator("[data-course-goal='3']").click();
        await p.locator("[data-course-notes]").fill("QA course enquiry");
        const u=new URL(await p.locator("[data-course-whatsapp]").getAttribute("href"));
        assert.equal(u.hostname,"wa.me");assert.equal(u.pathname,"/6589418791");
        assert.ok(u.searchParams.get("text").includes(lang==="zh"?"弟子班":"Disciple Programme"));
        assert.ok(u.searchParams.get("text").includes("QA course enquiry"));
        // Capture analytics locally; block outbound navigation without sending live conversions.
        await p.evaluate(()=>{
          window.__courseQaEvents=[];
          window.gtag=(...args)=>window.__courseQaEvents.push(args);
          window.oaiq=()=>{};
          document.addEventListener("click",e=>{if(e.target.closest?.("[data-course-whatsapp],[data-course-hero-whatsapp]"))e.preventDefault();},true);
        });
        await p.locator("[data-course-whatsapp]").click();
        const events=await p.evaluate(()=>window.__courseQaEvents);
        const clicks=events.filter(e=>e[0]==="event"&&e[1]==="whatsapp_click");
        const conversions=events.filter(e=>e[0]==="event"&&e[1]==="conversion");
        assert.equal(clicks.length,1);assert.equal(conversions.length,1);
        assert.equal(clicks[0][2].service_type,"course_enquiry");
        assert.equal(clicks[0][2].course_level,"disciple");
        assert.equal(clicks[0][2].course_placement,"learning_brief");
        assert.equal(clicks[0][2].page_language,lang);
        assert.equal(conversions[0][2].event_label,"course_enquiry");
        assert.ok(conversions[0][2].send_to.startsWith("AW-"));
        assert.ok(!JSON.stringify(events).includes("QA course enquiry"));
        assert.ok(!Object.hasOwn(clicks[0][2],"link_url"));
        await p.locator("[data-course-hero-whatsapp]").click();
        const heroEvents=await p.evaluate(()=>window.__courseQaEvents);
        assert.equal(heroEvents.filter(e=>e[1]==="conversion").length,2);
        assert.equal(heroEvents.filter(e=>e[1]==="whatsapp_click")[1][2].course_placement,"hero");
        await p.locator("[data-course-reset]").click();
        assert.equal(await p.locator("[data-course-level='0']").getAttribute("aria-pressed"),"true");
        assert.equal(await p.locator("[data-course-notes]").inputValue(),"");
        const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
        if(width<1280){await p.locator('button[aria-controls="mobile-navigation"]').click();await p.locator('#mobile-navigation a[href="/'+lang+'/courses"]').waitFor({state:"visible"});}
        else{await p.locator('header a[href="/'+lang+'/courses"]').waitFor({state:"visible"});}
        if(width<1280)await p.keyboard.press("Escape");
        await p.evaluate(()=>window.scrollTo(0,0));
        await p.screenshot({path:out+"/"+lang+"-"+width+"-courses.png",animations:"disabled"});
        await p.locator("#course-pathway").screenshot({path:out+"/"+lang+"-"+width+"-course-pathway.png",animations:"disabled"});
        if([390,1440].includes(width)){await p.locator("#course-studio").screenshot({path:out+"/"+lang+"-"+width+"-course-studio.png",animations:"disabled"});await p.locator("#course-mentor").screenshot({path:out+"/"+lang+"-"+width+"-course-mentor.png",animations:"disabled"});}
      });await p.close();
    }
    await check("legacy registration redirects without public price or PayNow",async()=>{
      const p=await browser.newPage();
      try{await p.goto(base+"/course-registration?course=qimen-foundation",{waitUntil:"domcontentloaded"});assert.ok(new URL(p.url()).pathname.endsWith("/courses"));await p.locator("[data-course-whatsapp]").waitFor();assert.equal(await p.locator("main img[alt*=PayNow]").count(),0);assert.ok(!/(?:S\$|SGD)\s*\d/i.test(await p.locator("main").innerText()));}finally{await p.close();}
    });
    for(const width of [320,390,1440]) await check("public study workshop "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      const errors=[];p.on("pageerror",e=>errors.push(e.message));
      try{
        const response=await p.goto(base+"/study",{waitUntil:"load"});assert.equal(response.status(),200);
        assert.ok(new URL(p.url()).pathname==="/study.html");
        await p.locator('nav [data-go="chart"]').click();
        await p.locator("#teach-demo").click();
        await p.locator('[data-teach-step="9"]').first().click();
        const result=await p.locator("#teach-output").innerText();
        assert.ok(result.includes("阴遁")||result.includes("日空子丑"));
        assert.ok(result.includes("天芮、天禽"));assert.ok(result.includes("时马亥"));
        assert.equal(await p.locator("#teach-output .board .cell").count(),9);
        assert.equal(errors.length,0,errors.join("\n"));
        const sizes=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));assert.ok(sizes.scroll<=sizes.width+2,JSON.stringify(sizes));
        await p.locator("#nine-step").screenshot({path:out+"/study-"+width+".png",animations:"disabled"});
        await p.goto(base+"/zh/courses");await p.locator("[data-study-entry]").click();await p.locator("nav [data-go=chart]").waitFor();
        assert.equal(new URL(p.url()).pathname,"/study.html");
      }finally{await p.close()}
    });
    for(const lang of ["zh","en"])for(const width of [390,1280,1440])await check(lang+" academy main navigation "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try{
        const response=await p.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});assert.equal(response.status(),200);
        if(width<1280)await p.locator('button[aria-controls="mobile-navigation"]').click();
        const scope=width<1280?p.locator("#mobile-navigation"):p.locator("header").first();
        const a=scope.locator('a[href="/study.html"]');
        await a.waitFor({state:"visible"});
        assert.ok((await a.innerText()).includes(lang==="zh"?"奇门学堂":"Academy"));
        const bounds=await a.boundingBox(),header=await p.locator("header").first().boundingBox();
        assert.ok(bounds&&header&&bounds.x>=0&&bounds.x+bounds.width<=width+1,"academy nav clipped");
        await a.click();await p.waitForURL("**/study.html");await p.locator("nav [data-go=chart]").waitFor({state:"visible"});
        await p.locator('nav [data-go="chart"]').click();await p.locator("#teach-demo").click();await p.locator('[data-teach-step="9"]').first().click();
        assert.ok((await p.locator("#teach-output").innerText()).includes("时马亥"));
      }finally{await p.close()}
    });
    await check("interactive reference chart puzzle",async()=>{
      const p=await browser.newPage({viewport:{width:390,height:900}});const errors=[];p.on("pageerror",e=>errors.push(e.message));
      try{await p.goto(base+"/study.html");await p.locator('nav [data-go="chart"]').click();await p.locator("#interactive-workshop").waitFor();
      await p.locator('[data-game-token="戊"]').click();await p.locator('[data-game-cell="1"]').click();assert.ok((await p.locator("#interactive-workshop [role=status]").innerText()).includes("不正确"));
      for(const [n,v] of [[7,"戊"],[6,"己"],[5,"庚"],[4,"辛"],[3,"壬"],[2,"癸"],[1,"丁"],[9,"丙"],[8,"乙"]]){if(await p.locator('[data-game-token="'+v+'"]').getAttribute("aria-pressed")!=="true")await p.locator('[data-game-token="'+v+'"]').click();await p.locator('[data-game-cell="'+n+'"]').click()}
      await p.locator("[data-game-check]").click();assert.ok((await p.locator("#interactive-workshop [role=status]").innerText()).includes("全部正确"));await p.locator("[data-game-next]").click();assert.ok((await p.locator("#interactive-workshop").innerText()).includes("第 2 / 6"));
      await p.locator('[data-game-mode="exam"]').click();await p.locator('[data-game-token="戊"]').click();await p.locator('[data-game-cell="1"]').click();assert.equal(await p.locator('[data-game-cell="1"]').innerText().then(s=>s.includes("戊")),true);
      assert.ok(await p.locator("[data-game-hint]").isDisabled());await p.locator("[data-game-check]").click();assert.ok((await p.locator("#interactive-workshop [role=status]").innerText()).includes("尚未完成"));assert.equal(errors.length,0,errors.join("\n"));
      await p.locator("#interactive-workshop").screenshot({path:out+"/interactive-puzzle.png"});
      }finally{await p.close()}
    });
    await check("WASM automatic chart actual browser 390px",async()=>{const p=await browser.newPage({viewport:{width:390,height:900}});try{await p.goto(base+"/study.html");await p.locator('nav [data-go="chart"]').click();await p.locator("[data-chart-auto-entry]").click();await p.waitForURL("**/study-auto.html");await p.locator("#auto-ref").waitFor();await p.locator("#auto-ref").click();await p.locator("[data-auto-palace]").first().waitFor();assert.equal(await p.locator("[data-auto-palace]").count(),9);assert.ok((await p.locator("#qiming-auto").innerText()).includes("阴遁7局"));assert.ok((await p.locator('[data-auto-palace="9"]').innerText()).includes("禽芮"));await p.locator("#auto-date").fill("2026-12-07T19:52");await p.locator("#auto-calc").click();assert.ok((await p.locator("#qiming-auto [role=status]").innerText()).includes("排盘成功"));await p.locator("#auto-date").fill("2026-12-07T21:40");await p.locator("#auto-calc").click();assert.equal(await p.locator("[data-auto-palace]").count(),9);assert.ok(!(await p.locator("body").innerText()).includes("排盘引擎：qimen-rs"));assert.ok((await p.locator("#qiming-auto").innerText()).includes("丁亥"));await p.locator("#auto-ref").click();await p.locator("#auto-next").click();assert.ok((await p.locator("#qiming-auto").innerText()).includes("丁亥"));assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven-host"]').innerText(),"庚");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven"]').innerText(),"癸");assert.equal(await p.locator('[data-auto-palace="5"]').getAttribute("aria-pressed"),"false");assert.ok((await p.locator('[data-auto-palace="9"] .chart-marks').innerText()).includes("○"));assert.ok((await p.locator('[data-auto-palace="4"] .chart-marks').innerText()).includes("马"));await p.locator("#auto-mask").click();assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven"]').innerText(),"？");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="earth"]').innerText(),"丁");assert.equal(await p.locator('[data-auto-palace="2"] [data-plate="earth"]').innerText(),"癸");assert.equal(await p.locator('[data-auto-palace="2"] [data-plate="earth-host"]').innerText(),"庚");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven-host"]').innerText(),"？");assert.equal(await p.locator('[data-auto-palace="5"] [data-plate="heaven"]').innerText(),"");await p.locator('[data-auto-palace="1"]').click();assert.ok((await p.locator("#auto-detail").innerText()).includes("坎一"));}finally{await p.close()}});
    for(const width of [320,390,1440])await check("professional chart workspace "+width+"px",async()=>{const p=await browser.newPage({viewport:{width,height:900}});try{await p.goto(base+"/study-auto.html");await p.locator("#auto-ref").click();await p.locator(".chart-area .board").waitFor();const b=await p.locator(".chart-area .board").boundingBox();const r=await p.locator(".chart-result").boundingBox();assert.ok(b.width>=(width>=1440?600:width-60),JSON.stringify(b));const dims=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);assert.ok(dims[0]<=dims[1]+2,JSON.stringify(dims));assert.equal(await p.getByText("第三方软件许可",{exact:true}).count(),0);assert.equal(await p.locator("[data-auto-palace]").count(),9);if(width>=1440)assert.ok(b.y-r.y<70,"desktop chart below metadata");await p.screenshot({path:out+"/auto-workspace-"+width+".png",fullPage:true});}finally{await p.close()}});
  } finally {await browser.close();fs.writeFileSync(out+"/results.json",JSON.stringify(results,null,2));}
  const failed=results.filter(x=>!x.pass);console.log("RESULT",results.length-failed.length+"/"+results.length);
  if(failed.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
