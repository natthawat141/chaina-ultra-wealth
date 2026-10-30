const {chromium}=require('/Users/macarthur/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const sharp=require('/Users/macarthur/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const fs=require('node:fs');const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const report={date:'2026-10-29',checks:[],errors:[],requestFailures:[],notes:['Concept verification only; no user research, print proof, Chinese language review or business outcome measurement.']};
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 page.on('pageerror',e=>report.errors.push(e.message));page.on('requestfailed',r=>report.requestFailures.push({url:r.url(),reason:r.failure()?.errorText}));
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  for(const target of ['index.html','adrien/index.html','adrien/website.html','baseline/index.html']){
   await page.goto('http://127.0.0.1:8765/'+target,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
   const dimensions=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,missingImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)}));
   report.checks.push({target,viewport,...dimensions,noHorizontalOverflow:dimensions.document<=viewport.width,imagesLoaded:dimensions.missingImages.length===0});
   if(target==='index.html') await page.screenshot({path:path.join(__dirname,'evidence',viewport.width===390?'presentation-mobile.png':'presentation-desktop.png'),fullPage:true});
   if(target==='adrien/website.html'&&viewport.width===390)await page.screenshot({path:path.join(__dirname,'evidence','website-mobile.png'),fullPage:true});
  }
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('http://127.0.0.1:8765/index.html');
 for(const view of ['a','b','both']){
  await page.locator('button[data-view="'+view+'"]').click();
  const visible=await page.locator('.compare article').evaluateAll(els=>els.map(el=>getComputedStyle(el).display!=='none'));
  const expected=view==='both'?[true,true]:view==='a'?[true,false]:[false,true];
  report.checks.push({test:'comparison-switch',view,visible,passed:JSON.stringify(visible)===JSON.stringify(expected)});
 }
 await page.locator('summary').first().click();report.checks.push({test:'rationale-disclosure',passed:await page.locator('details').first().getAttribute('open')!==null});
 const internal=await page.locator('a[href]').evaluateAll(els=>[...new Set(els.map(el=>el.getAttribute('href')).filter(h=>!h.startsWith('http')&&!h.startsWith('#')))]);
 for(const href of internal){const response=await page.request.get('http://127.0.0.1:8765/'+href);report.checks.push({test:'internal-link',href,status:response.status(),passed:response.ok()});}
 await page.goto('http://127.0.0.1:8765/adrien/website.html');await page.locator('a.button').first().click();
 report.checks.push({test:'website-cta',passed:page.url().endsWith('#programme')});
 await page.goto('file://'+path.join(__dirname,'index.html'));await page.evaluate(()=>document.fonts.ready);
 report.checks.push({test:'offline-file-open',passed:await page.locator('.compare img').evaluateAll(els=>els.every(el=>el.complete&&el.naturalWidth>0))});
 await page.locator('button[data-view="b"]').click();report.checks.push({test:'offline-comparison-switch',passed:await page.locator('.compare').getAttribute('data-view')==='b'});
 await browser.close();
 const w=1080,h=840,gap=24,pad=24,top=60;
 const images=[];
 for(const [i,name]of ['baseline-board.png','adrien-board.png'].entries())images.push({input:await sharp(path.join(__dirname,'evidence',name)).resize(w,h,{fit:'contain',background:'#f7f7f2'}).png().toBuffer(),left:pad+i*(w+gap),top});
 const labels=Buffer.from(`<svg width="${w*2+gap+pad*2}" height="60"><style>text{font-family:Arial,sans-serif;font-size:21px;fill:#20282e}</style><text x="24" y="36">A / COMMON GROUND — Single brief</text><text x="1128" y="36">B / GROUNDWORK — Adrien</text></svg>`);
 await sharp({create:{width:w*2+gap+pad*2,height:h+top+pad,channels:4,background:'#e3e8f0'}}).composite([{input:labels,top:0,left:0},...images]).png().toFile(path.join(__dirname,'evidence','comparison.png'));
 report.passed=report.errors.length===0&&report.requestFailures.length===0&&report.checks.every(c=>c.passed!==false&&c.noHorizontalOverflow!==false&&c.imagesLoaded!==false);
 fs.writeFileSync(path.join(__dirname,'evidence','verification.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,errors:report.errors,requestFailures:report.requestFailures,failures:report.checks.filter(c=>c.passed===false||c.noHorizontalOverflow===false||c.imagesLoaded===false)},null,2));
 if(!report.passed)process.exitCode=1;
})();
