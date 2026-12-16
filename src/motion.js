import {castPose} from './heroes/cast-pose.js'
// Dynamics are visual only. Contact, invulnerability and lane tests stay on the simulation clock.
const {sin,cos,PI,abs,min,max}=Math
const cap=t=>min(1,max(0,t)),beat=(t,mid,width)=>Math.exp(-(((t-mid)/width)**2))
export const cadence=[1,1.14,1,.78,.94,.96,.82,1.02,.99,.81,.89,1,.99,.84,.88,1.15,.67,1.1,.96,.82,.72]
// Weight, roll on sidestep, shoulder lead and forward drive
const traits=[
 [1,.21,.37,.14],[.65,.39,.56,.24],[1,.25,.18,.09],[1.8,.19,.52,.25],
 [1.26,.28,.51,.2],[.72,.17,.32,.063],[1.4,.16,.29,.11],[.8,.28,.19,.1],
 [.63,.23,.28,.08],[1.65,.15,.43,.25],[1.17,.13,.24,.085],[1,.3,.57,.16],
 [.68,.34,.48,.22],[1.22,.28,.68,.2],[1.41,.37,.52,.28],[.53,.48,.47,.25],
 [.51,.13,.36,.055],[1.08,.41,.62,.28],[.71,.28,.53,.116],[1.3,.18,.26,.084],[.82,.26,.42,.18]]
