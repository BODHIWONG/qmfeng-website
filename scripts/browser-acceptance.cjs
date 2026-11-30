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
          const headerSize=await header.evaluate(el=>({scroll:el.scrollWidth,width:el.clientWidth}));
          assert.ok(headerSize.scroll<=headerSize.width+2,JSON.stringify(headerSize));
          const hero=page.locator('img[alt*="Huang Qiming"],img[alt*="黄启明"]').first();
          await hero.waitFor({state:"visible"});
          await hero.evaluate(el=>el.decode());
          assert.ok(await hero.evaluate(el=>el.naturalWidth>0));
          if([390,1440].includes(width)){
            await page.screenshot({path:out+"/"+lang+"-"+width+"-hero.png",animations:"disabled"});
            await page.locator("#decision-models").scrollIntoViewIfNeeded();
            await page.screenshot({path:out+"/"+lang+"-"+width+"-models.png",animations:"disabled"});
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
    const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"reduce"});
    for(const lang of ["zh","en"])for(const route of ["personal-advisory","feng-shui-planning","case-studies","founder","insights","contact"]){
      await check(lang+"/"+route+" route",async()=>{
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
  } finally {await browser.close();fs.writeFileSync(out+"/results.json",JSON.stringify(results,null,2));}
  const failed=results.filter(x=>!x.pass);console.log("RESULT",results.length-failed.length+"/"+results.length);
  if(failed.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
