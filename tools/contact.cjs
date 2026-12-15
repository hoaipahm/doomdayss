// Export the live gallery viewport and each character's entrance sound.
const fs=require('fs'),{chromium}=require('playwright'),{execFileSync}=require('child_process')
const ids=Array.from({length:80},(_,i)=>[Math.floor(i/4),i%4]),fps=20,n=1
const src=fs.readFileSync('src/runner.js','utf8').trim().replace(/requestAnimationFrame\(frame\)$/,'')+`
const canvas=document.createElement('canvas')
canvas.width=576;canvas.height=960
const ctx=canvas.getContext('2d')
quiet=true
window.reel=([k,j,game],i,fps)=>{
 const q=i/35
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
 if(i===2)cast(j)
 if(i===21&&k===2)cast(3)
 for(let l=0;l<3;l++){lane=events[0].safe;t+=1/60;update(1/60);particleStep(1/60)}
 draw(1/fps)
 }else{
 $('cards').children[j].click();renderGallery(.28);renderGallery(.21);renderGallery(.19)
 spin=(.19-.44*q)*(k%2?-1:1)
 renderGallery(1/fps)
 }
 ctx.fillStyle='#06070b';ctx.fillRect(0,0,576,960)
 if(game)ctx.drawImage(R.domElement,0,0,576,960)
 else ctx.drawImage(R.domElement,0,0,432,504,0,81,576,672)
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
 ctx.fillText('QEFR'[j]+'   /   '+kits[k].skills[j].name.toUpperCase(),288,874,527)
 if(false){ctx.fillStyle='rgba(255,238,193,'+(.175-i*.09)+')';ctx.fillRect(0,0,576,960)}
 return canvas.toDataURL('image/jpeg',.947).split(',')[1]
}
window.music=async ids=>{
 const ctx=new OfflineAudioContext(2,32000*1.75*ids.length,32000),bank=createSound(ctx)
 ids.forEach(([k,j],i)=>{bank.play('skill'+j,0,k,i*1.75+.10);if(!i)bank.play('skill3',0,k,1.05)})
 const result=await ctx.startRendering(),pcm=new Int16Array(result.length*2)
 for(let ch=0;ch<2;ch++){let buf=result.getChannelData(ch);for(let j=0;j<buf.length;j++)pcm[2*j+ch]=Math.round(32767*buf[j])}
 let s='',b=new Uint8Array(pcm.buffer)
 for(let j=0;j<b.length;j+=8192)s+=String.fromCharCode(...b.subarray(j,j+8192))
 return btoa(s)
}
`
const code=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/src'},bundle:true,write:false,minify:true}).outputFiles[0].text
const game=fs.readFileSync('Crownfall-Nexus.html','utf8'),path=process.cwd()+'/sample-check.html'
fs.writeFileSync(path,game.slice(0,game.indexOf('<script>'))+'<script>'+code.replace('SKYDATA',fs.readFileSync('assets/sky.jpg').toString('base64'))+'</script></body></html>')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const p=await b.newPage({viewport:{width:432,height:720}})
p.on('pageerror',e=>console.log(e.stack.slice(0,450)))
await p.goto('file://'+path)
await p.addStyleTag({content:'#chooser #stage,#chooser.heroes #stage{width:432px;height:504px;left:0;top:0}'})
await p.evaluate(async()=>{await document.fonts.load('30px Cinzel');await document.fonts.ready})
fs.mkdirSync('grid',{recursive:true})
for(const id of ids){
 const jpg=await p.evaluate(a=>reel(...a),[id,0,fps])
 fs.writeFileSync('grid/'+String(id[0]).padStart(2,'0')+id[1]+'.jpg',Buffer.from(jpg,'base64'))
}
await b.close();fs.rmSync(path)
})().catch(e=>{console.error(e.message.slice(0,450));process.exit(1)})
