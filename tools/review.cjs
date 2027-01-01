const { chromium }=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve('nextjs/out');
const server=require('node:http').createServer((req,res)=>{
  let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/^\/Portfolio/,''));
  if(!f.startsWith(root+'/')&&f!==root){res.writeHead(403).end();return}
  if(fs.statSync(f,{throwIfNoEntry:false})?.isDirectory()) f+='/index.html';
  if(!fs.existsSync(f)){res.writeHead(404).end();return}
  const type={'.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.jpg':'image/jpeg','.html':'text/html; charset=utf-8','.svg':'image/svg+xml'}[path.extname(f)];
  if(type)res.setHeader('content-type',type);
  fs.createReadStream(f).pipe(res);
});
server.listen(4111,'127.0.0.1',async()=>{
 let browser;
 try{
  browser=await chromium.launch({channel:'chrome',chromiumSandbox:true});
  fs.mkdirSync('review',{recursive:true});
  const urls=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(urls.length,11);
  for(const width of [1440,390,320,768]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const failures=[];
   page.on('pageerror',e=>failures.push(e.message));
   page.on('response',r=>{if(r.url().startsWith('http://127.')&&r.status()>=400)failures.push(r.url())});
   for(const url of urls){
    const r=await page.goto('http://127.0.0.1:4111'+new URL(url).pathname);
    assert.equal(r.status(),200);
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),url);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width+' '+url);
    const links=await page.locator('a,img').evaluateAll(els=>els.map(el=>el.href||el.src));
    for(const href of links.filter(l=>l.startsWith('http://127.'))){
      const file=new URL(href).pathname.replace(/^\/Portfolio/,'');
      assert(fs.existsSync(root+file),href);
    }
    if(url===urls[0]){
      await page.screenshot({path:'review/home-'+width+'.jpg',quality:80});
      await page.getByRole('button',{name:'Dark mode'}).click();
      await page.locator('html[data-theme="dark"]').waitFor({timeout:4000});
      if(width===1440)await page.screenshot({path:'review/night.jpg'});
      await page.getByRole('button',{name:'Dark mode'}).click();
      if(width<760){await page.getByRole('button',{name:'Menu'}).click();await page.locator('nav.open').waitFor({timeout:3000});await page.keyboard.press('Escape')}
      await page.locator('.message summary').click();
      assert(await page.locator('.message iframe').isVisible());
      if(width===1440){await page.locator('.message summary').click();await page.locator('#work').scrollIntoViewIfNeeded();await page.screenshot({path:'review/work.jpg'})}
    }
   }
   assert.deepEqual(failures,[]);console.log('Passed',width,urls.length,'pages');await page.close();
  }
 }catch(err){console.error(err);process.exitCode=1}finally{if(browser)await browser.close();server.close()}
});
