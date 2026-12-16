const T=require('three'),assert=require('node:assert/strict')
const code=require('esbuild').buildSync({stdin:{contents:"export {perform} from './motion.js';export {nova} from './nova.js';export {kits} from './arsenal.js';export {buildHero} from './cast.js'",resolveDir:process.cwd()+'/src'},bundle:true,write:false,external:['three'],platform:'node'}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module','exports',code)(require,mod,mod.exports)
const {nova,kits,buildHero,perform}=mod.exports
const colors=kits.map(()=>0x7648ba),accents=kits.map(()=>0x58cdef),stones=[0xff3434,0x66ff99,0xffccaa,0x77ffff,0xffac00]
const contacts=Array.from({length:8},(_,j)=>({x:(j%2?1:-1)*2,z:-10-11*(j>>1),row:j>>1}))
let count=0,peak=0,hostile=0
for(const [id,kit] of kits.entries()){
 const model=buildHero(new T.Group(),id)
 if(id===3){
  for(const phase of [.17,.36,.55]){
   model.demo(1,0,1,0,phase)
   perform(model,id,1,0,0,0,phase,0,0,0,phase,false,true)
   const [left,right]=model.arms.map(a=>a.center.getWorldPosition(new T.Vector3()))
   const distance=left.distanceTo(right)
   assert.ok(phase===.36?distance<.06&&left.x<right.x:distance>1.5,'clap spacing '+phase)
  }
 }
 if([1,3,4,9].includes(id)){
  const slot=id===1?2:3,lift=id===1?.9:0
  model.demo(1,slot,1,lift,.36)
  perform(model,id,1,0,0,lift,.36,0,0,slot,.36,false,true)
  const palms=model.arms.map(l=>l.center.getWorldPosition(new T.Vector3()))
  if(id===1)assert.ok(palms.every(v=>v.z>1))
  else if(id===4)assert.ok(palms[0].y>1.2)
  else assert.ok(palms.every(v=>v.y< -1.05)&&Math.abs(palms[0].y-palms[1].y)<.04)
 }
 const cloth=[]
 model.root.traverse(o=>{
  const a=o.geometry?.attributes
  if(a?.surface&&a.uv&&a.surface.getW(0)>=6&&a.surface.getW(0)<6.5)cloth.push(o)
 })
 if(id===10){
  const glyph=model.arms[1].glyph
  model.reveal(.42,.08,.6,0)
  assert.equal(glyph.visible,false,'idle palm seal')
  for(let i=0;i<4;i++){
   model.demo(.42,i,.8,0,.36)
   assert.equal(glyph.visible,true,'missing cast seal '+i)
  }
  model.run(.52,.3,0,0,-1,0)
  assert.equal(glyph.visible,false,'lingering cast seal')
 }
 if([4,5,10].includes(id))assert.equal(cloth.length,1)
 for(const mesh of cloth){
  if(id===20)model.setForm(!mesh.visible)
  assert.ok(mesh.visible)
  const geo=mesh.geometry
  model.demo(1,3,.5,0,.14)
  const {position,normal}=geo.attributes,start=position.array.slice()
  model.demo(1.4,3,1,0,.47)
  const end=position.array,top=3*(geo.parameters.widthSegments+1)
  assert.deepEqual(start.slice(0,top),end.slice(0,top),'shoulder seam '+id)
  assert.ok(end.every(Number.isFinite)&&normal.array.every(Number.isFinite))
  assert.ok(end.some((n,j)=>j>top&&Math.abs(n-start[j])>.03),'cloth motion '+id)
 }
 for(const list of [kit.skills,kit.voidSkills,kit.darkSkills].filter(Boolean)){
  model.setForm?.(list!==kit.skills)
  for(const studio of [false,true]){
   const fx=nova(new T.Scene(),studio,colors,accents,stones)
   if(!studio){
    for(const [slot,spell] of kit.skills.entries()){
     const origin={key:spell.fx}
     for(const phase of [.14,.36,.6,.98]){
      fx.begin(phase,false,false)
      fx.hostile(id,slot,model,0,phase,colors[id],phase,true,origin)
      fx.hostile(id,slot,model,2,phase,colors[id],phase,false,{key:spell.fx})
      const stats=fx.stats()
      assert.ok(stats.finite&&!stats.overflow&&stats.vertices>0,'invalid boss attack '+id+' '+slot)
      if(phase>.32)assert.ok(origin.point.every(Number.isFinite))
      hostile++
      fx.finish()
     }
    }
   }
   for(const small of [false,true])for(const phase of [.13,.29,.4,.57,.78,.93]){
    fx.begin(phase,false,small)
    for(const [i,s] of list.entries()){
     model.demo(phase,i,Math.sin(phase*Math.PI),s.fly?.9:0,phase)
     perform(model,id,phase,0,0,s.fly?.9:0,phase,0,0,i,phase,false,studio)
     model.root.updateMatrixWorld(true)
     model.root.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),node.name))
     fx.bind(model,1/60)
     const before=fx.stats().vertices
     fx.skill({id,i,dark:list===kit.darkSkills,charged:true,c:colors[id],key:s.fx,life:1,age:phase,clock:phase,target:new T.Vector3(2,1.2,-18),x:0,y:1,road:20,contacts:s.power?contacts:[]},0,studio?-1.15:0,.5,20+phase*12)
     const {emitter}=model.castLight
     assert.ok(emitter.toArray().every(Number.isFinite))
     if(phase===.4)assert.ok(emitter.w>0,'missing contact light '+id)
     if(id===10&&phase===.4){
      const {secondPalm,radiance}=model.castLight
      const right=model.arms[1].center.getWorldPosition(new T.Vector3())
      assert.ok(secondPalm.distanceTo(right)<1e-5,'detached second palm light')
      assert.ok(radiance.g>radiance.r&&radiance.g>radiance.b,'emerald reflection')
      assert.ok(emitter.w>.78&&emitter.w<1,'emerald impact intensity outside the tuned range')
     }
     const stats=fx.stats()
     assert.ok(stats.finite&&!stats.overflow&&stats.vertices>before,JSON.stringify({id,i,phase,studio,stats}))
     count++;peak=Math.max(peak,stats.vertices)
    }
    fx.finish()
    fx.reset()
    assert.equal(model.castLight.emitter.w,0)
   }
  }
 }
}
console.log({count,peak,hostile})