export function perform(body,k,t,cycle,bank,air,phase,jump,land,slot,f,calm,stage=false){
 const {torso,head,arms}=body.model||body
 const [mass,roll,lead,drive]=traits[k],scale=calm?.32:1
 const running=stage?0:(1-air)*(1-jump)*(k===16?.08:k===20?0:1),w=sin(cycle),stride=scale*running
 const strike=slot===0,defend=slot===1,move=slot===2,big=slot===3
 const active=slot>=0&&f>=0&&f<1
 const envelope=active?sin(PI*f)**.63*scale:0
 const pull=active?beat(f,.145,.094)*cap(f*14)*scale:0
 const snap=active?beat(f,.36,.12)*scale:0
 const recoil=active?beat(f,.54,.16)*scale:0
 const cut=strike||big,rapid=k===1||k===17||k===14||k===12
 const slash=rapid||k===13||k===11
 const magic=k===18||k===5||k===8||k===10
 const flip=k===1?(big?1:.67):rapid?(big?3:1.5):1,combo=sin((f-.14)*PI*2*flip)*envelope
 const turn=cut?lead*(slash?combo:pull-.95*snap+.36*recoil):0
 const sink=land*mass*scale+abs(bank)*stride*.34
 const launchLift=jump*scale*(1-jump)*.28
 const slide=bank*roll*scale
 const bankSpring=bank*(1-.45*abs(bank))*scale
 torso.rotation.y+=turn+.105*w*stride-.46*slide
 torso.rotation.z+=slide*(stage?0:1.22)-.074*w*stride+.12*bankSpring+(slash&&cut?.21*combo:0)
 torso.rotation.x+=.21*sink+.054*cos(2*cycle-.53)*stride+drive*(move&&!air?envelope:cut?snap-.74*pull:0)-launchLift
 torso.position.y-=.098*sink+.034*stride*mass*cos(cycle*2-.4)+.048*pull
 head.rotation.y-=.54*turn+.052*stride*w+.44*slide
 head.rotation.z-=.64*slide
 head.rotation.x-=.124*sink+.058*snap-launchLift*.45
 // Delayed settling after contact. Zero displacement and velocity at both ends.
 if(active&&f>.4){
  const u=(f-.4)/.6
  const settle=sin(PI*u)**2*sin((2.65-.37*mass)*PI*u)*scale
  const sway=settle*(big?.115:strike?.078:defend?.049:.061)
  torso.rotation.x-=sway*mass
  torso.rotation.y+=sway*lead*(slash?-1:1)
  torso.position.y-=.17*sway*mass
  head.rotation.x+=.54*sway*mass
  for(const {a,el,s} of arms){
   a.rotation.x+=sway*(1+.35*s)
   el.rotation.x-=sway*(magic?.56:.92)
  }
 }
 const sweep=stride*sin(cycle-.38),press=(.5+.5*cos(2*cycle+.52))*stride
 const chase=bank*stride,pivot=(snap-pull)*envelope
 const fast=k===1||k===15||k===17,heavy=k===3||k===9||k===14
 torso.rotation.x+=drive*(.65*press+.39*abs(chase))
 torso.rotation.y+=lead*(.28*sweep-.46*chase)
 torso.rotation.z-=.084*sweep+.098*chase
 head.rotation.x-=.076*press;head.rotation.y-=.1*sweep-.21*chase
 if(air&&!stage)torso.position.y+=.038*sin(t*3.1+phase*3)*scale
 if(cut){
  if(fast){torso.rotation.y+=.42*combo;torso.rotation.z+=.25*pivot}
  else if(k===6){torso.rotation.y-=.68*pivot;head.rotation.y+=.33*pivot}
  else if(k===2){torso.rotation.x+=.32*pull-.26*snap+.19*recoil;head.rotation.x+=.16*pivot}
  else if(k===11||k===4||k===13){torso.rotation.y+=.58*pivot;head.rotation.y-=.34*pivot}
  else if(magic||k===16||k===7){torso.rotation.z+=.17*combo;head.rotation.x-=.23*pivot}
 }
 // Delay shoulder recovery relative to foot contact. Heavier rigs settle later.
 const transfer=stride*sin(cycle-.21*mass)
 const settle=active?scale*beat(f,.73,.112)*sin(PI*f):0
 const push=scale*(active?(pull*.8-snap+settle*.24):0)
 torso.rotation.y+=transfer*lead*.19+push*(magic?.12:.2)
 torso.rotation.x+=.045*stride*mass*cos(2*cycle-.87)+settle*.055*mass
 head.rotation.y-=transfer*lead*.13+push*.11
 head.rotation.z-=bankSpring*.087
 for(const {a,el,s,knee,leg,foot} of arms){
  const recovery=max(0,s*transfer)
  leg.rotation.x-=s*transfer*(fast?.115:.067)
  knee.rotation.x+=recovery*(fast?.19:.10)
  foot.rotation.x-=recovery*.12
  leg.rotation.z+=bankSpring*.094*stride
  if(!active){
   a.rotation.x+=s*stride*(fast?.19:.113)*sin(cycle-.34)
   el.rotation.x-=.096*recovery
  }
  a.rotation.z+=s*(.064*settle+.08*abs(bankSpring)*stride)
 }
 const bankAir=air*scale,wind=sin(t*3.71+phase*5)*bankAir
 if(k===2){torso.rotation.x+=.21*wind-.17*bankAir*abs(bank)-(big?.34*envelope:0);head.rotation.x-=.15*wind}
 if(k===15){torso.rotation.z+=.49*sin(phase*2*PI)*bankAir;torso.rotation.y+=.35*wind}
 if(k===16){torso.rotation.y+=.18*wind;torso.rotation.x-=.1*bankAir}
 if(k===13||k===7||k===12)torso.rotation.x+=.15*wind
 if((k===3||k===9)&&big)torso.rotation.x+=.66*(recoil-pull*.49)
 if(k===11&&move)torso.rotation.z+=.23*combo
 for(const {s,a,el,leg,knee,foot} of arms){
  const back=max(0,s*cos(cycle-.48)),push=stride*back
  leg.rotation.x-=.32*sink+.15*push-.13*bankAir*s*sin(phase*PI)
  knee.rotation.x+=.61*sink+.24*push+.31*max(0,s*slide)
  foot.rotation.x-=.14*sink+.26*stride*s*cos(cycle+.37)
  leg.rotation.z+=.47*slide+.088*s*abs(slide)
  a.rotation.z+=.64*slide+.095*s*push
  a.rotation.x+=.14*s*stride*sin(cycle-.59)*(1-envelope)
  el.rotation.x-=.18*push+.06*press
  if(k===2||k===10||k===19||k===20){a.rotation.z+=s*.12*wind+.52*slide*air;leg.rotation.x+=.13*wind*s}
  if(k===4&&s<0)a.rotation.x-=.23*wind
  if(k===15){knee.rotation.x+=.33*s*wind;leg.rotation.x-=.48*s*wind}
  const liftToe=stride*max(0,-s*cos(cycle+.36))
  leg.rotation.x+=.21*s*sweep-.23*liftToe-.17*abs(chase)
  knee.rotation.x+=liftToe*(fast?.43:heavy?.17:.28)+.3*abs(chase)
  foot.rotation.x+=.36*liftToe-.19*max(0,s*sweep)
  a.rotation.x+=s*sweep*(heavy?.3:fast?.27:.15)
  a.rotation.z+=s*(heavy?.19:fast?.095:.05)*press
  el.rotation.x-=.22*s*sweep
  if(!active)continue
  // Each pose is evaluated from normalized cast time, including recovery.
  const reach=snap-.47*pull+.18*recoil
  const sweepArm=(out,bend,raise)=>{
   a.rotation.z+=s*out*envelope
   el.rotation.x+=bend*reach
   a.rotation.x+=raise*reach
  }
  switch(k){
   case 0:if(s<0)sweepArm(defend?.32:.16,-.41,.31);break
   case 1:
    sweepArm(big?.67:-.18,-.32,s*.53)
    knee.rotation.x+=.53*envelope;leg.rotation.x-=.33*envelope
    break
   case 2:sweepArm(big?.52:.06,.24,move?.43:-.16);break
   case 3:sweepArm(.24,-.34,big?.46:-.19);break
   case 4:if(s<0)sweepArm(.32,-.24,.51);break
   case 5:a.rotation.y+=s*.56*combo;sweepArm(.13,.31,-.13);break
   case 6:if(s<0)sweepArm(.29,-.34,.23);break
   case 7:sweepArm(.46,.27,.15);break
   case 8:sweepArm(.28,s*.38,s*.25);break
   case 9:sweepArm(-.16,-.39,.28);break
   case 11:if(!move)sweepArm(.19,.36,s*.49);break
   case 12:sweepArm(.32,-.21,s*.29);break
   case 13:sweepArm(.26,-.29,s*.32);break
   case 14:sweepArm(.47,-.36,-.27);break
   case 15:leg.rotation.x+=s*.61*envelope;knee.rotation.x+=.33*envelope;break
   case 16:sweepArm(.34,.22,-.19);break
   case 17:sweepArm(.16,-.19,s*.27);a.rotation.y+=s*.44*combo;break
   case 18:sweepArm(.23,s*.34,-.19);break
   case 19:sweepArm(.49,.15,.22);break
   case 20:sweepArm(big?.56:.16,-.17,s*.23);break
  }
  if(cut){
   el.rotation.x-=(heavy?.36:.21)*pull
   if(fast){a.rotation.y+=.64*s*combo;el.rotation.x+=.32*pivot}
   if(k===2&&big){a.rotation.x+=.61*snap;a.rotation.z-=s*.36*pull}
   if(k===6&&s>0){el.rotation.x+=.57*snap;a.rotation.x-=.27*snap}
   if(k===4&&s<0)a.rotation.x+=.71*pivot
   if(stage){leg.rotation.x-=.25*pull+.21*recoil*s;knee.rotation.x+=.46*pull+.24*recoil}
  }
  if(cut){
   if(slash){
    a.rotation.x+=.67*s*combo-.25*envelope
    a.rotation.z+=s*(.35*envelope-.47*abs(combo))
    el.rotation.x+=.25*s*combo
   }else if(magic||k===16){
    a.rotation.z+=s*(.54*snap-.26*pull+.16*combo)
    el.rotation.x+=.37*snap-.41*pull
    a.rotation.y+=.38*s*combo
   }else if(big&&(k===3||k===9)){a.rotation.x+=1.52*recoil-.32*pull;el.rotation.x+=.19*recoil}
   else if(s>0||big||k===4){
    a.rotation.x+=.46*pull-.27*snap+.16*recoil
    a.rotation.z+=s*(.19*pull-.13*snap)
    el.rotation.x-=.53*pull
   }
  }
  if(defend){
   a.rotation.x+=.42*pull-.23*recoil
   a.rotation.z+=s*(magic||k===16?.47:rapid?.18:.3)*combo
   el.rotation.x+=.32*snap
  }
  if(move&&!air){a.rotation.x+=.38*s*combo;leg.rotation.x-=.34*s*combo}
 }
 if(active)castPose(body.model||body,k,slot,f,scale)
}
