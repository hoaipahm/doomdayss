const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright')
;(async()=>{
 const executablePath=process.env.CHROME||'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'
 const browser=await chromium.launch({executablePath})
 try{
  const page=await browser.newPage({viewport:{width:950,height:1250},deviceScaleFactor:1})
  await page.goto('file:///'+path.resolve('docs/SO-TAY-KY-NANG.html').replaceAll('\\','/'))
  await page.evaluate(()=>document.fonts.ready)
  const result=await page.evaluate(()=>({profiles:document.querySelectorAll('.hero').length,skills:document.querySelectorAll('.hero article').length,brokenLinks:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.querySelector(a.getAttribute('href'))).length}))
  if(result.profiles!==23||result.skills!==92||result.brokenLinks)throw Error(JSON.stringify(result))
  await page.pdf({path:'docs/SO-TAY-KY-NANG.pdf',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:8px Arial;width:100%;text-align:center;color:#65777f">CROWNFALL · Sổ tay kỹ năng — <span class="pageNumber"></span> / <span class="totalPages"></span></div>'})
  fs.mkdirSync('dist/hero-guide-preview',{recursive:true})
  for(const key of ['hero-5','dark-strange','hero-10','the-void'])await page.locator('#'+key).screenshot({path:'dist/hero-guide-preview/'+key+'.png'})
  console.log('PDF exported; checked 23 profiles, 92 skills and all contents links')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
