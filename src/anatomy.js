import * as T from 'three'
import {g,shape,skin,light,hair,oval,lock,white} from './tailor.js'

const {sin,cos,PI,exp,abs,sqrt,max,min}=Math
const bell=x=>exp(-x*x)
const clamp=x=>min(1,max(0,x))
const blend=(a,b,u)=>a+(b-a)*u

// Continuous relief across both cheeks. Each column has the same vertex count,
// so wrinkles, nose and eyelids can be shaded without individual solid pieces.
function grid(parent,columns,rows,sample,material){
 const vertices=[],indices=[],colors=[]
 const color=new T.Color()
 for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
  const [x,y,z,tint,value=1]=sample(i/columns,j/rows)
  vertices.push(x,y,z)
  color.set(tint)
  colors.push(color.r*value,color.g*value,color.b*value)
  if(i&&j){
   const a=j*(columns+1)+i
   indices.push(a-columns-2,a-columns-1,a,a-columns-2,a,a-1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 shape(parent,geo,white,0,0,0,1,1,1,material)
}

export function anatomy(h,id,profile,base,ink,roots){
 const cap=id===0,hulk=id===3,doc=id===5,titan=id===6,loki=id===18,sun=id===20
 const [chin,tip,jaw,bone,temple,fore]=profile
 const eyeX=hulk?.071:titan?.073:cap?.064:loki?.058:.061
 const eyeY=hulk?.002:titan?.006:doc?.012:.01
 const span=hulk?.033:titan?.035:cap?.033:.031
 const wide=hulk||titan
 const mouthY=hulk?-.112:titan?-.104:doc?-.111:-.102
 const mouthW=wide?.081:loki?.055:.058
 const noseW=hulk?.034:titan?.031:doc?.019:.022
 const mouth=(x,s)=>mouthY-(titan?.008:.01)*x*x+(loki?.009*s:0)*x*x+.0016*bell((x-.25)/.19)
 const jawline=[[chin,tip,.143],[chin+.011,tip+.018,.155],[chin+.036,(tip+jaw)*.56,.162],
  [chin+.061,jaw*.96,.16],[-.106,jaw,.16],[-.062,blend(jaw,bone,.65),.161],
  [-.022,bone,.163],[.024,temple,.16],[.088,temple,.162],[.136,fore,.149],
  [.18,.114,.128],[.207,.073,.089],[.221,.018,.038]]
 function contour(y){
  let i=1
  while(i<jawline.length-1&&y>jawline[i][0])i++
  const a=jawline[i-1],b=jawline[i],t=clamp((y-a[0])/(b[0]-a[0]))
  return [blend(a[1],b[1],t),blend(a[2],b[2],t)]
 }
 function surface(x,y,w,d){
  const u=abs(x),nx=u/noseW,lip=u/mouthW,dy=y-mouth(lip,Math.sign(x))
  const cheek=bell((u-.089)/.041)*bell((y+.029)/.031)
  const socket=bell((u-eyeX)/.045)*bell((y-eyeY)/.024)
  const brow=bell((u-.061)/.063)*bell((y-.034-.22*u)/.018)
  const hollow=bell((u-.108)/.034)*bell((y+.086)/.044)
  const ridge=bell(nx*1.22)*bell((y+.012)/.063)
  const tip=bell(nx*.93)*bell((y+.045)/.02)
  const wing=bell((nx-1)/.49)*bell((y+.053)/.011)
  const chinMass=bell(u/(wide?.082:.056))*bell((y-chin-.038)/.031)
  const lipMass=bell(lip*1.09)*(bell((dy+.009)/.007)+.82*bell((dy-.006)/.006))
  const plane=sqrt(max(0,1-(min(1,u/w))**(wide?2.9:2.47)))
  const fold=bell((u-.044+(.062+y)*.71)/.007)*bell((y+.084)/.028)
  const groove=titan?bell((y+.19)/.053)*bell(u/.116)*(.5+.5*cos(u*292))**2:0
  const relief=-.009*groove+.016*cheek-.01*socket+(wide?.022:.014)*brow-.009*hollow+
    (doc?.039:.031)*ridge+.032*tip+.016*wing+.009*chinMass+.006*lipMass-
    .003*fold+.006*bell(u/.064)*bell((y+.094)/.027)
  const shade=1-.48*groove-.4*socket-.19*hollow-.12*fold-.35*bell((y+.063)/.006)*bell(nx*.67)
    -.24*bell((dy+.021)/.008)*bell(lip*1.44)-.18*bell(dy/.01)*bell(lip)+.09*cheek
  return [d*plane+relief*plane,shade]
 }
 const depth=(x,y)=>surface(x,y,...contour(y))[0]
 // Concentrate samples around the eyes, nose and mouth, away from the hair.
 grid(h,64,68,(u,v)=>{
  const y=v<.18?blend(chin,-.136,v/.18):v<.84?blend(-.136,.076,(v-.18)/.66):blend(.076,.221,(v-.84)/.16)
  const [w,d]=contour(y),theta=(u-.5)*PI
  const x=w*(theta*.52+sin(theta)*.48)/(.52*PI*.5+.48)
  const [z,shade]=surface(x,y,w,d)
  return [x,y,z,base,shade]
 },skin)
 grid(h,20,18,(u,v)=>{
  const y=blend(chin,.221,v),[w,d]=contour(y)
  return [w*cos(PI*u),y,-d*sin(PI*u),base,.86]
 },skin)
 const slots=h.userData.eyes=[]
 const iris=loki?0x46ab80:doc?0x538d91:hulk?0xbacb43:titan?0x65b4ec:0x41789f
 for(const side of [-1,1]){
  const x=side*eyeX
  const pivot=g(h,x,eyeY,0,'eyelids')
  slots.push(pivot)
  const slope=hulk?.011:titan?.009:loki?.005:sun?.007:.006
  const aperture=wide?.009:cap?.01:.011
  // Clip the iris to the upper lid. Its centre sits under the brow at rest.
  grid(pivot,32,12,(u,v)=>{
   const r=2*u-1,lens=(max(0,1-r*r))**.74
   const X=r*span,Y=r*side*slope+(v*2-1)*aperture*lens
   const radius=Math.hypot(X+.002*side,Y-.002)
   const rim=v>.89||v<.075||abs(r)>.93
   const tone=rim?ink:sun?radius<.008?0xfffbc2:0xffb72b:
    radius<.0068?0x080d18:radius<.0115?iris:radius<.0134?0x192432:wide?0xe7d8ae:0xf4e8dc
   return [X,Y,(cap?.174:.16)+.008*lens-.005*r*side,tone,.64+.41*(1-v)]
  },sun?light:skin)
  oval(pivot,white,-.004,.004,cap?.185:.171,.0026,.0024,.001,light)
  const trace=(tint,points,size,kind=skin)=>lock(h,tint,points.map(([u,y,z])=>[side*u,y,z??depth(u,y)+.002]),size,kind)
  if(!cap){
   const lift=loki&&side>0?.016:doc&&side<0?.011:0
   trace(titan?0x51264c:roots,[[.015,eyeY+.012],[.042,eyeY+.018+lift*.44],[eyeX+.025,eyeY+.033+lift],[eyeX+.058,eyeY+.024+lift]],wide?.011:doc?.009:.007,hair)
   trace(ink,[[eyeX-span,eyeY-slope,.165],[eyeX-.007,eyeY+aperture,.169],[eyeX+.014,eyeY+aperture+.004,.165],[eyeX+span+.006,eyeY+slope+.001,.152]],.0027)
   trace(wide?ink:roots,[[eyeX-.022,eyeY-.016],[eyeX+.012,eyeY-.018],[eyeX+.04,eyeY-.009]],wide?.0021:.0011)
  }
  if(cap||hulk||doc)oval(h,base,temple*side,-.019,-.014,.022,.046,.026,skin)
  trace(ink,[[noseW*.41,-.06],[noseW*.76,-.057],[noseW*1.02,-.058]],.003)
  if(hulk){
   trace(0x21330f,[[.044,-.059],[.068,-.085],[.091,-.127]],.0034)
   trace(0x203519,[[.004,.031],[.018,.061],[.015,.081]],.003)
  }
  if(!hulk){
   const points=[0,.19,.52,.83,1].map(q=>[q*mouthW,mouth(q,side)])
   trace(ink,points,titan?.004:.0026)
   if(hulk||doc)trace(ink,[[.046,-.063],[.069,-.094],[.078,-.127]],.0019)
  }
 }
 if(hulk){
  // A tense snarl. The lips occlude the outer teeth instead of a flat grin.
  grid(h,40,12,(u,v)=>{
   const q=2*u-1,X=q*.083,Y=-.116-.007*q*q+(.029-.013*q*q)*(2*v-1)
   const seam=abs(q*5.5-Math.round(q*5.5))
   const dark=v<.12||v>.86||abs(q)>.93||abs(v-.41)<.074
   return [X,Y,depth(X,Y)+.009,dark?0x240e16:v>.45?0xf1e3bf:0xc5ab88,seam<.12?.46:1]
  },skin)
 }
}
