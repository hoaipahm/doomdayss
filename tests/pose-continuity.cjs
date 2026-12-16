const assert=require('node:assert/strict')
const T=require('three')
const code=require('esbuild').buildSync({stdin:{contents:"export {buildHero} from './cast.js';export {stance} from './stage.js'",resolveDir:process.cwd()+'/src'},bundle:true,write:false,external:['three'],platform:'node'}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module','exports',code)(require,mod,mod.exports)
const {buildHero,stance}=mod.exports
for(let k=0;k<21;k++){
 const b=buildHero(new T.Group(),k),nodes=[b.torso,b.head,...b.arms.flatMap(a=>[a.a,a.el,a.wrist,a.hand,a.leg,a.knee,a.foot])]
 let prev=[],max=0,fault
 for(let j=0;j<180;j++){
  const t=j/60,enter=Math.sin(Math.PI*Math.min(1,(t+.11)/1.95))**1.4
  b.root.position.set(0,.12,0)
  b.reveal(t,.35+.21*Math.sin(t*2.33),enter,0)
  stance(b,k,t,1,enter,false)
  b.root.updateMatrixWorld(true)
  const now=nodes.map(n=>new T.Vector3().setFromMatrixPosition(n.matrixWorld))
  now.forEach((pt,i)=>{assert.ok(Number.isFinite(pt.lengthSq()));const d=prev[i]?pt.distanceTo(prev[i]):0;if(d>max){max=d;fault=[i,j]}})
  prev=now
 }
 assert.ok(Number.isFinite(max)&&max<.05,JSON.stringify({k,max,fault}))
 console.log(k,max.toFixed(4),fault)
}
