# Doctor Doom · bảng màu trước thay đổi

Mốc 76a3661, bản lưu dist/audit/finaxl-76a3661.zip. Ảnh gốc nằm tại tests/visual/doom-legion.png và tests/visual/doom-ward.png. Giữ nguyên phổ đen và lục, độ sáng vật liệu và hệ số hậu kỳ. Một số đoạn bên dưới có cả nhánh dùng chung cho tướng khác.

Màu kỹ năng #09A64D, viền #063322, mực #000000, nét khắc #009E2C, nét triệu hồi #006B14, năng lượng #00C33E, phản quang tay #02E642. Hạt #088A48, bóng #06703A, chạm #0AB860. Áo #084226, máy #23474A, cửa xả #16CC6E. Shader tính độ phát sáng từ mật độ, nhiễu và cường độ ở hai tay.

## src/nova.js

```js
// Lines 9-9
const sides=[-1,1],white=0xf3ffff,blue=0x56ceff,gold=0xffbd37,red=0xff3048,fire=0xff5515,night=0x0c0921,green=0x00c33e,doomInk=0x000000,doomRune=0x009e2c
// Lines 23-48
const emeraldGLSL=`
 float ashHash(vec2 v){
  vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float ashNoise(vec2 v){
  vec2 p=floor(v),f=fract(v);
  f=f*f*(3.-2.*f);
  return mix(mix(ashHash(p),ashHash(p+vec2(1,0)),f.x),
   mix(ashHash(p+vec2(0,1)),ashHash(p+vec2(1,1)),f.x),f.y);
 }
 vec3 emeraldLight(float fire,float turbulence){
  return vec3(0.,.003,.001)*turbulence+
             vec3(.002,.084,.032)*fire+vec3(.04,1.12,.27)*fire*fire+
             vec3(.87,1.22,.54)*smoothstep(.76,1.12,fire);
 }
 vec3 runeLight(vec2 p,float core){
  vec2 flow=p+vec2(time*.44,-time*.72);
  float vein=ashNoise(flow);
  float grain=ashNoise(flow*3.7+vein*2.);
  float heat=smoothstep(.29,.83,.69*vein+.31*grain);
  float fire=core*(.69+.21*heat+.09*grain);
  return vec3(.008,.98,.28)*fire*fire+vec3(0.,.08,.04)*fire;
 }
`
// Lines 52-111
export function emeraldWard(map,clock){
 return new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  side:T.BackSide,uniforms:{mask:{value:map},time:clock},
  vertexShader:`varying vec3 axis,ray;
   void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    axis=normalMatrix*normal;ray=-mv.xyz;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`uniform float time;uniform sampler2D mask;varying vec3 axis,ray;
   ${emeraldGLSL}
   void main(){
    vec3 n=normalize(axis),view=normalize(ray);
    vec3 right=normalize(cross(vec3(0.,1.,0.),view));
    vec2 p=vec2(dot(n,right),dot(n,cross(view,right)));
    float r=length(p);
    float a=-time*.91;
    vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
    float stroke=texture2D(mask,.5+q*.487).a;
    // The palm engraving continues across the shield, on the same projected UVs.
    if(r<.725){
     float line=smoothstep(.035,.32,stroke);
     vec3 etching=runeLight(q*10.7,line);
     gl_FragColor=vec4(etching, .055+.55*line);
     return;
    }
    float cloud=ashNoise(q*7.3+time*.27);
    float grain=ashNoise(q*21.+vec2(cloud*3.,-time*.69));
    float edge=r+(cloud-.5)*.061+(grain-.5)*.025;
    float shell=smoothstep(.66,.82,edge);
    float filaments=1.-smoothstep(.002,.027,abs(edge-.961));
    float inner=1.-smoothstep(.002,.017,abs(r-.742));
    float rune=smoothstep(.04,.42,stroke);
    float flux=smoothstep(.24,.81,.67*cloud+.33*grain);
    float heat=(.16+.69*flux)*filaments+.45*inner+(.76+.17*flux)*rune;
    vec3 ink=vec3(0.,.012,.005)*flux;
    vec3 light=vec3(.008,1.05,.32)*min(heat*heat,1.);
    float opacity=clamp(shell*(.73+.24*grain)+inner*.61+rune*.9,0.,.98);
    gl_FragColor=vec4(ink+light,opacity);
   }`
 })
}

