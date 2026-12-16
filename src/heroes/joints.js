import * as T from 'three'

// Interpolate the local bone rotations at both ends of a sleeve. Rotate about
// each hinge rather than blending vertex positions, preserving elbow volume.
export const bendShader=`
 uniform vec4 proximal,distal;
 uniform vec3 boneScale,tip;
 uniform vec2 reach;
 vec3 rotateJoint(vec3 v,vec4 q){
  return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);
 }
 vec4 partial(vec4 q,float amount){
  vec4 ref=vec4(0.,0.,0.,1.);
  // Fade out the correction at a half turn, where the shortest arc reverses.
  float stable=smoothstep(.0,.19,abs(q.w));
  return normalize(mix(ref,q.w<0.?-q:q,amount*stable));
 }
 void deform(inout vec3 v,inout vec3 n){
  // Use the same hinge weights for trim, armour and its underlying sleeve.
  // Keeping different material classes rigid opens cracks at a bent joint.
  vec3 p=v*boneScale;
  float start=smoothstep(-reach.x,reach.x,p.y);
  float end=1.-smoothstep(-reach.y,reach.y,p.y-tip.y);
  float weight=max(start,end);
  vec4 q=partial(end>start?distal:proximal,weight);
  float flex=1.-q.w*q.w;
  p.xz*=1.+.12*flex*(1.-abs(2.*weight-1.));
  vec3 pivot=end>start?tip:vec3(0.);
  v=(pivot+rotateJoint(p-pivot,q))/boneScale;
  n=rotateJoint(n/boneScale,q)*boneScale;
 }
`

export function fitJoints(body,base,id){
 const material=new T.ShaderMaterial({
  side:T.DoubleSide,
  vertexShader:base.vertexShader,
  defines:{...base.defines,SOFT_JOINTS:1},
  fragmentShader:base.fragmentShader,
  uniforms:{...base.uniforms,proximal:{value:new T.Quaternion()},distal:{value:new T.Quaternion()},
   boneScale:{value:new T.Vector3()},tip:{value:new T.Vector3()},reach:{value:new T.Vector2()}}
 })
 const u=material.uniforms
 function bind(bone,next,upper,lower,shoulder=false){
  if(!bone||!next)return
  function attach(mesh,scale){
   if(!mesh.isMesh||mesh.material!==base)return
   mesh.material=material
   mesh.onBeforeRender=()=>{
    u.proximal.value.copy(bone.quaternion).invert()
    if(shoulder)u.proximal.value.slerp(identity,id===3?.82:.25)
    u.distal.value.copy(next.quaternion)
    u.tip.value.copy(next.position)
    u.boneScale.value.copy(scale)
    u.reach.value.set(upper,lower)
    material.uniformsNeedUpdate=true
   }
  }
  for(const obj of bone.children){
   if(obj===next)continue
   if(obj.isMesh)attach(obj,unit)
   else if(obj.isGroup&&obj.position.lengthSq()===0&&obj.quaternion.w===1){
    for(const mesh of obj.children)attach(mesh,obj.scale)
   }
  }
 }
 for(const {a,el,wrist,leg,knee,foot} of body.arms){
  bind(a,el,.27,.145,true)
  bind(el,wrist,.145,.085)
  bind(leg,knee,.195,.155,true)
  bind(knee,foot,.155,.085)
 }
}
const identity=new T.Quaternion(),unit=new T.Vector3(1,1,1)
