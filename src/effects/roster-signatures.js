// Character silhouettes share the world-space batch and its quality budget.
const {sin,cos,PI,min,max}=Math,TAU=PI*2
export function rosterSignatures({add,mid,path,line,loop,arc,tri,bolt,mist,shard}){
 const amber=0xff7300,burnt=0xff3d00,ink=0x010103,deepPurple=0x450091,violet=0x8219f0,ghost=0xd49eff
 function seal(p,r,angle,alpha,low,dark=false){
  const rim=dark?ink:burnt,color=dark?deepPurple:burnt,accent=dark?violet:amber,core=dark?ghost:0xfff2ba
  for(let q=0;q<3;q++){
   const st=angle+q*TAU/3
   arc(p,r,st,TAU*.26,.044,rim,alpha*.95,1,0,1)
   arc(p,r,st,TAU*.26,.02,dark?violet:core,alpha,1,0,1)
  }
  arc(p,r*.88,angle,dark?4.8:TAU,.02,accent,alpha*.95)
  arc(p,r*.42,-angle*1.4,dark?4.4:TAU,.018,core,alpha*.98)
  for(let q=0;q<2;q++){
   const rot=angle*(q?-.8:.8)+q*PI/4
   for(let j=0;j<4;j++){
    const a=rot+j*PI/2,b=a+PI/2
    line(add(p,r*.66*cos(a),r*.66*sin(a)),add(p,r*.66*cos(b),r*.66*sin(b)),.012,q?core:accent,alpha*.92)
   }
  }
  for(let j=0;j<6;j++){
   const a=-angle+j*TAU/6
   const petal=u=>add(p,r*.18*cos(a+u)*sin(PI*u),r*.18*sin(a+u)*sin(PI*u))
   path(6,petal,.012,accent,alpha*.88,2)
   arc(p,r*.64,a,.82,.015,color,alpha*.88)
  }
  for(let j=0;j<(low?12:18);j++){
   const a=angle+j*TAU/(low?12:18),q=add(p,r*.89*cos(a),r*.89*sin(a),.006)
   const v=add(q,r*.048*cos(a+.35),r*.048*sin(a+.35))
   line(q,v,.013,color,alpha*.94)
   if(j%3===0)line(add(q,r*.08*cos(a),r*.08*sin(a)),add(q,r*.2*cos(a+.32),r*.2*sin(a+.32)),.013,core,alpha*.88)
  }
 }
 function watoomb(s,p,hand,studio,low){
  const t=studio?s.clock*2.24/1.91:s.clock
  const settle=max(0,min(1,(t-1.55)/.45)),release=min(1,t*4),fade=min(1,max(0,(2.24-t)/.24))
  const axis=studio?0:s.target.x
  const center=[axis,studio?.1:1.48,studio?-.65:-4.2]
  const spin=5.2*t,force=max(0,1-Math.abs(((t+.25)% .4)-.2)*10)
  const n=studio?(low?5:8):(low?6:9),scale=studio?.72:1.15
  for(let j=0;j<2;j++){
   const source=hand(j),sign=j?1:-1
   seal(source,scale*(.44+.14*release),spin*sign,fade,low)
   const toward=u=>add(mid(source,center,u),sign*sin(u*PI)*(studio?.5:.72),.24*sin(u*6+spin))
   path(12,toward,studio?.095:.24,burnt,fade*.9,1,8)
   path(12,toward,studio?.048:.12,amber,fade,1,8)
   path(12,toward,studio?.02:.048,0xfff2ba,fade,1,8)
  }
  if(!studio){
   const gate1=[axis,2.02,-3.2],gate2=[axis,1.65,-9.2]
   loop(gate1,scale*(1.62-settle*.38),.085,0x084654,fade*.85)
   seal(gate1,scale*(1.6-settle*.38),spin*.55,fade*.98,low)
   loop(gate2,scale*(2.28-settle*.78),.085,amber,fade*.92)
   if(!low)loop(add(center,0,-.06,-11.5),scale*(2.55-settle*1.1),.095,0x27dbce,fade*.84)
  }
  const wSegs=studio?(low?20:30):(low?22:34)
  for(let j=0;j<n;j++){
   const angle=spin+TAU*j/n
   const wind=u=>{
    const a=angle+(7.8+5*settle)*u
    const r=studio?scale*(.68+(1-settle)*(.85+2.35*sin(PI*u))+.2*force):scale*(.78+(1-settle)*(.92+2.55*sin(PI*u))+.38*force)
    return add(center,r*cos(a),r*sin(a)*.5,studio?u*1.05:-u*(3.2+21*release))
   }
   const hue=j%3?0x22fff0:amber
   if(!studio&&!low)path(wSegs,wind,.28*scale,j%3?0x08505e:burnt,.72*fade,1,8)
   path(wSegs,wind,(studio?.075:.16+force*.06)*scale,hue,.96*fade,1,8)
   path(wSegs,wind,(studio?.028:.065)*scale,j%3?0xc4fff8:0xfff4c8,.98*fade,1,8)
   const v=(t*.84+j*.318)%1
   line(wind(v),wind(min(1,v+.025)),studio?.036:.09,j%3?0xbffff6:0xfff2ba,fade)
   if(!studio&&!low)shard(wind(1-v),.12+.03*sin(angle),angle,amber,fade,.45,burnt,0xfff2ba)
  }
  if(force>.12){
   const wavePos=add(center,0,-.88,-5.5*release)
   loop(wavePos,(1.95+force*1.75)*scale,.12*force,0x27dbce,force*fade*.9)
   if(!studio)loop(add(wavePos,0,.15,-4.5),(2.2+force*1.8)*scale,.095*force,0xffbc49,force*fade*.86)
  }
  if(settle>0){
   const tip=add(center,0,0,studio?.24:-17.5)
   loop(tip,.44+2.15*(1-settle),.16,0xffbc49,fade)
   if(!studio){
    seal(add(center,0,.1,-14.5),1.65-settle*.45,-spin*1.8,fade*.94,low)
    for(let j=0;j<6;j++){
     const fang=j*TAU/6+spin
     line(tip,add(tip,cos(fang)*1.95*settle,sin(fang)*1.15*settle,1.2),.1,j%2?0x22fff0:0xffc13b,fade)
    }
   }
   path(2,u=>mid(center,tip,u),(studio?.26:.72)*settle,0x27dbce,fade,1,8)
   path(2,u=>mid(center,tip,u),(studio?.11:.3)*settle,0xffffff,fade,1,8)
  }
 }
 return function render({s,f,p,ground,aim,hand,studio,low}){
  // Keep the target stable while the temporary vector pool wraps.
  aim=aim.slice()
  const {id,i}=s,k=sin(PI*f),alpha=min(1,f*8,(1-f)*4),a=f*TAU
  if(i===3&&id===7){
   const center=studio?add(p,0,.15,-.48):aim,r=1.15+.32*k
   for(let j=0;j<24;j++){
    const angle=j*TAU/24,next=angle+TAU/24
    tri(center,add(center,r*cos(angle),r*sin(angle)),add(center,r*cos(next),r*sin(next)),ink,alpha)
    const flame=add(center,cos(angle)*(r+.2+.2*sin(a*3+j)),sin(angle)*(r+.2+.2*sin(a*3+j)))
    shard(flame,.17+.1*k,angle+a,0xff8a0d,alpha,.25,0x661b05,0xffc03c)
   }
   loop(center,r,.065,0xffa11a,alpha)
   for(let j=0;j<(low?5:10);j++){
    const angle=j*2.4+a,q=add(center,cos(angle)*(r+.5),sin(angle)*(r+.5),.12)
    shard(q,.19,angle,0xffcb4d,alpha,.2,0xb95508,0xffe28a)
   }
   return true
  }
  if(i===3&&id===11){
   const center=studio?add(p,0,-.15,.55):aim
   // The sentence burns at the victim, rather than a beam from the rider's eyes.
   for(let j=0;j<(low?8:16);j++){
    const angle=j*2.4,q=add(center,cos(angle)*.62,-.7+((f+j*.17)%1)*1.65,sin(angle)*.3)
    shard(q,.16+.08*k,angle+a,0xff4b08,alpha,.27,0x480b02,0xffa220)
    if(j%2===0)arc(add(center,0,-.45+j*.06),.58,a+j,4.4,.04,0x84452a,alpha,.14,.7)
   }
   for(const side of [-1,1]){
    const eye=add(center,side*.2,.2,.1)
    tri(eye,add(eye,side*.15,.07),add(eye,side*.12,-.1),0xffa316,alpha)
   }
   return true
  }
  if(i===3&&id===16){
   const target=studio?add(p,1.1,-.6,.5):aim
   for(let j=0;j<(low?6:14);j++){
    const phase=(f*2+j*.13)%1,angle=j*2.4
    const from=add(target,cos(angle)*1.5,2.8+sin(j),-.5),q=mid(from,target,phase)
    shard(q,.16+.09*(j%3),a+j,0xb9bdc7,alpha,.4,0x303342,0xe64eff)
    line(q,mid(from,target,max(0,phase-.16)),.045,0x9f29de,alpha)
   }
   for(let j=0;j<3;j++)arc(target,.45+j*.22,-a+j,4.8,.04,0xd43bff,alpha,.25,.6)
   return true
  }
  if(i===3&&id===15){
   const target=studio?add(p,.9,-.1,.65):aim
   for(let j=0;j<(low?8:14);j++){
    const angle=j*TAU/(low?8:14)
    line(target,add(target,cos(angle)*.95,sin(angle)*1.25),.018,0xe4eff3,alpha)
   }
   for(let j=1;j<=4;j++)loop(target,j*.23,.018,0xaed5e5,alpha,1.25)
  }
  if(id===5){
   if(s.dark){
    const center=add(p,0,.35,-.67)
    // Pure pitch-black volume with haunted deep-purple tendrils and demonic broken-arc mandalas.
    for(let j=0;j<(low?4:8);j++){
     const angle=j*TAU/8-a*.4,r=.7+1.05*k
     const q=add(center,cos(angle)*r,sin(angle)*r*.9)
     mist(q,.48+k*.27,0x060012,alpha,.76,18)
     const curve=v=>add(mid(hand(j%2),q,v),.23*sin(v*11+a+j),.23*sin(v*7-a))
     path(low?8:14,curve,.32,ink,alpha,2)
     path(low?8:14,v=>add(curve(v),0,.015,.025),.135,j%2?violet:deepPurple,alpha,2,8)
     path(low?8:14,v=>add(curve(v),0,.02,.03),.048,ghost,alpha*.94,2,8)
    }
    seal(center,1.25+.3*k,-a*.5,alpha*.9,low,true)
    return false
   }
   if(i<3)return false
   watoomb(s,p,hand,studio,low)
   return true
  }
  if(id===4&&i===3){
   const center=studio?add(p,0,.35,-.35):aim
   for(let j=0;j<(low?4:9);j++){
    const angle=j*2.4+a,top=add(center,cos(angle)*1.6,2.7+sin(j),sin(angle)*.6)
    mist(top,.62,0x080f20,alpha,.45,3)
    bolt(top,add(center,cos(angle)*1.25,-1.1,sin(angle)),.095,0xffb12f,alpha,j+Math.floor(f*60),low?9:15)
   }
  }
  if(id===13){
   const center=i===0?hand(0):ground
   for(let j=0;j<(low?4:8);j++){
    const angle=j*TAU/8+a,end=add(center,cos(angle)*(1.2+k),sin(angle)*.8,-.3)
    const curve=v=>add(mid(center,end,v),.2*sin(v*9+a+j)*sin(PI*v),.22*cos(v*11-a)*sin(PI*v))
    path(low?8:16,curve,.13*(.5+k),ink,alpha,2)
    path(low?8:16,v=>add(curve(v),.018,.02,.03),.022,0xa80d2b,alpha,2)
   }
  }
  if(i===1&&[1,4,6,8,9,11,12,14,16,19].includes(id)){
   // Replace inherited force bubbles with each hero's physical defense silhouette.
   if(id===16){
    for(let j=0;j<(low?7:14);j++){
     const angle=a+j*2.4,q=add(p,cos(angle)*(.7+k*.5),sin(angle)*.6,-.1)
     tri(q,add(q,.18,.15),add(q,-.07,.24),0xb5b3c6,alpha)
     line(q,studio?add(p,1,-.3,.5):aim,.025,0xc52ee0,alpha)
    }
   }else if(id===9){
    for(const side of [-1,1])for(let j=0;j<5;j++)line(add(hand(side>0?1:0),side*.16,j*.12),add(hand(side>0?1:0),side*.27,j*.12+.07),.045,0xd0dbe5,alpha)
   }else if(id===19){
    for(let j=0;j<(low?8:16);j++){
     const v=min(1,f*2+j*.02),angle=j*2.4
     const q=add(p,cos(angle)*(.2+(1-v)),sin(angle)*(.3+(1-v)),.18)
     shard(q,.09+j%3*.02,angle+f,0x808794,alpha,.65,0x252734,0xff1737)
     if(j%2===0)line(q,add(p,0,-.05,.22),.016,0xff2236,alpha)
    }
   }else if(id===14){
    for(let j=0;j<(low?5:10);j++){
     const angle=j*2.4,start=add(p,cos(angle)*.85,sin(angle)*.8,-.12)
     const curve=v=>add(mid(start,p,v),.17*sin(v*13+a+j),.12*sin(v*11-a+j))
     path(low?8:16,curve,.13,ink,alpha,2)
     path(low?8:16,v=>add(curve(v),.015,.022,.027),.025,0xb5b6c4,alpha,2)
    }
   }else if(id===12){
    for(let j=0;j<7;j++)arc(add(p,0,-.64+j*.17),.34,a+j*.44,3.7,.075,0xc7d8e6,alpha,.15,.5)
    arc(add(p,0,.98,-.2),.28,-.5,4.5,.055,0xe3edff,alpha)
   }else if(id===6){
    for(let j=0;j<(low?7:14);j++){
     const q=studio?add(p,1.1+cos(j)*.4,sin(j*2.4)*.5,.4):add(aim,cos(j)*.7,sin(j)*.7)
     shard(q,.12*(1-f)+.03,j+a,0xf3492c,alpha,.65,0x421240,0xffa944)
     line(q,add(q,.2*sin(a+j),.22),.025,0xd14174,alpha)
    }
   }else if(id===8){
    for(const side of [-1,1]){
     const q=add(p,side*(.3+.65*k),.1,-.25)
     for(let j=0;j<5;j++)line(add(q,0,-.6+j*.25),add(q,side*.21,-.55+j*.25),.09,0x744bb1,alpha*(1-f))
     arc(q,.4,a*side,4.8,.024,0xcaa0ff,alpha)
    }
   }else if(id===11){
    for(let j=0;j<(low?7:14);j++){
     const angle=j*2.4,q=add(p,cos(angle)*.45,-.6+((f+j*.13)%1)*1.7,sin(angle)*.2)
     shard(q,.12,j+a,0xff4508,alpha,.2,0x501308,0xff9b17)
    }
   }else if(id===4){
    for(let j=0;j<4;j++)arc(hand(0),.3+j*.12,a+j,4.8,.045,0xffdf86,alpha)
   }else{
    const color=0xa62aff
    for(let j=0;j<(low?5:9);j++){
     const q=add(p,cos(j*2.4+a)*.54,-.8+((f+j*.13)%1)*1.75)
     line(q,add(q,.1*sin(j),.18),.035,color,alpha)
    }
   }
   return false
  }
  return false
 }
}