export function doomInscription(map,clock,opacity){
 return new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{mask:{value:map},time:clock,strength:{value:opacity}},
  vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float time,strength;uniform sampler2D mask;varying vec2 st;
   ${emeraldGLSL}
   void main(){
    float stroke=texture2D(mask,st).a;
    if(stroke<.015)discard;
    float core=smoothstep(.035,.42,stroke);
    gl_FragColor=vec4(runeLight(st*22.,core),strength*smoothstep(.015,.24,stroke));
   }`
 })
}
// Lines 128-151
 vec4 obsidian(vec2 uv,float radius,float seed,float ignition,float opacity){
  vec2 flow=uv+vec2(seed*29.,-time*1.54);
  float coarse=ashNoise(flow);
  vec2 warp=vec2(coarse,ashNoise(flow.yx+vec2(2.7,time*.36)))-.5;
  flow+=warp*1.58;
  float billow=ashNoise(flow*2.14+vec2(.43*time,seed));
  float grain=ashNoise(flow*4.63+warp*2.);
  float ash=ashNoise(flow*9.8+grain);
  float turbulence=.31*coarse+.34*billow+.23*grain+.12*ash;
  float coverage=1.-radius+1.32*(turbulence-.49);
  float alpha=smoothstep(-.09,.49,coverage)*(1.-smoothstep(.77,1.,radius));
  float heat=smoothstep(.52,.785,turbulence+.096*coverage+.056*(grain-.5));
  float crack=1.-smoothstep(.018,.21,abs(billow-.62+.19*ash));
  float fire=heat*(.23+.57*crack+.36*ash)*ignition;
  // Curl emerald veins through the soot without bleaching the black pockets.
  float vein=smoothstep(.46,.69,turbulence+.08*coverage)*crack;
  vec3 light=emeraldLight(min(.92,fire),turbulence)
            +vec3(.001,.49,.15)*vein*min(1.,ignition*1.8);
  alpha*=min(1.,1.24*opacity);
  return vec4(light*alpha,alpha);
 }
 void main(){
  vec3 c=pigment.rgb; float a=pigment.a;
  // A continuous vertical density field anchored to the gauntlet.
// Lines 207-217
  // Summoning runes are opaque soot with sparse emerald fissures, never a white core.
  if(coord.y>=20.&&coord.y<24.){
   float d=abs(coord.x);
   vec2 field=(runePos.xy+vec2(.41,.83)*runePos.z)*7.4;
   float cloud=ashNoise(field+vec2(time*.36,-time*.62));
   float grain=ashNoise(field*3.1+cloud*1.7);
   float fissure=1.-smoothstep(.025,.15,abs(cloud+.21*grain-.66));
   float heat=fissure*smoothstep(.38,.79,grain)*(.62+.23*cloud);
   float core=1.-smoothstep(.14,.79,d);
   float alpha=min(.98,a*2.3)*(1.-smoothstep(.67,1.,d));
   vec3 light=coord.y>=22.?vec3(0.):vec3(0.,.045,.003)*core+vec3(0.,.95,.085)*heat*core;
// Lines 344-349
  if(summonInk){mode=(col===doomInk?22:20)+max(0,mode);col=col===doomInk?doomInk:0x006b14}
  let v=9*n++
  arr[v++]=x;arr[v++]=y;arr[v++]=z
  arr[v++]=((col>>16)&255)/255;arr[v++]=((col>>8)&255)/255;arr[v++]=(col&255)/255
  arr[v++]=min(1.4,power*gain*o);arr[v++]=u;arr[v]=mode<0||mode>=8?mode:mode+(col===doomInk?2:col===doomRune?4:chromatic&&((col&0x808080)!==0)&&col!==white?6:0)
 }
// Lines 1074-1082
 function doomRay(from,to,amount,seed){
  const origin=vec(from.x,from.y,from.z),end=vec(to.x,to.y,to.z)
  const arc=u=>add(mid(origin,end,u),.13*sin(14*u+seed+t*7)*pulse(u),.11*cos(8*u-seed-t*5)*pulse(u))
  path(26,arc,.35*amount,doomInk,amount,1)
  for(let j=0;j<(low?3:5);j++){
   const u=frac(t*1.72+j*.2+seed*.13),q=arc(u),r=(.24+.34*u)*amount
   mist(q,r,0x040003+17*j,amount,r*1.4,9)
   mist(q,r*.64,0x020011+33*j,amount,r*.82,6)
  }
// Lines 1113-1121
    const {emitter,radiance,secondPalm}=rig.castLight
    const intensity=strength*(id===10?.76*k+1.04*pulse((f-.21)/.31)**2:.63*pulse(f/.49)+(ult?2.12:1.61)*pulse((f-.238)/.265)**2)
    if(intensity>emitter.w){
     const center=secondPalm?hand(0):hammer||((id===3||id===5||i===1)?mid(hand(0),hand(1),.5):h)
     emitter.set(center[0],center[1]+.08,center[2]+(studio?.2:-.24),intensity)
     if(secondPalm)secondPalm.fromArray(hand(1))
     radiance.setHex(secondPalm?0x02e642:c)
    }
   }
// Lines 1161-1252
   }
   if(id===10){
    const release=cl((f-.14)/.67),hit=pulse((f-.19)/.34)
    const scale=.74+.24*k+.22*hit
    const ember=(q,r,seed,height=r)=>{
     mist(q,r,0x020011+(seed*37)%219,1.14,height,6)
    }
    const smoke=(q,r,seed,height=r)=>{
     mist(q,r,0x040003+(seed*61)%229,1.17,height,9)
    }
    const summonLanes=studio?[-1,1]:[-1,0,1].filter(lane=>lane!==max(-1,min(1,Math.round(x/2))))
    // The silhouettes absorb the backlight. Separate pockets of green break through.
    for(const side of sides){
     const j=side<0?0:1,palm=hand(j)
     const center=add(palm,0,.14,.055)
     mist(center,.32*scale,0x020025+j*131,.89,.58*scale,15)
     if(!quiet)mist(add(palm,.06*side,.32*hit,.015),.29*scale,0x0200cb-j*123,.84,.46*scale,15)
     if(i===2){
      const boot=foot(j)
      for(let m=3;m>=0;m--){
       const q=add(boot,.08*sin(2*m+a),-.16-m*.22,.07)
       smoke(q,.28+m*.05,4+m+j,.49)
       if(m<3)ember(q,.21,m+16*j,.32)
      }
     }
     if(i===3){
      const gate=studio?[side*1.34,-1.37,-.52]:[summonLanes[j]*2,.08,-.85]
      // Keep the original summoning circles at full strength before the smoky accents fade.
      summonInk=true
      const u=cl(f*1.89),crown=add(gate,0,2.48*ease(u),0)
      seal(gate,.9,a*side,18,doomInk,.96,.04,1)
      seal(gate,.82,a*side,18,doomRune,.94,.03,1)
      seal(crown,.82,-a*side,15,doomInk,.94,.07,1)
      seal(crown,.74,-a*side,15,doomRune,.91,.06,1)
      for(let l=0;l<6;l++){
       const angle=D*l/6+a*.54,base=pol(gate,.71,angle,.03,1),top=pol(crown,.71,angle,.03,1)
       line(base,top,.12,doomInk,.9-u*.6)
       line(base,top,.048,doomRune,1-u*.74)
       const rune=add(base,0,2.43*frac(f*1.58+l/6))
       cell(rune,.15,angle,doomInk,.88)
       cell(rune,.11,angle,doomRune,.87)
      }
      bolt(hand(j),add(crown,0,-.67),.104,green,.76,side,11)
      summonInk=false
      for(let m=0;m<(low?3:6);m++){
       const u=frac(f*1.37+m*.381)
       mist(add(gate,.32*sin(m*4.2),.24+u*2.29,.12),.53,0x02000a+31*m+j*43,pulse(u),.87,15)
      }
     }
    }
    if(i===0){
     // Preserve the ink and ember layers. A short pressure peak travels with the cast.
     const surge=quiet?0:pulse((f-.16)/.42)
     const mass=(studio?1.32:1.63)+.49*surge
     const mistScale=1+.59*(mass-1)
     const end=mid(h,aim,ease(f*2.6))
     const track=u=>add(mid(h,end,u),.055*sin(a+u*11),.087*cos(a+u*8)-.13*pulse(u),.024)
     path(26,track,.21*mass,doomInk,1,0)
     const count=low?5:8
     for(let j=0;j<count;j++){
      const u=j/(count-1),q=track(u),r=(.25+.09*sin(j*3.67+a))*(1+u*(zoom-1))
      smoke(q,r*1.19*mistScale,j+5)
      if(!quiet&&j>0&&j<count-1){
       const phase=frac(f*2.35+j*.618)
       const curl=add(q,(j%2?1:-1)*phase*r*.95,phase*r*1.34,.09)
       const size=r*pulse(phase)*.76
       smoke(curl,size,j+31,size*1.4)
       ember(curl,size*.74,j+42,size)
      }
     }
     for(let j=0;j<5;j++){
      const u=frac(f*1.53+.2*j),q=track(u)
      ember(add(q,0,.07*sin(j+a),.061),.19*mass*(1+u*(zoom-1)),j+11,.155*mass)
     }
     ember(end,.29*zoom*mass,13)
     if(!quiet&&f>.33&&f<.79){
      const progress=(f-.33)/.46,shock=pulse(progress)
      const radius=(studio?.86:1.42)*zoom
      for(let j=0;j<(low?6:12);j++){
       const angle=j*2.4+.24*progress
       const reach=radius*(.57+.49*frac(j*.618))*ease(progress)
       const tip=pol(end,reach,angle,.85,.43)
       const base=mid(end,tip,.38+.48*progress)
       path(5,u=>mid(base,tip,u),.14*zoom*shock,doomInk,.97,2)
       line(base,tip,.044*zoom*shock,0x00ea68,.94)
       if(j%3===0){
        smoke(tip,.29*zoom*shock,j+20)
        ember(tip,.17*zoom*shock,j+27)
       }
      }
      ember(end,.46*zoom*shock,24)
      glint(end,.91*zoom*shock,0x00e563,.83,.17)
```

## src/runner.js

```js
// Lines 585-588
}
const fill=add(scene,new T.PointLight(0xcdffdd,9,5),0,3,2.2)
const rim=add(scene,new T.PointLight(0x04ff88,8,4),0,2,-1.5)
const sizes=[1.52,1.51,1.49,1.58,1.49,1.49,1.65,1.56,1.56,1.83,1.93,1.53,1.48,1.43,1.5,1.47,1.56,1.52,1.4,1.58,1.54]
// Lines 636-646
function beamsFactory(){
 return Array.from({length:5},()=>{
 let p=group(scene)
 glow(p,0x29ff79,4.2,4.2,.44,0,0,0)
 let dial=magicRing(p,2.58)
 return p
 })
}
const shadowFX=glow(scene,0x089c52,3,1.36,.5,0,.01,0)
const beams=Array.from({length:5},()=>({target:V(0,0,0),active:false,boss:false}))
const boom=new T.InstancedMesh(gem,green.clone(),120)
// Lines 693-701
function syncThemeHue(col){
 const css='#'+col.toString(16).padStart(6,'0')
 document.body.style.setProperty('--accent',css)
 shell.uniforms.hue.value.set(col)
 const doomOn=player===10
 rim.color.set(col);boom.material.color.set(doomOn?0x088a48:col)
 shadowFX.material.color.set(doomOn?0x06703a:col);U.trailHue.value.set(col)
 for(let o of sparksAtImpact){o.children[0].material.color.set(doomOn?0x0ab860:col);o.children[1].visible=player===5}
}
// Lines 830-831
 rim.intensity=6+action*11+summon*7+fly*3
 shadowFX.position.set(x,.12,0);shadowFX.material.opacity=fly*.67+summon*.45
// Lines 2367-2383
 const ultGlow=lastSkill===3&&actionAge<actionSpan?.12*impact+.045*Math.sin(Math.PI*actionAge/actionSpan):0
 const dashWarp=reduced?0:Math.max(throttle()*.65,Math.min(1,dash*2)*.42,fly*.26,surgeTimer>0?.28:0,stepWarp)
 const hitPulse=reduced?0:Math.max(.19*impact,1-impactClock/.35)
 postFX(scene,camera,0,0,innerWidth,innerHeight,{
  bloom:(reduced?.10:player===10?.13+ultGlow*.28:.22+ultGlow*.78)*(settings.readable?.78:1),
  threshold:.95,
  exposure:1.09,
  clarity:reduced?.15:.32,
  vignette:.24,
  warp:dashWarp*settings.shake,
  hitPulse:hitPulse*settings.shake,
  mirrorFX:mirrorTime>0?Math.sin(Math.PI*Math.min(1,mirrorTime/1.15)):0,
  timeFX:timeStopFX,
  darkness:(player===10?.16*clamp(gesture*3):0)+(player===5&&mastery.corrupt?.26:0)+(player===20&&voidForm?.34:0)+voidFX.getDim()*.52,
  renderScale:resScale,
  skipClarity:perfTier>=1,
  skipBloom:perfTier>=2,
// Lines 2504-2505
const doomHalo=doomInscription(wardMap,galleryClock,.61)
const doomPodium=doomInscription(standardPodium.map,galleryClock,.54)
```

## src/cast.js

```js
// Lines 15-18
import {face} from './masks.js'
import {hands,star,hammerModel,shieldModel} from './relics.js'
const bodies=[0x193e70,0x171829,0xb21522,0x557745,0x1b293e,0x123966,0x212439,0x233449,0x412369,0x424c5d,0x084226]
const edge=[0xb21e27,0xa281de,gold,0x523559,silver,crimson,gold,0xffbc56,0xc088f8,0xc36a3a,steel]
// Lines 315-318
 const jet=g(foot,0,-.138,0,'thruster')
 if(im||doom||k===7){
 const mat=im?sky:doom?0x16cc6e:0xffcd45
 jewel(jet,mat,0,-.145,0,.074,.231,.076,light)
// Lines 335-335
 let c=bot?0x23474a:bodies[k],trim=edge[k],flesh=hulk?c:titan?0xa461af:0xde9467
// Lines 557-565
export function doomRig(parent,glow,bot=false){
 const root=g(parent),model=buildHero(root,10,bot)
 model.root.scale.setScalar(.746);model.root.position.y=1.175;model.root.rotation.y=pi
 const shadow=glow(parent,0x000000,2.16,1.54,.82,0,.03,0)
 // Use a floor-aligned contact shadow rather than an additive light.
 const mat=new T.MeshBasicMaterial({map:shadow.material.map,color:0x020607,transparent:true,opacity:.87,depthWrite:false})
 shadow.removeFromParent()
 const base=new T.Mesh(new T.PlaneGeometry(2.03,1.88),mat);parent.add(base);base.rotation.x=-pi/2
 return {root,shadow:base,hand:model.hand,model,pose(t,cycle,run,lean,fly,cast,summon,requested=-1,amp=0,phase=.5){
```

## src/radiance.js

```js
// Lines 13-14
export const spellColors=[0x68bcff,0xb03aff,0x42edff,0x21e77c,0x239aff,0xff9a28,0x9235fa,0xff8e29,0xe782ff,0xff5b29,0x09a64d,...night.map(n=>n.color)]
export const spellAccents=[0xe1f5ff,0xe3ddff,0xff9c35,0xafffbd,0xb2fbff,0xffde71,0xffc44a,0xffe881,0x7076ff,0xffce81,0x063322,...night.map(n=>n.accent)]
// Lines 529-530
   const bespokeDefense=s.i===1&&[1,4,5,6,8,9,11,12,13,14,16,19,20].includes(s.id)
   const bespokeUltimate=s.i===3&&[5,7,11,15,16].includes(s.id)
```

## src/tailor.js

```js
// Lines 316-327
 if(!profile)return body
 // Separate uniforms keep a boss and the player's copy of the same suit independent.
 const [tint,pitch,polish,edge]=profile
 const emitter=new T.Vector4(0,0,0,0),radiance=new T.Color()
 const secondPalm=id===10?new T.Vector3():null
 const shadowForm=body.shadowForm||{value:0}
 body.castLight={emitter,radiance,secondPalm,shadowForm}
 const material=new T.ShaderMaterial({
  side:T.DoubleSide,vertexShader:paint.vertexShader,fragmentShader:paint.fragmentShader,
  defines:id===10?{CAST_LIGHT:1,FORGE_LIGHT:1}:{CAST_LIGHT:1},
  uniforms:{grain:paint.uniforms.grain,edgeTint:{value:new T.Color(tint)},finish:{value:new T.Vector3(pitch,polish,edge)},
   shadowForm,emitter:{value:emitter},radiance:{value:radiance},secondPalm:{value:secondPalm}}
```
