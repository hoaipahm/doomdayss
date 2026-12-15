// World-space ribbons, solid facets and glints. A single premultiplied pass
// keeps black ink, coloured glass and additive cores in submission order.
import * as T from 'three'
const {sin,cos,abs,max,min,sqrt,PI:P}=Math,D=2*P,cl=v=>min(1,max(0,v)),mix=(a,b,t)=>a+(b-a)*t
const frac=x=>x-Math.floor(x),pulse=q=>sin(P*cl(q)),ease=x=>1-(1-cl(x))**3
const sides=[-1,1],white=0xf3ffff,blue=0x56ceff,gold=0xffbd37,red=0xff3048,fire=0xff5515,night=0x0c0921,green=0x39ff9c
const spectrum=[0xff334c,0xff9220,0xffdf57,0x57ff96,0x2bd9ff,0x685aff,0xe16eff]
const add=(p,x=0,y=0,z=0)=>[p[0]+x,p[1]+y,p[2]+z]
const mid=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)]
const pol=(p,r,a,h=1,depth=0)=>add(p,r*cos(a),r*sin(a)*h,r*sin(a)*depth)
const tmp=new T.Vector3()
function joint(o,x=0,y=0,z=0){
 tmp.set(x,y,z).applyMatrix4(o.matrixWorld)
 return [tmp.x,tmp.y,tmp.z]
}
export function nova(scene,studio,colors,accents,stones){
 const cap=32768,arr=new Float32Array(cap*9),idx=new Uint16Array(cap*3)
 const geo=new T.BufferGeometry(),buf=new T.InterleavedBuffer(arr,9).setUsage(T.DynamicDrawUsage)
 for(const [key,n,i] of [['position',3,0],['ink',4,3],['crossUV',2,7]])geo.setAttribute(key,new T.InterleavedBufferAttribute(buf,n,i))
 const index=new T.BufferAttribute(idx,1).setUsage(T.DynamicDrawUsage)
 geo.setIndex(index);geo.setDrawRange(0,0)
 const timeU={value:0}
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{time:timeU},
 blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 ink;attribute vec2 crossUV;varying vec4 pigment;varying vec2 coord;
 void main(){pigment=ink;coord=crossUV;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float time;varying vec4 pigment;varying vec2 coord;
 void main(){
  vec3 c=pigment.rgb; float a=pigment.a;
  if(coord.y<-.5){gl_FragColor=vec4(c*a,a);return;}
  float u=abs(coord.x),w=clamp(fwidth(u)*.5,.015,.5);
  float k=1.-smoothstep(.09-w,.16+w,u);
  float hot=1.-smoothstep(.0,1.,u);
  float pulseWave=.88+.22*sin(coord.y*16.-time*15.);
  float v=(.15*hot+1.16*hot*hot*hot)*pulseWave;
  vec3 light=mix(c,vec3(1.),.72*k)*v;
  gl_FragColor=vec4(light*a,.15*k*a);
 }`})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=9;scene.add(mesh)
 let n=0,l=0,t=0,gain=1,power=1,low=false,quiet=false,dt=0,rig,over=false
 const tails=new Map(),landings=[]
 let wasAir=0,prevId=-1
 function begin(time,reduced,small){
  n=l=0;over=false;t=time;timeU.value=time;quiet=reduced;low=small||quiet
  gain=quiet?.48:1;power=1
 }
 function finish(){
  geo.setDrawRange(0,l)
  for(const [b,count] of [[buf,n*9],[index,l]]){b.clearUpdateRanges();if(count){b.addUpdateRange(0,count);b.needsUpdate=true}}
 }
 function reset(){
  tails.clear();landings.length=0;wasAir=0;prevId=-1;rig=null;geo.setDrawRange(0,0)
 }
 function bind(o,step){
  rig=o?.model||o;dt=step
  if(rig)rig.root.updateWorldMatrix(true,true)
 }
 function vertex(x,y,z,col,o,u=0,mode=0){
  let v=9*n++
  arr[v++]=x;arr[v++]=y;arr[v++]=z
  arr[v++]=((col>>16)&255)/255;arr[v++]=((col>>8)&255)/255;arr[v++]=(col&255)/255
  arr[v++]=min(1.4,power*gain*o);arr[v++]=u;arr[v]=mode
 }
 function tri(a,b,c,col,o){
  if(o<.01)return
  if(n+3>=cap){over=true;return}
  idx[l++]=n;idx[l++]=n+1;idx[l++]=n+2
  for(const p of [a,b,c])vertex(p[0],p[1],p[2],col,o,0,-1)
 }
 // Tangent is evaluated in projected coordinates to keep a depth-going
 // ribbon wide even when nearly parallel to the view direction.
 const pts=Array.from({length:97},()=>[0,0,0])
 function path(count,fn,w,c,o,taper=0){
  if(o<.009||w<=0)return
  if(n+(count+1)*2>=cap){over=true;return}
  for(let j=0;j<=count;j++)pts[j]=fn(j/count)
  for(let j=0;j<=count;j++){
   const p=pts[j],a=pts[max(0,j-1)],b=pts[min(count,j+1)]
   const z=studio?8:5.2,r=(b[2]-a[2])/max(.36,z-p[2])
   let vx=b[0]-a[0]+r*p[0],vy=b[1]-a[1]+r*(p[1]-(studio?.24:3.5))
   const h=j/count,m=taper===1?sqrt(max(0,sin(P*h))):taper===2?1-h:taper===3?.15+.85*h:1
   let k=w*m/max(.0001,sqrt(vx*vx+vy*vy))
   vx*=k;vy*=k
   if(j){
    idx[l++]=n-2;idx[l++]=n-1;idx[l++]=n;idx[l++]=n;idx[l++]=n-1;idx[l++]=n+1
   }
   const alpha=o*(taper===2?1-h*h:1)
   vertex(p[0]-vy,p[1]+vx,p[2],c,alpha,-1,h)
   vertex(p[0]+vy,p[1]-vx,p[2],c,alpha,1,h)
  }
 }
 function line(a,b,w,c,o=1){path(1,h=>h?b:a,w,c,o)}
 function arc(p,r,start,span,w,c,o,h=1,z=0,cut=1){
  path(max(7,Math.ceil(abs(span)*(low?5:8))),u=>pol(p,r,start+span*u,h,z),w,c,o,cut)
 }
 function loop(p,r,w,c,o,h=1,z=0){arc(p,r,0,D,w,c,o,h,z,0)}
 function glint(p,r,c,o=1,angle=0){
  for(let j=0;j<2;j++){
   let a=angle+j*P/2
   path(4,u=>pol(p,r*(j?.51:1)*(2*u-1),a),r*(j?.054:.097),j?white:c,o,1)
  }
 }
 function shard(p,r,a,c,o,aspect=.32,shadow=night){
  const v=pol(p,r,a),b=pol(p,-r*.66,a),left=pol(p,r*aspect,a+P/2),right=pol(p,-r*aspect,a+P/2)
  tri(v,b,left,c,o*.89);tri(b,v,right,shadow,o*.81)
  line(v,left,.023+r*.036,white,o);line(v,b,.028+r*.045,c,o)
 }
 function bolt(p,q,amp,c,o,seed=0,count=15){
  const phase=Math.floor(t*(quiet?3:17))+seed*3.45
  const at=h=>add(mid(p,q,h),sin(P*h)*amp*sin(phase+177*h),sin(P*h)*amp*cos(phase*1.3+h*137),0)
  path(count,at,.134,c,o,1)
  if(!low)for(let i=1;i<=3;i++){
   const v=at(i/5)
   path(5,h=>add(v,h*amp*2.9*sin(phase+i)+.07*sin(h*37),h*amp*2*cos(phase*4+i)+.06*sin(h*21),.1*h),.052,c,o*.84,2)
  }
 }
 function burst(p,r,f,c,o,num=23,fall=0){
  for(let j=0;j<num;j+=low?2:1){
   const a=2.399963*j,d=r*(.38+.62*frac(j*.7123)),q=cl(f*1.12-frac(.481*j)*.12)
   if(q<=0||q>=1)continue
   const at=v=>add(pol(p,d*ease(v),a,.88,.22),0,-fall*v*v,0)
   let v=at(q)
   line(at(max(0,q-.11)),v,.022+.041*frac(j*.771),j%4?c:white,o*(1-q*q))
   if(j%7===0)glint(v,.125,c,o*pulse(q))
  }
 }
 function seal(p,r,a,num,c,o,h=1,z=0){
  loop(p,r,.045,c,o,h,z)
  loop(p,r*.895,.022,c,o*.87,h,z)
  for(let j=0;j<num;j++){
   const b=a+j*D/num,u=pol(p,r*.93,b,h,z)
   line(u,pol(p,r*(j%3?1.022:1.128),b,h,z),.036,c,o)
   if(j%3===0)line(pol(p,r*.81,b-.105,h,z),u,.03,white,o*.83)
  }
 }
 function stream(key,p,side,reach,width,c,o,sink=0){
  let points=tails.get(key)
  if(!points)tails.set(key,points=[])
  for(let i=points.length-1;i>=0;i--){points[i][3]+=dt;if(points[i][3]>.34)points.splice(i,1)}
  points.unshift([...p,0]);if(points.length>32)points.pop()
  let i=0
  path(low?9:19,u=>{
   const age=.31*u
   while(i+1<points.length&&points[i+1][3]<age)i++
   const a=points[i],b=points[i+1]||a,k=cl((age-a[3])/max(.001,b[3]-a[3]))
   return [mix(a[0],b[0],k)+side*u*(.14+.076*sin(12*u-t*10)),mix(a[1],b[1],k)-sink*u+.058*sin(9*u+t*5)*u,mix(a[2],b[2],k)+reach*u]
  },width,c,o,2)
 }
 function air(id,rigIn,x,y,z,lift,phase,lean,unit=0){
  if(lift<=.001||!rigIn)return
  const model=rigIn.model||rigIn
  model.root.updateWorldMatrix(true,true)
  const col=colors[id],alt=accents[id],floor=studio?-1.4:.078,boost=cl(lift*2.4)
  const p=[x,y,z],ground=[x,floor,studio?z:z-lift*3.19],root=joint(model.torso,0,.33)
  const scale=studio?.91:1.21,A=(unit?.67:1)*boost
  power=A
  if(!unit){
   if(prevId!==id||!wasAir)tails.clear()
   prevId=id;wasAir=lift
   if(phase<.29||phase>.78){
    let f=phase<.29?phase/.29:(1-phase)/.22
    if(id===10)seal(ground,.69+ease(f)*1.45,t,15,col,1-f*.66,0,1)
    burst(ground,1.36,f,col,1,17,.27)
   }
   if(!studio&&!quiet)for(let j=0;j<(low?9:19);j++){
    const u=frac(t*1.76+j*.617),s=j%2?1:-1,v=frac(j*.771)
    const b=[x+s*(1.33+v*1.38),y+.55+1.48*sin(j*9.1),-8+u*9]
    line(b,add(b,.12*s,-.11,1.53),.026+v*.018,j%4?col:white,.69*pulse(u))
   }
  }
  for(let i=0;i<2;i++){
   const L=model.arms[i],s=L.s,hand=joint(L.center),foot=joint(L.foot,0,-.137,0),key=unit*32+i*8
   const wind=studio?-.77:1.72
   if(id===19){
    const end=add(foot,s*.23-lean*.26,-1.8*scale,wind*.91)
    path(11,u=>mid(foot,end,u),.223,0xff092a,1.03,2)
    stream(key,foot,s,wind*1.36,.13,0xff1941,.88,1.43)
    stream(key+1,hand,s,wind*.92,.085,red,.84,1.02)
    for(let j of sides)path(17,u=>add(mid(foot,end,u),.093*j*cos(u*9-t*14),0,.063*sin(u*8-t*14)),.064,red,.89,2)
    glint(foot,.36,red,1)
   }else if(id===2||id===10){
    const jet=id===2?0x28baff:0x16ff89
    const tail=add(foot,-lean*.32+s*.17,-(id===2?1.79:1.49)*scale,wind*.72)
    const at=(u,rad,phi)=>{const b=t*16+u*11+phi,r=rad*(1-u*.66);return add(mid(foot,tail,u),r*cos(b),r*sin(b)*.51,r*sin(b)*.76)}
    path(13,u=>at(u,.022,1),.292,jet,1.3,2)
    line(foot,at(.59,.017,1),.081,white,1)
    for(let j=0;j<3;j++)path(18,u=>at(u,.123,D*j/3),.045,j===2?alt:jet,.86,2)
    for(let j=0;j<4;j++){
     let q=frac(t*2.61+j*.25)
     loop(at(q,.012,0),.09*(1-q)+.04,.027,white,(1-q)*.79,.29,.84)
    }
    glint(foot,.37,jet,1.13)
    stream(key,foot,s,wind*1.29,.112,jet,.78,.98*scale)
    if(id===2){stream(key+1,hand,s,wind*.86,.092,blue,.98,.69);glint(hand,.21,white)}
    else{arc(hand,.24,t*4*s,5.39,.047,green,.94);glint(hand,.23,green)}
   }
   if(id===3){
    stream(key,hand,s,wind,.147,col,1,.36)
    for(let j=0;j<6;j++){
     const u=frac(t*1.73+j*.167)
     shard(add(root,s*(.75+.81*u),.66-1.97*u,wind*u),.073+.127*u,3*u+j,0x79a548,pulse(u))
    }
    if(phase>.53)path(15,u=>add(hand,s*.17*sin(u*8),u*1.93*scale,wind*u*.3),.195,alt,.92,2)
   }
   if(id===4){
    for(let j=0;j<4;j++){
     const v=s*(.13+.129*j),hue=spectrum[3+s*j]
     path(20,u=>add(foot,v*(.66+u)+s*.13*sin(5*u),-u*scale*2.22+.31*u*u,wind*1.37*u),.153,hue,.94,2)
    }
    if(i===0){let m=model.hammer?joint(model.hammer):hand
     bolt(m,add(m,.57,2.54,-.15),.183,blue,.96,2)
     glint(m,.63,white,1.19)}
    stream(key,hand,s,wind,.087,blue,.96,.24)
   }
   if(id===7||id===12||id===13){
    const sun=id===7,lunar=id===12
    let tip=add(root,s*(lunar?1.14:1.53),lunar?.28:.68+.24*sin(t*6),.09)
    if(model.wings?.[i])tip=sun?joint(model.wings[i].children[2],0,1.15,0):joint(model.wings[i],s*1.57,.89,0)
    if(lunar)tip=hand
    const edge=sun?0xffc13e:lunar?0xc2f6ff:0xff183e
    stream(key,tip,s,wind*1.18,.149,edge,1,.7*scale)
    stream(key+1,add(tip,-.16*s,-.16,0),s,wind,.059,lunar?white:col,1,1.05*scale)
    if(lunar){
     for(let j=0;j<3;j++)path(27,u=>add(root,s*(.36+1.5*u),.16+.65*sin(P*u)-.81*u-j*.104,-.34+.35*u),.099-j*.014,edge,.9,1)
    }else for(let j=0;j<8;j++){
     const a=j/8,h=sin(t*6)*.12
     const base=add(root,s*(.37+a*.78),.24+a*.49,-.2)
     path(13,u=>add(base,s*(.83-.23*a)*u,h*u-.8*u+.47*a*u+.25*sin(P*u),u*.24),sun?.14:.079,edge,.79,2)
    }
    for(let j=0;j<6;j++){
     const u=frac(t*1.19+j/6)
     const pos=add(tip,s*(.17*sin(j*3)+.22*u),-u*(1.25+j*.086)*scale,u*wind*.72)
     if(lunar)arc(pos,.091,j+t*4,4.64,.045,edge,pulse(u))
     else shard(pos,.075+.092*frac(j*.63),t*3+j,edge,pulse(u))
    }
   }
   if(id===15){
    if(i===1){
     const mount=add(root,2.1*cos(P*phase),studio?2.41:6.7,studio?-.42:-6.2+phase*4.2)
     line(hand,mount,.052,white,1)
     path(39,u=>add(mid(hand,mount,u),.052*sin(u*82),.017*sin(63*u),.042*cos(u*82)),.029,blue,.97)
     for(let j=0;j<5;j++){let at=mid(hand,mount,.76);line(at,pol(mount,.56,j*D/5),.028,white,.9)}
     glint(hand,.34,white)
    }
    stream(key,foot,s,wind,.086,gold,.94,.38)
   }
   if(id===16){
    stream(key,hand,s,wind,.094,0xcf6aff,.9,.54)
    for(let j=0;j<3;j++){
     const at=u=>add(root,s*(.37+(1.12-.21*j)*sin(P*u)),1.24-2.96*u,.44*cos(P*2*u+j+t*2))
     path(30,at,.049,col,.62,1)
     const f=frac(t*.91+j*.33)
     let v=at(f)
     shard(v,.112+f*.06,t*5+j,0xb0d5ff,pulse(f))
     glint(v,.188,col,pulse(f))
    }
    for(let j=0;j<6;j++){
     const f=frac(t*.98+j/6),v=add(foot,s*(.19+f*.96),-.15-f*1.37,f*wind*.65)
     shard(v,.15,t*4+j,0x90b0d3,pulse(f),.49)
     if(j%3===1)bolt(foot,v,.092,col,pulse(f),j,9)
    }
   }
  }
  power=1
 }
 function travel(id,body,x,y,z,lift,phase,lean=0,unit=0){
  if(lift>.001)air(id,body,x,y,z,lift,phase,lean,unit)
  else if(wasAir&&!unit){
   if(!studio&&id===prevId)landings.push({x,id,age:0})
   wasAir=0;tails.clear()
  }
  if(unit)return
  for(let j=landings.length-1;j>=0;j--){
   const o=landings[j],u=(o.age+=dt)/(o.id===3?.69:.49)
   if(u>=1){landings.splice(j,1);continue}
   const at=[o.x,.078,0],r=(o.id===3?3.48:2.24)*ease(u)
   if(o.id===10)loop(at,r,.14*(1-u),colors[o.id],1-u*u,0,1)
   if(o.id===4)for(let j of sides)bolt(at,add(at,j*r,.062,.11),.14,blue,1-u,j)
   if(o.id===2)for(let j of sides)path(17,h=>add(at,j*(.17+h*r),.12*pulse(h),.59*h),.111,blue,1-u,2)
   burst(at,r,u,accents[o.id],1-u*u,26,1.07)
   if(o.id===3)quake(at,r,u,colors[o.id],1-u)
  }
 }
 function quake(p,r,u,c,o){
  for(let j=0;j<13;j++){
   const a=D*j/13,d=r*(.62+.38*frac(.61*j))
   path(5,h=>pol(p,d*h,a+.072*sin(44*h+j),0,1),.053,c,o,2)
   const q=pol(p,d,a,0,1)
   shard(add(q,0,pulse(u)*(.46+.78*frac(.38*j))),(.08+.24*frac(j*.73))*(1-u*u),a+u*7,0x816256,o,.56,0x322537)
  }
 }
 function blade(p,r,a,span,c,o,wide=.22){
  let last,prev
  for(let j=0;j<=19;j++){
   const u=j/19,b=a+u*span
   const v=pol(p,r,b),w=pol(p,r*(1-wide*pulse(u)),b)
   if(j){tri(last,prev,w,c,o*.63);tri(last,v,w,c,o*.63)}
   last=v;prev=w
  }
  arc(p,r,a,span,.09,c,o,1,0,1)
  arc(p,r*1.065,a+.09,span*.71,.037,white,o*.69)
  glint(last,.21,white,o)
 }
 function crest(p,r,num,spin,c,o,inner=.54){
  const at=j=>pol(p,j%2?r*inner:r,spin+P*j/num)
  for(let j=0;j<num*2;j++){
   const v=at(j),w=at(j+1)
   tri(p,v,w,j%2?c:night,o*(j%2?.46:.64))
   line(v,w,.042,c,o)
  }
 }
 function cell(p,r,a,c,o,fill=.32){
  for(let j=0;j<6;j++){
   const v=pol(p,r,j*D/6+a),b=pol(p,r,(j+1)*D/6+a)
   tri(p,v,b,c,o*fill);line(v,b,.02+r*.05,c,o)
  }
 }
 function glyph(p,r,a,c,o){
  seal(p,r,a,24,c,o)
  for(let k=0;k<2;k++){
   for(let j=0;j<4;j++){
    let b=a*(k?1:-1)+j*P/2+k*.68
    line(pol(p,r*.8,b),pol(p,r*.8,b+P/2),.03,c,o)
   }
  }
  loop(p,r*.38,.034,c,o)
 }
 function web(p,r,spin,o){
  for(let j=0;j<10;j++){
   const a=spin+D*j/10
   line(p,pol(p,r,a),.039,white,o)
   for(let k=1;k<=4;k++)path(6,u=>pol(p,r*k*.24*(1-.136*pulse(u)),a+u*D/10),.026,k===4?white:blue,o)
  }
 }
 function flame(v,r,i,o){
  const d=r*(.84+.29*sin(9*t+i*4)),wave=u=>add(v,sin(u*8-t*8+i)*.137*u,d*u,.1*u)
  path(14,wave,.231*r,fire,o,2)
  path(9,u=>wave(u*.64),.11*r,gold,o,2)
  glint(v,.12,gold,o)
 }
 function slash(p,r,a,f,c,n=3){
  const v=pulse(f),cosA=cos(a),sinA=sin(a)
  if(v<.01)return
  for(let j=0;j<n;j++){
   function at(h){
    const d=(h-.5)*2*r,q=(j-(n-1)/2)*.104+.23*r*sin(h*P)
    return add(p,d*cosA-q*sinA,d*sinA+q*cosA,.22*pulse(h))
   }
   path(23,h=>at(h*ease(f*1.45)),.118,c,v,1)
   glint(at(ease(f*1.45)),.19,c,v)
  }
 }
 // A guard takes its silhouette from the material that protects the wearer.
 // Cast and sustain use the same local joints so the layer survives a lane change.
 function guardFX(id,p,f,c,alt,held=false){
  const q=held?1:ease(f*2.7),k=held?.61:pulse(f),a=t*2.3
  const from=rig?joint(rig.torso,0,.21):p
  const hand=j=>rig?joint(rig.arms[j].center):add(p,j?.67:-.67)
  const sideZ=studio?1:-1
  if(id===19){
   for(const j of sides)for(let m=0;m<5;m++){
    const u=add(from,j*(.44-.033*m),.18-m*.154,.24*sideZ)
    const v=add(u,j*.23,.094),w=add(v,-.03*j,-.145),z=add(u,0,-.113)
    tri(u,v,w,0x444659,.69);tri(u,w,z,0x161624,.81)
    line(u,v,.036,0xff2135,.93);line(w,z,.022,white,.79)
    if(!held||m===Math.floor(f*5))glint(v,.14,red,.87)
   }
   return
  }
  for(const s of sides){
   const grip=hand(s>0?1:0)
   switch(id){
   case 0:{
    // Shield ricochet stripes, with a central star that locks into position.
    const shield=rig?.disc?joint(rig.disc):grip
    for(let l=0;l<3;l++){
     const h=add(shield,0,l*.114-.11)
     path(12,u=>add(h,s*1.26*u*q,.44*u*u,u*sideZ*.14),.109,[red,white,blue][l],.87,2)
    }
    if(s>0){crest(add(from,0,.14,-.61),1.27*q,5,P/2,white,.87);glint(shield,.62,white)}
    break
   }
   case 1:
    for(let j=0;j<7;j++){
     const y=.74-j*.23,b=add(from,s*(.32+.32*(1-j/7)),y,.22*sideZ)
     const at=u=>add(b,s*(u*(.37+.39*k)-.26),-.49*u+.23*abs(sin(P*u)),.08)
     path(17,at,.083,c,.93,1);shard(at(q),.17,-1.27+s*.43,alt,.95,.52)
     if(j%2===0)line(at(.36),grip,.034,c,.8*k)
    }break
   case 2:
    // Plates follow chest, forearm and thigh rather than floating on a sphere.
    for(let j=0;j<13;j++){
     const v=frac(t*1.23-j*.106+1.8),d=j%3
     const b=j<7?add(from,s*(.16+.24*(j%2)),.48-j*.144,.33*sideZ):
      j<10?mid(grip,from,.17*(j-7)):add(from,s*.27,-.54-.19*(j-10),.22*sideZ)
     const h=add(b,s*(1-q)*(.43+d*.29),.44*(1-q)*sin(j*3),0)
     cell(h,.119+.036*sin(t*4+j),s*.51,c,.91,.21)
     if(d===0)path(8,u=>add(h,s*u*(.16+.15*v),.21*u,.01),.047,white,.79,2)
    }break
   case 3:
    for(let j=0;j<6;j++){
     const d=frac(f*1.9+j*.17),b=add(grip,s*.32*sin(j),-.32+j*.116)
     const at=u=>add(mid(b,from,u),s*.12*sin(18*u+j)*pulse(u),.11*sin(33*u)*pulse(u),sideZ*.32*u)
     path(23,at,.081,0x78ff2d,.81,1);glint(at(d),.22,green)
     shard(add(b,s*(1-d)*.47,d*.83),.127,j+a,0x91cd3b,pulse(d),.64)
    }break
   case 4:
    for(let j=0;j<3;j++){
     const h=add(from,s*(.86+j*.21),1.97,-.22),b=add(from,s*(.66+j*.29),-1.61,.12)
     bolt(h,b,.12+j*.039,c,.9,j+7*s,19)
     if(j===0)bolt(grip,mid(h,b,.48),.085,white,.92,j,9)
    }break
   case 5:
    glyph(grip,.46*q,a*(s>0?1:-1),0xff9f28,.95)
    glyph(add(from,0,.12,.38*sideZ),1.15*q,-a*.45,c,.72)
    break
   case 6:
    for(let j=0;j<9;j++){
     const v=frac(.13*t+j*.61),u=add(from,s*(.56+.29*sin(j*2+a)),1.29-2.58*v,.43*sin(j))
     const b=add(u,s*(.31+.43*q),.078*cos(j+a)),d=add(b,s*.16,-.18),e=add(u,.04,-.14)
     tri(u,b,d,red,.53);tri(u,d,e,0x8e0533,.85);line(u,b,.038,white,.92)
     line(d,add(d,.27*s,0),.044,red,.86)
    }break
   case 7:
    for(let j=0;j<11;j++){
     const d=frac(t*.61+j*.14),b=add(from,s*(.43+.11*j),-.76+.29*d,.09*sin(j))
     shard(b,(.81+.56*sin(.39*j))*q,P/2-.042*s*j,j%2?gold:alt,.85,.084,fire)
     glint(add(b,0,d*1.8),.17,white,pulse(d))
    }break
   case 8:
    for(let j=0;j<8;j++){
     const b=add(from,s*(.62+.81*frac(j*.618)),1.37-.36*j+.13*sin(t*3+j),-.34)
     const e=add(b,-s*.33,.21*cos(t+j))
     shard(b,.24+.15*k,s*.84,alt,.73,.47);line(e,b,.035,c,.91)
     if(j>0)line(b,add(b,s*(j%2?.19:-.21),.42),.049,c,.98)
    }break
   case 9:
    for(let j=0;j<6;j++){
     const b=add(from,s*(.72+.37*(1-q)),.97-.36*j,.16),d=add(b,.48*s,.08),e=add(b,s*.46,-.26),h=add(b,0,-.32)
     tri(b,d,e,0x8397ab,.91);tri(b,e,h,0x26313d,.9)
     line(b,d,.057,alt,.89);line(b,h,.095,fire,.97);line(e,h,.048,white,.79)
     shard(mid(b,e,.5),.071,.73,c,1,.7)
    }break
   case 11:
    for(let j=0;j<9;j++){
     const b=add(from,s*(.52+.49*frac(j*.67)),.43-j*.195,.31*cos(j))
     flame(b,(.45+.71*frac(j*.4))*q,j,.97)
     const v=frac(j*.618+t*1.31);line(b,add(b,s*v*.43,v*1.19),.031,gold,pulse(v))
    }break
   case 12:
    // Strips of linen cinch across the body from alternating shoulders.
    for(let j=0;j<5;j++){
     const at=u=>add(from,s*(1.66-2.18*u),.94-.36*j-.45*u+.18*sin(7*u+a+j)*(1-u),sideZ*(.45-.31*(1-u)))
     for(let l=0;l<14;l++){
      const b=at(l/14*q),e=at((l+1)/14*q),d=add(b,0,-.123),h=add(e,0,-.123)
      tri(b,e,d,0xd9edff,.68);tri(d,e,h,0x627da2,.72);line(b,e,.034,white,1)
     }
    }break
   case 13:
    for(let j=0;j<8;j++){
     const b=add(from,s*(.52+.14*cos(j)),.59-j*.212,.12)
     const h=add(b,s*(.42+.21*sin(j*.84+a))*q,(.92-.08*j)*q)
     const d=add(b,-s*.29,-.42,.09)
     tri(b,h,d,0x210819,.97);tri(b,h,add(h,-s*.15,-.38),0xa9173c,.91)
     line(h,d,.062,red,1);line(b,h,.057,c,.9)
    }break
   case 14:
    for(let j=0;j<8;j++){
     const at=u=>add(from,s*(1.54*(1-u)+.13*sin(8*u+a+j)),.88-j*.24+.27*sin(6*u+j+a),.57*sideZ*u)
     path(24,at,.219,0x0e082b,.95,1)
     path(24,u=>add(at(u),.012,.064),.047,j%2?alt:blue,.92,1)
     const v=frac(t*1.65+j*.63);shard(at(v),.156,s*.22,white,pulse(v))
    }break
   case 16:
    // Deflected pieces of steel form two open, moving banks under opposing poles.
    for(let j=0;j<9;j++){
     const v=frac(t*.76+j/9),at=u=>add(from,s*(.63+.78*sin(P*u)),1.56-3.17*u,.27*cos(5*u+a))
     const b=at(v)
     if(j<3)path(21,u=>add(at(u),s*j*.11,0,.09*j),.043,c,.71,1)
     shard(b,.162+.14*q,a+j*1.27,0xc2d8ed,.95,.46,0x383954)
     if(j%3===1)bolt(grip,b,.084,c,.73,j,8)
    }break
   case 17:
    // Three cuts knit shut, advancing from each end.
    for(let j=-1;j<=1;j++){
     const at=u=>add(from,s*(.24+u*.53),.168*j-.29+.54*u,.39*sideZ)
     const heal=cl((f-.083*(j+1))*1.44),b=at(heal)
     path(18,u=>at(heal+(1-heal)*u),.064,red,.83,1)
     line(at(0),b,.047,green,1-heal*.83);glint(b,.18,white,.87)
     for(let l=1;l<11;l++){
      let u=l/11,h=at(u),d=.057*pulse(cl((f-u*.26)*1.45))
      line(add(h,-s*d,d),add(h,s*d,-d),.038,green,.94)
     }
    }break
   }
  }
 }
 // Points are attached to the non-spinning wheel hubs. Aim the exhaust backwards
 // in bike coordinates so that the rear tyre leads its trail during a lane change.
 function inferno(lean){
  const bike=rig.bike
  if(!bike?.chassis.visible)return
  const load=cl(bike.chassis.scale.x*1.5)
  const clock=t*(quiet?1:1.1)
  for(let i=0;i<2;i++){
   const hub=bike.hubs[i],rear=i===0,n=low?14:25
   // Hub is turned 90 degrees around Y. X is longitudinal and Z is lateral.
   const at=(x,y,z)=>joint(hub,x,y,z)
   const ground=at(0,-.466,0)
   glint(ground,.56*load,gold,.97*load)
   for(let side of sides){
    const ringAt=u=>at(.458*cos(u*D),.458*sin(u*D),.106*side)
    path(32,ringAt,.088,fire,.8*load)
    path(31,ringAt,.027,0xffde66,.78*load)
    for(let j=0;j<(low?6:9);j++){
     const b=frac(.91*clock+j/(low?6:9))*D
     const start=ringAt(b),heat=.64+.32*sin(clock*33+j*7)
     const end=add(start,0,.15*heat,0)
     const wisp=u=>mid(end,at(.48*cos(b)+(.15+.28*heat)*u,.48*sin(b)+.34*u*heat,.09*side+.04*sin(9*u+b)),u)
     path(5,wisp,.078,fire,.91*load,2)
    }
    const len=rear?(studio?1.05:2.94):1.72
    const wake=u=>at(len*u,-.456+.034*sin(17*u-29*clock)*u,.068*side+u*(.23*side-.76*lean))
    path(22,wake,.159,fire,.86*load,2)
    path(15,u=>wake(.7*u),.062,0xffd943,load,2)
    if(rear)for(let n=0;n<(low?5:9);n++){
     const u=frac(clock*2.23+n*.382),loc=wake(u)
     path(7,v=>add(loc,side*(.02*sin(v*7+clock*17)+.097*v),v*(.19+.34*sin(3*u)),(studio?-.31:.38)*v),.138,fire,(1-u)*load,2)
    }
   }
   for(let j=0;j<n;j++){
    const side=j%2?1:-1,r=frac((i+1)*.13+j*.618),u=frac(clock*(1.85+r*2)+j*.733+i*.28)
    const arc=h=>at(.12+h*(.57+r*(rear?1.67:.84)),-.454+h*(1-h)*(.47+1.49*frac(13*r))+.022*h,side*(.068+h*(.15+.93*r))-.52*lean*h)
    const spark=arc(u),o=(1-u*u)*load
    line(arc(max(0,u-.069)),spark,j%4?.024:.042,j%3?gold:fire,o)
    if(!(j%4))glint(spark,.087,0xffd661,o)
   }
  }
  if(!studio&&!quiet)for(let j=0;j<16;j++){
   const u=frac(t*1.98+j*.619),s=j%2?1:-1
   const q=add(joint(rig.root),s*(1.65+1.54*frac(.32*j)),-.95+1.68*frac(j*.13),-11+14*u)
   line(q,add(q,0,0,1.6+u*.71),.039,j%4?fire:gold,.58*pulse(u)*load)
  }
 }
 function moving(id,body,lean,fly,dash,land,armour,stride,age,slot){
  if(!rig)return
  if(id===11&&rig.bike?.chassis.visible)inferno(lean)
  const c=colors[id],alt=accents[id],p=joint(rig.torso,0,.21)
  if(armour>0&&id!==5&&id!==10&&(slot!==1||age>.68)){
   power=.52*cl(armour*4)*(slot===1?cl((age-.68)/.22):1);guardFX(id,p,frac(t*.58),c,alt,true);power=1
  }
  const cutting=slot===0||slot===3,q=cutting?pulse(age/(slot===3?1.19:.61)):0
  const sprint=studio?0:max(abs(lean),cl(dash*3),land)
  if(id===20){
   const voidOn=rig?.getVoid?.()
   if(!quiet){
    const col=voidOn?0x101322:gold,edge=voidOn?0xffb848:0xfff1a8
    for(let j=0;j<4;j++){
     const u=frac(t*2.1+j*.25),pos=joint(rig.torso,-.39+.26*j,1.25-.5*j,-.22)
     const qv=add(pos,0,sin(t*4+j)*.06,studio?-.32:1.05)
     if(voidOn)line(pos,add(pos,-lean*.15,-.2*u,studio?-.38:.95*u),.024,j%2?0x6e4cc2:edge,(1-u)*.48)
     else line(pos,qv,.032,j%2?col:edge,(1-u)*.52)
    }
   }
  }
  for(const [j,L] of rig.arms.entries()){
   const foot=joint(L.foot,0,-.113),hand=joint(L.center),s=L.s
   if(id===2&&!fly&&!studio){
    const u=max(0,s*cos(stride-.41))
    line(foot,add(foot,s*.07,-.13*u,.12+.39*u),.096,blue,u)
    glint(foot,.18,blue,u)
   }
   if(!studio&&sprint>.06&&!fly&&!(id===11&&dash)){
    const n=low?4:8
    for(let l=0;l<n;l++){
     const u=frac(t*2.7+l/n),b=add(foot,u*(s*.39-lean*.82),u*.27*sin(l*4),u*(dash?2.54:1.35))
     if(id===11)flame(b,.57,l,sprint*(1-u))
     else if([3,9,6].includes(id))shard(b,.148*(1-u),t*7+l,alt,sprint,.62)
     else if(id===4&&l===1)bolt(foot,b,.1,c,sprint,l,9)
     else line(b,add(b,-lean*.16,.04,.28),.049,l%3?c:alt,sprint*(1-u))
    }
   }
   const amount=max(q,sprint*.81)
   if(amount>.015&&!quiet){
    const trails=id===1?L.fingers.map(o=>joint(o.tip,0,-.09,.02)):id===17?L.claws.map(o=>joint(o.end)):id===4&&j===0?[joint(rig.hammer,0,.38)]:[hand]
    for(let m=0;m<trails.length;m++)stream(117+j*5+m,trails[m],s,studio?-.49:1.27,.078*amount,id===17?white:c,amount,.14)
   }else for(let m=0;m<4;m++)tails.delete(117+j*5+m)
  }
 }
 function beam(p,q,c,o,f,size,a=0){
  const end=mid(p,q,ease(f*3.4))
  line(p,end,size,c,o)
  for(let j of sides){
   path(27,h=>{
    const b=h*16-t*11+a,amp=pulse(h)*size*j
    return add(mid(p,end,h),amp*cos(b),amp*sin(b),0)
   },size*.17+.023,j>0?white:c,o,1)
  }
  for(let j=0;j<4;j++){
   const u=frac(f*2.2+j*.25)
   let off=v=>pol(mid(p,end,v),size*(.8+.67*v),a+j*1.57+t*6,.76,.6)
   line(off(max(0,u-.21)),off(u),.067,c,o*pulse(u))
  }
  glint(p,.54,c,o);glint(end,.58+size,c,o)
 }
 // Split a cast into anticipation, release and the point of arrival. Use a
 // predictable preview endpoint when the player is looking at the front.
 // Follow the casting hand during anticipation, then move the motif to the hit.
 // All strokes share the existing dynamic buffers and depth ordering.
 function signatureCast(id,i,key,p,ground,aim,hand,f,k,a,c,alt){
  if(quiet||k<.03)return
  const attack=i===0,guard=i===1,move=i===2,ult=i===3
  const u=ease((f-.13)*1.65),size=(ult?1.36:guard?.72:move?.89:1)*k
  const center=guard?p:move?ground:studio?add(p,0,-.18,-.66):mid(p,aim,u)
  const count=low?4:8
  for(const side of sides){
   const palm=hand(side>0?1:0),spin=side*a
   const root=guard?palm:move?add(ground,.44*side,.14):center
   const tip=pol(root,size,spin,.66,.42)
   switch(id){
    case 0: // Painted shield arcs converge on the star.
     arc(root,size,spin,side*2.23,.066,red,k,move?.25:.95)
     arc(root,size*.87,spin,side*2.23,.035,white,k,move?.25:.95)
     if(guard||ult)crest(root,.33*size,5,spin,white,k)
     break
    case 1: // Kinetic plates contract on block, expand on discharge.
     if(attack)break
     for(let j=0;j<count;j++){
      const b=side*(j+.5)*P/count,d=(guard?1-u:u)*.88+.37
      const v=pol(center,d,b,move?.24:.84,.33)
      tri(v,pol(center,d+.19*k,b-.16,.75),pol(center,d+.19*k,b+.16,.75),0x914bff,k*.68)
     }
     break
    case 2: { // Repulsor pulse rings perpendicular to thrust.
     const src=ult&&rig?joint(rig.torso,0,.37,.24):palm
     if(attack&&side<0)break
     for(let j=0;j<3;j++){
      const q=frac(f*1.8+j/3),v=move?add(root,0,-q*.4,q*1.36):guard?mid(src,p,q):mid(src,aim,q)
      arc(v,(.13+.27*q)*(ult?1.7:1),spin+j,4.7,.039,blue,pulse(q),move?.3:1)
     }
     break
    }
    case 3: // Gamma compression and ground debris.
     for(let j=0;j<count;j++){
      const q=frac(j*.31+f),v=add(guard?p:ground,side*(.48+q*size),guard?q*1.64:1.15*pulse(q)*size,j*.14-.6)
      shard(v,.16*pulse(q),spin+j,guard?green:0x778748,k,.63)
     }
     break
    case 4:
     bolt(add(root,side*.74,ult?2.8:.86,-.22),move?tip:root,.12,move?spectrum[side+3]:blue,k,side,8)
     break
    case 5:
     for(let j=0;j<3;j++)arc(root,size*(.61+.13*j),spin+j*2.09,1.68,.042,move?gold:0xff9534,k,.84,side*.36)
     break
    case 6:
     for(let j=0;j<5;j++)glint(pol(root,size,spin+j*D/5,.62,side*.65),.19*k,stones[j],k)
     break
    case 7:
     for(let j=0;j<count;j++){
      const b=side*(j+.5)*P/count
      tri(pol(root,size,b-.11),pol(root,size,b+.11),pol(root,size*(1.28+.2*sin(a+j)),b),j%2?fire:gold,.74*k)
     }
     break
    case 8:
     path(18,v=>pol(root,size*(1-v*.8),spin+side*v*D,.74,v*.63),.055,alt,k,2)
     glint(tip,.28*k,c,k)
     break
    case 9:
     for(let j=0;j<4;j++){
      const v=add(root,side*(.37+j*.23),.24*pulse(f-j*.07),j*.18)
      shard(v,.44*size,.2*side,0x9aabc2,k,.63)
      line(v,add(v,0,.44*size),.052,fire,k)
     }
     break
    case 11:
     for(let j=0;j<count;j++){
      const v=pol(root,size,spin+j*P/count,.5,.54)
      line(v,add(v,.14*sin(j+a),.49*size),.109,fire,k)
     }
     break
    case 12:
     arc(root,size,spin,2.58,.14,white,k)
     arc(root,size*.86,spin+.21,2.15,.035,blue,k)
     break
    case 13:
     path(15,v=>add(root,side*size*v,.72*size*sin(v*5+a),-.36*v),.124,night,k,2)
     path(15,v=>add(root,side*size*v,.72*size*sin(v*5+a)+.046,-.36*v),.033,red,k,2)
     break
    case 14:
     for(let j=0;j<3;j++){
      const strand=v=>add(root,side*v*size,.35*sin(a+j+v*6)*v,v*.65)
      path(13,strand,.14,night,k,2)
      glint(strand(1),.12*k,white,k)
     }
     break
    case 15:
     if(guard)for(let j=0;j<4;j++){
      const v=add(p,side*(.32+j*.13),1.07-j*.087)
      line(v,add(v,side*.105,.25*k),.035,gold,k)
     }
     else if(!ult)path(14,v=>add(mid(palm,aim,v),.079*side*sin(18*v),.36*pulse(v)*(1-u)),.038,white,k)
     break
    case 16:
     arc(root,size,spin,4.8,.051,c,k,.35,side*.84)
     shard(tip,.27*k,spin,0xb6d4ec,k,.46)
     break
    case 17:
     if(guard)break
     for(let j=-1;j<=1;j++){
      const v=add(root,side*(j*.117-.52),.65,-.07)
      line(v,add(v,side*1.04*u,-1.38*u,.15),.051*k,white,k)
     }
     break
    case 18:
     for(let j=0;j<3;j++)shard(pol(root,size,spin+j*.37,.91,.23),.34*k,spin+j*.37,gold,k,.23,0x113a31)
     break
    case 19:
     for(let j=0;j<3;j++){
      const b=side*P+j*P/3
      line(pol(root,size,b),pol(root,size,b+.83),.049,red,k)
     }
     break
    case 20: {
     const dark=['voidShift','voidHand','tendrils','shadowRift'].includes(key)
     const v=add(root,side*.38,.47)
     arc(v,size,spin,4.65,dark?.17:.065,dark?night:gold,k,.96,side*.32)
     if(dark)arc(v,size*1.07,spin,4.65,.035,0xa777ff,k,.96,side*.32)
     else glint(tip,.42*k,white,k)
     break
    }
   }
  }
 }
 function skill(s,x,y,strength){
  const {id,i,c,target}=s,f=cl(s.age/s.life),k=pulse(f),a=f*D
  const o=cl(f*12)*cl((1-f)*3.6)
  if(o<.008)return
  power=strength*o*(studio?.91:.93)
  const alt=accents[id],p=[x,y+1.16,0],ground=[x,studio?-1.37:.072,0]
  const aim=studio?add(p,1.08*cos(.67+a*.41),-.37+.8*sin(a*.76),.84):[target.x,target.y,target.z+.13]
  const centre=studio?add(p,0,.055,-.61):aim
  const altCentre=studio?add(p,0,-.15,.91):aim
  const hand=(j)=>rig?.arms?joint(rig.arms[j].center):add(p,j?-.73:.73,.1,0)
  const h=hand([4,11,13,16].includes(id)?0:1),ult=i===3
  const zoom=studio?1:min(2.19,1+abs(aim[2])*.067)
  if(id!==10)signatureCast(id,i,s.key,p,ground,aim,hand,f,k,a,c,alt)
  // Illusions use split trajectories. Each additional blade comes from a double.
  if(id===18){
   const jade=0x29fa78,sun=0xffe38a
   for(const j of sides){
    const palm=hand(j===1?1:0)
    glint(palm,.26+.24*k,jade,.98,a*j)
    if(i===0){
     for(let m=0;m<=Number(studio||rig?.charges>(j===1?1:0));m++){
      const source=m?add(p,j*1.07,.29,-.24):palm
      const u=cl((f-.13*m)*1.24),dst=studio?add(p,j*(m?.45:1.3),m?-1.05:-.46,1.18):add(aim,.32*j,m?.35:0)
      const at=v=>add(mid(source,dst,v),j*.31*pulse(v),(.47+.68*m)*pulse(v),0)
      path(22,h=>at(u*ease(h)),.115,jade,.96,1)
      path(19,h=>add(at(u*h),.056*j,.08*pulse(h)),.027,sun,.93,1)
      let tip=at(u),angle=Math.atan2(tip[1]-at(u-.03)[1],tip[0]-at(u-.03)[0])
      shard(tip,.34,angle,0xb6ffdd,1,.2,0x148553)
      line(pol(tip,.11,angle+2),pol(tip,.11,angle-2),.052,sun)
      if(u>.67)burst(dst,.71,(u-.67)*3,jade,.8,13)
     }
    }else if(i===1){
     for(let b=0;b<7;b++){
      const v=frac(f+b*.184),cx=j*(.47+.68*ease(f*2.4)+.29*sin(b*5))
      const at=h=>add(p,cx+j*(.13*sin(h*5+v*6)+.09*sin(h*9-v*8)),(h-.5)*(2.73+sin(b)*.6),-.26+.16*sin(b))
      path(26,at,b%3?.039:.08,b%4?jade:sun,.82,1)
      if(b%2)shard(at(v),.09,v+j*2,jade,.9)
      if(b<3)path(16,h=>add(mid(palm,at(v),h),0,.21*pulse(h)*j,.1),.043,sun,.8,1)
     }
    }else if(i===2){
     const old=studio?j*1.03:(j<0?s.x:x),end=add(p,old-x,0,-.16)
     for(let b=0;b<5;b++){
      const at=v=>add(end,j*((v-.5)*.69+.32*pulse(v)*sin(t*7+b)),(v-.5)*3.45,.031*b)
      path(23,at,b===0?.16:.041,b===1?sun:jade,.9,1)
      const v=frac(b*.317+f)
      shard(at(v),.055+.098*pulse(v),a+b,jade,.95)
     }
     for(let b=0;b<8;b++){
      const u=frac(f+b*.259),v=add(end,j*(.23+.95*u),1.92*(frac(b*.381)-.5),.47)
      line(v,add(v,j*.67,.06,.04),.047,b%3?jade:sun,.93*pulse(u))
     }
    }else{
     // Woven time branches. The two bunches follow the hands while the roots stay planted.
     for(let b=0;b<(low?13:20);b++){
      const r=frac(b*.618),q=frac(b*.713),h=b%3?1:-1,span=j*(.22+r*2.03)
      const at=v=>{
       const arc=v*v*(3-2*v),swirl=t*2+b*.81+v*6
       return add(palm,(p[0]+span-palm[0])*arc+j*(.29*sin(v*6+r*4)+.08*cos(swirl*2))*pulse(v),
         h*(1.83+1.33*q)*v+.13*sin(swirl)*pulse(v),-.98*ease(v)-.39*r*v)
      }
      const tip=ease(f*2.75)
      path(32,v=>at(v*tip),b%4?.04:.091,b%5?jade:sun,b%4?.75:.93,1)
      const node=at(frac(f*1.66+q)*tip)
      if(b%3===0)glint(node,.17,sun,.98,t*.5+b)
      if(b%4===0){
       let fork=at(.36*tip)
       path(15,v=>add(fork,j*(v*.76+v*v*.48),h*(.48*v+.32*pulse(v)),0),.056,jade,.86,2)
      }
     }
     if(!studio)for(let b=0;b<4;b++)path(32,v=>add(mid(palm,aim,v),j*pulse(v)*(1+b*.3),sin(v*7+t+b)*pulse(v),0),.09,jade,.87,1)
    }
   }
   return
  }
  if(id===19){
   const ruby=0xff1028,steel=0x9eafc5
   const focus=studio?add(p,0,-.72,1.12):aim
   if(i===0){
    for(let j of sides){
     const drone=rig?.drones?.[j===1?1:0]
     const origin=drone?.visible?joint(drone):hand(j===1?1:0),to=studio?add(focus,.72*j*(1-2*f),-.14,.03):add(aim,.26*j)
     const relay=add(mid(origin,to,.48),j*.67,.58*k,-.18)
     line(origin,relay,.078*k,ruby,1)
     shard(relay,.19*k,a*j,steel,1,.62,0x180719)
     glint(relay,.3*k,ruby,1)
     beam(relay,to,ruby,1,f,.1+.06*k,a*j)
     if(f>.2)burst(to,.87,frac((f-.2)*2.6),red,.92,21,.16)
    }
   }else if(i===1){
    guardFX(id,p,f,c,alt)
    for(let b=0;b<18;b++){
     const j=b%2?1:-1,v=frac(b*.317),u=cl((f-v*.32)*1.71)
     const dest=add(p,j*(.19+.18*v),.58-v*1.39,.23)
     const tip=add(dest,j*(1-u)*(1.27+.25*sin(b)),(1-u)*sin(b*7+f*4),(1-u)*cos(b*7))
     shard(tip,.13+v*.07,j*(.88+u*2.96),steel,1,.44,0x171827)
     line(add(tip,j*.24,.13),tip,.064,ruby,.93*pulse(u))
     if(u>.5&&b%3===0)burst(dest,.43,2*u-1,red,1,12,.22)
    }
   }else if(i===2){
    for(let j of sides){
     const sole=rig?joint(rig.arms[j===1?1:0].foot):add(p,.28*j,-1)
     for(let b=0;b<11;b++){
      let u=frac(b*.618+f*1.87),end=add(sole,j*(.24+u*(.36+.57*sin(b))),-u*1.95,studio?-.18:1.7*u)
      line(end,add(end,-j*.21,.43,.06),.034+b%3*.018,b%4?ruby:white,pulse(u))
     }
     glint(sole,.5,ruby,.91)
    }
   }else{
    // Drones lock independently before their beams are combined by a descending lance.
    for(let b=0;b<3;b++){
     const drone=rig?.drones?.[b]
     if(!studio&&!drone?.visible)continue
     const src=drone?joint(drone):add(p,(b-1)*1.3,1)
     const u=cl((f-b*.063)*2.2)
     glint(src,.36,ruby,.98)
     if(u>.01)beam(src,focus,ruby,.94,u,.061+.073*k,b)
    }
    for(let j of sides){
     const palm=hand(j===1?1:0)
     glint(palm,.39,ruby,1)
     beam(palm,focus,ruby,1,f,.122,a*j)
     for(let b=0;b<8;b++){
      const v=frac(b*.3819+f*2.26),q=add(focus,j*(.41+frac(b*.64)*1.72),3.6,-.66)
      line(mid(q,focus,v),mid(q,focus,min(1,v+.18)),.066,ruby,.96*pulse(v))
     }
    }
    if(f>.32){
     const u=(f-.32)/.68,top=add(focus,0,6,-2.25)
     if(!studio)beam(top,focus,ruby,.92,u,.42*zoom)
     glint(focus,1.14*zoom,ruby,1.17)
     burst(focus,1.58*zoom,u,ruby,1,56,.88)
     for(let b=0;b<7;b++)shard(pol(focus,1.34*ease(u),b*2.4),.11,b*4,steel,1-u)
    }
   }
   return
  }
  if(id===20){
   const sun=0xffd24a,flare=0xffe99c,abyss=0x05060b,amber=0xffa82c
   const isVoidFx=s.key==='voidHand'||s.key==='tendrils'||s.key==='shadowRift'||s.key==='voidShift'||(studio&&rig?.getVoid?.()&&s.key!=='solarDawn')
   const rPalm=hand(0),lPalm=hand(1)
   const dst=studio?add(rPalm,-1.18,.12+.18*sin(a*.5),-.28):aim
   if(isVoidFx){
    glint(rPalm,.24*zoom,amber,.55,a)
    loop(add(rPalm,0,0,studio?-.15:0),.32+.16*k,.032,0x8a6bff,.72)
    if(i===0||i===1){
     for(let n=0;n<6;n++){
      const spread=(n-2.5)*.15,ang=a+n*1.05
      const bend=u=>add(mid(rPalm,dst,u),spread*(1+1.5*pulse(u)),pulse(u)*(.28*cos(ang)),-.18*u)
      const tip=cl(f*2.2-n*.04)
      path(20,v=>bend(v*tip),.075,0x04050a,.92,2)
      path(20,v=>add(bend(v*tip),0,.012,0),.020,n%2?amber:0x8a72cc,.85,2)
     }
     if(!studio)burst(dst,1.15*zoom,cl(f*1.8),amber,.8,low?10:16,.3)
    }else if(i===2){
     for(let b=0;b<4;b++){
      const ang=b*P/2+a*.6
      arc(add(p,0,0,studio?-.55:0),1.1+.5*b,ang,2.4,.10,abyss,.86,.65,.45,1)
      arc(add(p,0,0,studio?-.55:0),1.1+.5*b,ang+.15,2.1,.032,amber,.82,.65,.45,1)
     }
    }else{
     const bg=studio?add(p,0,.05,-.65):p
     for(let j=0;j<8;j++){
      const b=j*D/8+a*.35,pos=pol(bg,1.3*ease(f)*zoom,b,.8,.5)
      line(bg,pos,.045,amber,pulse(f))
     }
     loop(bg,1.35*zoom*ease(f),.095,amber,.82)
    }
   }else{
    const bg=studio?add(p,0,.05,-.65):aim
    if(i===0){
     for(const origin of [rPalm,lPalm]){
      const to=studio?add(origin,origin[0]<0?-.9:.9,.16,.12):aim
      path(18,u=>mid(origin,to,ease(u*1.8)),.11+.035*k,sun,.9,1)
      path(18,u=>mid(origin,to,ease(u*1.8)),.038,flare,.95,1)
     }
     if(!studio){
      glint(aim,.75*zoom,flare,.78)
      burst(aim,1.3*zoom,cl((f-.2)/.8),sun,.9,low?12:20,.32)
     }
    }else if(i===1){
     guardFX(id,p,f,sun,flare)
     for(let j=0;j<3;j++)arc(add(p,0,.15,studio?-.45:0),1.05+.18*j,a*(j%2?-1:1),D*.85,.04,j%2?flare:sun,.78,.35+.2*j,.5,0)
    }else if(i===2){
     for(let j=0;j<3;j++){
      const rad=.65+.4*j,zOff=studio?-.45-.25*j:-.4-.9*j
      loop(add(p,0,0,zOff),rad*ease(f*2),.06-j*.012,j%2?flare:sun,pulse(f))
     }
    }else{
     for(let j=0;j<10;j++){
      const ang=j*D/10+a*.25,pos=pol(bg,1.65*ease(f)*zoom,ang,.85,.4)
      line(bg,pos,.055,sun,pulse(f))
     }
     if(!studio)burst(aim,1.75*zoom,cl((f-.15)/.85),sun,.92,low?16:26,.4)
    }
   }
   return
  }
  // Release accents follow the wielding joint. Ground effects stay below the view of the next lane.
  if(rig&&i!==2){
   let drive=pulse(cl(f*2.4)),count=low?5:9
   for(let j of sides){
    const src=hand(j>0?1:0)
    if([3,9,14,17].includes(id)){
     for(let n=0;n<count;n++){
      const u=frac(n*.71),a=add(ground,j*(.23+.88*f+u*.55),.06+drive*u*.35,.29-u)
      if(id===14)path(10,v=>add(mid(src,a,v),j*.27*sin(P*v),.21*sin(v*5)),.068,c,drive,1)
      else shard(a,(.09+.19*u)*drive,u*9+f*3,id===9?fire:c,drive,.38)
     }
    }else if(id===11)flame(src,.63*drive+.01,j,drive)
    else if(id===12)blade(src,.33+f*.49,j*8*f,P*1.34,white,drive,.4)
    else if(id===4||id===8)bolt(src,add(src,j*.61,.6+drive,.29),.078,c,drive,j,9)
    else if(id===13||id===7||id===16){
     for(let n=0;n<5;n++)shard(add(src,j*(.13*n+.64*f),.19*sin(n*4+f*4),-.15*n),.136*drive,n+f*7,n%2?alt:c,drive,.37)
    }else if(id===15){
     for(let n=-1;n<=1;n++)path(12,u=>add(mid(src,aim,u),n*.098*pulse(u),-.33*pulse(u)*(1-drive)),.018,white,drive,1)
    }else if(id===5||id===10){
     for(let n=0;n<count;n++){
      const angle=n*D/count+a
      line(pol(src,.51,angle),pol(src,.54+.22*drive,angle+.19),.046,c,drive)
     }
    }else if(id===0&&j>0&&rig.disc){
     const shield=joint(rig.disc,0,0,.156)
     for(let n=0;n<5;n++)glint(pol(shield,.438,n*D/5+a),.157,white,drive)
    }
   }
  }
  if(i===0){
   const strike=cl((f-.26)/.73)
   if(strike>0)burst(aim,zoom*1.14,strike,c,.94,low?11:21,.51)
   if(id===0||id===4){
    const v=u=>{
     if(studio){
      u=cl(u-dt/1.91)
      const mount=id===4?rig?.hammer:rig?.disc
      const base=mount?joint(mount):h
      const fall=pulse((u-.08)/.86)
      return add(base,(id===4?-.43:.43)*fall,(id===4?-.48:.34)*fall,.87*fall)
     }
     return add(mid([s.x,s.y,0],aim,sin(P*u)),1.46*sin(D*u),.85*sin(P*u),0)
    }
    for(let j=-1;j<=1;j++)path(23,u=>add(v(max(0,f-u*.31)),0,.09*j),j?.059:.112,id===0?[red,white,blue][j+1]:c,1,2)
    const q=v(f)
    glint(q,.45,white)
    if(id===4)for(let j of sides)bolt(q,add(q,j*.79,1.12,-.42),.175,c,.92,j)
    else{loop(q,.46,.043,red,.88);arc(q,.54,11*a,4.2,.051,white,.93)}
   }
   if(id===1){
    // One low backhand. A compressed wave follows the leading edge.
    const u=ease(cl(f*1.63))
    for(let n=0;n<4;n++){
     const tip=v=>add(altCentre,zoom*(v*2.7-1.35),zoom*(.48*sin(P*v)-.39+n*.115),.32*sin(P*v))
     path(18,v=>tip(u*v),.075*k,c,.96,2)
     glint(tip(u),.21*k,alt,.9)
    }
    for(let n=0;n<3;n++)arc(altCentre,(.36+n*.22+u*.65)*zoom,-.34,a*.53,.04,c,k,.45)
   }
   if(id===17){
    for(const b of sides){
     const u=cl((f-(b>0?.19:0))*1.46)
     slash(altCentre,1.56*zoom,b*.76,u,b===1?c:alt)
     const v=hand(b>0?1:0);glint(v,.39,c,k)
     if(id===17&&rig?.arms)for(let claw of rig.arms[b>0?1:0].claws){
      const tip=joint(claw.end);arc(add(tip,-b*.52,.17),.58,a*b,.89*b,.095,white,k)
     }
    }
   }
   if(id===2||id===10||id===5){
    beam(h,aim,c,1,f,id===5?.145:.21)
    if(id===5){
     glyph(h,.56,a,0xffaa2e,.98);glyph(mid(h,aim,.42),.44*zoom,-a*1.3,c,.84);glyph(aim,.62*zoom,a*1.1,alt,.94)
     bolt(h,aim,.16,0xffc354,.85,3,12)
    }
    else if(id===10){for(let j=0;j<4;j++)cell(mid(h,aim,frac(f*2+.25*j)),.35,a+j,c,.78,.05)}
    else{
     glint(h,.78,white);burst(aim,zoom*1.44,strike,blue,1,24,.44)
     for(let j of sides)line(add(h,.11*j),add(mid(h,aim,ease(f*3.4)),.14*j),.074,white,k)
     for(let j=0;j<3;j++)loop(mid(h,aim,frac(f*2.2+j/3)),.28+.18*k,.04,blue,.85)
    }
   }
   if(id===3||id===9){
    for(let j=0;j<3;j++){
     const u=cl(f*1.5-j*.16),v=mid(h,aim,ease(u*1.77))
     if(id===3)for(let j of sides){
      const b=add(v,j*(.27+u*.54),.47-u*.64)
      shard(b,.43,j*1.3,c,pulse(u),.64,0x323736);bolt(h,b,.13,0xa4ff38,pulse(u),j,7)
     }
     else for(let b of sides){
      const e=add(v,b*u*.73*zoom,-.18+j*.22)
      shard(e,.42,b*.68,0x9da3a9,pulse(u),.56)
      line(e,add(e,b*.61,-.57),.093,fire,pulse(u))
     }
    }
    quake(ground,1.57*ease(f),f,c,.98);glint(h,.43,alt)
   }
   if(id===6){
    const v=mid(h,aim,ease(f*2.28))
    for(let j=0;j<5;j++){
     const q=pol(v,(.45+.28*k)*zoom,a+j*D/5,.72,.57)
     shard(q,.24,a+j,c,1);bolt(q,v,.099,c,.84,j,7)
    }
    for(let j=0;j<5;j++)bolt(h,pol(v,.57*zoom,j*2.4+a),.14,c,.87,j,11)
   }
   if(id===7){
    const v=mid(h,aim,ease(f*1.79))
    shard(v,.77*zoom,P*.28,gold,1,.24,fire)
    beam(h,v,alt,.89,f,.15);glint(v,1.21,gold)
    for(let j=0;j<8;j++)shard(pol(v,.46+k*.36,a+j*P/4),.22,a+j*P/4,alt,k)
   }
   if(id===8){
    const q=mid(h,aim,ease(f*2));crest(q,.62*zoom,6,-a,c,.96)
    for(let j of sides)bolt(add(aim,j*1.76,4.5,-1),q,.26,alt,1,j)
   }
   if(id===11){
    const end=mid(h,aim,ease(2*f))
    const at=u=>add(mid(h,end,u),pulse(u)*.59*sin(8*u+a),pulse(u)*.78*cos(8*u+a),0)
    path(32,at,.127,fire,.92)
    for(let j=0;j<21;j++){
     const v=at(j/20)
     loop(v,.091+.031*j/20,.042,j%2?gold:white,.87,j%2?.38:.89)
     if(j%3===0)flame(v,.39+.19*k,j,.91)
    }
   }
   if(id===12)for(let j=0;j<5;j++){
    const v=u=>pol(mid(h,aim,u),1.36*zoom*pulse(u),j*D/5+3*u,.78,.62)
    const u=cl(1.39*f-j*.071),q=v(u)
    path(18,m=>v(max(0,u-.27*m)),.061,blue,.98,2)
    blade(q,.26*zoom,-a*2+j,4.22,white,.96,.34)
   }
   if(id===13){
    for(let j of sides)blade(add(altCentre,0,j*.123),1.45*zoom,-a*1.12+j*.14,2.85,j>0?red:night,1,.24)
    slash(altCentre,1.94*zoom,.68,f,c,1)
   }
   if(id===14){
    for(let j=0;j<6;j++){
     const at=u=>pol(mid(h,aim,u),pulse(u)*(.54+j*.131),a+j*2.4+5*u)
     let v=cl(f*2.74-j*.12)
     path(27,q=>at(v*q),.183,0x200c43,1,2)
     path(27,q=>add(at(v*q),0,.048,0),.041,j%2?alt:blue,1,2)
     shard(at(v),.29,a+j,white,.75)
    }
   }
   if(id===15){web(aim,1.36*zoom*ease(f*2),.13,1);for(let j of sides)path(26,u=>add(mid(h,aim,u),.024*j*sin(47*u),.024*j*cos(47*u)),.046,white,.91)}
   if(id===16)for(let j=0;j<8;j++){
    const d=j*2.399+t*1.72,q=cl(f*1.61-.064*j)
    const at=u=>pol(mid(p,aim,u),1.36*(1-u),d+u*2.63,.87,.54)
    path(16,u=>at(max(0,q-.32*u)),.083,alt,1,2)
    shard(at(q),.23+.21*q,d+2.63*q,c,1,.27,0x4a5075)
   }
  }
  if(i===1){
   if(id===5){glyph(add(p,0,0,-.54),1.52,a,c,.97);for(const j of [0,1])glyph(hand(j),.47,-a,alt,.93)}
   else if(id===10){
    seal(add(p,0,0,-.47),1.38,-a,24,green,1)
    for(const j of [0,1]){glyph(hand(j),.48,a,green,1);bolt(hand(j),pol(p,1.38,a+j*P),.13,green,.76,j)}
   }
   else if(id!==15)guardFX(id,p,f,c,alt)
   if(id===15){
    const v=rig?joint(rig.head):add(p,0,.91)
    for(let j=0;j<14;j++){let b=.09+j*P/13
     path(7,u=>pol(v,.32+u*(.36+.18*sin(t*15)),b+.073*sin(u*19)),.052,j%2?c:white,.95,1)}
   }
  }
  if(i===2){
   if([2,3,4,7,10,12,13,15,16].includes(id)){
    const q=cl(f*1.62)
    for(const j of sides){
     const b=add(p,j*.56,.17)
     if(id===2)line(b,add(b,.26*j,-1.42,1.05),.119,blue,k)
     if(id===13||id===7||id===12)for(let n=0;n<5;n++){
      let at=add(b,j*(.54+n*.145),.58-n*.21,-.36)
      shard(at,id===12?.176:.43,j*.68+a*.08,c,k,.23,id===13?night:alt)
     }
     if(id===16)shard(b,.18,a,c,k)
     if(id===15)line(h,add(p,1.63,3,-1.3),.047,white,k)
    }
    if(q<1){
     if(id===10)seal(ground,.42+1.34*ease(q),a*.3,18,c,1-q,0,1)
     if(id===3)quake(ground,2.21*ease(q),q,c,1-q)
     if(id===4||id===10)for(let j=0;j<14;j++){
      const g=pol(ground,1.28,j*D/14,0,1)
      line(g,add(g,0,q*(.44+1.15*frac(j*.69))),.044,j%3?c:alt,pulse(q))
     }
    }
   }else if([5,6,8].includes(id)){
    for(let j=0;j<2;j++){
     const q=add(p,0,0,studio?-.47-j*.41:-1.07-j*3.7),r=1.26+.38*k
     const tone=id===6?(j?0x46ff99:blue):j?alt:c
     if(id===5)seal(q,r,a*(j?1:-1),24,tone,.98)
     else for(const s of sides){
      const at=u=>add(q,s*(.91+.24*sin(8*u+a)+.08*sin(u*47)),1.88-3.76*u)
      path(39,at,.147,tone,.91,1)
      for(let m=0;m<7;m++){const v=at(frac(f+m/7));shard(v,.27,j+a,tone,k)}
     }
     if(id===5)for(let z=0;z<44;z++){
      let b=z*2.4+a*1.6,v=pol(q,r,b),tan=pol(v,.12+.54*frac(z*.72),b+1.45)
      line(v,tan,.044,z%3?gold:fire,.92)
      if(z%4===0)glint(tan,.12,gold,.75)
     }

     if(id===8)crest(add(q,.97,.93),.41,7,-a*.37,c,.64)
    }
   }else if(id===11){
    // Ignition flashes only. The wheel trails outlast the initial cast.
    for(let j of sides){
     const q=rig?.bike?.chassis.visible?joint(rig.bike.chassis,j*.27,-.31,-1.17):add(ground,j*.23,.28,.52)
     const end=add(q,j*.12,.087,studio?-.61:.83)
     line(q,end,.17,fire,(1-f)*.97)
     glint(q,.34,gold,1-f)
    }
   }else for(const j of sides){
    const v=add(p,j*.65,0,0),hue=j>0?c:alt
    for(let l=0;l<4;l++){
     const q=u=>add(v,j*(.32+u*.6),l*.19-.52+.47*sin(P*u),u*(studio?-.91:2.64))
     path(15,q,.078,hue,.86,2)
     if(id===9||id===0)shard(q(frac(f*2+l*.25)),.26,-j*1.1,c,.87)
    }
    if(id===1)arc(add(ground,0,.12),1.4*k,j*a,2.72,.084,c,k,.31,j*.19)
    if(id===17)slash(add(p,j*.72,-.21,.63),1.01,-j*.94,f,hue)
    if(id===14)blade(v,.91,j*a,3.91,c,.99)
    if(id===9)burst(add(ground,j*.75,0,.32),1.18,f,alt,1,22,.65)
    if(id===0)crest(add(v,j*.41,.15),.36,5,P/2,white,.91)
   }
  }
  if(ult){
   const release=cl((f-.12)*2.93),after=cl((f-.34)*1.56),front=mid(p,aim,ease(release))
   const impact=studio?add(p,0,0,-.34):aim
   const size=zoom*(.86+.19*k),bloom=cl(f*6)
   const point=studio?altCentre:front
   const v=add(p,0,.38,-.32)
   // A brief inward pulse resolves into each hero's own silhouette.
   if(f<.26)for(let j=0;j<14;j++){
    const b=j*2.4+a*.56,u=cl(f/.26),d=1.81-u*1.21
    line(pol(p,d,b),pol(p,d+.28*(1-u),b),.05,j%3?c:alt,pulse(u))
   }
   if(after>0&&id!==10)burst(impact,2.18*zoom,after,alt,.83,low?15:36,.86)
   if(id===0){
    const r=size*(.54+1.2*ease(f*2))
    for(let j=0;j<4;j++)loop(impact,r*(1-j*.108),.096*size,[red,white,red,blue][j],.95)
    crest(impact,r*.68,5,P*.5,white,.98,.42)
    for(let j=0;j<8;j++){
     const ang=j*P/4+a*.32,pos=pol(impact,r*1.12,ang)
     crest(pos,.15*size,5,a,j%2?white:blue,.96)
     line(impact,pos,.042,j%2?blue:red,pulse(f)*.78)
    }
   }
   if(id===1){
    // A faceted panther emerges behind the player, then tears into two crossing sweeps.
    const center=add(impact,0,.47*size,-.36),w=size*(.54+.63*ease(release))
    for(let dir of sides){
     const at=(x,y,z=0)=>add(center,dir*x*w,y*w,z*w)
     const face=[[0,.71],[.57,.62],[1.06,1.16],[1.01,.33],[1.22,.035],[.81,-.51],[.28,-.92],[0,-.9]]
     for(let l=0;l<face.length-1;l++){
      let A=at(...face[l]),B=at(...face[l+1])
      tri(at(.44,.02),A,B,l%2?0x291552:0x100c2a,.79*k)
      line(A,B,.048,c,k)
     }
     for(let j=0;j<3;j++){
      const A=at(.82,.31-.137*j),B=at(1.39+j*.08,.49-.21*j)
      tri(A,B,at(.88,.11-.13*j),0x732799,.69*k)
      line(A,B,.041,alt,k)
     }
     tri(at(.29,.12),at(.865,.33),at(.65,.066),0xffffff,k)
     line(at(.28,.12),at(.97,.36),.172,c,1.2*k)
     glint(at(.64,.181),.31,white,k)
     tri(at(.52,-.37),at(.71,-.3),at(.47,-.824),0xbd96ff,.9*k)
     const u=cl((f-(dir>0?.27:.12))*1.62)
     slash(add(altCentre,.44*dir,-.26),1.47*size,dir*.84,u,dir===1?c:alt,3)
    }
   }
   if(id===2){
    const reactor=rig?joint(rig.torso,0,.474,.339):v
    const dest=studio?add(reactor,1.22,-.93,1.67):aim
    const tip=mid(reactor,dest,ease(release*3.4))
    for(let j=0;j<3;j++){
     const b=P*.5+j*D/3
     line(pol(reactor,.19,b),pol(reactor,.19,b+D/3),.066,white,1)
     for(let l=0;l<6;l++){
      const u=frac(f*3+l/6),loc=v=>pol(mid(reactor,tip,v),(.14+v*.6)*pulse(v),b+.53*v)
      line(loc(u),loc(max(0,u-.21)),.076,blue,pulse(u))
     }
    }
    for(let side of sides){
     const root=joint(rig.torso,side*.3,.538,.31)
     line(root,reactor,.068,blue,1-release)
     path(19,u=>add(mid(reactor,tip,u),side*.16*pulse(u),-.14*pulse(u),0),.134,white,.78,1)
    }
    glint(reactor,1.22,blue,1)
    beam(reactor,dest,blue,.95,release,studio?.37:.54)
    for(let j=0;j<4;j++){const u=frac(release*2+j*.25);loop(mid(reactor,dest,u),.26+.28*u,.045,white,pulse(u))}
    for(let j of sides)beam(hand(j>0?0:1),dest,alt,.82,release,.11)
    burst(tip,size*1.2,frac(f*2.6),gold,.96,28,.68)
   }
   if(id===3||id===9){
    const place=studio?ground:add(ground,0,0,-1.13-6*release)
    quake(place,(studio?2.15:3.9)*bloom,f,c,.98)
    loop(place,(studio?1.9:3.4)*ease(f),.11,id===3?0x76ff4a:fire,.9)
    for(let j=0;j<16;j++){
     let b=j*D/16,r=(studio?1.58:2.55)*(.55+.47*release),q=pol(place,r,b,0,1)
     const u=cl(f*1.54-(j%4)*.091),height=pulse(u)*(id===3?1.12:1.42)
     let e=add(q,.34*cos(b),height*(1.22+.94*frac(.32*j)),.28*sin(b))
     if(u>0&&u<1){
      tri(q,add(q,.30,0,.18),e,id===3?0x58663e:0x763b25,.88)
      tri(q,add(q,-.29,0,.18),e,0x251728,.94)
      line(q,e,.082,j%2?c:alt,.99)
      if(id===9)flame(e,.46,j,.88)
      else shard(add(e,0,.18),.19,b+3*a,0x93bf55,.98,.64)
     }
    }
    for(let j of sides)path(20,u=>add(ground,j*(.65+.18*sin(65*u)),.06,-(studio?2:16)*release*u),.14,c,1)
   }
   if(id===4||id===8){
    const n=id===4?6:9
    if(id===4)for(let s=0;s<3;s++)arc(add(p,0,studio?1.9:3.1,-.3),size*(.7+.25*s),a*(s%2?-1.4:1.2),D*.75,.055,spectrum[(s*2)%7],pulse(f)*.88,.45,.35,1)
    for(let j=0;j<n;j++){
     const b=D*j/n+a*.067,q=pol(impact,size*1.39,b,1,.3),u=cl(f*1.63-.071*(j%5))
     if(id===4){
      if(u>0&&u<1)bolt(add(q,.59*sin(j),studio?2.67:6.43,0),q,.31,c,pulse(u),j)
      if(j===0)bolt(h,add(h,.35,4,-.36),.30,white,k,8)
     }else{
      const star=add(q,(1-ease(u*1.5))*1.84,(1-ease(u*1.5))*3.72,0)
      crest(star,size*.218,5,a+j,alt,pulse(u))
      line(star,add(star,.54,1.24,-.44),.149,c,pulse(u))
      if(j>0)line(q,pol(impact,size*1.37,b-2*D/n,1,.3),.047,c,k)
     }
     glint(q,.56*size,white,pulse(u))
    }
   }
   if(id===5){
    // Shattering 3D kaleidoscopic Mirror Dimension: dual concentric bevelled glass prism rings + sacred mandalas!
    const tilt=pulse(f)*.68,spinB=-a*.22
    glyph(impact,1.42*size,-a,0xffa832,.96)
    loop(impact,size*(.68+1.18*release),.065,0x7ce2ff,.84)
    for(let ring=0;ring<2;ring++){
     const count=ring?10:12,rad=size*(ring?.88:1.48)*(.65+.55*ease(f*1.75))
     const ang0=(ring?spinB:a*.18)
     for(let j=0;j<count;j++){
      const b=D*j/count+ang0,flip=j%2?1:-1
      const cPos=pol(impact,rad,b,1,.32)
      const pw=(ring?.34:.48)*size,ph=(ring?.44:.62)*size
      const twist=b+a*.32*flip+tilt*flip
      const zWarp=.52*sin(a*1.4+j*1.1)*(ring?-.8:1)
      const A=add(pol(cPos,pw,twist),0,0,zWarp)
      const B=add(pol(cPos,ph,twist+1.12),0,0,-zWarp*.6)
      const C=add(pol(cPos,pw,twist+2.74),0,0,zWarp*.45)
      const E=add(pol(cPos,ph,twist+4.32),0,0,-zWarp*.75)
      const glass=ring?(j%2?0x68d8ff:0xb288ff):(j%2?0x3b86e6:0x6e2494)
      tri(A,B,C,glass,.58);tri(A,C,E,0x241046,.68)
      line(A,B,.042,white,.92);line(B,C,.038,gold,.96);line(C,E,.036,0x92f0ff,.88);line(E,A,.042,gold,.92)
      if(j%3===0)shard(pol(cPos,pw*.55,twist+a),.13*size,twist,0xd2f5ff,.9,.25,gold)
     }
    }
    for(let j of [0,1]){
     const palm=hand(j)
     glyph(palm,.58,a*(j?1:-1),0xffb236,.98)
     bolt(palm,pol(impact,1.25*size,j*P+a*.25),.085,0xffb844,.82,j,10)
    }
   }
   if(id===6){
    for(let j=0;j<5;j++){
     const b=P*.5+(j-2)*.63+a*.11,q=pol(add(p,0,-.31),1.47,b,.88,.23)
     shard(q,.271,b+a,stones[j],1,.67)
     const g=studio?h:impact
     const track=u=>add(mid(q,g,u),.27*sin(b+u*9+a)*pulse(u),.17*cos(b+u*6)*pulse(u))
     path(34,track,.121,stones[j],1,1)
     const v=frac(f*2+.24*j)
     glint(track(v),.36,stones[j],pulse(v))
     const origin=studio?joint(rig.arms[1].stones[j]):impact
     for(let z=0;z<3;z++){
      const theta=b+.23*z,diameter=size*(.51+.55*release+.22*z)
      const pos=pol(impact,diameter,theta,.88,.23)
      const corner=pol(impact,diameter+.33,theta+.08,.88,.21)
      tri(pos,corner,pol(impact,diameter*.71,theta+.22),stones[j],.38*k)
      line(pos,corner,.054,stones[j],k)
      if(z===1)bolt(origin,pos,.097,stones[j],k,j,9)
     }
     glint(q,.62,stones[j])
    }
    loop(impact,size*(.48+1.12*release),.075,white,.85)
   }
   if(id===7){
    let r=size*(.35+1.02*ease(f*2.1))
    for(let j=0;j<36;j++){
     const b=j*D/36+a*.13,q=pol(impact,r,b),e=pol(impact,r,b+D/36)
     tri(impact,q,e,0x100819,.96)
     line(q,e,.18,gold,1.31)
     shard(pol(impact,r*1.21,b),(.16+.39*frac(7.63*j))*r,b,alt,.94,.22,fire)
    }
    arc(impact,r*1.089,a*2,3.52,.084,fire,1)
    glint(pol(impact,r,a),1.16,white)
   }
   if(id===10){
    for(let j of sides){
     const base=studio?[j*1.34,-1.41,-.52]:[j*2,.08,-.85]
     const u=cl(f*1.89),q=add(base,0,2.48*ease(u),0)
     seal(base,.84,a*j,18,green,.94,.03,1)
     seal(q,.76,-a*j,15,green,.91,.06,1)
     for(let l=0;l<6;l++){
      const b=D*l/6+a*.54,v=pol(base,.71,b,.03,1)
      line(v,pol(q,.71,b,.03,1),.062,green,1-u*.74)
      cell(add(v,0,2.43*frac(f*1.58+l/6)),.12,b,green,.87)
     }
     bolt(hand(j>0?0:1),add(q,0,-.67),.104,green,.76,j,11)
    }
   }
   if(id===11){
    const skull=add(impact,0,.38*zoom)
    for(let j of sides){
     const at=u=>add(skull,j*size*(.21+1.48*u),size*(.18+.69*u*u-.48*sin(P*u)),.17)
     path(18,at,.177,fire,.95,1)
     for(let m=0;m<15;m++){
      const u=m/14,w=at(u)
      const tip=add(w,j*.14*size,.76*size*sin(P*u),.03)
      flame(w,(.19+.68*pulse(u)+.13*sin(9*t+m))*size,m,.92)
      if(m%3===0)line(tip,add(tip,j*.09,.31),.053,gold,.93)
     }
     const v=add(skull,j*.63*size,.014,.19)
     tri(v,add(v,.72*j,.33),add(v,.42*j,-.18),0x290413,.89)
     line(v,add(v,.69*j,.23),.128,white,.96)
     glint(v,.57,gold)
    }
    for(const j of sides){
     const eye=rig?joint(rig.head,.067*j,0,.161):h,q=add(skull,j*.43*size,.12)
     if(!studio)beam(eye,q,fire,.94,release,.136)
     else line(eye,add(eye,j*(.31+release*.77),.17,.03),.078,fire,.86)
     glint(q,.64,gold,.94,-j*.31)
     blade(q,.3*size,.51,3.13,fire,.91,.52)
    }
   }
   if(id===12){
    const r=size*1.56
    blade(impact,r,-P*.34+a*.14,P*1.55,white,.98,.37)
    for(let j=0;j<9;j++){
     const b=j*D/9+a*.44,v=add(impact,(j-4)*.396*size,1.82-3.05*frac(f*1.32+j*.182))
     blade(v,size*.21,b+a,4.54,blue,.96,.49)
     if(!studio)line(add(v,1.3,4.4,-1),v,.073,white,.86)
    }

   }
   if(id===13){
    for(let j=0;j<3;j++){
     const ang=j*D/3,v=cl((f-j*.071)*1.34)
     const at=u=>pol(studio?add(p,0,0,-.32):mid(p,aim,u),studio?1.31:1.42+1.4*pulse(u),ang+u*4.72,.9,.34)
     const q=at(v),b=ang+v*4.72
     let last=q,prev=q
     for(let m=1;m<=24;m++){
      const u=m/24,ctr=at(max(0,v-u*.46)),r=.173*size*(1-u)*(.89+.146*cos(m*P))
      const A=pol(ctr,r,b-u*1.98),B=pol(ctr,-r,b-u*1.98)
      tri(last,prev,A,0x230720,.93);tri(A,B,prev,0x150a1c,.95)
      line(last,A,.054,red,.98);line(prev,B,.035,c,.95)
      prev=B;last=A
     }
     const pointAt=(x,y,z=.14)=>add(q,size*(x*cos(b)-y*sin(b)),size*(x*sin(b)+y*cos(b)),z)
     for(let side of sides){
      const A=(x,y)=>pointAt(x*side,y),flap=sin(t*9+j)*.18
      const wing=[[.06,.01],[.24,.32],[.54,.41+flap],[.89,.26+flap],[.68,.12+flap],[.67,-.13+flap],[.52,-.04],[.39,-.26],[.26,-.19],[.11,-.39]]
      for(let m=0;m<wing.length-1;m++){
       const a=A(...wing[m]),d=A(...wing[m+1])
       tri(A(.05,-.14),a,d,m%2?0x63112c:0x3d061d,.96)
       line(a,d,.035,red,.89)
       if(m%2===1)line(d,A(.05,-.14),.029,red,.83)
      }
      tri(A(0,.34),A(.19,.13),A(0,-.12),0x240819,1)
      tri(A(.06,.16),A(.24,-.18),A(.17,.13),0x91122a,1)
      line(A(0,.34),A(.19,.13),.038,red,1)
      glint(A(.08,.16),.108,red)
     }
    }
   }
   if(id===14){
    for(let j of sides){
     const jaw=u=>add(altCentre,u*1.48*size,j*(1.39-.91*pulse(f)-.31*u*u)*size,.05)
     for(let m=-9;m<=9;m++){
      const u=m/10,v=jaw(u),w=jaw(u+.1),tip=add(mid(v,w,.5),-.063*u,-j*(.21+.24*frac(.71*m))*size,.12)
      tri(v,w,tip,0xd6e5f3,.88);line(v,tip,.041,white,1)
      tri(v,w,add(w,0,j*.31),0x210d31,.87)
     }
     path(27,u=>jaw(2*u-1),.149,0xf02b59,.95)
    }
   }
   if(id===15){
    web(impact,1.68*size*bloom,a*.086,studio?.58:.4)
    for(let j=0;j<4;j++){
     let b=j*D/4+a*.14+.785,U=pol(p,1.71,b),V=pol(impact,.48*size,b+.63)
     const shin=mid(U,V,ease(cl(3.8*f-j*.29)))
     for(let [from,to] of [[v,U],[U,shin]]){
      line(from,to,.105,gold,.87)
      for(let l=0;l<7;l++)shard(mid(from,to,l/7),.099,b,alt,.71,.49)
     }
     blade(shin,.42,b+a,3.48,gold,.97,.42)
     burst(V,size*.94,cl(2*f-j*.23),gold,.87,13)
    }
   }
   if(id===16){
    // A field tears a pair of steel structures into plate-sized fragments.
    for(const j of sides){
     const palm=hand(j>0?1:0)
     for(let l=0;l<14;l++){
      let u=cl((f-.019*(l%6))*1.27),h=(l-6.5)*.224
      const base=add(impact,j*(1.29+.34*sin(l*8.5)),h,-.35)
      const v=add(base,j*(1.93*after*after-.72*pulse(u)),.36*sin(l+t*4)*u,u*.34)
      const r=.34+.18*frac(l*.41),theta=j*(.21+u*(1.45+l*.31))
      const A=pol(v,r,theta),B=pol(v,r*.29,theta+P*.5),C=pol(v,-r,theta),E=pol(v,-r*.38,theta+P*.5)
      tri(A,B,C,0xa6c5dd,.92);tri(A,C,E,0x342b56,.97)
      line(A,B,.056,white,1);line(A,C,.064,c,1)
      if(l%3===0)bolt(palm,v,.161,l%2?blue:c,pulse(u),l,12)
      if(l%2)line(v,base,.042,c,k)
     }
     for(let l=0;l<4;l++){
      const w=cl(f*2.6-l*.27),v=add(impact,j*(.22+1.69*w),0,.09)
      path(30,u=>add(v,j*.12*sin(u*32+a),1.87-3.74*u),.148,c,pulse(w),1)
     }
     glint(palm,.71,c)
    }
   }
   if(id===17){
    for(let j=0;j<6;j++){
     const u=cl(3.78*(f-.109*j)),b=j*2.4
     slash(pol(altCentre,.31*size,b),1.58*size,b,u,j%2?gold:0xff6d22)
     if(u>0&&u<1)burst(pol(altCentre,.52*size,b),size*.96,u,white,.94,13,.62)
    }
    if(after>.4)for(let j of sides)slash(altCentre,1.78*size,j*.79,cl((after-.4)*1.68),white)
   }
  }
  power=1
 }

 return {moving,reset,begin,bind,finish,travel,skill,stats:()=>({vertices:n,triangles:l/3,overflow:over,finite:arr.subarray(0,n*9).every(Number.isFinite)})}
}
