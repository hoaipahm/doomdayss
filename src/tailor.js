import {fitJoints,bendShader} from './heroes/joints.js'
import {finishFor,surfaceDetail} from './heroes/finishes.js'
// Geometry and material tools for the articulated cast. All coordinates are joint local.
import * as T from 'three'
export const pi=Math.PI,tau=pi*2,sides=[-1,1],v=(...a)=>new T.Vector3(...a)
export const fabric=0,skin=1,metal=2,leather=3,light=4,hair=5,cloak=6,abyss=10
export const black=0x0b1018,onyx=0x1b2030,gold=0xe2a345,bronze=0x9c5620,silver=0xc1d0dc,steel=0x576579,white=0xecece4,crimson=0xb41029,sky=0xa0eeff
export const g=(p,x=0,y=0,z=0,name='')=>{let a=new T.Group();a.name=name;a.position.set(x,y,z);p.add(a);return a}
const box=new T.BoxGeometry(),gem=new T.OctahedronGeometry(),sphere=new T.SphereGeometry(1,18,12),cyl=new T.CylinderGeometry(1,1,1,24)
const grain=new Uint8Array(256*256*4)
let seed=19472
for(let i=0;i<grain.length;i++){seed=seed*16807%2147483647;grain[i]=seed%256}
const grainTex=new T.DataTexture(grain,256,256);grainTex.wrapS=grainTex.wrapT=T.RepeatWrapping;grainTex.minFilter=T.LinearMipMapLinearFilter;grainTex.magFilter=T.LinearFilter;grainTex.generateMipmaps=true;grainTex.needsUpdate=true
const paint=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:grainTex},finish:{value:new T.Vector3()},edgeTint:{value:new T.Color(0)}},vertexShader:`
attribute vec4 surface;
#ifdef SOFT_JOINTS
${bendShader}
#endif
varying vec4 albedo;
varying vec3 nn,eye,coord,worldN;
varying vec2 tex;
void main(){
  vec3 point=position,axis=normal;
  #ifdef SOFT_JOINTS
   deform(point,axis);
  #endif
  albedo=surface;nn=normalMatrix*axis;coord=point;tex=uv;
  worldN=normalize(mat3(modelMatrix)*axis);
  vec4 p=modelViewMatrix*vec4(point,1.);
  eye=-p.xyz;gl_Position=projectionMatrix*p;
}`,fragmentShader:`
uniform sampler2D grain;
uniform vec3 finish,edgeTint;
varying vec4 albedo;
varying vec3 nn,eye,coord,worldN;
varying vec2 tex;
float band(float x,float a,float b){return smoothstep(a,a+.04,x)*(1.-smoothstep(b-.04,b,x));}
vec3 studioEnv(vec3 R,float rough){
  float up=clamp(R.y*.5+.5,0.,1.);
  vec3 skyCol=mix(vec3(.04,.065,.11),vec3(.24,.36,.52),pow(up,1.4));
  float softboxA=smoothstep(.58,.88,dot(R,normalize(vec3(-.55,.68,.48))));
  float softboxB=smoothstep(.64,.92,dot(R,normalize(vec3(.74,.45,-.36))));
  float horizon=exp(-abs(R.y)*5.5)*.38;
  vec3 env=skyCol+vec3(1.45,1.38,1.25)*softboxA*mix(1.1,.35,rough)+vec3(.45,.78,1.25)*softboxB*mix(.95,.3,rough)+vec3(.18,.24,.32)*horizon;
  return env;
}
void main(){
 vec3 N=normalize(nn), V=normalize(eye);
 if(dot(N,V)<0.) N=-N;
 float style=albedo.w, facing=max(0.,dot(N,V));
 vec3 base=albedo.rgb;
 vec2 uv=coord.xy+coord.z*vec2(.47,.64);
 vec4 grit=texture2D(grain,uv*vec2(.72,1.08));
 float wear=texture2D(grain,uv*vec2(.16,1.85)).r;
 float rim=pow(max(0.,1.-facing),3.1);
 vec3 L=normalize(vec3(-.58,.78,.48));
 vec3 L2=normalize(vec3(.82,.24,.38));
 vec3 L3=normalize(vec3(.18,.58,-.79));
 vec3 H=normalize(V+L);
 vec3 H2=normalize(V+L2);
 float d=dot(N,L);
 float nh=max(0.,dot(N,H));
 float nh2=max(0.,dot(N,H2));
 float bounce=max(0.,dot(N,normalize(vec3(.76,-.34,.31))));
 float backRim=pow(max(0.,dot(N,L3)),2.6)*(.35+.65*rim);
 float key=.54*max(0.,d)+.33*smoothstep(-.19,.43,d)+.13*smoothstep(.58,.88,d);
 float fill=.22*max(0.,dot(N,L2));
 vec3 tone=vec3(.066,.079,.137)+key*vec3(1.18,1.08,.97)+fill*vec3(.52,.72,1.02)+bounce*vec3(.11,.15,.23);
 vec3 value=base*tone;
 float graininess=(grit.r-.5)*.11+(wear-.5)*.06;
 if(style>5.5&&style<6.5){
  float u=min(tex.x,1.-tex.x), hem=tex.y;
  float trim=band(u*8.,.055,.091)+band(u*8.,.149,.19)+band(hem*5.,.05,.095)+band(hem*5.,.135,.165);
  float pattern=abs(fract(tex.x*34.)-.5)+abs(fract(tex.y*38.)-.5);
  value*=.89+.09*smoothstep(.45,.53,pattern);
  vec3 goldTrim=(base.b>base.r*1.5&&base.r>.14?vec3(.38,.24,.64):abs(style-5.9)<.01?vec3(.08,.09,.14):vec3(.92,.62,.21));
  value=mix(value,goldTrim*(tone+.35*pow(nh,24.)),clamp(trim,0.,1.)*.82);
  float x=abs(tex.x-.5),y=tex.y-.66;
  if(style>6.35){
    vec2 p=vec2((tex.x-.5)*.93,(tex.y-.62)*2.);
    float d=length(p),a=atan(p.y,p.x+.00001);
    float circle=1.-smoothstep(.002,.005,min(abs(d-.167),abs(d-.132)));
    float points=1.-smoothstep(.003,.006,abs(abs(p.x)+abs(p.y)-.101));
    float rays=step(.97,cos(a*12.))*smoothstep(.13,.14,d)*(1.-smoothstep(.19,.2,d));
    float hemline=1.-smoothstep(.002,.006,abs(hem-.07-.23*x));
    value=mix(value,vec3(.62,.54,.94)*(tone+.24),clamp(circle+points+rays+hemline,0.,1.));
  }else if(style>6.15){
    vec2 p=vec2((tex.x-.5)*(.76+.46*(.65-tex.y)),(tex.y-.65)*2.0);
    float r=length(p), a=atan(p.y,p.x+.00001);
    float rays=(1.-smoothstep(.004,.01,abs(cos(8.*a))*.046+(r-.14)*.065))*smoothstep(.125,.13,r)*(1.-smoothstep(.181,.188,r));
    float crest=1.-smoothstep(.003,.007,min(abs(r-.104),abs(r-.125)));
    float border=1.-smoothstep(.002,.006,abs(hem-.072-.38*x));
    float gem=1.-smoothstep(.034,.041,abs(p.x)+.58*abs(p.y));
    value=mix(value,vec3(.97,.48,.117)*(tone+.14),clamp(crest+rays+border+gem,0.,1.));
  }
  if(style>6.01&&style<6.15){
    float fold=cos(tex.x*37.7+sin(hem*5.)*.48);
    float width=max(.002,fwidth(u));
    float row=hem-.049-.042*x;
    float filigree=abs(fract(hem*16.)-.5)+abs(fract(u*16.)-.5);
    float braid=1.-smoothstep(.03,.03+width*12.,abs(filigree-.4));
    float piping=1.-smoothstep(.002,.002+width,min(abs(u-.049),abs(row)));
    float gold=max(piping,braid*(1.-smoothstep(.05,.068,min(u,hem))));
    if(style>6.1){
     float knot=abs(sin(tex.x*37.7+hem*13.)*sin(tex.x*37.7-hem*13.));
     value+=base*.29*smoothstep(.61,.85,knot);
    }
    value*=.86+.12*fold;
    value=mix(value,vec3(.81,.46,.12)*(tone+.19),gold*.86);
  }
  if(abs(style-6.08)<.01){
    float q=x+.68*abs(y);
    float badge=1.-smoothstep(.002,.005,abs(q-.117));
    badge+=1.-smoothstep(.002,.004,abs(length(vec2(x,y*.94))-.132));
    if(q<.116)badge+=1.-smoothstep(.002,.005,min(x,abs(x-.63*y)));
    value=mix(value,vec3(.88,.66,.26)*(tone+.3*pow(nh,28.)),clamp(badge,0.,1.)*.85);
  }
  if(abs(style-5.9)<.01){
    value=vec3(.004,.005,.011)+vec3(.045,.04,.075)*pow(max(0.,1.-facing),3.8)+vec3(.02,.015,.035)*backRim;
  }else{
    value+=base*pow(max(0.,1.-facing),2.1)*.26+vec3(.04,.05,.07)*rim;
  }
 }
 if(style>9.5){
  float rimEdge=pow(max(0.,1.-facing),4.2);
  value=vec3(.004,.005,.011)+vec3(.085,.075,.145)*rimEdge+vec3(.05,.04,.09)*backRim;
 }else if(style>8.5){
  float weave=sin(uv.x*611.+uv.y*204.)*sin(uv.y*568.-uv.x*147.);
  float sheen=pow(max(0.,1.-facing),2.2);
  value=base*tone*(1.+.13*weave*(1.-smoothstep(.001,.009,fwidth(uv.x))));
  value+=base*.38*pow(nh,18.)+vec3(.04,.14,.075)*sheen+vec3(.12,.22,.16)*pow(nh2,16.);
 }else if(style>7.5){
  vec3 R=reflect(-V,N);
  float brush=sin(uv.y*280.+wear*6.)*.03;
  vec3 env=studioEnv(R,.22+brush);
  float spec=pow(nh,72.)*1.05+pow(nh,18.)*.28+pow(nh2,38.)*.45;
  float hotStrip=pow(max(0.,dot(N,normalize(vec3(.81,-.58,.09)))),4.5);
  value=base*(.22+.38*tone+env*.78)+(.06+sqrt(base)*0.65)*spec;
  value+=vec3(.78,.04,.07)*hotStrip*.55;
 }else if(style>6.5){
  vec3 R=reflect(-V,N);
  float spec=pow(nh,88.)*1.15+pow(nh,22.)*.25+pow(nh2,46.)*.45;
  vec3 env=studioEnv(R,.12);
  vec3 slick=mix(vec3(.42,.08,.24),vec3(.12,.38,.68),rim);
  value=base*(tone*.92)+env*(.08+.22*rim)+vec3(.92,.96,1.)*spec*.55+slick*(.22*rim+.14*pow(nh,12.));
  graininess*=1.1;
 }else if(abs(style-2.)<.25){
  vec3 R=reflect(-V,N);
  float brush=sin(uv.x*320.+uv.y*90.)*.035;
  vec3 env=studioEnv(R,.16+brush);
  float spec=pow(nh,84.)*1.25+pow(nh,20.)*.34+pow(nh2,44.)*.52;
  vec3 fres=mix(base,vec3(.95,.98,1.),.22+rim*.65);
  value=base*(.36*tone)+fres*env*.62+(.14+sqrt(base)*.72)*spec;
  graininess*=.85;
 }else if(abs(style-1.)<.25){
  float wrap=smoothstep(-.48,.42,d);
  float sss=wrap*(1.-smoothstep(.04,.62,d));
  float spec=pow(nh,38.)*.064+pow(nh,9.)*.023;
  value=base*(vec3(.204,.159,.164)+vec3(.94,.87,.82)*mix(key,wrap,.32)+.22*fill+.16*bounce);
  value+=base*vec3(.22,.064,.032)*sss+vec3(1.,.92,.86)*spec;
  graininess*=.45;
 }else if(abs(style-4.)<.25){
  float core=.85+.75*pow(facing,.65);
  value=base*(1.35+core*.55)+vec3(.12,.14,.16)*facing;
 }else{
  float weave=sin((uv.x+uv.y)*785.)*sin((uv.y-uv.x)*787.)*(1.-smoothstep(.001,.006,fwidth(uv.x)+fwidth(uv.y)));
  value*=1.+.09*weave;
  if(abs(style-3.)<.25){
   value+=vec3(.09,.08,.075)*pow(nh,22.)+base*.12*rim;
  }else if(abs(style-5.)<.25){
   float strand=pow(max(0.,sin((N.y+.28)*3.14159)),14.);
   value=value*(.86+.26*wear)+base*.28*strand+vec3(.14,.11,.08)*strand*.35;
  }else{
   value+=base*pow(max(0.,1.-facing),2.3)*.18+vec3(.04,.05,.07)*pow(nh,12.);
  }
 }
 float ao=.82+.18*smoothstep(-.4,.6,worldN.y*.5+.5);
 float hatch=dot(uv,vec2(54.,-35.));
 float mask=(1.-smoothstep(.18,.56,fwidth(hatch)))*(1.-smoothstep(-.04,.22,d));
 float stroke=smoothstep(.76,.94,sin(6.283*hatch+.28*(wear-.5)));
 if(style<9.5)value*=ao*(1.+graininess-(abs(style-1.)<.25?0.:.044)*mask*stroke);
 if(abs(style-4.)>.25&&style<9.5&&abs(style-5.9)>.01){
  float cold=pow(max(0.,dot(N,normalize(vec3(.92,.44,-.24)))),4.2);
  float hot=pow(max(0.,dot(N,normalize(vec3(-.91,.41,-.34)))),5.2);
  float crown=pow(max(0.,dot(N,normalize(vec3(.15,.91,-.28)))),4.6);
  value+=vec3(.14,.48,.96)*(cold*.52+rim*.18)+vec3(.97,.56,.28)*hot*.42+vec3(.45,.58,.78)*crown*.34+base*backRim*.45;
  value*=.42+.58*smoothstep(.005,.1,facing);
 }
 ${surfaceDetail}
 gl_FragColor=vec4(value,1.);
 #include <colorspace_fragment>
}`})
const materials=new Map()
export function finishHero(body,id){
 const profile=finishFor(id)
 if(!profile)return body
 if(!materials.has(id)){
  const [tint,pitch,polish,edge]=profile
  const material=new T.ShaderMaterial({
   side:T.DoubleSide,vertexShader:paint.vertexShader,fragmentShader:paint.fragmentShader,
   uniforms:{grain:paint.uniforms.grain,edgeTint:{value:new T.Color(tint)},finish:{value:new T.Vector3(pitch,polish,edge)}}
  })
  materials.set(id,material)
 }
 const material=materials.get(id)
 body.root.traverse(obj=>{if(obj.material===paint)obj.material=material})
 fitJoints(body,material)
 return body
}
export function shape(p,geo,c,x,y,z,w=1,h=1,d=1,m=fabric,rz=0,rx=0,ry=0){
 let o=new T.Object3D();o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.userData={geo,c,m};p.add(o);return o
}
export const oval=(p,c,...a)=>shape(p,sphere,c,...a),cube=(p,c,...a)=>shape(p,box,c,...a),jewel=(p,c,...a)=>shape(p,gem,c,...a)
export function disk(p,c,x,y,z,r,depth=.024,m=metal){return shape(p,cyl,c,x,y,z,r,depth,r,m,0,pi/2)}
export function ring(p,c,x,y,z,r,w=.009,m=metal,n=36){return shape(p,new T.TorusGeometry(r,w,6,n),c,x,y,z,1,1,1,m)}
export function cord(p,c,pts,width=.009,m=metal){
 const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)))
 return shape(p,new T.TubeGeometry(curve,Math.max(6,pts.length*2),width,6,false),c,0,0,0,1,1,1,m)
}
export function patch(p,c,pts,z,d=.024,m=metal,b=.003){
 const form=new T.Shape(pts.map(a=>new T.Vector2(a[0],a[1])))
 const geo=new T.ExtrudeGeometry(form,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:b>0?2:1})
 return shape(p,geo,c,0,0,z,1,1,1,m)
}
// Sections run from bottom to top. Offsets and asymmetric bevels define the silhouette.
export function sculpt(p,c,rows,m=fabric,n=20,squareness=1){
 const pos=[],idx=[]
 const sp=x=>Math.sign(x)*Math.pow(Math.abs(x),squareness)
 rows.forEach(([y,w,d,x=0,z=0],j)=>{
 for(let i=0;i<n;i++){
 const a=i*tau/n
 pos.push(x+w*sp(Math.sin(a)),y,z+d*sp(Math.cos(a)))
 if(j){const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;idx.push(k,l,k+n,k+n,l,l+n)}
 }
 })
 const h=(rows.length-1)*n
 for(let k=1;k<n-1;k++)idx.push(0,k+1,k,h,h+k,h+k+1)
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 return shape(p,geo,c,0,0,0,1,1,1,m)
}
export const band=(p,c,y,r,h,d=r,m=metal)=>sculpt(p,c,[[y-h/2,r*.94,d*.94],[y-h*.33,r,d],[y+h*.33,r,d],[y+h/2,r*.94,d*.94]],m,20,.87)
// A tapered sweep along a 3D curve. Used for swept hair, claws and raised textile folds.
export function lock(p,c,pts,r,m=hair,flat=.66){
 const path=new T.CatmullRomCurve3(pts.map(a=>v(...a))),n=8,k=pts.length*2
 const geo=new T.TubeGeometry(path,k,r,n,false),a=geo.attributes.position
 for(let j=0;j<=k;j++){
 const t=j/k,P=path.getPointAt(t),s=(1-.97*t*t)*(.61+.53*Math.sin(t*pi))
 for(let i=0;i<=n;i++){
 const f=j*(n+1)+i
 a.setXYZ(f,P.x+(a.getX(f)-P.x)*s,P.y+(a.getY(f)-P.y)*s,P.z+(a.getZ(f)-P.z)*s*flat)
 }}
 geo.computeVertexNormals()
 return shape(p,geo,c,0,0,0,1,1,1,m)
}
export function bake(p){
 const pos=[],norm=[],sur=[],idx=[],mat=new T.Matrix3(),a=v(),rgb=new T.Color()
 for(let o of [...p.children]){
 const {geo,c,m}=o.userData
 if(!geo){if(o.isGroup)bake(o);continue}
 let off=pos.length/3
 o.updateMatrix();mat.getNormalMatrix(o.matrix);rgb.set(c)
 for(let i=0;i<geo.attributes.position.count;i++){
 a.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(o.matrix);pos.push(a.x,a.y,a.z)
 a.fromBufferAttribute(geo.attributes.normal,i).applyNormalMatrix(mat);norm.push(a.x,a.y,a.z)
 const tint=geo.attributes.color
 if(tint)sur.push(tint.getX(i),tint.getY(i),tint.getZ(i),m)
 else sur.push(rgb.r,rgb.g,rgb.b,m)
 }
 if(geo.index)for(let i of geo.index.array)idx.push(i+off)
 else for(let i=0;i<geo.attributes.position.count;i++)idx.push(off+i)
 p.remove(o)
 }
 if(!idx.length)return
 const out=new T.BufferGeometry()
 for(let [name,vals,n] of [['position',pos,3],['normal',norm,3],['surface',sur,4]])out.setAttribute(name,new T.Float32BufferAttribute(vals,n))
 out.setIndex(idx);p.add(new T.Mesh(out,paint))
}
// Resolve cloth after the last wrist, jump and cast adjustments in torso space.
const activeCapes=new WeakMap()
export function fitCape(body,jump=0,landing=0){
 const rig=body.model||body
 activeCapes.get(rig.torso)?.(rig.arms,jump,landing)
}

