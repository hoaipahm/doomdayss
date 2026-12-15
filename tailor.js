// Geometry and material tools for the articulated cast. All coordinates are joint local.
import * as T from 'three'
export const pi=Math.PI,tau=pi*2,sides=[-1,1],v=(...a)=>new T.Vector3(...a)
export const fabric=0,skin=1,metal=2,leather=3,light=4,hair=5,cloak=6
export const black=0x0b1018,onyx=0x1b2030,gold=0xe2a345,bronze=0x9c5620,silver=0xc1d0dc,steel=0x576579,white=0xecece4,crimson=0xb41029,sky=0xa0eeff
export const g=(p,x=0,y=0,z=0,name='')=>{let a=new T.Group();a.name=name;a.position.set(x,y,z);p.add(a);return a}
const box=new T.BoxGeometry(),gem=new T.OctahedronGeometry(),sphere=new T.SphereGeometry(1,12,8),cyl=new T.CylinderGeometry(1,1,1,20)
const grain=new Uint8Array(256*256*4)
let seed=19472
for(let i=0;i<grain.length;i++){seed=seed*16807%2147483647;grain[i]=seed%256}
const grainTex=new T.DataTexture(grain,256,256);grainTex.wrapS=grainTex.wrapT=T.RepeatWrapping;grainTex.minFilter=T.LinearMipMapLinearFilter;grainTex.magFilter=T.LinearFilter;grainTex.generateMipmaps=true;grainTex.needsUpdate=true
const paint=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:grainTex}},vertexShader:`
attribute vec4 surface;
varying vec4 albedo;
varying vec3 nn,eye,coord;
varying vec2 tex;
void main(){
  albedo=surface;nn=normalMatrix*normal;coord=position;tex=uv;
  vec4 p=modelViewMatrix*vec4(position,1.);
  eye=-p.xyz;gl_Position=projectionMatrix*p;
}`,fragmentShader:`
uniform sampler2D grain;
varying vec4 albedo;
varying vec3 nn,eye,coord;
varying vec2 tex;
float band(float x,float a,float b){return smoothstep(a,a+.04,x)*(1.-smoothstep(b-.04,b,x));}
void main(){
 vec3 N=normalize(nn), V=normalize(eye);
 if(dot(N,V)<0.) N=-N;
 float style=albedo.w, facing=max(0.,dot(N,V));
 vec3 base=albedo.rgb;
 vec2 uv=coord.xy+coord.z*vec2(.47,.64);
 vec4 grit=texture2D(grain,uv*vec2(.61,.94));
 float wear=texture2D(grain,uv*vec2(.13,1.7)).r;
 float rim=pow(max(0.,1.-facing),3.);
 vec3 L=normalize(vec3(-.63,.76,.42));
 float d=dot(N,L);
 float bounce=max(0.,dot(N,normalize(vec3(.8,-.29,.31))));
 float side=pow(max(0.,dot(N,normalize(vec3(.89,.42,-.3)))),3.);
 float key=.37*max(0.,d)+.42*smoothstep(-.025,.036,d)+.28*smoothstep(.54,.596,d);
 vec3 tone=vec3(.084,.092,.176)+key*vec3(1.19,1.06,.93)+bounce*vec3(.082,.125,.21);
 vec3 value=base*tone;
 float graininess=(grit.r-.5)*.19+(wear-.5)*.085;
 if(style>5.5&&style<6.5){
  float u=min(tex.x,1.-tex.x), hem=tex.y;
  float trim=band(u*8.,.055,.091)+band(u*8.,.149,.19)+band(hem*5.,.05,.095)+band(hem*5.,.135,.165);
  float pattern=abs(fract(tex.x*34.)-.5)+abs(fract(tex.y*38.)-.5);
  value*=.87+.08*smoothstep(.45,.53,pattern);
  value=mix(value,(base.b>base.r*1.5?vec3(.32,.19,.54):vec3(.82,.47,.13))*tone,clamp(trim,0.,1.)*.77);
  float x=abs(tex.x-.5),y=tex.y-.66;
  if(base.g>base.r*1.16){
    float q=x+.68*abs(y);
    float badge=1.-smoothstep(.002,.005,abs(q-.117));
    badge+=1.-smoothstep(.002,.004,abs(length(vec2(x,y*.94))-.132));
    if(q<.116)badge+=1.-smoothstep(.002,.005,min(x,abs(x-.63*y)));
    value=mix(value,vec3(.77,.52,.19)*tone,clamp(badge,0.,1.)*.8);
  }
 }
 if(style>8.5){
  float weave=sin(uv.x*611.+uv.y*204.)*sin(uv.y*568.-uv.x*147.);
  value=base*tone*(1.+.18*weave*(1.-smoothstep(.001,.009,fwidth(uv.x))));
  value+=vec3(.026,.08,.038)*pow(max(0.,1.-facing),2.);
 }else if(style>7.5){
  vec3 R=reflect(-V,N);
  float h=R.y+.24*R.x+.017*(wear-.5);
  float panel=smoothstep(.28,.53,h)*.42+.39*band(h,.42,.78)+.13*band(h,-.32,-.21);
  float gleam=band(R.x-.36*R.y,-.82,-.57)*smoothstep(-.37,.05,R.z);
  float hotStrip=pow(max(0.,dot(N,normalize(vec3(.81,-.58,.09)))),5.);
  value=base*(.14+.32*tone+panel)+(.011+sqrt(base))*(.39*gleam+.17*band(h,.72,.79));
  value+=vec3(.65,.008,.021)*hotStrip*.63;
 }else if(style>6.5){float f=dot(N,normalize(vec3(-.47,.72,.44)))+.037*wear;value=base*tone+vec3(.075,.138,.171)*(.69*band(f,.66,.76)+.46*smoothstep(.87,.9,f)+.31*rim);graininess*=1.48;}else if(abs(style-2.)<.25){
  vec3 R=reflect(-V,N);
  float f=R.y+.22*R.x+.023*(wear-.5);
 float reflection=.054+.26*smoothstep(-.18,.06,f)+.28*band(f,.025,.237)+.79*band(f,.54,.876)+.12*band(f,-.79,-.68);
 float edge=pow(max(0.,dot(N,normalize(V+L))),64.);
 float window=band(R.x-.31*R.y,-.9,-.68)*smoothstep(-.41,.16,R.z);
 float strip=band(f,.73,.82)*smoothstep(.12,.78,-R.x)+.49*band(f,-.73,-.68);
 value=base*(.56*tone+vec3(1.11,1.,.94)*reflection)+(1.37*edge+.73*window+.37*strip)*(.115+sqrt(base));
 value+=vec3(.062,.077,.11)*band(R.x+.29*R.y,.57,.65);
 graininess*=1.14;
 }else if(abs(style-1.)<.25){
  value=base*(vec3(.27,.205,.205)+vec3(1.07,.99,.89)*key+.15*bounce);
  value+=base*vec3(.08,.022,.01)*max(0.,1.-abs(d*2.));
  graininess*=.55;
 }else if(abs(style-4.)<.25){
  value=base*1.46+.043;
 }else{
  float weave=sin((uv.x+uv.y)*785.)*sin((uv.y-uv.x)*787.)*(1.-smoothstep(.001,.006,fwidth(uv.x)+fwidth(uv.y)));
  value*=1.+.13*weave;
  if(abs(style-3.)<.25)value+=vec3(.045)*pow(max(0.,dot(N,normalize(V+L))),12.);
  if(abs(style-5.)<.25)value*=.82+.36*wear;
 }
 float hatch=dot(uv,vec2(57.,-37.));
 float mask=(1.-smoothstep(.18,.56,fwidth(hatch)))*(1.-smoothstep(.0,.27,d));
 float stroke=smoothstep(.7,.91,sin(6.283*hatch+.28*(wear-.5)));
 value*=1.+graininess-.29*mask*stroke;
 float cold=pow(max(0.,dot(N,normalize(vec3(.97,.41,-.21)))),5.);
 float hot=pow(max(0.,dot(N,normalize(vec3(-.94,.39,-.32)))),6.);
 float crown=pow(max(0.,dot(N,normalize(vec3(.15,.91,-.28)))),5.);
 value+=vec3(.11,.45,.92)*(cold*.69+rim*.14)+vec3(.97,.51,.23)*hot*.52+vec3(.41,.54,.74)*crown*.43;
 if(style<3.8||style>4.3)value*=.12+.88*smoothstep(.02,.144,facing);
 gl_FragColor=vec4(value,1.);
 #include <colorspace_fragment>
}`})
export function shape(p,geo,c,x,y,z,w=1,h=1,d=1,m=fabric,rz=0,rx=0,ry=0){
 let o=new T.Object3D();o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.userData={geo,c,m};p.add(o);return o
}
export const oval=(p,c,...a)=>shape(p,sphere,c,...a),cube=(p,c,...a)=>shape(p,box,c,...a),jewel=(p,c,...a)=>shape(p,gem,c,...a)
export function disk(p,c,x,y,z,r,depth=.024,m=metal){return shape(p,cyl,c,x,y,z,r,depth,r,m,0,pi/2)}
export function ring(p,c,x,y,z,r,w=.009,m=metal,n=32){return shape(p,new T.TorusGeometry(r,w,5,n),c,x,y,z,1,1,1,m)}
export function cord(p,c,pts,width=.009,m=metal){
 const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)))
 return shape(p,new T.TubeGeometry(curve,Math.max(4,pts.length*2),width,5,false),c,0,0,0,1,1,1,m)
}
export function patch(p,c,pts,z,d=.024,m=metal,b=.003){
 const form=new T.Shape(pts.map(a=>new T.Vector2(a[0],a[1])))
 const geo=new T.ExtrudeGeometry(form,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1})
 return shape(p,geo,c,0,0,z,1,1,1,m)
}
// Sections run from bottom to top. Offsets and asymmetric bevels define the silhouette.
export function sculpt(p,c,rows,m=fabric,n=16,squareness=1){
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
export const band=(p,c,y,r,h,d=r,m=metal)=>sculpt(p,c,[[y-h/2,r*.94,d*.94],[y-h*.33,r,d],[y+h*.33,r,d],[y+h/2,r*.94,d*.94]],m,16,.87)
// A tapered sweep along a 3D curve. Used for swept hair, claws and raised textile folds.
export function lock(p,c,pts,r,m=hair,flat=.66){
 const path=new T.CatmullRomCurve3(pts.map(a=>v(...a))),n=6,k=pts.length*2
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
 sur.push(rgb.r,rgb.g,rgb.b,m)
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
export function mantle(p,id,color){
 const geom=new T.PlaneGeometry(1,1,36,23),uv=geom.attributes.uv,A=geom.attributes.position
 const rgb=new T.Color(color),sur=[]
 for(let j=0;j<A.count;j++){
 const u=uv.getX(j),v=1-uv.getY(j)
 const f=(.84+.15*Math.cos(41*u))*(.68+.34*v)
 sur.push(rgb.r*f,rgb.g*f,rgb.b*f,cloak)
 }
 geom.setAttribute('surface',new T.Float32BufferAttribute(sur,4))
 const cape=new T.Mesh(geom,paint);cape.frustumCulled=false;p.add(cape)
 const pan=id===1,doc=id===5,doom=id===10
 return (time,run,fly,lean,wind=0)=>{
 const air=run*.46+fly*.68+wind*.23
 for(let i=0;i<A.count;i++){
 const u=2*uv.getX(i)-1,v=1-uv.getY(i),w=v*v
 const ripple=(.034+.077*air)*w*Math.sin(11*v-time*(4+air*6)+u*2.6)+.064*Math.sin(u*12-time*3+v*4)+.039*Math.sin(u*18+time*2.25-v*3)
 const width=(id===16?.173+v*.19:0)+(id===12?fly*v*1.03:0)+(pan?.51:doc?.514:.49)+v*(pan?.27:doc?.58:doom?.37:.41)+.11*air*v
 const wave=.08*Math.sin(6*u+time*4-3*v)+.04*Math.cos(4*u-time*2)
 const tip=pan?.19*(1-Math.abs(Math.sin(u*pi*3.5))):.13*u*u+.056*Math.cos(u*8)
 A.setXYZ(i,u*width+w*(.111*Math.sin(time*2.7-v*2)+lean*(.61+.16*Math.sin(v*4-time*6))+.13*fly),.68-v*((pan?1.52:2.11)-air*.48)+w*(tip+wave+.17*air*Math.abs(u)+.097*lean*u),-.17-.13*(1-u*u)-v*(.11+air*.82)+ripple*(.59+v)+.075*w*Math.sin(time*6+u*7))
 }
 A.needsUpdate=true;geom.computeVertexNormals()
 }
}
