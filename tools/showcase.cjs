// Selected motion clips and an offline mix using the same synthesis bank.
const fs=require('fs'),{chromium}=require('playwright'),{execFileSync}=require('child_process')
const ids=[[2,2,1,80],[2,1],[4,3],[12,1],[3,3],[11,2,1,40],[11,3],[5,3],[13,1],[14,3],[15,2,1,40],[17,3],[16,3]],fps=20,n=38
const src=fs.readFileSync('src/runner.js','utf8').trim().replace(/requestAnimationFrame\(frame\)$/,'')+`
const canvas=document.createElement('canvas')
canvas.width=576;canvas.height=960
const ctx=canvas.getContext('2d')
quiet=true
window.reel=([k,j,game],i,fps)=>{
 const q=i/(game===1&&k===2?80:38)
 if(i===0){
 if(game){
 if(mode==='gallery')closeGallery()
 modeSet('menu');theme=kits[k].world;selectHero(k);practice=k===13?14:13;start()
 for(let f=0;f<241;f++){lane=events[0].safe;t+=1/60;update(1/60);particleStep(1/60)}
 }else{
 if(mode!=='gallery')browse(true)
 pick(k);introTime=3.14;studioTime=2.03
 }
 }
 if(game){
 if(i===(k===2?10:2))cast(j)
 if(i===38&&k===2)cast(3)
 for(let l=0;l<3;l++){lane=events[0].safe;t+=1/60;update(1/60);particleStep(1/60)}
 draw(1/fps)
 }else{
 if(i===2)$('cards').children[j].click()
 spin=(.19-.44*q)*(k%2?-1:1)
 renderGallery(1/fps)
 }
 ctx.fillStyle='#06070b';ctx.fillRect(0,0,576,960)
 if(game)ctx.drawImage(R.domElement,0,0,576,960)
 else ctx.drawImage(R.domElement,0,0,576,672,0,81,576,672)
 const grad=ctx.createLinearGradient(0,645,0,887)
 grad.addColorStop(0,'#06070b00');grad.addColorStop(.8,'#06070b');grad.addColorStop(1,'#06070b')
 ctx.fillStyle=grad;ctx.fillRect(0,645,576,315)
 const g2=ctx.createLinearGradient(0,0,0,131);g2.addColorStop(0,'#06070b');g2.addColorStop(1,'#06070b00');ctx.fillStyle=g2;ctx.fillRect(0,0,576,131)
 ctx.textAlign='center';ctx.fillStyle='#ffdc94';ctx.font='17px Cinzel';ctx.letterSpacing='4px';ctx.fillText('CROWNFALL   /   NEXUS',288,53)
 const hex='#'+colors[k].toString(16).padStart(6,'0')
 ctx.fillStyle=hex;ctx.fillRect(165,829,246,2)
 ctx.font='bold 34px Cinzel';ctx.letterSpacing='1.6px'
 ctx.fillStyle='#fff3d9';ctx.fillText(kits[k].name.toUpperCase(),288,804,528)
 ctx.fillStyle=hex;ctx.font='bold 21px Manrope';ctx.letterSpacing='2px'
 ctx.fillText(k===2&&game&&i>=38?'R   /   UNIBEAM':'QEFR'[j]+'   /   '+kits[k].skills[j].name.toUpperCase(),288,874,527)
 if(i<2){ctx.fillStyle='rgba(255,238,193,'+(.175-i*.09)+')';ctx.fillRect(0,0,576,960)}
 return canvas.toDataURL('image/jpeg',.947).split(',')[1]
}
window.music=async ids=>{
 const ctx=new OfflineAudioContext(2,1600*ids.reduce((v,r)=>v+(r[3]||38),0),32000),bank=createSound(ctx)
 let start=0
 ids.forEach(([k,j,game,n=38],i)=>{
  let launch=game&&k===2?.5:.1
  bank.play('skill'+j,0,k,start+launch)
  if(!i){
   bank.play('step',.19,2,.03);bank.play('step',-.19,2,.265)
   bank.play('skill3',0,k,1.9);bank.play('land',0,k,2.9)
   for(let a=0;a<4;a++)bank.play('step',a%2?.19:-.19,2,3.11+a*.238)
  }
  if(game)for(let u=0;u<n;u++){
   const f=Math.max(0,(u/20-launch)/(kits[k].skills[j].fly||1.3))
   const lift=k===2?clamp(Math.min(f,1-f)*7.68):k===15?Math.sin(Math.PI*f):0
   bank.motion(k,.82,lift,0,k===11&&f>0&&f<1?1:0,0,f,start+u/20)
  }
  start+=n/20
  bank.coast(start)
 })
 const result=await ctx.startRendering(),pcm=new Int16Array(result.length*2)
 for(let ch=0;ch<2;ch++){let buf=result.getChannelData(ch);for(let j=0;j<buf.length;j++)pcm[2*j+ch]=Math.round(32767*Math.max(-1,Math.min(1,buf[j])))}
 let s='',b=new Uint8Array(pcm.buffer)
 for(let j=0;j<b.length;j+=8192)s+=String.fromCharCode(...b.subarray(j,j+8192))
 return btoa(s)
}
`
const code=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/src'},bundle:true,write:false,minify:true}).outputFiles[0].text
const game=fs.readFileSync('Crownfall-Nexus.html','utf8'),path=process.cwd()+'/render.html'
fs.writeFileSync(path,game.slice(0,game.indexOf('<script>'))+'<script>'+code.replace('SKYDATA',fs.readFileSync('assets/sky.jpg').toString('base64'))+'</script></body></html>')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const p=await b.newPage({viewport:{width:576,height:960}})
p.on('pageerror',e=>console.log(e.stack.slice(0,450)))
await p.goto('file://'+path)
await p.addStyleTag({content:'#chooser #stage,#chooser.heroes #stage{width:576px;height:672px;left:0;top:0}'})
await p.evaluate(async()=>{await document.fonts.load('30px Cinzel');await document.fonts.ready})
fs.mkdirSync('reel',{recursive:true})
fs.writeFileSync('reel/track.pcm',Buffer.from(await p.evaluate(ids=>music(ids),ids),'base64'))
let frame=0
for(const id of ids){
 for(let j=0;j<(id[3]||n);j++){
 const jpg=await p.evaluate(a=>reel(...a),[id,j,fps])
 fs.writeFileSync('reel/'+frame+++'.jpg',Buffer.from(jpg,'base64'))
 }
 console.log(id,frame,new Date().toISOString())
}
await b.close();fs.rmSync(path)
execFileSync('ffmpeg',['-v','error','-y','-framerate',String(fps),'-i','reel/%d.jpg','-f','s16le','-ar','32000','-ac','2','-i','reel/track.pcm','-af','afade=t=out:st=26.65:d=0.35','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-crf','17','-c:a','aac','-movflags','+faststart','Blaze-FX.mp4'])
})().catch(e=>{console.error(e.message.slice(0,450));process.exit(1)})
