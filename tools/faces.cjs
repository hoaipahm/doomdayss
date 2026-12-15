const fs=require('fs'),{chromium}=require('playwright')
const src=fs.readFileSync('src/runner.js','utf8').trim().replace(/requestAnimationFrame\(frame\)$/,'')+`
window.still=(k,angle=0,j=-1,t0=1)=>{
 if(mode!=='gallery')browse(true)
 pick(k)
 if(k===20&&j===4){previewVoid=true;bosses[k].setForm(true);j=-1}
 spin=angle;studioTime=t0;faceView=true;portraitMix=1;introTime=2.1
 if(j!==-1)$('cards').children[j].click()
 if(j!==-1)renderGallery(.35)
 renderGallery(j!==-1?.09:.01)
 const b=bosses[selected],head=(b.model||b).head,v=head.getWorldPosition(new T.Vector3())

 const box=$('stage').getBoundingClientRect()
 R.setViewport(box.x,innerHeight-box.bottom,box.width,box.height);R.render(studio,studioCam)
 const rect=$('stage').getBoundingClientRect()
 const c=document.createElement('canvas');c.width=rect.width;c.height=rect.height;c.getContext('2d').drawImage(R.domElement,rect.left,rect.top,c.width,c.height,0,0,c.width,c.height)
 return [c.toDataURL('image/jpeg',.95).split(',')[1],R.info.render.triangles]
}
`
const code=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/src'},bundle:true,write:false,minify:true}).outputFiles[0].text
const game=fs.readFileSync('Crownfall-Nexus.html','utf8'),path=process.cwd()+'/face.html'
fs.writeFileSync(path,game.slice(0,game.indexOf('<script>'))+'<script>'+code.replace('SKYDATA',fs.readFileSync('assets/sky.jpg').toString('base64'))+'</script></body></html>')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const p=await b.newPage({viewport:{width:1200,height:700}});p.on('pageerror',e=>console.log(e.stack.slice(0,450)));p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,550))})
await p.goto('file://'+path)
for(let i of (process.argv.length>2?process.argv.slice(2):[5,10,6,4,0,1,2,3,7,8,9,11,12,13,14,15,16,17,18,19,20])){
 const [jpg,n]=await p.evaluate(a=>still(...a),String(i).split('_').map(Number));console.log('frame',i,n);fs.writeFileSync('portrait'+i+'.jpg',Buffer.from(jpg,'base64'))
}
await b.close();fs.rmSync(path)
})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1)})
