import * as T from 'three'
export function cyclorama(scene){
 const uniforms={t:{value:0},ratio:{value:1},dye:{value:new T.Color()},burst:{value:0},offset:{value:0}}
 const mat=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 px;void main(){px=uv;gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`varying vec2 px;uniform float t,ratio,burst,offset;uniform vec3 dye;
 float hash(vec2 a){vec3 p=fract(vec3(a.xyx)*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float noise(vec2 p){vec2 q=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(q),hash(q+vec2(1.,0.)),u.x),mix(hash(q+vec2(0.,1.)),hash(q+1.),u.x),u.y);}
 void main(){
 vec2 p=(px-.5)*vec2(ratio,1.);
 float z=p.x-.57*p.y+.016*sin(t*.56)+offset;
 vec3 col=vec3(.002,.003,.009);
 float d=length(p*vec2(1.13,.9)-vec2(.0,.02));
 vec2 flow=p*5.-vec2(.064,.036)*t;
 float cloud=.45*noise(flow)+.28*noise(flow*2.3)+.18*noise(flow*5.6)+.09*noise(flow*13.);
 float rays=.9*noise(vec2(z*21.,t*.05))+.4*noise(vec2(z*78.,.1));
 float fog=pow(max(0.,1.-1.42*d),2.)*(.3+1.8*cloud*cloud);
 vec3 tint=mix(dye,vec3(.16,.21,.36),.14);
 col+=tint*fog*(.28+rays*.19+burst*.17);
 col+=vec3(.032,.043,.083)*pow(max(0.,.83-abs(z+.18)),4.)*rays;
 float panes=fract(z*6.);
 col+=tint*(.034*smoothstep(.94,1.,panes)+.029*step(.78,panes))*(.32+cloud)*smoothstep(.13,.39,d);
 col+=tint*exp(-abs(z-.12)*13.)*(.06+.092*burst)*rays;
 vec2 ground=vec2(p.x*3.,p.y*95.);
 float ridges=noise(ground)+.4*noise(ground*3.4);
 vec3 floorCol=vec3(.004,.007,.015)+tint*(.011+.11*exp(-abs(p.x)*6.)*ridges*ridges);
 floorCol*=.19+.81*smoothstep(.02,.14,length(vec2(p.x*.73,(p.y+.38)*3.4)));
 col=mix(floorCol,col,smoothstep(-.387,-.304,p.y));
 for(int j=0;j<2;j++){
 vec2 q=p*(j==0?16.:29.)-t*vec2(.21,.38)*float(1+j);
 float seed=hash(floor(q));vec2 v=fract(q)-.5+.21*sin(seed*vec2(55.,77.));
 float star=1.-smoothstep(.004,.038+fwidth(q.y)*.35,length(vec2(v.x-.49*v.y,v.y*.67)));
 col+=mix(tint,vec3(.98,.79,.36),step(.96,seed))*(.52+.4*sin(t*2.+137.*seed))*star*step(.84,seed);}
 col*=1.-.79*smoothstep(.28,.7,length(px-.5));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=.027*(hash(gl_FragCoord.xy)-.5);
 }`})
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 plane.renderOrder=-10000;plane.frustumCulled=false;scene.add(plane)
 return (t,aspect,tint,impulse,yaw)=>{
  uniforms.t.value=t;uniforms.ratio.value=aspect;uniforms.dye.value.set(tint)
  uniforms.burst.value=impulse;uniforms.offset.value=.052*Math.sin(yaw)
 }
}
const gestures=[
 [.43,.27,-.31,-.3],[-.47,.31,.55,-.52],[.23,-.41,-.11,.18],
 [-.79,-.37,-.43,.48],[-.88,.31,.47,-.22],[.32,-.58,.35,.36],
 [.31,-.49,-.07,-.08],[-.42,-.74,.76,.59],[.65,-.53,-.35,.52],
 [-.61,-.65,.42,.46],[.47,-.69,.31,.42],[-.66,.37,.49,-.27],
 [-.61,.49,-.26,.55],[-.58,.51,.25,.54],[-.6,-.66,.41,.38],
 [.76,-.84,-.42,.36],[-.5,.18,.38,-.33],[.43,-.53,-.6,-.81],[-.27,.33,.42,-.35],[.34,-.56,-.22,.24]]
const footQ=new T.Quaternion(),yawQ=footQ.clone(),ankle=new T.Vector3(),vertical=new T.Vector3(0,1,0)
function ankleY({leg,knee,foot}){
 ankle.copy(foot.position).applyQuaternion(knee.quaternion).add(knee.position).applyQuaternion(leg.quaternion)
 return ankle.y+leg.position.y
}
const hovering=new Set([2,5,7,8,10,13,15,16,19])
export function stance(b,k,t,mix,accent,calm){
 const {arms,head,torso}=b.model||b
 const scale=calm?0:mix
 const q=t*(1.62+.27*Math.cos(k))+k
 const gesture=scale*Math.max(0,Math.sin(.81*q))**4
 const y=Math.sin(q)*scale,load=Math.sin(q-.78)*scale,weight=scale*accent
 const heavy=k===3||k===9||k===14,fast=k===1||k===15||k===17
 const dip=heavy?.24:fast?.16:.087,g=gestures[k]
 const yaw=load*.087+(gesture-.4*weight)*((k%2?1:-1)*.26)
 torso.rotation.y+=yaw;head.rotation.y-=yaw*.66
 head.rotation.x+=.074*y+.12*weight-.071*gesture
 torso.rotation.z+=load*.051-.076*weight
 torso.rotation.x+=dip*(.52*y+weight-.68*gesture)
 if(hovering.has(k))b.root.position.y+=.057*load
 for(const [j,{a,el,s,leg,knee,foot}] of arms.entries()){
  a.rotation.x+=g[j]*gesture+.064*s*y
  a.rotation.z+=s*g[j+2]*(gesture+.37*weight)
  el.rotation.x-=.36*gesture+.073*load
  if(hovering.has(k)){
   leg.rotation.x+=s*.099*load-.14*gesture
   knee.rotation.x+=.174*gesture;foot.rotation.x+=.081*y
  }else{
   leg.rotation.z+=s*mix*(heavy?.15:k===17?.13:.02)
   leg.rotation.x-=(.69*dip*weight+.059*y)*(s>0?1:.41)
   knee.rotation.x+=.92*dip*weight+.071*y
  }
 }
 if(hovering.has(k)||mix===0)return
 const target=Math.max(...arms.map(ankleY))
 for(const L of arms){
  const {leg,knee,foot,s}=L
  const initial=knee.rotation.x
  if(ankleY(L)<target-.001){
   let lo=initial,hi=initial+1.54
   for(let n=0;n<10;n++){
    knee.rotation.x=(lo+hi)*.5
    if(ankleY(L)<target)lo=knee.rotation.x
    else hi=knee.rotation.x
   }
   knee.rotation.x=initial+(hi-initial)*mix
  }
  footQ.copy(leg.quaternion).multiply(knee.quaternion).invert()
  foot.quaternion.slerp(footQ.multiply(yawQ.setFromAxisAngle(vertical,.24*s)),mix)
 }
 b.root.position.y+=mix*(-1.447-(target-(k<=10?.151:.14))*b.root.scale.y-b.root.position.y)
}
