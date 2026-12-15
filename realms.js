import {masonry} from './masonry.js'
import {shieldModel,hammerModel} from './relics.js'
import * as T from 'three'
import {worlds} from './arsenal.js'
const tau=Math.PI*2
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,10,8),gem=new T.OctahedronGeometry(),cone=new T.ConeGeometry(1,1,6),arc=new T.TorusGeometry(1,.05,4,28)
// Variations in the crown break up the silhouettes of nearby trees.
const foliage=new T.IcosahedronGeometry(1,2)
const leaf=foliage.attributes.position
for(let j=0;j<leaf.count;j++){
 const x=leaf.getX(j),y=leaf.getY(j),z=leaf.getZ(j),r=1+.17*Math.sin(13*x+24*y)*Math.cos(11*z+34*x)+.075*Math.sin(23*y+12*z)
 leaf.setXYZ(j,x*r,y*r,z*r)
}
foliage.computeVertexNormals()
const group=(p)=>{let g=new T.Group();p.add(g);return g}
const flat=(color,opts={})=>new T.MeshBasicMaterial({color,...opts})
function m(p,geo,mat,x,y,z,w,h=w,d=w,rz=0){const a=new T.Mesh(geo,mat);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.z=rz;p.add(a);return a}
export function realms(scene,skyMat,hemi,rubble,sparks,dials,U){
 const tint={value:new T.Vector3(0,1,0)},mix={value:0}
 skyMat.onBeforeCompile=shader=>{
 shader.uniforms.skyTint=tint;shader.uniforms.grade=mix
 shader.fragmentShader='uniform vec3 skyTint;uniform float grade;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float lum=diffuseColor.g;
 diffuseColor.rgb=mix(diffuseColor.rgb,skyTint*lum+vec3(smoothstep(.51,1.,lum)*.46)+lum*.023,grade);`)
 }
 let deco=[],obj=new T.Object3D(),scratch=new T.Color()
 for(let i=0;i<6;i++){
 let layer=group(scene),parts=new Map();deco.push(layer)
 function inst(geo,c,x,y,z,w,h,d,a=0,b=0){
 if(!parts.has(geo))parts.set(geo,[])
 obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(b,0,a);obj.updateMatrix()
 parts.get(geo).push([obj.matrix.clone(),c])
 }
 for(let j=0;j<9;j++)for(let s of [-1,1]){
 let z=7-j*8,k=5.9*s,h=2.5+((j*17+(s+1)*3)%7)
 if(i===0){inst(gem,0x17674b,k,h,z,.32,1.2,.32);for(let b of [-1,1])inst(gem,0x58bd85,k+b*.36,h-.19,z,.058,.63,.053,b*.27)}
 if(i===1){
 for(let u=0;u<4;u++)inst(cone,[0x4e97b9,0x84d7ed,0x245383,0x3ea1cf][u],(5+u*.78)*s,h*.24-1,z+u*.26,.92,h*.96+u,.9,-s*(.16+u*.066))
 }
 if(i===2){
 inst(cube,0x391627,k,1,z,1.3,7.6,1.3)
 for(let u=0;u<3;u++){inst(arc,u===1?0xffbf45:0xff612b,k,4.66+u*.76,z,1-u*.14,1-u*.14,1,0,1.57);inst(cube,0xfe542a,k+s*(u-1)*.35,1,z+.68,.086,6.98,.065)}
 inst(gem,0xffb259,k,5.37,z,.37,1.29,.37)
 }
 if(i===3){
 for(let u=0;u<5;u++)inst(gem,[0x692cbe,0xca80ff,0x8f42ee][u%3],k+s*(u-2)*.31,5+h*.28-.35*Math.abs(u-2),z+.38*Math.cos(u),.12,1.44-.32*Math.abs(u-2),.23,s*(2-u)*.27,u*.17)
 inst(gem,0xe599ff,k,5+h*.28,z,.44,1.12,.44)
 }
 if(i===4){
 inst(cone,0x423725,k,2,z,.57,10,.55,s*.09)
 for(let b of [-1,1]){
 inst(cone,0x614127,k+b*.72,h*.235+1.98,z,.27,4,.24,-b*.56,.31*b)
 for(let n=0;n<9;n++)inst(orb,[0x486819,0x9a9b28,0x243c1f][n%3],k+b*(.81+.8*Math.sin(n*7.56)),h*.47+2.08+Math.sin(n*13.31),z+Math.cos(n*1.68)*1.49,.7,.46,.92,n*.21)
 }
 for(let u=0;u<5;u++)inst(foliage,[0x4e812e,0x7b9924,0x396526,0xabb52b,0x627c29][u],k+Math.sin(u*3)*1.2,h*.47+2.3+u*.32,z+Math.cos(u*4)*1.3,1.6,.92,1.83)
 for(let u=0;u<3;u++)inst(gem,0xffe68a,k*.78,h*.29+1.2,z+u*.68,.09,.26,.09)
 }
 if(i===5){
 inst(cube,0x121b41,k,2,z,1.16,h*1.62,1.16)
 for(let u of [-1,1])inst(cube,u===1?0x7cc9ff:0xff58a6,k+.59*u,2,z+.62,.074,h*1.62,.08)
 for(let u=0;u<4;u++)inst(cube,0xe965ff,k,1+u*.52,z+.62,.77,.078,.1)
 }}
 for(let [geo,entries] of parts){
 let block=new T.InstancedMesh(geo,geo===arc||geo===gem&&i!==4?flat(0xffffff):masonry(0xffffff,2),entries.length)
 entries.forEach(([a,c],j)=>{block.setMatrixAt(j,a);block.setColorAt(j,scratch.set(c))})
 layer.add(block)
 }
 }
 let active=-1
 function apply(i){
 if(active===i)return
 active=i
 let [name,f,c,stone,shade]=worlds[i]
 scene.fog.color.set(f);hemi.color.set(c).lerp(new T.Color(0xe7ffee),.61)
 rubble.material.color.set(stone)
 sparks.material.color.set(c);for(let r of dials)r.material.color.set(c).lerp(new T.Color(0xffffff),.38)
 tint.value.fromArray(scratch.set(c).toArray());mix.value=i===0?0:.96
 U.tint.value.set(c);U.mist.value.set(f)
 deco.forEach((o,j)=>o.visible=i===j)
 }
 return {apply,scroll(z){if(active>=0)deco[active].position.z=z%8}}
}
export function extraEnemy(scene,type){
 const root=group(scene),core=group(root)
 const hue={drone:0x5de0ff,brute:0xff7636,wisp:0xeb82ff,mimic:0xff448e}[type]
 const glow=flat(hue),dark=new T.MeshPhongMaterial({color:0x25263e}),light=new T.MeshPhongMaterial({color:hue}),white=flat(0xfff2dc)
 if(type==='drone'){
 m(core,gem,dark,0,0,0,.68,.49,.54)
 m(core,orb,glow,0,0,.37,.22,.22,.19)
 for(let s of [-1,1]){m(core,cube,light,s*.57,.12,0,.59,.099,.18,s*.46);m(core,arc,glow,s*.685,.24,0,.28).rotation.x=1.2}
 }
 if(type==='brute'){
 m(core,cube,dark,0,0,0,1.04,1.1,.78)
 m(core,gem,light,0,.74,0,.395,.47,.4)
 m(core,cube,white,0,.72,.32,.35,.074,.048)
 for(let s of [-1,1]){m(core,orb,light,s*.557,.26,0,.34);m(core,cube,dark,s*.64,-.175,.12,.43,.72,.5);m(core,cube,glow,s*.64,-.34,.12,.444,.069,.53);m(core,cube,light,s*.28,-.71,0,.38,.49,.53)}
 m(core,gem,glow,0,.023,.414,.2,.29,.08)
 }
 if(type==='wisp'){
 m(core,gem,glow,0,0,0,.39,.684,.39)
 m(core,arc,white,0,0,0,.62)
 m(core,arc,glow,0,0,0,.78).rotation.x=1.04
 m(core,orb,dark,0,0,.34,.19);m(core,orb,white,0,0,.5,.078)
 }
 if(type==='mimic'){
 m(core,orb,dark,0,0,0,.592,.41,.51)
 for(let s of [-1,1]){
 m(core,orb,glow,s*.21,.072,.46,.092)
 for(let j=0;j<3;j++){m(core,cube,light,s*.571,.07,j*.28-.4,.634,.092,.092,s*.679);m(core,cone,dark,s*.796,-.052,j*.28-.4,.102,.72,.084,-s*2.91)}
 m(core,cone,white,s*.15,-.253,.48,.081,.29,.06,Math.PI)
 }}
 const moving=[]
 for(let j of [-1,1]){
 if(type==='drone'){
 const fan=group(core);fan.position.set(j*.678,.225,0)
 m(fan,orb,dark,0,0,0,.09)
 for(let k=0;k<3;k++)m(fan,cube,glow,0,0,0,.47,.02,.055).rotation.y=k*1.047
 moving.push(fan)
 }
 if(type==='wisp'){
 const crescent=group(core)
 for(let k=0;k<5;k++)m(crescent,gem,k===0?white:light,.75*Math.cos(k*.28),.75*Math.sin(k*.28),j*.11,.045,.12,.06,k*.28)
 moving.push(crescent)
 }
 if(type==='brute'||type==='mimic'){
 const limb=group(core)
 limb.position.set(j*(type==='brute'?.68:.49),type==='brute'?.2:.04,.25)
 m(limb,gem,light,j*.14,-.17,.02,.115,.39,.12,j*.44)
 m(limb,gem,white,j*.22,-.38,.11,.07,.19,.07,j*.32)
 moving.push(limb)
 }
 }
 root.visible=false
 return {root,core,hue,pose(t,z,seed=0){
 const a=t*3.7+seed*1.72,flying=type==='wisp'||type==='drone',dive=Math.min(1,Math.max(0,(z+9)/8))
 core.position.x=flying?.21*Math.sin(a*.77)*(1-dive):.046*Math.sin(a)
 core.rotation.y=type==='wisp'?a*.65:.27*Math.sin(a)
 core.position.y=type==='brute'?.98+.055*Math.sin(2.62*a):type==='mimic'?.47+.46*Math.max(0,Math.sin(t*7+seed)):1.48+.27*Math.cos(a)+.18*Math.sin(1.37*a)-dive*.32
 core.rotation.z=type==='drone'?.35*Math.sin(a*1.39):.11*Math.cos(a)
 core.rotation.x=flying?.2*Math.cos(a*.71)-.38*dive:.08*Math.sin(a)
 moving.forEach((o,j)=>{
 const b=j?1:-1
 if(type==='drone')o.rotation.y=t*b*27
 else if(type==='wisp')o.rotation.set(.52*b,.4*Math.sin(a),a*1.63+j*Math.PI)
 else o.rotation.x=b*Math.sin(2.1*a)*.68+dive*.95
 })
 }}
}
export function healthDrop(scene){
 const root=group(scene),rim=flat(0xff6275),white=flat(0xfffeff)
 m(root,arc,rim,0,0,0,.557)
 m(root,orb,flat(0xe31944),0,0,0,.454,.454,.354)
 for(let j=0;j<2;j++)m(root,cube,white,0,0,.36,.16,.6,.05,Math.PI/2*j)
 return root
}
export function monsterBar(scene){
 let root=group(scene),bar=m(root,plane,flat(0xff654e),0,0,.015,.9,.081,1)
 m(root,plane,flat(0x150909),0,0,0,1,.122,1)
 root.visible=false
 return {root,set(x,y,z,ratio){root.visible=true;root.position.set(x,y,z);bar.scale.x=.91*ratio;bar.position.x=-.455*(1-ratio)}}
}
const plane=new T.PlaneGeometry()
// Fixed-size effects pool. Each cast uses a separate object so fast casts can overlap.
export function spellFX(scene){
 const slots=Array.from({length:4},()=>{
 const root=group(scene),hot=flat(0xffffff),ice=flat(0xebffff),parts=[]
 const ring=m(root,arc,hot,0,0,0,1)
 for(let i=0;i<14;i++)parts.push(m(root,gem,hot,0,0,0,1))
 const disc=shieldModel(root),hammer=hammerModel(root)
 hammer.scale.setScalar(1.31)
 const stones=[0xc964ff,0x368afa,0xff3254,0x14ff98,0xffdd2c].map(c=>flat(c))
 root.visible=false
 return {root,parts,ring,hot,ice,hammer,disc,stones,life:0}
 })
 function trigger(i,key,color,x,y,target){
 const slot=slots[i]
 slot.key=key;slot.hot.color.set(color);slot.life=slot.max=i===3?.95:.62
 slot.x=x;slot.y=y;slot.target=target;slot.root.visible=true
 }
 function update(dt,px,py){
 for(const s of slots){
 s.life=Math.max(0,s.life-dt);s.root.visible=s.life>0
 if(!s.life)continue
 let {root,ring,disc,hammer,key,hot,ice,parts}=s,r=1-s.life/s.max,k=Math.sin(r*Math.PI)
 let travel=Math.sin(Math.min(1,r*1.5)*Math.PI/2)
 const home=['guard','heal','bots','flight','jump','rush','portal'].includes(key)
 if(key==='disc'||key==='hammer')travel=k
 if(home)root.position.set(px,py+.95,.01)
 else root.position.set(s.x+(s.target.x-s.x)*travel,s.y+(s.target.y-s.y)*travel,s.target.z*travel)
 if(key==="hammer"||key==="disc"){root.position.x+=Math.sin(2*Math.PI*r)*1.46;root.position.y+=k*.85}
 root.scale.setScalar(Math.max(.02,Math.min(1,k*4)))
 disc.visible=key==='disc';hammer.visible=key==='hammer'
 disc.rotation.set(.42,0,r*16);hammer.rotation.z=r*15
 const wave=['slam','quake','jump','heal','star','bots','rush'].includes(key)
 ring.visible=key==='nova'||key==='stars'
 ring.rotation.set(wave?Math.PI/2:0,0,r*4)
 ring.scale.setScalar(wave?.5+2*r:disc.visible||hammer.visible?.46:.32+1.01*k)
 if(wave)root.position.y=home?py+.16:.14
 if(key==='bolt')root.position.y=1
 parts.forEach((o,j)=>{
 const a=j*tau/parts.length+r*4
 o.material=j%3?hot:ice;o.visible=key==="quake"||key==="stones"||key==="mirror"||key==="slam"
 o.position.set(Math.cos(a)*k,Math.sin(a)*k,0)
 o.rotation.set(0,0,a+1.57);o.scale.set(.05,.29,.068)
 if(wave){o.position.set(Math.cos(a)*r*2.6,k*.33,Math.sin(a)*r*2.6);o.scale.set(.089,key==='quake'?.85:.27,.087);o.rotation.z=.42*Math.sin(a)}
 if(key==='bolt'){o.position.set(.23*Math.sin(j*8+r*15),j*.44,0);o.scale.set(.086,.46,.06);o.rotation.z=.55*Math.sin(j*2+r*16)}
 if(key==='slash'){o.visible=false;o.position.set((j-1)*.43,0,0);o.rotation.z=-.64;o.scale.set(.076,1.28,.091)}
 if(key==='stones'){o.visible=j<5;o.material=s.stones[j%5];o.position.set(1.26*Math.cos(j*tau/5+r*5),1.26*Math.sin(j*tau/5+r*5),0);o.scale.setScalar(.27)}
 if(key==='mirror'||key==='magic'){o.position.multiplyScalar(1.4);o.scale.set(.04,.61,.066);o.rotation.z+=.65}
 if(hammer.visible||disc.visible){o.position.multiplyScalar(.67);o.scale.set(.029,.12,.036)}
 })
 }}
 return {trigger,update,reset(){for(let s of slots){s.life=0;s.root.visible=false}}}
}
