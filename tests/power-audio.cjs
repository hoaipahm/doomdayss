const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()})
 try{
  const page=await browser.newPage(),hz=32000
  for(const file of ['sound.mjs','beats.js'])await page.addScriptTag({content:fs.readFileSync('src/'+file,'utf8').replaceAll('export ','')})
  const result=await page.evaluate(async hz=>{
   const ids=[2,3,4,13,20,21],context=new OfflineAudioContext(2,72*hz,hz),sound=createSound(context)
   sound.levels(0,1)
   for(const [index,id] of ids.entries())for(let slot=0;slot<4;slot++){
    const [span,contact]=castBeat(id===21?20:id,slot,id===21)
    sound.play('skill'+slot,0,id,(index*4+slot)*3,span*contact)
   }
   const buffer=await context.startRendering(),pcm=new Int16Array(buffer.length*2),rms=Array(24).fill(0)
   let peak=0,clipped=0
   for(let ch=0;ch<2;ch++)for(const [i,value] of buffer.getChannelData(ch).entries()){
    if(!Number.isFinite(value))throw Error('Non-finite audio')
    peak=Math.max(peak,Math.abs(value));if(Math.abs(value)>=1)clipped++
    rms[Math.floor(i/(hz*3))]+=value*value/(hz*6)
    pcm[i*2+ch]=Math.round(Math.max(-1,Math.min(1,value))*32767)
   }
   let binary='';const bytes=new Uint8Array(pcm.buffer)
   for(let j=0;j<bytes.length;j+=16384)binary+=String.fromCharCode(...bytes.subarray(j,j+16384))
   return {data:btoa(binary),peak,clipped,rms:rms.map(Math.sqrt)}
  },hz)
  assert.ok(result.peak<1&&result.clipped===0&&result.rms.every(x=>x>.005))
  const pcm=Buffer.from(result.data,'base64'),header=Buffer.alloc(44)
  header.write('RIFF');header.writeUInt32LE(pcm.length+36,4);header.write('WAVEfmt ',8)
  header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(2,22)
  header.writeUInt32LE(hz,24);header.writeUInt32LE(hz*4,28);header.writeUInt16LE(4,32)
  header.writeUInt16LE(16,34);header.write('data',36);header.writeUInt32LE(pcm.length,40)
  fs.mkdirSync('dist/power-skills',{recursive:true})
  fs.writeFileSync('dist/power-skills/sound-preview.wav',Buffer.concat([header,pcm]))
  console.log('PASS: 24 skill mixes',{peak:result.peak,clipped:result.clipped,minimumRMS:Math.min(...result.rms)})
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
