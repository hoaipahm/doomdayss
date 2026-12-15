import * as T from 'three'
import {shape,skin} from '../tailor.js'
const {sin,cos,abs,exp,PI}=Math
const bell=x=>exp(-x*x)
const mound=(x,y)=>bell(x)*bell(y)

// One continuous surface from the waistband to the neck. The relief changes
// both normals and volume, without layering separate floating muscle meshes.
export function musculature(parent,color){
 const positions=[],colors=[],indices=[],base=new T.Color(color)
 const width=100,height=66
 for(let j=0;j<=height;j++){
  const y=-.14+.964*j/height
  const taper=1-.73*Math.pow(Math.max(0,(y-.59)/.234),1.25)
  const w=(.257+.038*bell((y+.13)/.13)+.2*bell((y-.535)/.286))*taper
  const d=(.165+.078*bell((y-.51)/.24))*(.68+.32*taper)
  for(let i=0;i<width;i++){
   const a=i*PI*2/width,x=w*sin(a),u=abs(x),front=cos(a)>0
   const pec=mound((u-.174)/.185,(y-.493-.28*u)/.117)
   const sternum=mound(x/.017,(y-.5)/.17)
   const lower=mound((u-.158)/.19,(y-.368-.67*(u-.11)**2)/.023)
   const clavicle=mound((u-.189)/.183,(y-.618-.12*u)/.032)
   let absRelief=0,ribs=0
   for(let l=0;l<3;l++){
    absRelief+=mound((u-.084)/.076,(y-.29+.115*l+.08*u)/.059)
    ribs+=mound((u-.236)/.081,(y-.33+.084*l-.81*(u-.24))/.039)
   }
   const flank=mound((u-.19)/.076,(y-.1)/.177)
   const spine=mound(x/.034,(y-.365)/.364)
   const blades=mound((u-.181)/.162,(y-.486-.27*u)/.17)
   const ridge=mound((u-.062)/.039,(y-.235)/.258)
   const lift=front?.073*pec-.018*sternum-.019*lower+.018*clavicle+.041*absRelief+.031*ribs+.021*flank:.062*blades+.026*ridge-.031*spine
   const shade=front?1-.21*sternum-.28*lower+.092*absRelief+.081*pec:.98-.32*spine+.085*blades
   positions.push(x,y,(d+lift)*cos(a))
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
