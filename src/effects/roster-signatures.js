// Character silhouettes share the world-space batch and its quality budget.
const {sin,cos,PI,min,max}=Math,TAU=PI*2
export function rosterSignatures({add,mid,path,line,loop,arc,tri,bolt,mist,shard}){
 const orange=0xff6904,gold=0xffa619,ink=0x020105,violet=0x8125ed
 function seal(p,r,angle,alpha,low,dark=false){
  const color=dark?violet:orange,accent=dark?0xaf43ff:gold
  loop(p,r,.025,color,alpha)
  loop(p,r*.84,.015,accent,alpha)
  for(let j=0;j<(low?12:24);j++){
   const a=angle+j*TAU/(low?12:24),q=add(p,r*.92*cos(a),r*.92*sin(a),.01)
   const v=add(q,r*.055*cos(a+.8),r*.055*sin(a+.8))
   line(add(q,-r*.027,-r*.04),v,.014,color,alpha)
   line(v,add(q,r*.03,-r*.026),.012,accent,alpha)
  }
  for(let j=0;j<6;j++){
   const a=angle+j*TAU/6,b=a+TAU/3
   line(add(p,r*.74*cos(a),r*.74*sin(a)),add(p,r*.74*cos(b),r*.74*sin(b)),.014,color,alpha)
  }
 }
 function sorcerer(p,scale,alpha){
  // Lightweight echoes retain the high collar, goatee, boots and casting hands.
  const head=add(p,0,.31*scale)
  tri(add(head,-.06*scale,-.04*scale),add(head,.06*scale,-.04*scale),add(head,0,.08*scale),0xeab17c,alpha)
  line(add(head,-.055*scale,.045*scale),add(head,.055*scale,.055*scale),.035*scale,0x171b23,alpha)
  line(add(head,-.027*scale,-.035*scale,.01),add(head,.027*scale,-.035*scale,.01),.022*scale,0x22151b,alpha)
  tri(add(head,-.024*scale,-.04*scale),add(head,.024*scale,-.04*scale),add(head,0,-.08*scale),0x22151b,alpha)
  tri(add(p,-.09*scale,.23*scale),add(p,.09*scale,.23*scale),add(p,0,-.3*scale),0x123448,alpha)
  line(add(p,-.065*scale,.02*scale,.015),add(p,.065*scale,.02*scale,.015),.023*scale,gold,alpha)
  line(add(p,0,.19*scale,.015),add(p,0,.1*scale,.015),.025*scale,gold,alpha)
  for(const side of [-1,1]){
   tri(add(p,0,.22*scale,-.01),add(p,side*.23*scale,-.29*scale,-.01),add(p,side*.105*scale,.27*scale,-.01),0xa51d19,alpha)
   tri(add(p,side*.06*scale,.23*scale),add(p,side*.13*scale,.36*scale),add(p,side*.15*scale,.18*scale),0xb82b1c,alpha)
   line(add(p,side*.06*scale,.19*scale),add(p,side*.19*scale,.13*scale),.057*scale,0x205268,alpha)
   line(add(p,side*.19*scale,.13*scale),add(p,side*.25*scale,.21*scale),.042*scale,0x205268,alpha)
   line(add(p,side*.04*scale,-.1*scale),add(p,side*.06*scale,-.29*scale),.051*scale,0x152439,alpha)
   line(add(p,side*.06*scale,-.27*scale),add(p,side*.085*scale,-.35*scale),.041*scale,0x272026,alpha)
   const palm=add(p,side*.29*scale,.14*scale,.02)
   tri(add(palm,-.055*scale),add(palm,.055*scale),add(palm,0,.09*scale),orange,alpha)
  }
 }
 return function render({s,f,p,ground,aim,hand,studio,low}){
  // Long duplicate formations can wrap nova's temporary vector pool.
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
    // Black volume remains visible beneath the saturated violet filaments.
    for(let j=0;j<(low?4:8);j++){
     const angle=j*TAU/8-a*.4,r=.7+1.05*k
     const q=add(center,cos(angle)*r,sin(angle)*r*.9)
     mist(q,.48+k*.27,0x070036,alpha,.76,12)
     const curve=v=>add(mid(hand(j%2),q,v),.23*sin(v*11+a+j),.23*sin(v*7-a))
     path(low?8:14,curve,.14,ink,alpha,2)
     path(low?8:14,v=>add(curve(v),0,.015,.025),.027,violet,alpha,2)
    }
    seal(center,1.25+.3*k,-a*.5,alpha*.8,low,true)
    return false
   }
   for(const h of [hand(0),hand(1)])seal(h,.3+.17*k,a,alpha,low)
   if(i===0){
    bolt(hand(1),aim,.2,orange,alpha,Math.floor(f*24),low?12:24)
    bolt(hand(1),aim,.06,gold,alpha,Math.floor(f*24),low?12:24)
   }else if(i===1){
    const target=studio?add(p,1.05,-.1,.4):aim
    for(let j=0;j<(low?3:5);j++){
     const curve=v=>add(mid(hand(j%2),target,v),sin(PI*v)*sin(v*13+a+j)*.48,sin(PI*v)*cos(v*11+a+j)*.65)
     path(low?14:24,curve,.085,0xa83502,alpha,2)
     path(low?14:24,v=>add(curve(v),0,.01,.018),.025,gold,alpha,2)
     arc(target,.44+j*.055,a+j,TAU*.9,.035,orange,alpha,.9,.4)
    }
   }else if(i===2){
    for(const side of [-1,1]){
     const q=add(p,side*(.7+.65*k),-.1,-.22)
     seal(q,.76,a*side,alpha,low)
     for(let j=0;j<(low?8:20);j++){
      const angle=a+j*TAU/20
      line(add(q,.8*cos(angle),.8*sin(angle)),add(q,.99*cos(angle+.1),.99*sin(angle+.1)),.02,gold,alpha)
     }
    }
   }else{
    const count=low?24:108,columns=low?8:18,rows=count/columns
    seal(add(p,0,.28,-.8),1.65,-a*.3,alpha,low)
    for(let j=0;j<count;j++){
     const row=Math.floor(j/columns),col=j%columns
     const angle=(col/(columns-1)-.5)*PI*1.55
     const radius=1.4+row*.25
     const q=add(p,sin(angle)*radius,.13+cos(angle)*.6+(row-(rows-1)/2)*.44,-.65-row*.11)
     sorcerer(q,.57,alpha*(.66+.34*k))
     // Stagger volleys so the army reads clearly without filling the batch.
     if(j%(low?6:9)===Math.floor(f*12)% (low?6:9)){
      const target=studio?add(p,0,.1,1.25):aim
      bolt(add(q,.13,.06),target,.045,orange,alpha,j+Math.floor(f*30),low?6:10)
     }
    }
   }
   return true
  }
  if(id===4&&i===3){
   const center=studio?add(p,0,.35,-.35):aim
   for(let j=0;j<(low?4:9);j++){
    const angle=j*2.4+a,top=add(center,cos(angle)*1.6,2.7+sin(j),sin(angle)*.6)
    mist(top,.62,0x080f20,alpha,.45,3)
    bolt(top,add(center,cos(angle)*1.25,-1.1,sin(angle)),.095,0x34aaff,alpha,j+Math.floor(f*60),low?9:15)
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
    for(let j=0;j<4;j++)arc(hand(0),.3+j*.12,a+j,4.8,.045,0x48afff,alpha)
   }else{
    const color=0xa62aff
    for(let j=0;j<(low?5:9);j++){
     const q=add(p,cos(j*2.4+a)*.54,-.8+((f+j*.13)%1)*1.75)
     line(q,add(q,.1*sin(j),.18),.035,color,alpha)
    }
   }
   return true
  }
  return false
 }
}
