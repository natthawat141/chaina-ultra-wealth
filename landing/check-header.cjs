const {chromium}=require('/Users/macarthur/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
  const sizes=[];
  for(const width of [320,390,430,768,1600]){
   await page.setViewportSize({width,height:width>760?900:844});
   await page.goto('http://127.0.0.1:8765/',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
   const metrics=await page.evaluate(()=>{
    const header=document.querySelector('.masthead').getBoundingClientRect(),brand=document.querySelector('.brand').getBoundingClientRect(),label=document.querySelector('.brand span').getBoundingClientRect(),language=document.querySelector('.language-toggle').getBoundingClientRect(),menu=document.querySelector('.menu-toggle').getBoundingClientRect();
    const mobile=innerWidth<=760;
    return {noOverflow:document.documentElement.scrollWidth===innerWidth,centered:Math.abs((brand.left+brand.width/2)-(header.left+header.width/2))<1,balanced:!mobile||(Math.abs(language.width-menu.width)<1&&Math.abs(language.height-menu.height)<1&&Math.abs(language.top-menu.top)<1),readableSpacing:!mobile||(label.left>=language.right+5&&label.right<=menu.left-5),minimumTargets:!mobile||(language.width>=44&&menu.width>=44),desktopMenuHidden:mobile||getComputedStyle(document.querySelector('.menu-toggle')).display==='none'};
   });sizes.push({width,...metrics});
   if(width===390)await page.screenshot({path:'header-mobile-refined.png',animations:'disabled'});
   if(width===1600)await page.screenshot({path:'header-desktop-refined.png',animations:'disabled'});
  }
  await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:8765/',{waitUntil:'networkidle'});
  await page.locator('.menu-toggle').click();await page.screenshot({path:'menu-mobile-refined.png',animations:'disabled'});
  const menu=await page.locator('dialog').evaluate(d=>({fullScreen:Math.abs(d.getBoundingClientRect().width-innerWidth)<1&&Math.abs(d.getBoundingClientRect().height-innerHeight)<1,scrollLocked:document.body.style.overflow==='hidden'}));
  await page.keyboard.press('Escape');const focusRestored=await page.locator('.menu-toggle').evaluate(b=>document.activeElement===b);
  await page.locator('.masthead .language-toggle').click();await page.locator('.language-options button[lang="zh-Hans"]').click();
  await page.locator('.menu-toggle').click();const chineseWorks=(await page.locator('.panel-menu button').first().textContent()).includes('课程介绍');await page.keyboard.press('Escape');
  await page.locator('.masthead .language-toggle').click();await page.locator('.language-options button[lang="en"]').click();
  await page.evaluate(()=>scrollTo(0,400));await page.waitForFunction(()=>document.querySelector('.masthead').classList.contains('is-scrolled'));
  const scrolledLanguageVisible=await page.locator('.language-toggle').isVisible();await page.screenshot({path:'header-mobile-scrolled.png',animations:'disabled'});
  const passed=sizes.every(s=>Object.entries(s).filter(([k])=>k!=='width').every(([,v])=>v))&&menu.fullScreen&&menu.scrollLocked&&focusRestored&&chineseWorks&&scrolledLanguageVisible&&!errors.length;
  const report={passed,sizes,menu,focusRestored,chineseWorks,scrolledLanguageVisible,errors};fs.writeFileSync('header-verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(!passed)process.exitCode=1;
 }finally{await browser.close();}
})();
