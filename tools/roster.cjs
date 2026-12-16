const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require('playwright')
const folder=path.resolve('dist/roster')
fs.mkdirSync(folder,{recursive:true})
const src=fs.readFileSync('src/runner.js','utf8').trim().replace(/requestAnimationFrame\(frame\)$/,'')+`
window.inspectKit=(index,slot)=>{
 quiet=true
 const id=index===22?5:Math.min(20,index),dark=index>=21
 if(mode!=='gallery')browse(true)
 pick(id)
 previewVoid=dark
 bosses[id].setForm?.(dark)
 renderCards()
 const skill=slot>=0?skillText(id,slot,dark):null
 const rig=bosses[id]
 const canvas=document.createElement('canvas')
 const view=$('stage').getBoundingClientRect(),d=R.getPixelRatio()
 canvas.width=view.width*d;canvas.height=view.height*d
 const ctx=canvas.getContext('2d')
 studioTime=introTime=3
 faceView=slot===-2;portraitMix=Number(faceView)
 zoom=false;focusMix=spin=0
 const render=R.render
 if(slot>=0){
  window.dispatchEvent(new KeyboardEvent('keydown',{key:'qefr'[slot]}))
  if(previewIndex!==slot)throw Error('Preview shortcut failed '+index+' '+slot)
  R.render=()=>{}
  try{
   for(let i=0;i<10;i++)renderGallery(1.91*previewContact/10)
  }finally{R.render=render}
 }
 renderGallery(1/60)
 const stat=showFX.stats()
 if(stat.overflow||!stat.finite)throw Error('Invalid effects '+index+' '+slot)
 rig.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))throw Error('Invalid pose '+index+' '+slot)})
 ctx.drawImage(R.domElement,-Math.round(view.left*d),-Math.round(view.top*d))
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data
 if(!pixels.some((v,i)=>i%4!==3&&v>60))throw Error('Empty capture '+index+' '+slot)
 return {name:index===22?'Darkhold Strange':dark?'The Void':kits[id].name,title:skill?.name||'',caption:skill?.text||'',image:canvas.toDataURL('image/webp',.95).split(',')[1],vertices:stat.vertices}
}
`
const code=require('esbuild').buildSync({stdin:{contents:src,resolveDir:path.resolve('src')},bundle:true,write:false,minify:true}).outputFiles[0].text
const html=fs.readFileSync('Crownfall-Nexus.html','utf8').split('<script>')[0]
const file=path.join(folder,'capture.html')
fs.writeFileSync(file,html+'<script>'+code.replace('SKYDATA',fs.readFileSync('assets/sky.jpg').toString('base64'))+'</script></body></html>')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:990,height:580},offline:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,480))})
  await page.goto(pathToFileURL(file).href)
  const focus=process.argv.includes('--doom')
  const roster=focus?JSON.parse(fs.readFileSync(path.join(folder,'frames.json'),'utf8')):[]
  for(let id=0;id<=22;id++){
   if(focus&&id!==10)continue
   const frames=[]
   for(let slot=-2;slot<4;slot++){
    const filename=id+'-'+(slot+2)+'.webp'
    const {image,...data}=await page.evaluate(([id,slot])=>inspectKit(id,slot),[id,slot])
    fs.writeFileSync(path.join(folder,filename),Buffer.from(image,'base64'))
    frames.push({...data,filename})
    if(errors.length)throw Error(errors.join(' ').slice(0,680))
   }
   roster[id]=frames
   console.log(id,frames[0].name)
   fs.writeFileSync(path.join(folder,'frames.json'),JSON.stringify(roster,null,2))
  }
  require('./roster-page.cjs')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(file,{force:true}))
