// Capture only public homepages in fresh browser contexts. No cookies or form data.
const {chromium} = require('playwright-core');
const fs = require('node:fs');
const sites = {
  careers:'https://career.bizonance.com/',
  yuvistack:'https://yuvistack.pages.dev/',
  bitc:'https://bitc.bizonance.com/',
  harne:'https://www.brharneayurved.in/'
};
(async()=>{
  const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true});
  try {
    fs.mkdirSync('shots',{recursive:true});
    for (const [id,url] of Object.entries(sites)) {
      const p=await browser.newPage({viewport:{width:1280,height:820},reducedMotion:'reduce'});
      try {
        const res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:24000});
        if(!res.ok()) throw Error('HTTP '+res.status());
        await p.waitForFunction(()=>document.body.innerText.trim().length>100,null,{timeout:10000});
        await p.evaluate(()=>document.fonts.ready);
        await p.waitForLoadState('networkidle',{timeout:6000}).catch(()=>{});
        if(new URL(p.url()).hostname!==new URL(url).hostname ||
          /access denied|just a moment|captcha|verify you are human|site not found|domain for sale/i.test(await p.title()+' '+(await p.locator('body').innerText()).slice(0,200)))throw Error('Unexpected page');
        console.log(id,'loaded',res.status());
        await p.screenshot({path:'shots/'+id+'.jpg',type:'jpeg',quality:84,animations:'disabled'});
      } catch(e) {console.log(id,e.message.slice(0,120))}
      finally {await p.close()}
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