export function mantle(p,id,color){
 const special=id===4||id===5||id===10
 const geom=new T.PlaneGeometry(1,1,id===7||id===8?40:special?32:24,id===7||id===8?28:special?22:16),uv=geom.attributes.uv,A=geom.attributes.position
 const rgb=new T.Color(color),sur=[]
 for(let j=0;j<A.count;j++){
  const u=uv.getX(j),v=1-uv.getY(j)
  const f=(.84+.15*Math.cos(41*u))*(.68+.34*v)
  sur.push(rgb.r*f,rgb.g*f,rgb.b*f,id===7?6.25:id===8?6.4:id===5?6.12:id===10?6.08:id===4?6.04:id===20&&color===0x030306?5.9:cloak)
 }
 geom.setAttribute('surface',new T.Float32BufferAttribute(sur,4))
 const cape=new T.Mesh(geom,paint);cape.frustumCulled=false;p.add(cape)
 const pan=id===1,doc=id===5,doom=id===10,sen=id===20
 // Compute wave propagation once per row and the cross folds once per column.
 const {widthSegments:cols,heightSegments:rows}=geom.parameters
 const pleat=new Float32Array(cols+1),curl=new Float32Array(cols+1)
 const gust=new Float32Array(rows+1),drag=new Float32Array(rows+1)
 const sway=new Float32Array(rows+1),surge=new Float32Array(rows+1)
 const joints=Array.from({length:8},()=>new T.Vector3())
 const transform=new T.Matrix4()
 let lastTime=-1,clock=0
 // A rounded envelope behind each arm segment keeps the fabric off the gauntlets.
 function fit(arms,jump,landing){
  let n=0
  for(const {a,el,wrist,hand} of arms){
   transform.identity()
   for(const joint of [a,el,wrist,hand]){
    joint.updateMatrix();transform.multiply(joint.matrix)
    joints[n++].set(0,joint===hand?-.21:0,0).applyMatrix4(transform)
   }
  }
  let changed=false
  for(let i=cols+1;i<A.count;i++){
   const x=A.getX(i),v=1-uv.getY(i)
   const lift=v*v*(.32*jump+.24*landing)
   const y=A.getY(i)+lift
   let z=A.getZ(i)-lift*.65
   if(y>-.95)for(let j=0;j<7;j++){
    if(j===3)continue
    const a=joints[j],b=joints[j+1]
    if(z<Math.min(a.z,b.z)-.27)continue
    const dx=b.x-a.x,dy=b.y-a.y
    const q=Math.min(1,Math.max(0,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy+.00001)))
    const d2=(x-a.x-q*dx)**2+(y-a.y-q*dy)**2
    const back=a.z+(b.z-a.z)*q
    // Use a broad falloff even when the forearm points straight back.
    const limit=Math.min(back-.24+1.55*d2,b.z-.23+1.55*((x-b.x)**2+(y-b.y)**2))
    z=Math.min(z,limit)
   }
   if(lift||z!==A.getZ(i)){A.setXYZ(i,x,y,z);changed=true}
  }
  if(changed)geom.computeVertexNormals()
 }
 const weight=doom?.68:doc?1.36:id===4?.89:1
 function update(time,run,fly,lean,wind=0,slot=-1,phase=0){
 activeCapes.set(p,fit)
 const dt=time-lastTime
 if(lastTime<0||dt<0||dt>.3){
  sway.fill(lean);surge.fill(0);clock=time*4
 }else{
  // A chain of damped sections delays the hem without tying it to frame rate.
  const steps=Math.ceil(dt*90)
  for(let step=0;step<steps;step++){
   const h=dt/steps
   clock+=h*(3.4+run*4.9+fly*2.1)*(doom?.82:1)
   sway[0]=lean;surge[0]=Math.sin(clock)
   const blend=1-Math.exp(-h*rows*(doom?2.9:3.7))
   for(let j=rows;j>0;j--){
    sway[j]+=(sway[j-1]-sway[j])*blend
    surge[j]+=(surge[j-1]-surge[j])*blend
   }
  }
 }
 lastTime=time
 const impulse=slot<0?0:wind*(slot===3?1.28:slot===2?.93:.61)
 for(let j=0;j<=rows;j++){
  const v=j/rows
  const delay=phase-.19*v
  gust[j]=impulse*Math.exp(-(((delay-.34)/.225)**2))*weight
  drag[j]=Math.sin(time*(doom?3.3:4.8)-5*v)*(.042+.047*run+.085*fly)*weight
 }
 for(let j=0;j<=cols;j++){
  const u=2*j/cols-1
  pleat[j]=Math.sin(16*u+.43*Math.sin(time*2.1+u*4))
  curl[j]=Math.sin(6*u-time*3.7)*weight
 }
 const air=run*.52+fly*.76+wind*.28
 for(let i=0;i<A.count;i++){
  const u=2*uv.getX(i)-1,v=1-uv.getY(i),w=v*v
  const pin=Math.min(1,v*2.4),ripple=pin*((.034+.062*air)*w*Math.sin(9.5*v-clock+u*2.2)+.028*Math.sin(u*6.5-time*2.8+v*3.2))
  const width=id===8?.324+.29*v+.15*v*v+.09*air*v:id===7?.242+.61*v*v+.09*v+.11*air*v*v:(id===16?.173+v*.19:sen?.12+v*.2:0)+(id===12?fly*v*1.03:0)+(pan?.51:doc?.514:.49)+v*(pan?.27:doc?.58:doom?.37:sen?.46:.41)+.125*air*v
  const wave=.088*Math.sin(6*u+time*4.2-3.2*v)+.044*Math.cos(4.2*u-time*2.2)
  const tip=id===8?.25*u*u+.047*Math.cos(u*16):id===7?.32*u*u+.044*Math.cos(u*12):pan?.19*(1-Math.abs(Math.sin(u*pi*3.5))):.13*u*u+.056*Math.cos(u*8)
  const row=Math.floor(i/(cols+1)),col=i%(cols+1),flare=gust[row]
  const billow=pin*(pleat[col]*(.019+.032*v)+v*drag[row])
  const edge=w*u*u,whip=edge*curl[col]*(.046+.052*air)
  const lift=flare*(.18*w+.36*edge)+(doc?.23:doom?.045:.085)*edge*wind
  const stream=surge[row]*weight*(.045+.12*run+.07*fly)
  const drift=sway[row]*(.65+.12*curl[col])+.16*Math.sin(clock*.72-3.8*v)
  const flutter=Math.sin(2.7*u+clock-6*v)*(.05+.105*air)*weight
  const x=u*(width+flare*v*.25)+w*(drift+.14*fly)+v*stream
  const y=.68+lift+whip-v*((pan?1.52:sen?2.18:2.11)-air*.5)
          +w*(tip+wave+.185*air*Math.abs(u)+.105*sway[row]*u+flutter+.54*stream)
  const z=-.185-.105*u*u*(1-v)**3+billow-.41*v*flare-.11*(1-u*u)-v*(.12+air*.88)
          +ripple*(.62+v)+w*(.082*Math.sin(time*6.4+u*7.2)+flutter)+v*stream
  A.setXYZ(i,x,y,z)
 }
 A.needsUpdate=true;geom.computeVertexNormals()
 }
 update.mesh=cape
 return update
}
