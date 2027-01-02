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
          assert.ok(await seal.evaluate(el=>el.tagName.toLowerCase()==="svg" && el.getBoundingClientRect().width>0));
          const headerSize=await header.evaluate(el=>({scroll:el.scrollWidth,width:el.clientWidth}));
          assert.ok(headerSize.scroll<=headerSize.width+2,JSON.stringify(headerSize));
          const hero=page.locator('img[alt*="Huang Qiming"],img[alt*="黄启明"]').first();
          await hero.waitFor({state:"visible"});
          await hero.evaluate(el=>el.decode());
          assert.ok(await hero.evaluate(el=>el.naturalWidth>0));
          const sticky=page.locator("[data-sticky-whatsapp]");
          assert.equal(await sticky.isVisible(),width<768);
          assert.equal(await sticky.getAttribute("data-conversion"),"general_whatsapp_enquiry");
          const contactUrl=new URL(await sticky.getAttribute("href"));
          assert.equal(contactUrl.hostname,"wa.me");assert.equal(contactUrl.pathname,"/6589418791");
          assert.ok(!/bazi|八字/i.test(contactUrl.searchParams.get("text")||""));
          assert.equal(await header.locator("[data-nav-contact]").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(87, 28, 36)");
          if(width<768){
            const bounds=await sticky.boundingBox();
            assert.ok(bounds.width>=44 && bounds.width<=50 && Math.abs(bounds.width-bounds.height)<=1 && bounds.height>=44 && bounds.x>=width-bounds.width-25 && bounds.y+bounds.height<=900);
            assert.equal(await sticky.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(87, 28, 36)");
            assert.ok(await page.evaluate(()=>parseFloat(getComputedStyle(document.body).paddingBottom)>=64));
          }
          const services=page.locator("#services");
          const serviceHeading=services.locator("#services-heading");
          if(lang==="zh"){
            const phrases=serviceHeading.locator("[data-service-heading-phrase]");
            assert.deepEqual(await phrases.allTextContents(),["企业风水 ·","居家风水 ·","奇门决策"]);
            assert.ok(await phrases.evaluateAll(els=>els.every(el=>getComputedStyle(el).whiteSpace==="nowrap"&&el.getBoundingClientRect().width<=el.parentElement.clientWidth+1)));
          }
          if(width<640){
            const textSizes=await serviceHeading.evaluate(el=>({title:parseFloat(getComputedStyle(el).fontSize),scroll:el.scrollWidth,width:el.clientWidth}));
            assert.ok(textSizes.title>=20&&textSizes.title<=26&&textSizes.scroll<=textSizes.width+1,JSON.stringify(textSizes));
            assert.ok(await services.locator('[data-service-card="feng-shui"] h3').evaluate(el=>(parseFloat(getComputedStyle(el).fontSize)>=20&&parseFloat(getComputedStyle(el).fontSize)<=23)));
          }
          if(width<768){
            await services.locator('[data-service-card="feng-shui"] h3').evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
            await page.waitForFunction(()=>document.querySelector("[data-sticky-whatsapp]")?.hasAttribute("data-services-visible"));
            await sticky.waitFor({state:"hidden"});
            assert.ok(await header.locator("[data-nav-contact]").isVisible(),"Header retains the WhatsApp entry while reading service cards");
            if(width===390) await page.screenshot({path:out+"/"+lang+"-390-services-reading.png",animations:"disabled"});
            if([320,390].includes(width)) await serviceHeading.screenshot({path:out+"/"+lang+"-"+width+"-services-heading.png",animations:"disabled"});
            await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
            await page.waitForFunction(()=>!document.querySelector("[data-sticky-whatsapp]")?.hasAttribute("data-services-visible"));
            await sticky.waitFor({state:"visible"});
          }
          assert.equal(await services.locator('[data-service-card="feng-shui"]').getByText(lang==="zh"?"项目实景":"Project photograph",{exact:true}).count(),1);
          const decision=services.locator('[data-service-card="decision"]');
          const model=decision.locator("[data-decision-stage]");
          const stages=model.locator("[data-decision-phase]");
          assert.deepEqual(await stages.allTextContents(),lang==="zh"?["观势","明局","谋定"]:["Observe","Discern","Decide"]);
          assert.equal(await model.getAttribute("data-decision-stage"),"0");
          assert.equal(await model.locator("a, a button").count(),0,"Stage controls must not be nested inside the card link");
          assert.equal(await decision.locator('a[href="/'+lang+'/personal-advisory"]').count(),1);
          if([320,390,1440].includes(width)){
            const before=page.url();
            assert.ok(await stages.evaluateAll(els=>els.every(el=>el.getBoundingClientRect().height>=44)));
            await stages.nth(1).click();
            assert.equal(await model.getAttribute("data-decision-stage"),"1");
            assert.equal(await stages.nth(1).getAttribute("aria-pressed"),"true");
            assert.equal(await model.locator("[data-decision-caption]").innerText(),lang==="zh"?"从复杂信息中识别核心问题。":"Identify the pivotal issue within complex information.");
            await stages.nth(2).focus();
            await stages.nth(2).press("Enter");
            assert.equal(await model.getAttribute("data-decision-stage"),"2");
            assert.equal(await stages.nth(2).getAttribute("aria-pressed"),"true");
            assert.equal(await page.url(),before,"Stage changes must not navigate away");
            if(width===390)await model.screenshot({path:out+"/"+lang+"-390-nine-palace.png",animations:"disabled"});
            await stages.nth(0).click();
            assert.equal(await model.getAttribute("data-decision-stage"),"0");
          }
          const prices=decision.locator("[data-service-prices] > span");
          assert.deepEqual(await prices.allTextContents(),lang==="zh"?["按咨询范围报价"]:["Scope-based quotation"]);
          assert.ok(await prices.evaluateAll(els=>els.every(el=>getComputedStyle(el).whiteSpace==="nowrap")));
          for(const card of await services.locator("article").all()) assert.equal(await card.locator("svg.lucide-arrow-up-right").count(),1);
          assert.equal(await services.locator("article").count(),3);
          for(const path of ["commercial-feng-shui","feng-shui-planning","personal-advisory"])assert.equal(await services.locator(`a[href="/${lang}/${path}"]`).count(),1);
          assert.equal(await page.locator("#cases article").count(),3);
          assert.equal(await page.locator("[data-testimonial-teaser]").getAttribute("href"),"/"+lang+"/case-studies#client-testimonials");
          assert.equal(await page.locator('iframe[src*="youtube-nocookie.com/embed/yYqZ3CXVTI4"]').count(),0);
          const featured=page.locator("[data-leoch-case]");
          assert.equal(await featured.count(),1);
          const featuredPhoto=featured.locator("img");
          assert.ok((await featuredPhoto.getAttribute("src")).includes("enterprise-4617.webp"));
          assert.equal(await featuredPhoto.getAttribute("alt"),lang==="zh"?"理士电池项目内部办公空间与动线实景":"Leoch project office interior and circulation");
          assert.deepEqual(await featured.locator("[data-leoch-tags] li").allTextContents(),lang==="zh"?["外局环境","办公动线","现场实勘"]:["Built environment","Office circulation","Site assessment"]);
          assert.equal(await featured.locator('a[href="/'+lang+'/case-studies#leoch"]').count(),1);
          if(width<640){
            const sizes=await featured.locator("h3").evaluate(el=>({title:parseFloat(getComputedStyle(el).fontSize),body:parseFloat(getComputedStyle(el.closest("article").querySelector("[data-leoch-summary]")).fontSize)}));
            assert.ok(sizes.title>=22 && sizes.title<=26 && sizes.body>=14 && sizes.body<=17,JSON.stringify(sizes));
          }
          if(width===390){
            await featuredPhoto.scrollIntoViewIfNeeded();
            await featuredPhoto.evaluate(el=>el.decode());
            assert.ok(await featuredPhoto.evaluate(el=>el.naturalWidth>0));
            await featured.screenshot({path:out+"/"+lang+"-390-featured-case.png",animations:"disabled"});
          }
          const enquiry=page.locator("#enquiry");
          assert.equal(await enquiry.count(),1);
          if(width<768){
            await enquiry.evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));
            await page.waitForFunction(()=>document.querySelector("[data-sticky-whatsapp]")?.getAttribute("data-enquiry-visible")==="true");
            await sticky.waitFor({state:"hidden"});
            assert.equal(await sticky.evaluate(el=>getComputedStyle(el).pointerEvents),"none");
            if(width===390)await page.screenshot({path:out+"/"+lang+"-390-enquiry-no-float.png",animations:"disabled"});
            await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
            await page.waitForFunction(()=>!document.querySelector("[data-sticky-whatsapp]")?.hasAttribute("data-enquiry-visible"));
            await sticky.waitFor({state:"visible"});
          }
          const contactCentre=page.locator("#consultation-centre");
          assert.equal(await contactCentre.count(),1);
          assert.equal(await contactCentre.locator("h2").innerText(),lang==="zh"?"咨询中心与联系方式":"Consultation Centre & Contact");
          assert.ok(await contactCentre.evaluate(el=>el===document.querySelector("main#main-content")?.lastElementChild),"Contact centre must be last main section, immediately before footer");
          assert.ok(await contactCentre.evaluate(el=>Boolean(document.querySelector("#enquiry").compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)));
          assert.equal(await contactCentre.locator('a[href="tel:+6589418791"]').count(),1);
          assert.equal(await contactCentre.locator('iframe[loading="lazy"]').count(),1);
          assert.ok(await page.locator("#method-summary-heading").evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#cases"))&Node.DOCUMENT_POSITION_FOLLOWING)));
          assert.equal(await page.locator("#founder").count(),1);
          assert.equal(await page.locator('a[href="/'+lang+'/commercial-feng-shui#commercial-video"]').count(),1);
          const featureVideo=page.locator("#featured-video");
          assert.equal(await featureVideo.count(),1);
          assert.ok(await featureVideo.evaluate(el=>Boolean(document.querySelector("#founder").compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)));
          assert.equal(await featureVideo.locator("iframe").count(),0,"Do not load YouTube iframe before user interaction");
          assert.equal(await featureVideo.locator('a[href="https://www.youtube.com/shorts/CQ6MlCq1Fdo"]').count(),1);
          if(width===390){
            await featureVideo.scrollIntoViewIfNeeded();
            await featureVideo.screenshot({path:out+"/"+lang+"-390-video.png",animations:"disabled"});
            await page.route("https://www.youtube-nocookie.com/**",route=>route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><html><body>Mock player for embed layout test</body></html>"}));
            await featureVideo.locator("[data-featured-video-open]").click();
            const player=featureVideo.locator("[data-featured-player]");
            assert.equal(await player.count(),1);
            assert.equal(new URL(await player.getAttribute("src")).pathname,"/embed/CQ6MlCq1Fdo");
            const size=await player.boundingBox();
            assert.ok(size.width>=200 && size.height>=200);
            assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
          }
          assert.equal(await page.locator("#activities").count(),0);
          assert.ok(await page.locator("#trust-summary").innerText().then(s=>s.includes("Google 5.0") && s.includes(lang==="zh"?"不贩卖焦虑":"No fear-based selling")));
          assert.ok(!(await page.locator("#trust-summary").innerText()).match(/37\s*(条评价|reviews)/i),"Fixed review count must not be displayed");
          assert.ok(!(await page.locator("#trust-summary").innerText()).match(/此前核实记录|previously recorded/i),"Remove redundant rating history copy");
          assert.equal(await page.locator("#trust-summary").getByRole("link",{name:lang==="zh"?/查看 Google 客户评价/:/Read Google reviews/}).count(),1);
          assert.ok((await page.locator("#trust-summary a").getAttribute("href")).startsWith("https://www.google.com/maps/"));
          assert.ok(await page.locator("#trust-summary").evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#services")) & Node.DOCUMENT_POSITION_FOLLOWING)));
          const links=await services.locator("article a").evaluateAll(els=>els.map(el=>el.getAttribute("href")));
          assert.deepEqual(links,[`/${lang}/commercial-feng-shui`,`/${lang}/feng-shui-planning`,`/${lang}/personal-advisory`]);
          if(lang==="en")assert.ok(!(await page.locator("main h1, main h2, main h3").allTextContents()).some(s=>/[\u3400-\u9fff]/.test(s)),"English homepage heading retains Chinese");
          assert.equal(await services.locator('img[src*="Strategic.png"],img[src*="Space.png"]').count(),0);
          const servicePhoto=services.locator("img").first();
          await servicePhoto.scrollIntoViewIfNeeded();
          await servicePhoto.evaluate(el=>el.decode());
          assert.ok(await servicePhoto.evaluate(el=>el.naturalWidth>0));
          await page.evaluate(()=>window.scrollTo(0,0));
          if(width===390){const photoTop=await hero.evaluate(el=>el.getBoundingClientRect().top+window.scrollY); const heroBottom=await page.locator("main section").first().evaluate(el=>el.getBoundingClientRect().bottom+window.scrollY); assert.ok(photoTop>=0 && photoTop<heroBottom,"Portrait must remain within the hero");console.log("METRIC",lang,"390 portrait top",Math.round(photoTop));}
          if([390,1440].includes(width)){
            await page.screenshot({path:out+"/"+lang+"-"+width+"-hero.png",animations:"disabled"});
            assert.ok(await page.locator("#method-summary-heading").isVisible());
            assert.equal(await page.locator("#interactive-methods").evaluate(el=>el.open),false);
            if(lang==="en") assert.equal(await page.locator("#foundation-heading").innerText(),"Qimen Dunjia Foundation Course");
            await page.locator('a[href="#approach"]').filter({hasText:lang==="zh"?"体验识局、察势、破局":"Explore the decision process"}).click();
            assert.equal(await page.locator("#interactive-methods").evaluate(el=>el.open),true);
            await page.locator("#decision-models").scrollIntoViewIfNeeded();
            await page.screenshot({path:out+"/"+lang+"-"+width+"-models.png",animations:"disabled"});
            await page.locator("#decision-models").getByRole("button",{name:lang==="zh"?/命中/:/Precision/}).click();
            await page.locator("#decision-models").getByRole("button",{name:lang==="zh"?/命中/:/Precision/}).getAttribute("aria-pressed").then(v=>assert.equal(v,"true"));
            await page.screenshot({path:out+"/"+lang+"-"+width+"-target-final.png",animations:"disabled"});
            if(width===390){await services.screenshot({path:out+"/"+lang+"-390-services.png",animations:"disabled"});await decision.scrollIntoViewIfNeeded();await page.screenshot({path:out+"/"+lang+"-390-decision-mobile.png",animations:"disabled"});}
            if(width===1440){for(const id of ["services","approach","cases","founder","enquiry"]){await page.locator("#"+id).scrollIntoViewIfNeeded();await page.locator("#"+id).screenshot({path:out+"/"+lang+"-"+id+".png",animations:"disabled"});}}
          }
        });
        if(lang==="zh"&&width===390){
          await check("mobile menu opens and closes via Escape",async()=>{
            await page.evaluate(()=>window.scrollTo(0,0));
            const menu=page.getByRole("button",{name:"打开菜单"});
            await menu.click();
            await page.locator("#mobile-navigation").waitFor({state:"visible"});
            assert.equal(await page.locator("#mobile-navigation").getByRole("link",{name:/实战案例/}).count(),1);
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
            await page.waitForURL("**/en#approach");
            await page.waitForFunction(()=>document.documentElement.lang==="en-SG");
            assert.equal(await page.locator("#interactive-methods").evaluate(el=>el.open),true);
          });
        }
        await page.close();
      }
    }
    // Commercial video: check the new section independently of Facebook availability.
    for(const lang of ["zh","en"])for(const width of [320,390,768,1024,1440]){
      const videoPage=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      await check(lang+" commercial video "+width+"px",async()=>{
        let playerRequests=0;
        await videoPage.route("https://www.facebook.com/plugins/video.php**",route=>{
          playerRequests++;
          return route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><html><body>Mock Facebook player</body></html>"});
        });
        const response=await videoPage.goto(base+"/"+lang+"/commercial-feng-shui#commercial-video",{waitUntil:"domcontentloaded"});
        assert.equal(response.status(),200);
        const cards=videoPage.locator("#service-types article");
        assert.equal(await cards.count(),3);
        const serviceLinks=videoPage.locator("[data-commercial-service-cta]");
        assert.deepEqual((await serviceLinks.allTextContents()).map(s=>s.trim()),lang==="zh"?["评估办公室","评估工厂与仓储","评估总部大楼"]:["Assess Your Office","Assess Factory & Warehouse","Assess Headquarters"]);
        const serviceMessages=await serviceLinks.evaluateAll(links=>links.map(a=>{const u=new URL(a.href);return [u.hostname,u.pathname,u.searchParams.get("text")]}));
        for(const [i,service] of ["Office Feng Shui","Factory & Industrial Feng Shui","Corporate Building & Headquarters Feng Shui"].entries()){
          assert.equal(serviceMessages[i][0],"wa.me");
          assert.equal(serviceMessages[i][1],"/6589418791");
          assert.ok(serviceMessages[i][2].includes(service));
        }
        const factory=videoPage.locator("#factory-feng-shui img");
        assert.match(await factory.getAttribute("src"),/photo-1586528116311-ad8dd3c8310d/);
        assert.match(await factory.getAttribute("alt"),lang==="zh"?/仓储物流实景示意/:/Warehouse logistics reference photograph/);
        if(lang==="zh"){
          const tail=videoPage.locator("[data-commercial-hero-copy] span");
          assert.equal(await tail.textContent(),"提出针对性布局建议。");
          assert.equal(await tail.evaluate(el=>getComputedStyle(el).whiteSpace),"nowrap");
        }
        if(width>=1024){
          const bottoms=await serviceLinks.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().bottom));
          assert.ok(Math.max(...bottoms)-Math.min(...bottoms)<=2,JSON.stringify(bottoms));
        }
        const section=videoPage.locator("#commercial-video");
        await section.waitFor();
        const button=section.getByRole("button",{name:lang==="zh"?/加载 Facebook 视频/:/Load Facebook video/});
        await button.waitFor();
        assert.equal(await section.locator("iframe").count(),0);
        assert.equal(playerRequests,0);
        assert.equal(await section.locator('a[href="https://www.facebook.com/reel/1165794526426000/"]').count(),1);
        const enquiry=new URL(await section.locator('a[href^="https://wa.me/"]').getAttribute("href"));
        assert.equal(enquiry.pathname,"/6589418791");
        assert.ok(enquiry.searchParams.get("text").includes(lang==="zh"?"企业风水初步评估":"initial Commercial Feng Shui assessment"));
        assert.equal(await section.locator("[data-commercial-video-enquiry]").getAttribute("data-conversion"),"commercial_feng_shui_enquiry");
        assert.ok((await section.locator("[data-commercial-video-enquiry]").innerText()).includes(lang==="zh"?"预约企业风水初评":"Request an initial Feng Shui assessment"));
        const cover=await button.boundingBox();
        const icon=await section.locator("[data-commercial-play-icon]").boundingBox();
        assert.ok(icon.width<=48 && icon.height<=48 && icon.x-cover.x<=17 && icon.y-cover.y<=17,JSON.stringify({icon,cover}));
        if(width<768){
          assert.ok(cover.width>=Math.min(width-66,380),JSON.stringify(cover));
          assert.ok(Math.abs(cover.width/cover.height-0.75)<0.02,JSON.stringify(cover));
          assert.equal(await videoPage.locator("[data-sticky-whatsapp]").isVisible(),false);
          const action=videoPage.locator("[data-floating-consult]");
          await action.waitFor({state:"visible"});
          assert.equal(await videoPage.getByRole("button",{name:lang==="zh"?"返回顶部":"Back to top",exact:true}).isVisible(),false);
          const actionBox=await action.boundingBox();
          assert.ok(actionBox.width<=130 && actionBox.height>=44 && actionBox.x+actionBox.width<=width,JSON.stringify(actionBox));
          await action.click();
          assert.equal(await action.getAttribute("aria-expanded"),"true");
          await action.click();
          assert.equal(await action.getAttribute("aria-expanded"),"false");
        }
        const dims=await section.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));
        assert.ok(dims.scroll<=dims.client+2,JSON.stringify(dims));
        if(lang==="en")assert.ok(!/[\u3400-\u9fff]/.test(await section.innerText()));
        if(width===390||width===1024)await section.screenshot({path:out+"/"+lang+"-"+width+"-commercial-video-cover.png",animations:"disabled"});
        await button.click();
        const player=section.locator("iframe");
        await player.waitFor();
        const src=new URL(await player.getAttribute("src"));
        assert.equal(src.hostname,"www.facebook.com");
        assert.equal(src.pathname,"/plugins/video.php");
        assert.equal(src.searchParams.get("href"),"https://www.facebook.com/reel/1165794526426000/");
        assert.equal(src.searchParams.get("show_text"),"0");
        await player.contentFrame().locator("body").waitFor();
        assert.equal(playerRequests,1);
        const box=await player.boundingBox();
        assert.ok(box.width>=220 && box.width<=267 && box.height>=390 && box.x>=0 && box.x+box.width<=width+1,JSON.stringify(box));
        if(width===390||width===1024)await section.screenshot({path:out+"/"+lang+"-"+width+"-commercial-video-open.png",animations:"disabled"});
      });
      await videoPage.close();
    }
    // The client testimonial uses the same component on both service and case pages.
    for(const lang of ["zh","en"])for(const route of ["commercial-feng-shui","case-studies"])for(const width of [320,390,768,1024,1440]){
      const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      p.setDefaultTimeout(12000);
      await check(lang+" "+route+" testimonial "+width+"px",async()=>{
        let externalRequests=0;
        await p.route(/^https:\/\/(?:www\.youtube-nocookie\.com|i\.ytimg\.com|www\.youtube\.com)\//,r=>{
          externalRequests++;
          return r.fulfill({status:200,contentType:"text/html",body:"<!doctype html><html><body>Mock YouTube player</body></html>"});
        });
        const result=await p.goto(base+"/"+lang+"/"+route+"#client-testimonials",{waitUntil:"domcontentloaded"});
        assert.equal(result.status(),200);
        const section=p.locator("#client-testimonials"), button=section.getByRole("button",{name:lang==="zh"?/播放客户见证视频/:/Play client testimonial/});
        await button.waitFor();
        assert.equal(await section.locator("h2").innerText(),lang==="zh"?"客户见证":"Client testimonials");
        assert.equal(await section.locator("iframe").count(),0);
        const cover=button.locator("img");
        await cover.waitFor();
        await p.waitForFunction(()=>{const img=document.querySelector("[data-office-testimonial] button img");return img instanceof HTMLImageElement && img.complete && img.naturalWidth>0;});
        assert.ok(decodeURIComponent(await cover.getAttribute("src")).includes("/images/office-client-testimonial-cover.webp"));
        assert.equal(externalRequests,0);
        assert.equal(await section.locator('a[href="https://www.youtube.com/watch?v=yYqZ3CXVTI4"]').count(),1);
        const enquiry=section.locator("[data-testimonial-enquiry]");
        const url=new URL(await enquiry.getAttribute("href"));
        assert.equal(url.hostname,"wa.me");assert.equal(url.pathname,"/6589418791");
        assert.ok(url.searchParams.get("text").includes(lang==="zh"?"办公室风水":"office Feng Shui"));
        assert.equal(await enquiry.getAttribute("data-conversion"),"commercial_feng_shui_enquiry");
        assert.ok((await enquiry.boundingBox()).height>=44);
        if(lang==="en")assert.ok(!/[\u3400-\u9fff]/.test(await section.innerText()));
        const dims=await section.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));
        assert.ok(dims.scroll<=dims.client+2,JSON.stringify(dims));
        const box=await button.boundingBox();
        assert.ok(box.width>220 && Math.abs(box.width/box.height-16/9)<0.04 && box.x>=0 && box.x+box.width<=width+1,JSON.stringify(box));
        if(width===390 || width===1024)await section.screenshot({path:out+"/"+lang+"-"+route+"-"+width+"-testimonial.png",animations:"disabled"});
        await button.click();
        const frame=section.locator("iframe");
        await frame.waitFor();
        const src=new URL(await frame.getAttribute("src"));
        assert.equal(src.hostname,"www.youtube-nocookie.com");assert.equal(src.pathname,"/embed/yYqZ3CXVTI4");
        assert.equal(src.searchParams.get("playsinline"),"1");
        await frame.contentFrame().locator("body").waitFor();
        assert.equal(externalRequests,1);
        const opened=await frame.boundingBox();
        assert.ok(Math.abs(opened.width/opened.height-16/9)<0.04 && opened.x>=0 && opened.x+opened.width<=width+1,JSON.stringify(opened));
      });
      await p.close();
    }
    // V2 Qimen native player: the exact supplied asset and poster are used only in cases.
    // Bundled Chromium lacks H.264/AAC decoding on this runner.
    // Exercise native playback in installed Google Chrome, not a mocked player.
    const mediaBrowser=await chromium.launch({channel:"chrome",headless:true});
    try {
    for(const lang of ["zh","en"])for(const width of [320,390,1024]){
      const p=await mediaBrowser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      p.setDefaultTimeout(20000);
      await check(lang+" Qimen V2 native testimonial "+width+"px",async()=>{
        const mediaPath="/videos/qimen-testimonial-website-1080p-v2.mp4";
        const posterPath="/images/qimen-testimonial-v2-poster.jpg";
        let mediaRequests=0;
        p.on("request",r=>{if(r.url().endsWith(mediaPath))mediaRequests++;});
        const response=await p.goto(base+"/"+lang+"/case-studies#qimen-client-testimonial",{waitUntil:"domcontentloaded"});
        assert.equal(response.status(),200);
        const card=p.locator("[data-qimen-testimonial]"),video=card.locator("video");
        await video.waitFor({state:"visible"});
        assert.equal(await video.getAttribute("poster"),posterPath);
        assert.equal(await video.getAttribute("preload"),"none");
        assert.equal(await video.getAttribute("autoplay"),null);
        assert.notEqual(await video.getAttribute("controls"),null);
        assert.notEqual(await video.getAttribute("playsinline"),null);
        assert.equal(await video.locator("source").getAttribute("src"),mediaPath);
        assert.equal(mediaRequests,0);
        const poster=await p.request.get(base+posterPath);
        assert.equal(poster.status(),200);assert.match(poster.headers()["content-type"],/image\/jpeg/);
        const box=await video.boundingBox();
        assert.ok(Math.abs(box.width/box.height-9/16)<0.02 && box.x>=0 && box.x+box.width<=width+1,JSON.stringify(box));
        const url=new URL(await card.locator("[data-qimen-testimonial-enquiry]").getAttribute("href"));
        assert.equal(url.hostname,"wa.me");assert.equal(url.pathname,"/6589418791");
        assert.ok(url.searchParams.get("text").includes(lang==="zh"?"奇门":"Qimen"));
        if(lang==="en")assert.ok(!/[\u3400-\u9fff]/.test(await card.innerText()));
        if(width===390||width===1024)await card.screenshot({path:out+"/"+lang+"-"+width+"-qimen-testimonial-v2.png",animations:"disabled"});
        const media=await p.request.get(base+mediaPath,{headers:{Range:"bytes=0-1023"}});
        assert.equal(media.status(),206);assert.match(media.headers()["content-type"],/video\/mp4/);assert.equal((await media.body()).length,1024);
        assert.ok(await video.evaluate(v=>v.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"')), "Chrome must provide H.264/AAC native decoding");
        await video.scrollIntoViewIfNeeded();
        // Do not await an unbounded HTMLMediaElement.play() promise. A stalled decoder or network must fail this check, not hang the entire CI job.
        await video.evaluate(el=>{el.muted=true;void el.play().catch(error=>{el.dataset.playbackError=String(error);});});
        try {
          await p.waitForFunction(()=>{const v=document.querySelector("[data-qimen-testimonial-video]");return v.currentTime>0.1 && v.videoWidth===1080 && v.videoHeight===1920 && Math.abs(v.duration-62.9)<0.5;},null,{timeout:15000});
        } catch (error) {
          const state=await video.evaluate(v=>({codec:v.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"'),error:v.error?.message,playbackError:v.dataset.playbackError,readyState:v.readyState,networkState:v.networkState,currentSrc:v.currentSrc,currentTime:v.currentTime,duration:v.duration,videoWidth:v.videoWidth,videoHeight:v.videoHeight}));
          throw new Error("Native playback did not advance: "+JSON.stringify(state)+"; "+String(error));
        }
        await video.evaluate(el=>el.pause());
        assert.ok(mediaRequests>0);
        await p.goto(base+"/"+lang+"/personal-advisory",{waitUntil:"domcontentloaded"});
        assert.equal(await p.locator("[data-qimen-testimonial-teaser]").getAttribute("href"),"/"+lang+"/case-studies#qimen-client-testimonial");
        assert.equal(await p.locator("[data-qimen-testimonial-video]").count(),0);
      });
      await p.close();
    }
    } finally {await mediaBrowser.close();}
    const animationPage=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
    animationPage.setDefaultTimeout(20000);
    await check("animated target auto-advances and stops at precision",async()=>{
      await animationPage.goto(base+"/en",{waitUntil:"domcontentloaded"});
      const target=animationPage.locator("#decision-models article").first();
      await animationPage.locator("#interactive-methods > summary").click();
      assert.equal(await animationPage.locator("#interactive-methods").evaluate(el=>el.open),true);
      await target.scrollIntoViewIfNeeded();
      await target.getByRole("button",{name:"Play",exact:true}).click();
      const precision=target.getByRole("button",{name:/Precision/});
      await animationPage.waitForFunction(()=>Array.from(document.querySelectorAll("#decision-models article:first-child button")).some(b=>b.textContent.includes("Precision")&&b.getAttribute("aria-pressed")==="true"),null,{timeout:25000});
      assert.equal(await precision.getAttribute("aria-pressed"),"true");
      await target.getByRole("button",{name:"Replay"}).waitFor();
    });
    await check("gyroscope runs and returns to stable axis",async()=>{
      if(!await animationPage.locator("#interactive-methods").evaluate(el=>el.open))await animationPage.locator("#interactive-methods > summary").click();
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
        if(route==="founder"){
          const gallery=page.locator("#activities");
          assert.equal(await gallery.count(),1);
          assert.equal(await gallery.locator("img").count(),16);
          if(lang==="en"){
            assert.ok(!/[\u3400-\u9fff]/.test(await gallery.innerText()),"English founder gallery retains Chinese");
            const alts=await gallery.locator("img").evaluateAll(els=>els.map(el=>el.getAttribute("alt")||""));
            assert.ok(alts.every(s=>s.length>0&&!/[\u3400-\u9fff]/.test(s)),"English gallery alt missing or untranslated");
          }
          for(const photo of await gallery.locator("img").all()){
            await photo.scrollIntoViewIfNeeded();
            await photo.evaluate(el=>el.decode());
            assert.ok(await photo.evaluate(el=>el.naturalWidth>0),"Gallery image not decoded");
          }
        }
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
    for(const lang of ["zh","en"])for(const width of [320,390,767,768,1440]){
      await check(lang+" Commercial hero navigation "+width+"px",async()=>{
        const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
        try{
          const source=base+"/"+lang+"/commercial-feng-shui";
          const ids=["office-feng-shui","factory-feng-shui","corporate-headquarters-feng-shui"];
          assert.equal((await p.goto(source,{waitUntil:"domcontentloaded"})).status(),200);
          const nav=p.locator("#commercial-service-navigation");
          assert.equal(await nav.locator("a").count(),4);
          for(const id of ids){
            const link=nav.locator(`a[data-commercial-space-link="${id}"]`);
            assert.equal(await link.getAttribute("href"),"#"+id);
            assert.equal(await p.locator("#"+id).count(),1);
            await link.scrollIntoViewIfNeeded();
            const rect=await link.boundingBox();
            assert.ok(rect&&rect.height>=44&&rect.x>=0&&rect.x+rect.width<=width+1,JSON.stringify(rect));
            await link.click();
            await p.waitForURL(source+"#"+id);
            await p.waitForFunction(id=>{
              const target=document.getElementById(id);
              const header=document.querySelector("header");
              if(!target||!header)return false;
              const r=target.getBoundingClientRect();
              return r.top>=header.getBoundingClientRect().bottom-2&&r.top<innerHeight-44;
            },id,{timeout:10000});
          }
          const enquiry=nav.locator("a[data-commercial-initial-enquiry]");
          await enquiry.scrollIntoViewIfNeeded();
          const rect=await enquiry.boundingBox();
          assert.ok(rect&&rect.height>=44&&rect.x>=0&&rect.x+rect.width<=width+1,JSON.stringify(rect));
          const url=new URL(await enquiry.getAttribute("href"));
          assert.equal(url.origin,"https://wa.me");
          assert.equal(url.pathname,"/6589418791");
          assert.ok(url.searchParams.get("text").includes("S$888"));
          assert.ok(url.searchParams.get("text").includes(lang==="zh"?"企业风水":"commercial Feng Shui"));
          assert.equal(await enquiry.getAttribute("data-conversion"),"commercial_feng_shui_enquiry");
          // Verify actual activation without sending a WhatsApp message.
          await p.context().route("https://wa.me/**",route=>route.fulfill({status:200,contentType:"text/plain",body:"QA"}));
          const popupPromise=p.waitForEvent("popup");
          await enquiry.click();
          const popup=await popupPromise;
          await popup.waitForURL(url.href);
          await popup.close();
          if(width===390)await nav.screenshot({path:out+"/"+lang+"-390-commercial-hero-navigation.png",animations:"disabled"});
        }finally{await p.close();}
      });
    }
    for(const lang of ["zh","en"])for(const width of [320,390,768,1440]){
      await check(lang+" Feng Shui service navigation "+width+"px",async()=>{
        const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
        try{
          const source=base+"/"+lang+"/feng-shui-planning";
          const destinations=[
            ["residential",source+"#residential-feng-shui-service"],
            ["office-retail",base+"/"+lang+"/commercial-feng-shui#office-feng-shui"],
            ["business",base+"/"+lang+"/commercial-feng-shui#service-types"]
          ];
          for(const [key,destination] of destinations){
            assert.equal((await page.goto(source,{waitUntil:"domcontentloaded"})).status(),200);
            const nav=page.locator("#feng-shui-service-navigation");
            assert.equal(await nav.locator("a").count(),3);
            await nav.scrollIntoViewIfNeeded();
            const link=nav.locator('[data-feng-shui-space-link="'+key+'"]');
            await link.scrollIntoViewIfNeeded();
            const href=await link.getAttribute("href");
            assert.equal(new URL(href,source).href,destination);
            const size=await link.boundingBox();
            assert.ok(size.height>=44&&size.x>=0&&size.x+size.width<=width+1,JSON.stringify(size));
            if(width<768)await page.waitForFunction(()=>document.querySelector("[data-sticky-whatsapp]")?.getAttribute("data-space-navigation-visible")==="true"&&getComputedStyle(document.querySelector("[data-sticky-whatsapp]")).display==="none");
            await link.click();
            await page.waitForURL(destination);
            const id=new URL(destination).hash.slice(1);
            await page.waitForFunction(id=>{const el=document.getElementById(id);if(!el)return false;const r=el.getBoundingClientRect();const header=document.querySelector("header")?.getBoundingClientRect();return r.top>=(header?.bottom||0)-2&&r.top<window.innerHeight-44;},id).catch(async error=>{const geometry=await page.evaluate(id=>({url:location.href,scrollY,headerBottom:document.querySelector("header")?.getBoundingClientRect().bottom,targetTop:document.getElementById(id)?.getBoundingClientRect().top}),id);throw new Error("Navigation "+key+" failed: "+JSON.stringify(geometry)+"; "+error);});
            if(key==="residential"&&width<768)await page.waitForFunction(()=>!document.querySelector("[data-sticky-whatsapp]")?.hasAttribute("data-space-navigation-visible"));
            if(key==="residential"&&width===390)await page.screenshot({path:out+"/"+lang+"-390-residential-service.png",animations:"disabled"});
          }
        }finally{await page.close();}
      });
    }
    for(const lang of ["zh","en"])for(const width of [390,1440]){
      const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      await check(lang+" interactive spatial explorer "+width+"px",async()=>{
        await p.goto(base+"/"+lang+"/feng-shui-planning",{waitUntil:"domcontentloaded"});
        assert.equal(await p.locator("[data-space-kind='1']").getAttribute("aria-pressed"),"true");
        await p.locator("[data-space-kind='0']").click();
        await p.locator("[data-space-property='0']").click();
        await p.locator("[data-space-zone='0']").click();
        await p.locator("[data-space-zone='1']").click();
        if(width<768){
          await p.waitForFunction(()=>getComputedStyle(document.querySelector("[data-sticky-whatsapp]")).display==="none");
          assert.equal(await p.locator("[data-floating-actions]").isVisible(),false);
        }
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
        assert.equal(await p.locator("[data-space-kind='1']").getAttribute("aria-pressed"),"true");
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
        const courseText=await p.locator("main").innerText(); assert.ok(courseText.includes("S$990") && courseText.includes("S$1,988"),"Approved foundation fees missing");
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
        assert.equal(clicks[0][2].send_to,"G-D2Y8103TK2");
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
        if(width<1280)await p.locator('button[aria-controls="mobile-navigation"]').click();
        if(width>=1280)await p.locator('header summary:visible').click();
        await p.locator('header a[href="/'+lang+'/courses"]:visible').waitFor();
        if(width>=1280)await p.locator('header summary:visible').click();
        if(width<1280)await p.keyboard.press("Escape");
        await p.evaluate(()=>window.scrollTo(0,0));
        await p.screenshot({path:out+"/"+lang+"-"+width+"-courses.png",animations:"disabled"});
        await p.locator("#course-pathway").screenshot({path:out+"/"+lang+"-"+width+"-course-pathway.png",animations:"disabled"});
        if([390,1440].includes(width)){await p.locator("#course-studio").screenshot({path:out+"/"+lang+"-"+width+"-course-studio.png",animations:"disabled"});await p.locator("#course-mentor").screenshot({path:out+"/"+lang+"-"+width+"-course-mentor.png",animations:"disabled"});}
      });await p.close();
    }
    for(const lang of ["zh","en"])for(const width of [320,390,1440])await check(lang+" foundation landing "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try {
        const response=await p.goto(base+"/"+lang+"/courses/foundation");assert.equal(response.status(),200);
        assert.equal(await p.locator("main h1").count(),1);
        assert.equal(await p.locator('link[rel="canonical"]').getAttribute("href"),"https://www.qmfeng.com/"+lang+"/courses/foundation");
        for(const l of ["zh","en"])assert.equal(await p.locator('link[hreflang="'+l+'-SG"]').getAttribute("href"),"https://www.qmfeng.com/"+l+"/courses/foundation");
        const links=p.locator('#foundation-overview a[data-conversion="course_enquiry"]');
        assert.equal(await links.count(),2);
        for(const link of await links.all()){await link.waitFor({state:"visible"});const u=new URL(await link.getAttribute("href"));assert.equal(u.hostname,"wa.me");assert.equal(u.pathname,"/6589418791");}
        const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
        await p.screenshot({path:out+"/"+lang+"-"+width+"-foundation.png",fullPage:true});
        await p.locator('header button[aria-label="'+(lang==="zh"?"Switch to English":"Switch to Chinese")+'"]').click();
        await p.waitForURL(url=>url.pathname==="/"+(lang==="zh"?"en":"zh")+"/courses/foundation");
      }finally{await p.close()}
    });
    for(const lang of ["zh","en"])for(const width of [390,1440])await check(lang+" academy SEO "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try{
        const root="/"+lang+"/academy";
        for(const [slug,rows] of [["",0],["/eight-gates",8],["/nine-stars",9],["/eight-deities",8]]){
          const response=await p.goto(base+root+slug);assert.equal(response.status(),200);
          assert.equal(await p.locator("main h1").count(),1);
          assert.equal(await p.locator('link[rel="canonical"]').getAttribute("href"),"https://www.qmfeng.com"+root+slug);
          for(const l of ["zh","en"])assert.equal(await p.locator('link[hreflang="'+l+'-SG"]').getAttribute("href"),"https://www.qmfeng.com/"+l+"/academy"+slug);
          assert.equal(await p.locator("main table tbody tr").count(),rows);
          assert.ok(!(await p.locator('meta[name="robots"]').getAttribute("content")).includes("noindex"));
          const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
          await p.locator('main a[href="/'+lang+'/courses/foundation"]').waitFor();
        }
      }finally{await p.close()}
    });
    await check("academy sitemap URLs",async()=>{
      const p=await browser.newPage();
      try{const response=await p.request.get(base+"/sitemap.xml");assert.equal(response.status(),200);const xml=await response.text();for(const l of ["zh","en"])for(const slug of ["","/eight-gates","/nine-stars","/eight-deities"])assert.ok(xml.includes("<loc>https://www.qmfeng.com/"+l+"/academy"+slug+"</loc>"));}finally{await p.close()}
    });
    await check("legacy registration redirects to approved course pricing without PayNow",async()=>{
      const p=await browser.newPage();
      try{await p.goto(base+"/course-registration?course=qimen-foundation",{waitUntil:"domcontentloaded"});assert.ok(new URL(p.url()).pathname.endsWith("/courses"));await p.locator("[data-course-whatsapp]").waitFor();assert.equal(await p.locator("main img[alt*=PayNow]").count(),0);assert.ok((await p.locator("main").innerText()).includes("S$990"));}finally{await p.close();}
    });
    for(const width of [320,390,1440]) await check("public study navigation "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      const errors=[];p.on("pageerror",e=>errors.push(e.message));
      try{
        const response=await p.goto(base+"/study",{waitUntil:"load"});assert.equal(response.status(),200);
        assert.ok(new URL(p.url()).pathname==="/study.html");
        assert.equal(await p.locator("header .tag").innerText(),"学员研修");
        assert.ok(!/公开测试版|V0\.3|Public beta/i.test(await p.locator("header").innerText()));
        assert.equal(await p.locator('nav [data-go="chart"], [data-manual-chart], #nine-step').count(),0);
        await p.locator("[data-auto-entry]").waitFor();
        await p.locator('nav [data-go="library"]').click();
        await p.locator("#search").waitFor();
        assert.deepEqual(await p.locator("[data-cat]").evaluateAll(nodes=>nodes.map(n=>n.dataset.cat)),["九宫","三奇六仪","八门","九星","八神","六十甲子旬首","节气定局","时支查驿马","十干克应"]);
        assert.equal(await p.locator('[data-cat="九宫"]').getAttribute("aria-pressed"),"true");
        assert.equal(await p.locator("[data-palace-study]").count(),9);
        await p.locator('[data-palace-study="9"]').click();
        assert.match(await p.locator(".palace-detail").innerText(),/天英/);
        await p.locator('[data-cat="六十甲子旬首"]').click();
        assert.equal(await p.locator(".material-table tbody tr").count(),6);
        await p.locator("#search").fill("庚子");
        assert.equal(await p.locator(".material-table tbody tr").count(),1);
        assert.match(await p.locator(".material-table tbody").innerText(),/甲午旬/);
        for(const [category,rows] of [["八神",8],["九星",9],["八门",8],["节气定局",16]]){
          await p.locator(`[data-cat="${category}"]`).click();
          assert.equal(await p.locator(".material-table tbody tr").count(),rows);
        }
        assert.equal(errors.length,0,errors.join("\n"));
        const sizes=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));assert.ok(sizes.scroll<=sizes.width+2,JSON.stringify(sizes));
        await p.locator("#app").screenshot({path:out+"/study-"+width+".png",animations:"disabled"});
        await p.goto(base+"/zh/courses");await p.locator("[data-study-entry]").click();await p.locator("nav [data-go=library]").waitFor();
        assert.equal(new URL(p.url()).pathname,"/study.html");
      }finally{await p.close()}
    });
    for(const width of [320,390,1440])await check("English grouped study materials "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try{
        await p.goto(base+"/study.html?lang=en");
        await p.waitForFunction(()=>document.querySelector("header .tag")?.textContent.trim()==="Student Academy");
        assert.ok(!/公开测试版|V0\.3|Public beta/i.test(await p.locator("header").innerText()));
        await p.locator('nav [data-go="library"]').click();
        assert.deepEqual(await p.locator(".material-group h2").allTextContents(),["Fundamentals","Core symbols","Chart rules","Combinations"]);
        assert.equal(await p.locator('[data-cat="九宫"]').getAttribute("aria-pressed"),"true");
        await p.locator('[data-palace-study="9"]').click();
        assert.match(await p.locator(".palace-detail").innerText(),/Li 9/);
        await p.locator('[data-cat="八门"]').click();
        assert.equal(await p.locator(".material-table tbody tr").count(),8);
        const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
      }finally{await p.close()}
    });
    for(const lang of ["zh","en"])for(const width of [390,1280,1440])await check(lang+" academy main navigation "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try{
        const response=await p.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});assert.equal(response.status(),200);
        if(width<1280)await p.locator('button[aria-controls="mobile-navigation"]').click();
        const scope=width<1280?p.locator("#mobile-navigation"):p.locator("header").first();
        const academyPath=lang==="en"?"/study.html?lang=en":"/study.html";
        const a=scope.locator('a[href="'+academyPath+'"]');
        if(width>=1280)await scope.locator("summary:visible").click();
        await a.waitFor({state:"visible"});
        assert.ok((await a.innerText()).includes(lang==="zh"?"奇门学堂":"Academy"));
        const bounds=await a.boundingBox(),header=await p.locator("header").first().boundingBox();
        assert.ok(bounds&&header&&bounds.x>=0&&bounds.x+bounds.width<=width+1,"academy nav clipped");
        await a.click();await p.waitForURL(url=>url.pathname==="/study.html" && (url.searchParams.get("lang")||"zh")===lang);await p.locator("nav [data-go=library]").waitFor({state:"visible"});
        assert.equal(await p.locator('nav [data-go="chart"]').count(),0);
        const autoLink=await p.locator("[data-auto-entry]").getAttribute("href");
        const autoUrl=new URL(autoLink,p.url());
        assert.equal(autoUrl.origin,new URL(base).origin);
        assert.equal(autoUrl.pathname,"/study-auto.html");
        assert.equal(autoUrl.searchParams.get("lang")||"zh",lang);
        await p.locator("[data-auto-entry]").click();
        await p.waitForURL(url=>url.pathname==="/study-auto.html" && (url.searchParams.get("lang")||"zh")===lang);
      }finally{await p.close()}
    });

    // Audit 2026-12-27: exercise only local mocked lead/WhatsApp interactions.
    for(const lang of ["zh","en"]){
      await check(lang+" BaZi comparison and localized booking events",async()=>{
        const p=await browser.newPage({viewport:{width:390,height:900}});
        try{
          await p.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
          const response=await p.goto(base+"/"+lang+"/bazi-consultation",{waitUntil:"domcontentloaded"});assert.equal(response.status(),200);
          assert.ok((await p.content()).includes("G-D2Y8103TK2"),"Configured GA4 stream must be the verified qmfeng.com measurement ID");
          assert.ok(!(await p.content()).includes("G-0K05C1M5NH"),"Retired incorrect GA4 ID must not remain");
          await p.waitForFunction(l=>document.documentElement.lang===l+"-SG",lang);
          const cards=p.locator("main article");assert.equal(await cards.count(),3);
          const tags=["annual_bazi_enquiry","bazi_detailed_enquiry","bazi_qimen_enquiry"];
          const prices=["S$288","S$488","S$698"];
          for(let i=0;i<3;i++){
            assert.ok((await cards.nth(i).innerText()).includes(prices[i]));
            const a=cards.nth(i).locator("a");
            assert.equal(await a.getAttribute("data-conversion"),tags[i]);
            const link=new URL(await a.getAttribute("href"),base);
            assert.equal(link.pathname,"/liunian");assert.equal(link.searchParams.get("lang"),lang);
            assert.equal(link.searchParams.get("service"),i===0?"annual":i===1?"detailed":"combined");
          }
          assert.equal(await p.locator('link[rel="canonical"]').getAttribute("href"),"https://www.qmfeng.com/"+lang+"/bazi-consultation");
          assert.equal(await p.locator('link[hreflang="x-default"]').getAttribute("href"),"https://www.qmfeng.com/zh/bazi-consultation");
          const size=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
          assert.ok(size.scroll<=size.viewport+2,JSON.stringify(size));
          await p.evaluate(()=>{
            window.__baziQaEvents=[];window.gtag=(...args)=>window.__baziQaEvents.push(args);window.oaiq=()=>{};
            document.addEventListener("click",e=>{if(e.target.closest?.('main a[data-conversion]'))e.preventDefault()},true);
          });
          for(const tag of tags)await p.locator('main a[data-conversion="'+tag+'"]').click();
          const clicks=await p.evaluate(()=>window.__baziQaEvents.filter(e=>e[1]==="whatsapp_click"));
          assert.deepEqual(clicks.map(e=>e[2].service_type),tags);
          assert.ok(clicks.every(e=>e[2].page_path==="/"+lang+"/bazi-consultation"));
          await p.getByRole("button",{name:lang==="zh"?"Switch to English":"Switch to Chinese"}).click();
          await p.waitForURL("**/"+(lang==="zh"?"en":"zh")+"/bazi-consultation");
          await p.waitForFunction(l=>document.documentElement.lang===(l==="zh"?"en-SG":"zh-SG"),lang);
        }finally{await p.close()}
      });
      await check(lang+" BaZi form submission and lead event, mocked CRM only",async()=>{
        const p=await browser.newPage({viewport:{width:390,height:900}});
        let payload;const ref="LOCAL-QA-148-"+lang;
        try{
          await p.route("**/*",async r=>{
            const u=new URL(r.request().url());
            if(u.origin!==base)return r.abort();
            if(u.pathname==="/api/contact"){payload=r.request().postDataJSON();return r.fulfill({status:200,contentType:"application/json",body:JSON.stringify({ok:true,reference:ref})});}
            return r.continue();
          });
          await p.goto(base+"/"+lang+"/bazi-consultation",{waitUntil:"domcontentloaded"});
          await p.getByRole("link",{name:lang==="zh"?"提交八字咨询申请":"Request a BaZi consultation"}).click();
          await p.waitForURL("**/"+lang+"?type=bazi#enquiry");
          await p.waitForFunction(()=>document.querySelector('select[name="consultationType"]')?.value==="Bazi");
          const select=p.locator('select[name="consultationType"]');
          assert.equal(await select.locator('option[value="Bazi"]').innerText(),lang==="zh"?"八字 / 2027 流年咨询":"BaZi / 2027 Annual Consultation");
          await p.evaluate(()=>{window.__baziLeadQa=[];window.gtag=(...a)=>window.__baziLeadQa.push(a);window.oaiq=()=>{}});
          assert.equal(await p.locator("[data-consultation-privacy]").getAttribute("href"),"/privacy");
          assert.equal(await p.locator("[data-consultation-privacy]").getAttribute("target"),"_blank");
          assert.equal(await p.locator("[data-consultation-privacy-note]").innerText(),lang==="zh"?"资料保密 · 仅用于处理本次咨询":"Confidential · Used to respond to this enquiry");
          assert.equal(await p.locator("#enquiry form h2").innerText(),lang==="zh"?"请简述您面对的决定或问题":"Briefly describe your decision or question");
          await p.locator('input[name="phone"]').fill("+65+6500000000");
          await p.locator('input[name="consent"]').check();
          await p.getByRole("button",{name:lang==="zh"?"提交私密咨询":"Submit Private Consultation"}).click();
          await p.locator("#error-phone").waitFor();
          assert.equal(payload,undefined,"Repeated plus/country code must not post");
          await p.locator('input[name="phone"]').fill(lang==="zh"?"8123 4567":"+86 138 0000 0000");
          await p.locator('input[name="consent"]').check();
          await p.getByRole("button",{name:lang==="zh"?"提交私密咨询":"Submit Private Consultation"}).click();
          await p.waitForURL("**/contact-success?ref="+ref);
          assert.equal(payload.phone,lang==="zh"?"+6581234567":"+8613800000000");
          assert.equal(payload.consultationType,"Bazi");assert.equal(payload.consent,true);assert.ok(payload.idempotencyKey);assert.equal(payload.attribution.pagePath,"/"+lang);
          await p.waitForFunction(r=>(window.__baziLeadQa||[]).some(e=>e[1]==="generate_lead"&&e[2].consultation_type==="Bazi"&&e[2].lead_reference===r),ref);
          assert.equal(await p.evaluate(()=>window.__baziLeadQa.filter(e=>e[1]==="generate_lead").length),1);
        }finally{await p.close()}
      });
      await check(lang+" personal advisory canonical default and scope quotation",async()=>{
        const p=await browser.newPage();
        try{
          const r=await p.goto(base+"/"+lang+"/personal-advisory",{waitUntil:"domcontentloaded"});assert.equal(r.status(),200);
          assert.equal(await p.locator('link[hreflang="x-default"]').getAttribute("href"),"https://www.qmfeng.com/zh/personal-advisory");
          const body=await p.locator("main").innerText(); assert.ok(body.includes(lang==="zh"?"按咨询范围报价":"Scope-based quotation")); assert.ok(!/S\$\s*(?:398|698|1,698)(?!\d)/.test(body),body);
        }finally{await p.close()}
      });
    }
    // Check rendered heading geometry, not just overall document overflow.
    // Report all potential single-Han-character last lines for manual review.
    for(const width of [320,375,390,430])await check("Bilingual editorial typography "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"});
      const results=[];
      try{
        for(const lang of ["zh","en"])for(const suffix of ["","/commercial-feng-shui","/feng-shui-planning","/personal-advisory","/bazi-consultation","/courses","/courses/foundation","/founder","/case-studies","/insights","/zodiac-2027","/feng-shui-lab"]){
          const route="/"+lang+suffix;
          const r=await p.goto(base+route,{waitUntil:"domcontentloaded"});assert.equal(r.status(),200,route);
          await p.waitForFunction(l=>document.documentElement.lang===l+"-SG",lang);
          await p.evaluate(()=>document.fonts.ready);
          const audit=await p.evaluate(()=>{
            const warnings=[],proseWarnings=[],overflows=[],weightMismatches=[];
            const zh=document.documentElement.lang.startsWith("zh");
            const editorialSelector='main h2, main h3:is(.text-xl, .text-2xl, .text-3xl, .text-4xl, .text-5xl, [class~="text-[24px]"])';
            const isVisible=el=>{const box=el.getBoundingClientRect();return box.width>0&&box.height>0&&getComputedStyle(el).visibility!=="hidden"};
            const lastLine=el=>{
              const lines=[],walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
              const range=document.createRange();
              while(walker.nextNode()){
                const node=walker.currentNode;
                for(let i=0;i<node.length;i++){
                  const char=node.textContent[i];if(!char.trim())continue;
                  range.setStart(node,i);range.setEnd(node,i+1);
                  const rect=range.getBoundingClientRect();if(!rect.width||!rect.height)continue;
                  let line=lines.find(l=>Math.abs(l.top-rect.top)<3);
                  if(!line){line={top:rect.top,text:""};lines.push(line);}
                  line.text+=char;
                }
              }
              const visualLines=lines.sort((a,b)=>a.top-b.top).map(l=>l.text);
              const last=visualLines.at(-1)||"";
              return visualLines.length>1&&/^[\u3400-\u9fff][\s。！？；，、：·]*$/.test(last)?last:null;
            };
            for(const el of document.querySelectorAll("main h1, main h2, main h3")){
              if(!isVisible(el))continue;
              if(el.scrollWidth>el.clientWidth+2)overflows.push(el.innerText);
              if(el.matches(editorialSelector)&&getComputedStyle(el).fontWeight!=="400")weightMismatches.push({heading:el.innerText,weight:getComputedStyle(el).fontWeight});
              if(zh){const last=lastLine(el);if(last)warnings.push({heading:el.innerText,last});}
            }
            if(zh)for(const el of document.querySelectorAll("main p")){
              if(!isVisible(el)||el.innerText.replace(/[^\u3400-\u9fff]/g,"").length<30)continue;
              const last=lastLine(el);
              if(last)proseWarnings.push({text:el.innerText.slice(0,110),last,serviceCard:el.hasAttribute("data-service-description")});
            }
            return {overflows,warnings,proseWarnings,weightMismatches,scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth};
          });
          results.push({route,...audit});
          assert.ok(audit.scroll<=audit.viewport+2,route+" horizontal scrolling "+JSON.stringify(audit));
          assert.equal(audit.overflows.length,0,route+" overflowing heading "+JSON.stringify(audit.overflows));
          assert.equal(audit.weightMismatches.length,0,route+" mismatched editorial weight "+JSON.stringify(audit.weightMismatches));
          assert.ok(!audit.proseWarnings.some(w=>w.serviceCard),route+" isolated final character in service description "+JSON.stringify(audit.proseWarnings));
          if(!suffix){
            const weights=await p.locator("#professional-values h2, #services h3, #method-summary-heading").evaluateAll(els=>els.map(el=>getComputedStyle(el).fontWeight));
            assert.ok(weights.length===5&&weights.every(w=>w==="400"),route+" inconsistent home typography "+JSON.stringify(weights));
          }
          const titleSizes=await p.locator("main h1").evaluateAll(els=>els.filter(el=>el.getBoundingClientRect().width>0).map(el=>parseFloat(getComputedStyle(el).fontSize)));
          assert.ok(titleSizes.every(size=>size>=28&&size<=32),route+" mobile page title sizes "+JSON.stringify(titleSizes));
          if(!suffix && lang==="zh"){
            const h=p.locator("#services-heading");
            assert.equal(await h.locator("[data-service-heading-phrase]").count(),3);
            const tails=p.locator("[data-service-description-tail]");
            assert.deepEqual(await tails.allTextContents(),["评估报价。","确认报价。","行动方向。"]);
            assert.ok(await tails.evaluateAll(els=>els.every(el=>getComputedStyle(el).whiteSpace==="nowrap"&&el.getBoundingClientRect().width<=el.parentElement.clientWidth)));
            if(width===390){
              const card=p.locator("#homepage-service-decision");
              await card.screenshot({path:out+"/zh-390-decision-reading-refinement.png",animations:"disabled"});
              await p.locator("#professional-values").screenshot({path:out+"/zh-390-brand-statement-reference.png",animations:"disabled"});
            }
            assert.ok(!audit.warnings.some(x=>x.heading.includes("企业风水 · 居家风水 · 奇门决策")),"Service heading has an orphan");
          }
        }
      }finally{
        fs.writeFileSync(out+"/editorial-typography-"+width+".json",JSON.stringify(results,null,2));
        const prose=results.flatMap(x=>x.proseWarnings.map(w=>({route:x.route,...w})));
        console.log("EDITORIAL TYPOGRAPHY "+width+" "+JSON.stringify({pages:results.length,warnings:results.flatMap(x=>x.warnings.map(w=>({route:x.route,...w}))),weightMismatches:results.flatMap(x=>x.weightMismatches.map(w=>({route:x.route,...w}))),proseWarningCount:prose.length,proseWarnings:prose.slice(0,20)}));
        await p.close();
      }
    });
    for(const lang of ["zh","en"])for(const width of [320,390])await check(lang+" advisory video, footer entity and typography "+width+"px",async()=>{
      const p=await browser.newPage({viewport:{width,height:900}});
      try{
        await p.goto(base+"/"+lang+"/personal-advisory",{waitUntil:"domcontentloaded"});
        const video=p.locator("#advisory-video");
        const faq=p.getByRole("region",{name:lang==="zh"?"常见问题":"Frequently asked questions"});
        assert.equal(await video.count(),1);
        assert.ok(await video.evaluate((el)=>Boolean(el.compareDocumentPosition(document.querySelector('section[aria-label="常见问题"], section[aria-label="Frequently asked questions"]'))&Node.DOCUMENT_POSITION_FOLLOWING)));
        assert.equal(await faq.locator("span.whitespace-nowrap").filter({hasText:"+65 8941 8791"}).count(),1);
        assert.equal(await video.locator("iframe").count(),0);
        const poster=video.locator("img");await poster.scrollIntoViewIfNeeded();await poster.evaluate(el=>el.decode());assert.ok(await poster.evaluate(el=>el.naturalWidth>0));
        assert.equal(await poster.getAttribute("src"),"/images/master-office-luopan.jpg");
        assert.equal(await video.locator('a[href="https://www.youtube.com/shorts/HYmALbt_9Z8"]').count(),1);
        await p.route("https://www.youtube-nocookie.com/**",route=>route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><html><body>Mock player</body></html>"}));
        await video.locator("[data-featured-video-open]").click();
        assert.equal(new URL(await video.locator("iframe").getAttribute("src")).pathname,"/embed/HYmALbt_9Z8");
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
        const linkedin="https://www.linkedin.com/company/qimen-strategy-feng-shui";
        assert.equal(await p.locator('footer a[href="'+linkedin+'"]').count(),1);
        const entities=await p.locator('script[type="application/ld+json"]').allTextContents();
        const org=entities.map(JSON.parse).find(x=>x["@id"]==="https://www.qmfeng.com/#organization");
        assert.ok(org.sameAs.includes(linkedin));assert.ok(!JSON.stringify(org).includes("Qi Men Dun Jia"));
        if(width===390)await faq.screenshot({path:out+"/"+lang+"-390-advisory-faq.png",animations:"disabled"});
        await p.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});
        assert.equal(await p.locator('footer a[href="'+linkedin+'"]').count(),1);
        if(lang==="en")assert.ok(!(await p.locator("#foundation-overview").innerText()).includes("Qi Men Dun Jia"));
        else {
          assert.ok(await p.locator("#founder-heading .whitespace-nowrap").filter({hasText:"初心。"}).count());
          assert.ok(await p.locator(".whitespace-nowrap").filter({hasText:"明确优先级。"}).count());
        }
      }finally{await p.close()}
    });
    for(const lang of ["zh","en"])await check(lang+" precise action labels and transparent open tools",async()=>{
      const p=await browser.newPage({viewport:{width:390,height:900}});
      try{
        const zh=lang==="zh";
        await p.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});
        const study=p.locator('footer a[href="'+(zh?"/study.html":"/study.html?lang=en")+'"]');
        assert.equal(await study.innerText(),zh?"启明奇门学堂":"Qimen Study Academy");
        const labLink=p.locator('main a[href="/'+lang+'/feng-shui-lab"]').first();
        assert.equal((await labLink.innerText()).replace(/\s*→\s*$/,""),zh?"互动体验风水空间规划":"Try the interactive Feng Shui space planner");
        assert.ok((await p.locator('#qimen-consultation').innerText()).includes(zh?"查看咨询方案与费用":"View consultation options & fees"));
        assert.ok((await p.locator('main a[href="/'+lang+'/case-studies"]').allTextContents()).some(t=>t.includes(zh?"查看全部实战案例":"View all case studies")));
        await p.goto(base+"/"+lang+"/commercial-feng-shui",{waitUntil:"domcontentloaded"});
        const model=p.getByRole("link",{name:zh?"体验办公室与工厂风水模型":"Try the office & factory Feng Shui model"});
        assert.equal(await model.getAttribute("href"),"/"+lang+"/feng-shui-lab");
        await p.goto(base+"/"+lang+"/feng-shui-lab",{waitUntil:"domcontentloaded"});
        assert.ok(!(await p.title()).match(/\bFree\b|免费/i));
        assert.ok((await p.locator("main aside").last().innerText()).includes(zh?"无需付费":"at no charge"));
        assert.equal(await p.locator("main h1").innerText(),zh?"互动体验风水空间规划":"Interactive Feng Shui space planning");
        await p.goto(base+"/"+lang+"/feng-shui-planning",{waitUntil:"domcontentloaded"});
        assert.equal((await p.locator('a[href="#space-explorer"]').first().innerText()).trim(),zh?"互动体验空间规划":"Try interactive space planning");
      }finally{await p.close()}
    });
    await check("English metadata and case signatures use current brand",async()=>{
      const p=await browser.newPage();
      try{
        for(const path of ["/en","/en/founder","/en/academy","/en/personal-advisory","/insights/singapore-business-feng-shui-wealth-sector-case","/insights/singapore-factory-commercial-feng-shui-case-study"]){
          assert.equal((await p.goto(base+path,{waitUntil:"domcontentloaded"})).status(),200);
          const meta=await p.evaluate(()=>[document.title,...Array.from(document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],script[type="application/ld+json"]')).map(x=>x.getAttribute("content")||x.textContent)].join("\n"));
          assert.ok(!/Qiming Dunjia Singapore|QIMING DUNJIA|S\$168|Qi Men Dun Jia/.test(meta),path);
          if(path.startsWith("/insights/"))assert.ok(!(await p.locator("body").innerText()).includes("Qiming Dunjia Singapore"),path);
        }
      }finally{await p.close()}
    });
    await check("Commercial Feng Shui from S$888; other advisory fees scoped and BaZi fees remain",async()=>{
      const p=await browser.newPage({viewport:{width:390,height:900}});
      try{
        for(const lang of ["zh","en"]){
          for(const route of ["","/commercial-feng-shui","/feng-shui-planning","/personal-advisory"]){
            const path="/"+lang+route;
            assert.equal((await p.goto(base+path,{waitUntil:"domcontentloaded"})).status(),200);
            const body=await p.locator("main").innerText();
            assert.ok(!/S\$\s*(?:398|1,698)(?!\d)|(?:from\s*S\$\s*698|S\$\s*698\s*(?:起|\+))/i.test(body),path);
            assert.ok(lang==="zh"?/报价/.test(body):/quot(?:e|ed|ation)/i.test(body),path);
            if(route!=="/personal-advisory")assert.ok(lang==="zh"?/S\$888\s*起/.test(body):/from\s+S\$888/i.test(body),path+" commercial starting fee");
            const meta=await p.evaluate(()=>Array.from(document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"],script[type="application/ld+json"]')).map(x=>x.getAttribute("content")||x.textContent).join("\n"));
            assert.ok(!/S\$\s*(?:398|1,698)(?!\d)|(?:from\s*S\$\s*698|S\$\s*698\s*(?:起|\+))/i.test(meta),path+" metadata");
            if(route!=="/personal-advisory")assert.ok(lang==="zh"?/S\$888\s*起/.test(meta):/from\s+S\$888/i.test(meta),path+" commercial fee in metadata");
            assert.equal(await p.locator('footer a[href*="family-business-succession"]').count(),0,path);
            if(route==="/feng-shui-planning")assert.ok(lang==="zh"?body.includes("分别报价"):/quoted separately/i.test(body),path);
          }
        }
      }finally{await p.close()}
    });
    for(const lang of ["zh","en"])for(const route of ["commercial-feng-shui","case-studies","founder"])await check(lang+" "+route+" single branded floating consultation across breakpoints",async()=>{
      const p=await browser.newPage({viewport:{width:390,height:900},reducedMotion:"reduce"});
      try{
        assert.equal((await p.goto(base+"/"+lang+"/"+route,{waitUntil:"domcontentloaded"})).status(),200);
        for(const width of [320,375,390,430,767,768,1024,1440]){
          await p.setViewportSize({width,height:900});
          await p.mouse.move(0,0);
          await p.locator("[data-floating-consult]").waitFor({state:"visible"});
          assert.equal(await p.locator("[data-sticky-whatsapp]").isVisible(),false,width+"px duplicate");
          const action=p.locator("[data-floating-consult]");
          const style=await action.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {bg:s.backgroundColor,fg:s.color,border:s.borderTopColor,w:r.width,h:r.height,x:r.x,y:r.y};});
          assert.equal(style.bg,"rgb(87, 28, 36)");
          assert.equal(style.fg,"rgb(244, 239, 229)");
          assert.equal(style.border,"rgb(197, 163, 106)");
          assert.ok(style.w>=44&&style.h>=44&&style.x>=0&&style.x+style.w<=width&&style.y+style.h<=900,JSON.stringify(style));
          if(width<768)assert.ok(Math.abs(style.w-style.h)<1,JSON.stringify(style));
          if(width===390||width===1024)await p.screenshot({path:out+"/"+lang+"-"+route+"-"+width+"-floating.png",animations:"disabled"});
        }
      }finally{await p.close()}
    });
    await check("Campaign shortlinks preserve attribution and do not auto-convert",async()=>{
      for(const lang of ["zh","en"])for(const [short,service] of [["qiye","commercial-feng-shui"],["jujia","feng-shui-planning"],["qimen","personal-advisory"]]){
        const r=await fetch(base+"/"+short+"?lang="+lang+"&src=fb&utm_campaign=qa&gclid=test",{redirect:"manual"});
        assert.equal(r.status,307);
        const dest=new URL(r.headers.get("location"),base);
        assert.equal(dest.pathname,"/"+lang+"/"+service);
        assert.equal(dest.searchParams.get("src"),"fb");
        assert.equal(dest.searchParams.get("utm_source"),"fb");
        assert.equal(dest.searchParams.get("utm_campaign"),"qa");
        assert.equal(dest.searchParams.get("gclid"),"test");
        assert.equal((await fetch(dest)).status,200);
      }
      const typo=await fetch(base+"/liunian"+encodeURIComponent("。")+"?lang=en&src=fb&utm_campaign=qa",{redirect:"manual"});
      assert.equal(typo.status,307);
      const corrected=new URL(typo.headers.get("location"),base);
      assert.equal(corrected.pathname,"/liunian");assert.equal(corrected.searchParams.get("utm_campaign"),"qa");
      const landing=await fetch(corrected,{redirect:"manual"});
      assert.equal(new URL(landing.headers.get("location"),base).pathname,"/en/bazi-consultation");
      for(const suffix of ["（2027八字流年咨询","（打开后请把预填文字改成【案例咨询】再发送）","，客户扫一眼就知道点哪里。","；没有的话说明账号权限不够，文案里带链接也能补"]){
        const copied=await fetch(base+"/liunian"+encodeURIComponent(suffix)+"?src=fb",{redirect:"manual"});
        assert.equal(copied.status,307);
        const target=new URL(copied.headers.get("location"),base);assert.equal(target.pathname,"/liunian");assert.equal(target.searchParams.get("src"),"fb");
      }
      const bad=await fetch(base+"/nonexistent-qa-url"+encodeURIComponent("。"),{redirect:"manual"});assert.equal(bad.status,404);
    });
    await check("BaZi legacy shortlinks and sitemap",async()=>{
      for(const lang of ["zh","en"]) {
        for(const service of ["","invalid"]){
          const r=await fetch(base+"/liunian?lang="+lang+"&service="+service+"&src=fb&utm_campaign=qa&gclid=test",{redirect:"manual"});
          assert.equal(r.status,307);
          const dest=new URL(r.headers.get("location"));
          assert.equal(dest.pathname,"/"+lang+"/bazi-consultation");
          assert.equal(dest.searchParams.get("utm_campaign"),"qa");
          assert.equal(dest.searchParams.get("utm_source"),"fb");
          assert.equal(dest.searchParams.get("gclid"),"test");
          assert.equal(dest.searchParams.has("service"),false);
        }
      }
      for(const lang of ["zh","en"])for(const [service,price] of [["annual","288"],["detailed","488"],["combined","698"]]){
        const r=await fetch(base+"/liunian?lang="+lang+"&service="+service,{redirect:"manual"});
        assert.equal(r.status,307);
        const dest=new URL(r.headers.get("location"));
        assert.equal(dest.hostname,"wa.me");assert.equal(dest.pathname,"/6589418791");assert.ok(dest.searchParams.get("text").includes("S$"+price));
      }
      const xml=await (await fetch(base+"/sitemap.xml")).text();
      assert.ok(xml.includes("https://www.qmfeng.com/zh/bazi-consultation"));assert.ok(xml.includes("https://www.qmfeng.com/en/bazi-consultation"));
    });
    for(const lang of ["zh","en"])await check(lang+" enterprise advisory booking and HDB navigation",async()=>{
      const p=await browser.newPage({viewport:{width:390,height:900},reducedMotion:"reduce"});
      try{
        const url=base+"/"+lang+"/enterprise-strategic-advisory";
        assert.equal((await p.goto(url,{waitUntil:"domcontentloaded"})).status(),200);
        const cta=p.locator('#decision-models a[href="#enquiry"]');
        assert.equal(await cta.count(),1);
        await cta.click();
        await p.waitForURL(url+"#enquiry");
        const booking=p.locator("#enquiry a[href^='https://wa.me/']");
        assert.equal(await booking.count(),1);
        const bookingURL=new URL(await booking.getAttribute("href"));
        assert.equal(bookingURL.pathname,"/6589418791");
        assert.ok(bookingURL.searchParams.get("text").includes(lang==="zh"?"企业战略":"business strategy"));
        assert.equal(await booking.getAttribute("target"),"_blank");
        await p.goto(base+"/"+lang+"/feng-shui-planning",{waitUntil:"domcontentloaded"});
        const hdb=p.locator("[data-hdb-screening-link]");
        assert.equal(await hdb.getAttribute("href"),"/"+lang+"/hdb-mop-home-selection-2027");
        await hdb.click();
        await p.waitForURL(base+"/"+lang+"/hdb-mop-home-selection-2027");
        assert.equal(await p.locator('link[rel="canonical"]').getAttribute("href"),"https://www.qmfeng.com/"+lang+"/hdb-mop-home-selection-2027");
        assert.equal(await p.locator('link[hreflang="'+(lang==="zh"?"en-SG":"zh-SG")+'"]').getAttribute("href"),"https://www.qmfeng.com/"+(lang==="zh"?"en":"zh")+"/hdb-mop-home-selection-2027");
        await p.getByRole("button",{name:lang==="zh"?"Switch to English":"Switch to Chinese",exact:true}).click();
        await p.waitForURL(base+"/"+(lang==="zh"?"en":"zh")+"/hdb-mop-home-selection-2027");
        const sitemap=await (await fetch(base+"/sitemap.xml")).text();
        assert.ok(sitemap.includes("https://www.qmfeng.com/"+lang+"/hdb-mop-home-selection-2027"));
      }finally{await p.close();}
    });

    for(const lang of ["zh","en"])await check(lang+" shared footer email and scenario-specific accessible WhatsApp",async()=>{
      const p=await browser.newPage({viewport:{width:320,height:900},reducedMotion:"reduce"});
      try{
        const zh=lang==="zh", email='footer a[href="mailto:info@qmfeng.com"]';
        for(const path of ["","/commercial-feng-shui","/feng-shui-planning","/personal-advisory","/bazi-consultation","/courses","/courses/foundation","/insights","/zodiac-2027"]){
          const response=await p.goto(base+"/"+lang+path,{waitUntil:"domcontentloaded"});
          assert.equal(response.status(),200,path);
          const link=p.locator(email);
          assert.equal(await link.count(),1,path);
          assert.equal(await link.innerText(),"info@qmfeng.com",path);
          assert.ok(await link.isVisible(),path);
          assert.equal(await link.getAttribute("href"),"mailto:info@qmfeng.com",path);
          const dims=await p.locator("footer").evaluate(el=>({scroll:el.scrollWidth,width:el.clientWidth}));
          assert.ok(dims.scroll<=dims.width+2,JSON.stringify({path,...dims}));
        }
        await p.goto(base+"/"+lang,{waitUntil:"domcontentloaded"});
        const footer=p.locator("footer");
        assert.ok((await footer.innerText()).includes(zh?"新加坡 · 线下咨询 · 在线咨询 · WhatsApp":"Singapore · In Person · Online · WhatsApp"));
        assert.ok((await footer.textContent()).includes(zh?"现实 × 奇门 · 靶心理论 · 陀螺仪理论":"Reality × Qimen · Target Theory · Gyroscope Theory"));
        assert.equal(await p.locator("#services").getByText(zh?"专业服务":"OUR EXPERTISE",{exact:true}).count(),1);
        assert.equal(await p.locator("#cases").getByText(zh?"新加坡中小企业 · 商业空间":"COMMERCIAL SPACE · SINGAPORE SME",{exact:true}).count(),1);
        const methods=p.locator("#interactive-methods");
        assert.equal(await methods.evaluate(el=>el.open),false);
        await methods.locator("summary").click();
        assert.equal(await methods.evaluate(el=>el.open),true);
        const link=p.locator("[data-reality-qimen-enquiry]");
        assert.ok(await link.isVisible());
        for(const [scenario,isFengShui] of [[zh?"店铺签约":"Retail lease",false],[zh?"商业经营":"Business strategy",false],[zh?"家居风水":"Home Feng Shui",true],[zh?"企业风水":"Commercial Feng Shui",true],[zh?"店铺签约":"Retail lease",false]]){
          await p.locator("#approach").getByRole("button",{name:scenario,exact:true}).click();
          const expectedVisible=isFengShui?(zh?"预约一对一风水咨询":"Enquire about Feng Shui"):(zh?"预约一对一奇门咨询":"Book a private Qimen consultation");
          const expected=zh?expectedVisible+"："+scenario+"（WhatsApp）":expectedVisible+": "+scenario+" (WhatsApp)";
          assert.equal(await link.getAttribute("aria-label"),expected);
          assert.equal(await p.locator("#approach").getByRole("link",{name:expected,exact:true}).count(),1);
          assert.ok((await link.innerText()).includes(expectedVisible));
          const url=new URL(await link.getAttribute("href"));
          assert.equal(url.origin,"https://wa.me");assert.equal(url.pathname,"/6589418791");
          assert.equal(url.searchParams.get("text"),zh?"您好黄老师，我想咨询"+scenario+"，希望进一步了解我的实际情况。":"Hello Master Qiming, I would like to discuss my situation regarding "+scenario+".");
        }
        await footer.scrollIntoViewIfNeeded();
        await footer.screenshot({path:out+"/"+lang+"-320-footer-email.png",animations:"disabled"});
      }finally{await p.close();}
    });
    await check("Sitemap-wide internal links and fragment targets",async()=>{
      const xml=await (await fetch(base+"/sitemap.xml")).text();
      const paths=[...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))];
      assert.ok(paths.length>=100,"Expected complete bilingual routes and blog sitemap");
      const scanned=new Map(), problems=[], hrefs=new Set();
      let cursor=0;
      await Promise.all(Array.from({length:4},async()=>{
        const p=await browser.newPage({viewport:{width:390,height:900},reducedMotion:"reduce"});
        try{
          await p.route("**/*",route=>{const u=new URL(route.request().url());if(u.origin!==base||["image","media","font"].includes(route.request().resourceType()))return route.abort();return route.continue()});
          while(cursor<paths.length){
            const path=paths[cursor++];
            try{
              const res=await p.goto(base+path,{waitUntil:"domcontentloaded",timeout:20000});
              if(!res||res.status()!==200){problems.push(path+" status "+res?.status());continue;}
              const state=await p.evaluate(()=>{
                const editorial=[...document.querySelectorAll('main h2, main h3:is(.text-xl, .text-2xl, .text-3xl, .text-4xl, .text-5xl, [class~="text-[24px]"])')].filter(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&getComputedStyle(el).visibility!=="hidden");
                return {path:location.pathname,ids:[...document.querySelectorAll("[id]")].map(e=>e.id),links:[...document.querySelectorAll("a[href]")].map(a=>a.getAttribute("href")),editorialHeadings:editorial.length,weightMismatches:editorial.filter(el=>getComputedStyle(el).fontWeight!=="400").map(el=>({heading:el.innerText.slice(0,120),weight:getComputedStyle(el).fontWeight}))};
              });
              scanned.set(path,state);
              if(state.path!==path)problems.push(path+" canonical route redirected to "+state.path);
              for(const raw of state.links){
                if(!raw||raw==="#"||/^javascript:/i.test(raw)){problems.push(path+" placeholder href "+raw);continue;}
                const url=new URL(raw,base+path);
                if(![base,"https://www.qmfeng.com","https://qmfeng.com"].includes(url.origin))continue;
                const dest=url.pathname+url.search;
                hrefs.add(dest);
                if(url.hash&&url.pathname===path&&!state.ids.includes(decodeURIComponent(url.hash.slice(1))))problems.push(path+" missing target "+url.hash);
              }
            }catch(e){problems.push(path+" "+String(e));}
          }
        }finally{await p.close()}
      }));
      for(const [path,state] of scanned)for(const raw of state.links){
        if(!raw)continue;
        const url=new URL(raw,base+path);
        if(![base,"https://www.qmfeng.com","https://qmfeng.com"].includes(url.origin)||!url.hash||url.pathname===path)continue;
        const other=scanned.get(url.pathname);
        if(other&&!other.ids.includes(decodeURIComponent(url.hash.slice(1))))problems.push(path+" -> "+url.pathname+url.hash+" missing target");
      }
      const remaining=[...hrefs].filter(path=>!scanned.has(path.split("?")[0]));
      let n=0;
      await Promise.all(Array.from({length:6},async()=>{
        while(n<remaining.length){const dest=remaining[n++];try{
          const response=await fetch(base+dest,{redirect:"manual",signal:AbortSignal.timeout(15000)});
          if(response.status>=400)problems.push(dest+" status "+response.status);
          if(response.status>=300&&response.status<400&&!response.headers.get("location"))problems.push(dest+" redirect without destination");
        }catch(e){problems.push(dest+" "+String(e));}}
      }));
      const report={sitemapPages:paths.length,renderedPages:scanned.size,internalDestinations:hrefs.size,problems:[...new Set(problems)]};
      fs.writeFileSync(out+"/sitewide-link-audit.json",JSON.stringify(report,null,2));
      console.log("SITEWIDE LINK AUDIT",JSON.stringify(report));
      const headingAudit={pages:scanned.size,headings:[...scanned.values()].reduce((sum,s)=>sum+s.editorialHeadings,0),mismatches:[...scanned.entries()].flatMap(([path,s])=>s.weightMismatches.map(w=>({path,...w})))};
      fs.writeFileSync(out+"/sitewide-editorial-weight-audit.json",JSON.stringify(headingAudit,null,2));
      console.log("SITEWIDE EDITORIAL WEIGHT AUDIT",JSON.stringify({...headingAudit,mismatches:headingAudit.mismatches.slice(0,25),mismatchCount:headingAudit.mismatches.length}));
      assert.equal(report.problems.length,0,JSON.stringify(report.problems));
    });
    await check("WASM automatic chart actual browser 390px",async()=>{const p=await browser.newPage({viewport:{width:390,height:900}});try{await p.goto(base+"/study.html");await p.locator("[data-auto-entry]").click();await p.waitForURL("**/study-auto.html");await p.locator("[data-auto-palace]").first().waitFor();assert.equal(await p.locator("#auto-ref").count(),0);await p.locator("#auto-date").fill("2026-12-07T19:52");await p.locator("#auto-calc").click();await p.locator("[data-auto-palace]").first().waitFor();assert.equal(await p.locator("[data-auto-palace]").count(),9);assert.ok((await p.locator("#qiming-auto").innerText()).includes("阴遁7局"));assert.ok((await p.locator('[data-auto-palace="9"]').innerText()).includes("禽芮"));await p.locator("#auto-date").fill("2026-12-07T19:52");await p.locator("#auto-calc").click();assert.ok((await p.locator("#qiming-auto [role=status]").innerText()).includes("排盘成功"));await p.locator("#auto-date").fill("2026-12-07T21:40");await p.locator("#auto-calc").click();assert.equal(await p.locator("[data-auto-palace]").count(),9);assert.ok(!(await p.locator("body").innerText()).includes("排盘引擎：qimen-rs"));assert.ok((await p.locator("#qiming-auto").innerText()).includes("丁亥"));await p.locator("#auto-date").fill("2026-12-07T19:52");await p.locator("#auto-next").click();assert.ok((await p.locator("#qiming-auto").innerText()).includes("丁亥"));assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven-host"]').innerText(),"庚");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven"]').innerText(),"癸");assert.equal(await p.locator('[data-auto-palace="5"]').getAttribute("aria-pressed"),"false");assert.ok((await p.locator('[data-auto-palace="9"] .chart-marks').innerText()).includes("○"));assert.ok((await p.locator('[data-auto-palace="4"] .chart-marks').innerText()).includes("马"));await p.locator("#auto-mask").click();assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven"]').innerText(),"？");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="earth"]').innerText(),"丁");assert.equal(await p.locator('[data-auto-palace="2"] [data-plate="earth"]').innerText(),"癸");assert.equal(await p.locator('[data-auto-palace="2"] [data-plate="earth-host"]').innerText(),"庚");assert.equal(await p.locator('[data-auto-palace="1"] [data-plate="heaven-host"]').innerText(),"？");assert.equal(await p.locator('[data-auto-palace="5"] [data-plate="heaven"]').innerText(),"");await p.locator('[data-auto-palace="1"]').click();assert.ok((await p.locator("#auto-detail").innerText()).includes("坎一"));}finally{await p.close()}});
    await check("Qimen V2 professional chart regression (reference, mappings, responsive layout and practice)",async()=>{
      require("node:child_process").execFileSync(process.execPath,["scripts/study-chart-v2-test.cjs"],{stdio:"inherit",env:{...process.env,QIMING_CHART_BASE:base},timeout:180000});
    });
  } finally {await browser.close();fs.writeFileSync(out+"/results.json",JSON.stringify(results,null,2));}
  const failed=results.filter(x=>!x.pass);console.log("RESULT",results.length-failed.length+"/"+results.length);
  if(failed.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
