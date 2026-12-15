// Dynamics are visual only. Contact, invulnerability and lane tests stay on the simulation clock.
const {sin,cos,PI,abs,min,max}=Math
const cap=t=>min(1,max(0,t)),beat=(t,mid,width)=>Math.exp(-(((t-mid)/width)**2))
export const cadence=[1,1.14,1,.78,.94,.96,.82,1.02,.99,.81,.89,1,.99,.84,.88,1.15,.67,1.1,.96,.82]
// Weight, roll on sidestep, shoulder lead and forward drive
const traits=[
 [1,.21,.37,.14],[.65,.39,.56,.24],[1,.25,.18,.09],[1.8,.19,.52,.25],
 [1.26,.28,.51,.2],[.72,.17,.32,.063],[1.4,.16,.29,.11],[.8,.28,.19,.1],
 [.63,.23,.28,.08],[1.65,.15,.43,.25],[1.17,.13,.24,.085],[1,.3,.57,.16],
 [.68,.34,.48,.22],[1.22,.28,.68,.2],[1.41,.37,.52,.28],[.53,.48,.47,.25],
 [.51,.13,.36,.055],[1.08,.41,.62,.28],[.71,.28,.53,.116],[1.3,.18,.26,.084]]
export function perform(body,k,t,cycle,bank,air,phase,jump,land,slot,f,calm,stage=false){
 const {torso,head,arms}=body.model||body
 const [mass,roll,lead,drive]=traits[k],scale=calm?.32:1
 const running=stage?0:(1-air)*(1-jump)*(k===16?.08:1),w=sin(cycle),stride=scale*running
 const strike=slot===0,defend=slot===1,move=slot===2,big=slot===3
 const active=slot>=0&&f>=0&&f<1
 const envelope=active?sin(PI*f)**.63*scale:0
 const pull=active?beat(f,.145,.094)*cap(f*14)*scale:0
 const snap=active?beat(f,.36,.12)*scale:0
 const recoil=active?beat(f,.54,.16)*scale:0
 const cut=strike||big,rapid=k===1||k===17||k===14||k===12
 const slash=rapid||k===13||k===11
 const magic=k===18||k===5||k===8||k===10
 const flip=rapid?(big?3:1.5):1,combo=sin((f-.14)*PI*2*flip)*envelope
 const turn=cut?lead*(slash?combo:pull-.88*snap+.33*recoil):0
 const sink=land*mass*scale+abs(bank)*stride*.27
 const slide=bank*roll*scale
 torso.rotation.y+=turn+.083*w*stride-.39*slide
 torso.rotation.z+=slide*(stage?0:1)-.059*w*stride+(slash&&cut?.17*combo:0)
 torso.rotation.x+=.17*sink+.043*cos(2*cycle-.53)*stride+drive*(move&&!air?envelope:cut?snap-.67*pull:0)
 torso.position.y-=.084*sink+.027*stride*mass*cos(cycle*2-.4)+.044*pull
 head.rotation.y-=.51*turn+.047*stride*w+.41*slide
 head.rotation.z-=.61*slide
 head.rotation.x-=.106*sink+.05*snap
 const sweep=stride*sin(cycle-.38),press=(.5+.5*cos(2*cycle+.52))*stride
 const chase=bank*stride,pivot=(snap-pull)*envelope
 const fast=k===1||k===15||k===17,heavy=k===3||k===9||k===14
 torso.rotation.x+=drive*(.53*press+.31*abs(chase))
 torso.rotation.y+=lead*(.21*sweep-.39*chase)
 torso.rotation.z-=.067*sweep+.084*chase
 head.rotation.x-=.065*press;head.rotation.y-=.087*sweep-.18*chase
 if(cut){
  if(fast){torso.rotation.y+=.34*combo;torso.rotation.z+=.19*pivot}
  else if(k===6){torso.rotation.y-=.58*pivot;head.rotation.y+=.29*pivot}
  else if(k===2){torso.rotation.x+=.27*pull-.22*snap+.15*recoil;head.rotation.x+=.14*pivot}
  else if(k===11||k===4||k===13){torso.rotation.y+=.5*pivot;head.rotation.y-=.3*pivot}
  else if(magic||k===16||k===7){torso.rotation.z+=.12*combo;head.rotation.x-=.19*pivot}
 }
 const bankAir=air*scale,wind=sin(t*3.71+phase*5)*bankAir
 if(k===2){torso.rotation.x+=.19*wind-.15*bankAir*abs(bank)-(big?.31*envelope:0);head.rotation.x-=.14*wind}
 if(k===15){torso.rotation.z+=.46*sin(phase*2*PI)*bankAir;torso.rotation.y+=.33*wind}
 if(k===16){torso.rotation.y+=.16*wind;torso.rotation.x-=.091*bankAir}
 if(k===13||k===7||k===12)torso.rotation.x+=.135*wind
 if((k===3||k===9)&&big)torso.rotation.x+=.61*(recoil-pull*.47)
 if(k===11&&move)torso.rotation.z+=.21*combo
 for(const {s,a,el,leg,knee,foot} of arms){
  const back=max(0,s*cos(cycle-.48)),push=stride*back
  leg.rotation.x-=.29*sink+.13*push-.12*bankAir*s*sin(phase*PI)
  knee.rotation.x+=.56*sink+.21*push+.29*max(0,s*slide)
  foot.rotation.x-=.13*sink+.22*stride*s*cos(cycle+.37)
  leg.rotation.z+=.44*slide+.083*s*abs(slide)
  a.rotation.z+=.61*slide+.09*s*push
  a.rotation.x+=.13*s*stride*sin(cycle-.59)*(1-envelope)
  el.rotation.x-=.16*push
  if(k===2||k===10||k===19){a.rotation.z+=s*.12*wind+.52*slide*air;leg.rotation.x+=.13*wind*s}
  if(k===4&&s<0)a.rotation.x-=.23*wind
  if(k===15){knee.rotation.x+=.33*s*wind;leg.rotation.x-=.48*s*wind}
  const liftToe=stride*max(0,-s*cos(cycle+.36))
  leg.rotation.x+=.19*s*sweep-.21*liftToe-.16*abs(chase)
  knee.rotation.x+=liftToe*(fast?.39:heavy?.15:.25)+.28*abs(chase)
  foot.rotation.x+=.32*liftToe-.17*max(0,s*sweep)
  a.rotation.x+=s*sweep*(heavy?.26:fast?.23:.115)
  a.rotation.z+=s*(heavy?.17:fast?.08:.041)*press
  el.rotation.x-=.18*s*sweep
  if(!active)continue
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
}
