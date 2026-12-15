import * as T from 'three'
import {shape,sculpt,hair,lock} from './tailor.js'

// Flattened locks follow a moving cross section. Longitudinal ridges carry
// highlights along the flow of the strand, even when viewed in profile.
export function wave(h,palette,points,width,flat=.58){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 const pos=[],tints=[],idx=[],n=points.length*3,m=12
 const frames=curve.computeFrenetFrames(n,false)
 const tones=palette.map(c=>new T.Color(c))
 const center=new T.Vector3(),v=new T.Vector3()
 for(let i=0;i<=n;i++){
  const u=i/n,r=width*(.64+.54*Math.sin(u*Math.PI))*(1-.99*u*u*u)
  curve.getPointAt(u,center)
  for(let j=0;j<m;j++){
   const a=2*Math.PI*j/m
   v.copy(center).addScaledVector(frames.normals[i],r*Math.cos(a))
    .addScaledVector(frames.binormals[i],r*flat*Math.sin(a))
   pos.push(v.x,v.y,v.z)
   const c=tones[[0,1,1,2,1,0,0,1,2,1,1,0][j]]
   tints.push(c.r,c.g,c.b)
   if(i){
    const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m
    idx.push(a,b,a+m,b,b+m,a+m)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 shape(h,geo,0xffffff,0,0,0,1,1,1,hair)
}

const honey=[0x934c18,0xe29e36,0xffde85]
const ash=[0x6e3714,0xc68632,0xffda78]
const raven=[0x060a12,0x151c29,0x333f51]
const charcoal=[0x05030e,0x100f1d,0x28223c]
const {sin,cos,PI,abs,pow}=Math

// One continuous surface from the hairline over the crown to the nape.
// Strand colour, direction and silhouette vary independently.
function hairShell(h,palette,style){
 const doctor=style==='doctor',thunder=style==='thunder'
 const colors=palette.map(t=>new T.Color(t))
 const base=palette[1]
 sculpt(h,base,[[.095,.152,.165],[.135,.162,.17],[.17,.151,.16],[.19,.14,.148],[.214,.108,.123],[.225,.062,.073],[.228,.022,.034]],hair,40,.88)
 for(const s of [-1,1]){
  sculpt(h,base,[[-.079,.023,.046,.119*s,-.065],[.015,.039,.093,.129*s,-.02],
   [.092,.049,.111,.118*s,-.014],[.135,.049,.107,.114*s,-.02],[.19,.036,.074,.098*s,-.012]],hair,24)
 }
 const positions=[],tints=[],indices=[],cols=96,rows=32
 const tint=new T.Color()
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const f=j/rows,u=2*i/cols-1,b=Math.PI*u
  const part=doctor?-.25:thunder?.39:-.12
  const hairline=.104+.021*sin(3*b+part)-.021*Math.exp(-((b-part)**2)/.061)
  const mask=Math.min(1,Math.max(0,(abs(b)-.71)*1.22))
  const low=hairline*(1-mask)+mask*(-.078+.083*cos(b))
  const phase=b+(doctor?.58:thunder?-.25:.18)*sin(PI*f)+.057*sin(4*b+6*f)
  const ribbon=.52*sin(15*phase)+.34*sin(26*phase-.61)+.14*cos(43*phase)
  const t=f*PI/2,r=pow(Math.cos(t),.75)*(1+.12*sin(PI*f)+.036*ribbon)
  const side=sin(b),front=cos(b)
  const x=.171*side*r+(doctor?.036:thunder?-.016:.012)*sin(t)*sin(t)
  const y=doctor?.261:thunder?.256:.248
  const z=.188*front*r-.024*f
  positions.push(x,low+(y-low)*sin(t)+.008*ribbon*sin(PI*f),z)
  const l=.58+.34*ribbon+.061*sin(91*phase)+.13*front-.21*(1-f)**4
  tint.copy(colors[0]).lerp(colors[1],Math.min(1,l*1.33)).lerp(colors[2],Math.max(0,l-.65))
  tints.push(tint.r,tint.g,tint.b)
  if(i&&j){
   const n=j*(cols+1)+i
   indices.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 shape(h,geo,0xffffff,0,0,0,1,1,1,hair)
}

// The mass behind the ears stays continuous as the head turns.
function lengths(h,palette,style){
 const loki=style==='loki',thor=style==='thunder'
 const width=loki?.167:thor?.19:.177
 sculpt(h,palette[1],[[-.298,width,.052,0,-.111],[-.237,width,.077,0,-.103],
  [-.119,width*.91,.099,0,-.071],[.02,width*.85,.119,0,-.049],[.138,.134,.094,0,-.055],[.19,.089,.08,0,-.04]],hair,32)
 // A wavy curtain wraps behind the jaw and narrows into uneven tips.
 const positions=[],tints=[],indices=[],cols=120,rows=30
 const colors=palette.map(c=>new T.Color(c)),rgb=new T.Color()
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,v=j/rows
  const b=1.08+u*(2*PI-2.16)-.065*sin(v*6+u*4)
  const phase=b+.09*sin(8*v+u*5)+.08*v
  const ridge=.62*sin(19*phase)+.29*cos(37*phase)+.09*sin(73*phase)
  const w=.136+.056*(1-Math.exp(-v*11))+v*v*(loki?.052:.098)+ridge*(.005+.008*v)
  const x=w*sin(b),y=.176-(.53+.056*ridge+.028*sin(9*b))*v
  const z=(.137+.062*(1-Math.exp(-v*12))+.022*sin(PI*v))*cos(b)-.009+.009*ridge-.055*v+.016*sin(v*6+b)*v
  positions.push(x,y,z)
  const shade=.56+.29*ridge+.1*sin(113*phase)
  rgb.copy(colors[0]).lerp(colors[1],shade).lerp(colors[2],Math.max(0,shade-.63))
  tints.push(rgb.r,rgb.g,rgb.b)
  if(i&&j){
   const n=j*(cols+1)+i
   indices.push(n-cols-2,n,n-cols-1,n-cols-2,n-1,n)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 shape(h,geo,0xffffff,0,0,0,1,1,1,hair)
 for(const side of [-1,1]){
  const X=(x,y,z)=>[side*x,y,z]
  // Bridge the sideburn and the back section with a broad, curved fall.
  for(let j=0;j<3;j++){
   const d=j*.035
   wave(h,palette,[X(.104,.16,.011-d),X(.143,.105,.063-d),
    X(width-.025+.013*sin(j*3),.005,.056-d),X(width-.009+.018*cos(j*3+side),-.09,.048-d),
    X(width+.012+.023*sin(j+side),-.163,.036-d),X(width+.054+.019*cos(j*2),-.243,.047-d),
    X(width+.085,-.311-.026*j,.067-d),X(width+.061,-.403+.02*j,.082-d)],.026-.004*j,.58)
  }
  wave(h,palette,[X(.093,.123,.048),X(.151,.072,.072),X(width-.024,-.057,.061),
   X(width-.013,-.153,.082),X(width+.045,-.229,.094),X(width+.039,-.307,.113),
   X(width-.002,-.353,.088)],loki?.01:.013,.62)
 }
}
export function mane(h,shadow=false){
 const c=shadow?charcoal:honey
 hairShell(h,c,'sun')
 wave(h,c,[[-.067,.127,.105],[-.004,.167,.173],[.066,.187,.167],[.117,.166,.124],[.157,.117,.069],[.177,.059,.046]],.029,.73)
 lengths(h,c,'sun')
 wave(h,c,[[-.061,.135,.108],[-.005,.151,.167],[.082,.184,.146],[.139,.134,.099],[.168,.047,.055],[.157,-.066,.066],[.193,-.183,.089],[.163,-.275,.107]],.021,.52)
 wave(h,c,[[.032,.155,.116],[-.043,.19,.14],[-.123,.159,.106],[-.153,.086,.068],[-.154,-.036,.098],[-.185,-.111,.102],[-.168,-.218,.072]],.016,.51)
 wave(h,c,[[.043,.164,.132],[.013,.141,.177],[-.051,.12,.172],[-.105,.083,.134],[-.121,.012,.115],[-.103,-.047,.123]],.015,.61)
 wave(h,c,[[.022,.168,.141],[.091,.148,.158],[.128,.099,.125],[.135,.043,.113],[.15,-.028,.1]],.013)
}
export function trickster(h){
 lengths(h,raven,'loki')
 for(const s of [-1,1]){
  wave(h,raven,[[s*.114,.063,.034],[s*.142,-.053,.065],[s*.143,-.118,.083],[s*.173,-.19,.111],[s*.237,-.198,.13],[s*.278,-.157,.106]],.018)
  wave(h,raven,[[s*.112,.048,.012],[s*.166,-.071,.042],[s*.166,-.173,.066],[s*.231,-.264,.094],[s*.301,-.249,.065]],.023)
 }
}
export function thunder(h){
 hairShell(h,ash,'thunder')
 wave(h,ash,[[.121,.141,.061],[.074,.178,.153],[-.019,.195,.179],[-.103,.159,.143],[-.151,.081,.087],[-.162,-.051,.058]],.033,.63)
 wave(h,honey,[[.093,.139,.08],[.048,.165,.174],[-.036,.169,.19],[-.113,.136,.145],[-.142,.07,.089]],.014,.62)
 lengths(h,ash,'thunder')
 wave(h,ash,[[.102,.14,.082],[.036,.183,.147],[-.076,.164,.154],[-.15,.099,.096],[-.174,.014,.037],[-.141,-.072,.021]],.018,.49)
 wave(h,honey,[[.078,.144,.092],[.022,.149,.166],[-.063,.119,.173],[-.112,.074,.134],[-.107,-.012,.136],[-.083,-.043,.143]],.019,.58)
 wave(h,ash,[[.035,.169,.092],[.111,.143,.117],[.163,.055,.067],[.181,-.066,.041],[.148,-.173,.043]],.014,.57)
 const beard=[0x472314,0x864526,0xb5733e]
 sculpt(h,beard[1],[[-.257,.038,.027,0,.093],[-.226,.085,.067,0,.086],[-.163,.113,.079,0,.083],[-.124,.091,.042,0,.119]],hair,24,.81)
 for(const s of [-1,1]){
  wave(h,beard,[[s*.005,-.084,.164],[s*.033,-.081,.174],[s*.064,-.089,.161],[s*.085,-.125,.148],[s*.078,-.179,.145]],.014,.93)
  for(let j=0;j<6;j++){
   const x=.009+.019*j
   wave(h,beard,[[s*x,-.127+.002*j,.148-.002*j],[s*x,-.161,.172-.006*j],[s*x*.84,-.207,.167-.007*j],[s*x*.59,-.267+.009*j,.106]],.016,.85)
  }
  wave(h,beard,[[s*.126,-.014,.068],[s*.12,-.103,.107],[s*.09,-.171,.134],[s*.04,-.249,.111]],.023,.9)
 }
}
export function crop(h){
 const colors=[0x06130b,0x10241a,0x33442c]
 sculpt(h,colors[0],[[.075,.164,.162],[.139,.179,.168],[.184,.159,.156],[.214,.081,.111]],hair,26)
 for(let j=-7;j<=7;j++){
  const x=j*.021,u=Math.abs(j/7)
  wave(h,colors,[[x*.78,.143,-.102],[x,.215-.052*u,.008],[x-.024,.231-.063*u+.018*Math.sin(j*5),.09],
   [x+.013,.172+.011*Math.cos(j),.156-.043*u],[x-.016,.111+.01*Math.sin(j*6),.176-.042*u],
   [x-.036,.056+.049*Math.abs(Math.sin(j*2.4)),.173-.041*u]],.031,.86)
 }
 for(const s of [-1,1])for(let j=0;j<6;j++){
  const z=.094-j*.036
  wave(h,colors,[[s*.121,.152,z],[s*.17,.121,z-.016],[s*.181,.048,z-.013],[s*.163,-.005,z]],.021,.74)
 }
}

export function temples(h){
 const black=[0x080b14,0x171b26,0x374054],gray=[0x727483,0xd4d6df,0xfffaf1]
 hairShell(h,black,'doctor')
 wave(h,black,[[-.118,.117,.075],[-.071,.182,.144],[.009,.207,.142],[.1,.207,.083],[.143,.144,.009],[.123,.1,-.111]],.021,.45)
 wave(h,black,[[-.108,.128,.078],[-.044,.159,.166],[.04,.171,.162],[.107,.141,.109],[.15,.057,.067]],.016,.43)
 for(const s of [-1,1]){
  for(let j=0;j<5;j++){
   const d=j*.012
   wave(h,j===4?black:gray,[[s*.138,-.012+d,.061],[s*.171,.043+d,.081-d*.6],
    [s*.183,.081+d,.003],[s*.164,.128+d,-.082],[s*.111,.111+d,-.134]],.015,.72)
  }
  for(let j=0;j<4;j++){
   const d=.003*j
   lock(h,black[j%2],[[s*.004,-.082+d,.174],[s*.035,-.084+d,.173],[s*.062,-.095+d,.162],[s*.088,-.129+d,.135]],.007,hair)
   lock(h,black[j%2],[[s*.08,-.121,.139],[s*(.064-d),-.161,.153],[s*.035,-.195,.166],[s*d,-.229,.15]],.011,hair)
  }
 }
 sculpt(h,black[1],[[-.231,.008,.011,0,.137],[-.203,.041,.027,0,.151],[-.17,.033,.023,0,.156],[-.137,.02,.011,0,.162]],hair,18)
 wave(h,black,[[-.097,.171,.115],[-.079,.128,.171],[-.025,.104,.181],[.009,.077,.17],[-.006,.057,.166]],.014)
}
