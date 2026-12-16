import {g,bake,cube,oval,cord,patch,light,skin,fabric,leather,metal} from '../tailor.js'

// Keep the original vertex data intact across repeated transformations.
export function darkhold(model){
 const {head,torso,root}=model,changes=[]
 root.traverse(node=>{
  const attr=node.geometry?.attributes.surface
  if(!attr)return
  const original=attr.array,shadow=original.slice()
  const digit=node.parent.name==='tip'||node.parent.name==='middle'
  for(let i=0;i<shadow.length;i+=4){
   const r=original[i],green=original[i+1],blue=original[i+2],m=original[i+3]
   if(m===skin&&node.parent===head&&node.geometry.attributes.position.getZ(i/4)>.08){
    const pos=node.geometry.attributes.position
    const dx=(Math.abs(pos.getX(i/4))-.064)/.043,dy=(pos.getY(i/4)+.005)/.019
    const shade=1-.68*Math.exp(-dx*dx-dy*dy)
    shadow.set([r*.71*shade,green*1.21*shade,blue*1.95*shade],i)
   }else if(m===skin&&digit)shadow.set([.012,.003,.019],i)
   else if(m===skin)shadow.set([r*.71,green*1.21,blue*1.95],i)
   else if(m===light)shadow.set([.68,.002,.024],i)
   else if(m===metal&&r>green*1.3)shadow.set([r*.49,green*.38,blue*.4],i)
   else if(m!==metal&&r>green*2&&r>blue*1.15)shadow.set([.003+r*.026,.001,.009+r*.055],i)
   else if(blue>green&&blue>r)shadow.set([.005+blue*.07,.002+blue*.019,.016+blue*.23],i)
  }
  changes.push(on=>{attr.array=on?shadow:original;attr.needsUpdate=true})
 })
 const collar=g(torso),eye=g(head),sash=g(torso,0,-.05,.01)
 const book=g(torso,0,.55,-.66),pages=[]
 book.visible=false
 const brass=0xbe8645
 for(const sign of [-1,1]){
  const page=g(book)
  pages.push(page)
  cube(page,0x260a1b,sign*.18,0,0,.36,.45,.046,leather)
  cube(page,0x976348,sign*.18,0,-.027,.32,.41,.024,fabric)
  for(let j=0;j<5;j++){
   const y=.14-j*.067
   cord(page,0xfb2146,[[sign*.05,y,-.05],[sign*.12,y+.026,-.05],[sign*.19,y-.01,-.05],[sign*.3,y+.01,-.05]],.009,light)
  }
  const points=[[.12,.55],[.29,.74],[.47,1.19],[.25,1.01],[.16,.83]].map(([x,y])=>[sign*x,y])
  patch(collar,0x301031,points,-.115,.032,fabric)
  cord(collar,brass,points.map(([x,y])=>[x,y,-.077]),.012)
  cord(collar,0x660e20,[[0,-.03,.299],[sign*.2,-.054,.232],[sign*.29,-.02,.12]],.046,leather)
  const tail=g(sash,sign*.21,0,.24)
  patch(tail,sign>0?0x6b0a1c:0x471126,[[0,0],[sign*.09,-.04],[sign*.21,-.61],[sign*.13,-.88],[sign*.05,-.52]],0,.018,fabric)
  cord(tail,brass,[[0,0,.018],[sign*.05,-.52,.018],[sign*.13,-.88,.018]],.006)
  cord(eye,0x431825,[[sign*.032,0,0],[sign*.016,.012,.004],[0,.014,.006]],.0026,leather)
  cord(eye,0x571e25,[[sign*.032,0,0],[sign*.016,-.009,.004],[0,-.011,.006]],.0018,leather)
 }
 eye.position.set(0,.072,.166)
 oval(eye,0x472729,0,0,0,.031,.012,.008,leather)
 oval(eye,0xf73419,0,.001,.007,.010,.010,.003,light)
 oval(eye,0x0b0412,0,.001,.01,.004,.009,.002,leather)
 oval(eye,0xffce87,-.004,.005,.012,.0018,.0018,.001,light)
 for(const piece of [collar,sash,eye,book])bake(piece)
 let active
 model.setForm=on=>{
  if(on===active)return
  active=root.userData.corrupt=torso.userData.corrupt=on
  collar.visible=sash.visible=eye.visible=on
  changes.forEach(apply=>apply(on))
 }
 model.ritual=(remaining,t)=>{
  book.visible=remaining>0&&remaining<2.56
  if(book.visible){
   book.scale.setScalar(Math.min(1,(2.56-remaining)*4,remaining*4))
   book.rotation.x=.35+.09*Math.sin(t*4)
   pages.forEach((page,j)=>{page.rotation.y=(j?1:-1)*(.23+1.24*Math.max(0,remaining-1.67))})
  }
  eye.visible=active||remaining>0&&remaining<1
  eye.scale.y=active?1:Math.min(1,Math.max(.01,(1-remaining)*3))
 }
 model.setForm(false)
 return model
}
