import * as T from 'three'
import {shape,skin,fabric} from '../tailor.js'
const {sin,cos,abs,exp,max,pow,PI}=Math
const bell=x=>exp(-x*x)
const mound=(x,y)=>bell(x)*bell(y)
const lerp=(a,b,t)=>a+(b-a)*t

// One continuous surface from the waistband to the neck. The relief changes
// both normals and volume, without layering separate floating muscle meshes.
export function musculature(parent,color){
 const positions=[],colors=[],indices=[],base=new T.Color(color)
 const width=112,height=72
 for(let j=0;j<=height;j++){
  const y=-.15+.98*j/height
  // Keep a broad bull-neck and towering traps instead of a thin collar taper.
  const trapBlend=pow(max(0,(y-.56)/.27),1.15)
  const taper=1-.48*trapBlend
  const w=(.275+.042*bell((y+.12)/.14)+.235*bell((y-.53)/.29))*taper
  const d=(.175+.092*bell((y-.50)/.25))*(.74+.26*taper)
  for(let i=0;i<width;i++){
   const a=i*PI*2/width,x=w*sin(a),u=abs(x),front=cos(a)>0,sa=sin(a),ca=cos(a)
   const pec=mound((u-.19)/.19,(y-.49-.26*u)/.118)
   const sternum=mound(x/.019,(y-.5)/.175)
   const lower=mound((u-.175)/.20,(y-.36-.62*(u-.11)**2)/.025)
   const clavicle=mound((u-.20)/.19,(y-.625-.12*u)/.034)
   const trap=mound((u-.135)/.115,(y-.675+.16*u)/.095)
   const lats=mound((u-.31)/.11,(y-.42-.14*u)/.16)
   let absRelief=0,ribs=0
   for(let l=0;l<4;l++){
    absRelief+=mound((u-.086)/.072,(y-.29+.088*l+.06*u)/.046)
    ribs+=mound((u-.25)/.082,(y-.32+.074*l-.78*(u-.25))/.034)
   }
   const flank=mound((u-.21)/.08,(y-.08)/.18)
   const spine=mound(x/.036,(y-.39)/.38)
   const blades=mound((u-.205)/.165,(y-.49-.25*u)/.175)
   const erector=mound((u-.068)/.044,(y-.21)/.28)
   const neckChord=mound((u-.055)/.042,(y-.73)/.10)
   const vein=front?bell((u-.25-.02*sin(y*28))/.008)*bell((y-.48)/.14)+.6*bell((u-.12-.018*cos(y*32))/.007)*bell((y-.18)/.16):0
   const lift=(front?.108*pec-.028*sternum-.026*lower+.024*clavicle+.058*absRelief+.042*ribs+.032*flank+.025*neckChord+.008*vein
                    :.088*blades+.042*erector-.046*spine)
             +.085*trap+.068*lats*abs(sa)
   const shade=front?1-.31*sternum-.36*lower+.14*absRelief+.12*pec-.14*ribs-.16*vein
                    :.98-.42*spine+.12*blades+.11*erector-.08*ca
   positions.push(x,y,(d+lift)*ca)
   colors.push(base.r*shade,base.g*shade,base.b*shade)
   if(j){
    const left=(j-1)*width+i,right=(j-1)*width+(i+1)%width
    indices.push(left,right,left+width,right,right+width,left+width)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 shape(parent,geo,color,0,0,0,1,1,1,skin)
}

// Sculpted muscle limb shells with baked muscle belly relief and groove shadows.
export function muscleLimb(parent,color,part,side){
 const n=44,rows=28,pos=[],cols=[],idx=[]
 const base=new T.Color(color),dark=new T.Color(0x284e18)
 const range={upper:[-.46,.168],lower:[-.42,.025],thigh:[-.63,.105],calf:[-.62,.025]}[part]
 const [y0,y1]=range
 for(let j=0;j<=rows;j++){
  const v=j/rows,y=lerp(y0,y1,v)
  let r=part==='upper'?(.092+.068*bell((y+.14)/.22)+.034*bell((y-.03)/.12)):
        part==='lower'?(.074+.066*bell((y+.135)/.16)):
        part==='thigh'?(.105+.072*bell((y+.26)/.25)):
        (.086+.056*bell((y+.21)/.18))
  if(part==='upper'&&y>.04)r*=1-.68*pow((y-.04)/.13,1.6)
  if(part==='calf'&&y>-.01)r*=.92
  const shiftX=part==='upper'&&y>-.02?-side*.122*pow((y+.02)/.19,1.5):0
  for(let i=0;i<n;i++){
   const a=i*PI*2/n,sa=sin(a),ca=cos(a),lat=sa*side
   let relief=0,crevice=0
   if(part==='upper'){
    const delt=mound(y/.115,lat-.65)+.65*mound((y-.02)/.1,ca-.7)+.55*mound((y-.01)/.1,ca+.7)
    const deltGap=bell((y+.145)/.026)*bell((lat-.25)/.65)
    const bicep=mound((y+.23)/.11,ca-.88)
    const tricep=mound((y+.24)/.125,ca+.85)*(1+.25*abs(lat))
    const groove=bell(ca/.18)*bell((y+.23)/.16)
    const vein=bell((ca-.82-.12*sin(y*28))/.065)*bell((y+.24)/.15)
    relief=.042*delt+.038*bicep+.034*tricep+.006*vein-.012*groove-.012*deltGap
    crevice=.34*groove+.38*deltGap+.18*vein-.14*bicep-.12*delt
   }else if(part==='lower'){
    const brachio=mound((y+.11)/.11,lat-.65)*max(0,ca+.5)
    const flexor=mound((y+.15)/.12,ca-.82)+.75*mound((y+.18)/.13,ca+.86)
    const groove=bell((lat+.15)/.16)*bell((y+.19)/.15)
    const vein=bell((ca-.78+.18*sin(y*31))/.06)*bell((y+.19)/.16)
    relief=.031*brachio+.024*flexor+.006*vein-.010*groove
    crevice=.30*groove+.22*vein-.12*brachio
   }else if(part==='thigh'){
    const rectus=mound((y+.28)/.16,ca-.92)
    const vastusLat=mound((y+.26)/.16,lat-.85)
    const teardrop=mound((y+.46)/.1,lat+.55)*max(0,ca+.3)
    const hams=mound((y+.30)/.17,ca+.9)
    const groove=bell((lat-.35)/.16)*bell((y+.32)/.19)
    relief=.034*rectus+.038*vastusLat+.026*teardrop+.024*hams-.011*groove
    crevice=.30*groove-.14*rectus-.12*teardrop
   }else{
    const med=mound((y+.21)/.11,lat+.45)*max(0,-.15-ca+.5)
    const latHead=mound((y+.19)/.1,lat-.5)*max(0,-.15-ca+.5)
    const tib=mound((y+.22)/.14,ca-.88)
    const groove=bell(lat/.14)*bell((y+.21)/.12)*max(0,-ca)
    relief=.032*med+.029*latHead+.016*tib-.014*groove
    crevice=.36*groove-.12*med-.10*latHead
   }
   const rad=r+relief
   pos.push(shiftX+rad*sa,y,rad*ca)
   const tint=base.clone().lerp(dark,max(0,crevice*.45))
   const shade=max(.58,1-crevice*.55)
   cols.push(tint.r*shade,tint.g*shade,tint.b*shade)
   if(j){
    const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n
    idx.push(k,l,k+n,k+n,l,l+n)
   }
  }
 }
 const h=(rows)*n
 for(let k=1;k<n-1;k++)idx.push(0,k+1,k,h,h+k,h+k+1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 shape(parent,geo,color,0,0,0,1,1,1,skin)
}

// Continuous shredded purple cloth shorts wrapping the hip and upper thigh without toy spikes.
export function tornShorts(parent,color,waist=false){
 const n=40,rows=12,pos=[],cols=[],idx=[]
 const c=new T.Color(color),fray=new T.Color(0x211530)
 for(let j=0;j<=rows;j++){
  const v=j/rows
  for(let i=0;i<n;i++){
   const a=i*PI*2/n,sa=sin(a),ca=cos(a)
   const jag=.042*sin(5*a+.9)+.028*cos(8*a-.4)+.017*sin(13*a)
   const y=waist?lerp(-.055,-.365+jag,v):lerp(.095,-.345+jag,v)
   const radX=waist?(.275+.062*v+.018*sin(v*PI)):(.135+.058*bell((v-.4)/.45)+.022*pow(v,2))
   const radZ=waist?(.185+.048*v+.014*sin(v*PI)):(.148+.052*bell((v-.4)/.45)+.02*pow(v,2))
   const flare=pow(v,1.6)*(.012+.009*cos(5*a))
   pos.push((radX+flare)*sa,y,(radZ+flare)*ca)
   const edgeMix=pow(v,2.5)*.72+.14*max(0,sin(a*6+v*4))
   const tint=c.clone().lerp(fray,edgeMix)
   const shade=.96-.24*v+.08*sin(a*9)*v
   cols.push(tint.r*shade,tint.g*shade,tint.b*shade)
   if(j){
    const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n
    idx.push(k,l,k+n,k+n,l,l+n)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 shape(parent,geo,color,0,0,0,1,1,1,fabric)
}
