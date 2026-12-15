const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require('playwright')
const id=process.argv.includes('--oracle')?8:7
const folder=path.resolve('dist',id===8?'storm-oracle':'solar-regent')
fs.mkdirSync(folder,{recursive:true})
const src=fs.readFileSync('src/runner.js','utf8').trim().replace(/requestAnimationFrame\(frame\)$/,'')+`
window.captureHero=(name)=>{
 quiet=true
 if(mode!=='gallery')browse(true)
 stopCombo();pick(${id})
 spin=name==='back'?Math.PI:name==='profile'?1.52:name==='detail'?.68:0
 studioTime=introTime=3
 faceView=name==='face'||name==='detail'
 portraitMix=Number(faceView)
 const slot=['Q','E','F','R'].indexOf(name)
 if(slot!==-1)previewSkill(slot)
 if(name==='stride'||name==='run'){demoTime=.83;if(name==='run')spin=2.64}
 if(slot!==-1)renderGallery(.39)
 renderGallery(.03)
 const {left,top,width,height}=$('stage').getBoundingClientRect()
 const canvas=document.createElement('canvas'),d=R.getPixelRatio()
 canvas.width=width*d;canvas.height=height*d
 canvas.getContext('2d').drawImage(R.domElement,-Math.round(left*d),-Math.round(top*d))
 return canvas.toDataURL().split(',')[1]
}
`
const code=require('esbuild').buildSync({stdin:{contents:src,resolveDir:path.resolve('src')},bundle:true,write:false,minify:true}).outputFiles[0].text
const html=fs.readFileSync('Crownfall-Nexus.html','utf8').split('<script>')[0]
const file=path.join(folder,'capture.html')
fs.writeFileSync(file,html+'<script>'+code.replace('SKYDATA',fs.readFileSync('assets/sky.jpg').toString('base64'))+'</script></body></html>')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:1200,height:700},offline:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(pathToFileURL(file).href)
  for(const name of ['face','detail','back','front','profile','stride','run','Q','E','F','R']){
   const data=await page.evaluate(n=>captureHero(n),name)
   fs.writeFileSync(path.join(folder,name+'.png'),Buffer.from(data,'base64'))
   console.log(name)
  }
  if(errors.length)throw Error(errors.join(' ').slice(0,800))
  const title=id===8?'Storm Oracle':'Solar Regent'
  const skills=id===8?['Hex Spark','Astral Veil','Ghost Walk','Star Tempest']:['Dawn Spear','Solar Renewal','Wing Flare','Solar Eclipse']
  const images={front:'Full view',face:'Portrait',detail:'Three-quarter view',back:'Back',profile:'Profile',stride:'Stride',run:'Run',Q:skills[0],E:skills[1],F:skills[2],R:skills[3]}
  const figures=Object.entries(images).map(([key,label])=>'<figure><figcaption>'+label+'</figcaption><a href="'+key+'.png"><img src="'+key+'.png" alt="'+label+'"></a></figure>').join('')
  fs.writeFileSync(path.join(folder,'review.html'),'<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>'+title+'</title><style>body{margin:4vw auto;width:92%;max-width:1312px;background:#100e19;color:#e7deff;font:16px system-ui}h1{font:42px Georgia}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(460px,100%),1fr));gap:20px}figure{margin:0}figcaption{padding:12px 0}a{color:inherit}img{width:100%;display:block}</style><a href="../../Crownfall-Nexus.html">Crownfall Nexus</a><h1>'+title+'</h1><main>'+figures+'</main>')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(file,{force:true}))
