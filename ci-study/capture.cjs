const {chromium}=require('/Users/macarthur/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const path=require('node:path');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const page=await browser.newPage({viewport:{width:1440,height:1120},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const targets=[['adrien/index.html','adrien-board.png'],['baseline/index.html#comparison','baseline-board.png']];
 for(const [url,file] of targets){
  await page.goto('http://127.0.0.1:8765/'+url,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:path.join(__dirname,'evidence',file),fullPage:true});
  console.log(file,await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight})));
 }
 await browser.close();
 fs.writeFileSync(path.join(__dirname,'evidence','capture-errors.json'),JSON.stringify(errors,null,2));
 if(errors.length)process.exitCode=1;
})();
