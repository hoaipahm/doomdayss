const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--no-sandbox']})
 try{
  const page=await browser.newPage()
  await page.addScriptTag({content:fs.readFileSync('src/sound.mjs','utf8').replace('export function','function')})
  const levels=await page.evaluate(async()=>{
   const render=async(music,effects,name)=>{
    const context=new OfflineAudioContext(2,44100*3,44100),sound=createSound(context)
    sound.levels(music,effects);sound.play(name,0,name==='music'?-11:10,.3,.3)
    const buffer=await context.startRendering(),samples=buffer.getChannelData(0)
    return Math.sqrt(samples.reduce((sum,n)=>sum+n*n,0)/samples.length)
   }
   return {music:await render(1,0,'music'),mutedMusic:await render(0,1,'music'),effects:await render(0,1,'skill0'),mutedEffects:await render(1,0,'skill0')}
  })
  assert.ok(levels.music>.001&&levels.effects>.001)
  assert.ok(levels.mutedMusic<.00001&&levels.mutedEffects<.00001,JSON.stringify(levels))
  console.log('PASS: independent music/effects routing',levels)
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
