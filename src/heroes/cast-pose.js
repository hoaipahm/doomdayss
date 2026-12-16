// Lead, weight transfer, release and follow-through at the normalized contact beat.
// Amounts are radians. The base rig still owns the fingers, wrist constraints and gait.
const styles=[
 // throw, brace, charge, rally
 [[.37,.11,.19],[.09,.13,.29],[.17,.17,.15],[.22,-.12,.32]],
 [[.39,.12,.12],[.11,.08,.21],[.29,.22,.26],[.23,-.19,.46]],
 [[.16,-.05,.14],[.07,.05,.18],[.08,.11,.26],[.04,-.22,.43]],
 [[.35,.25,.15],[.13,-.16,.27],[.16,.2,.37],[.05,.31,.42]],
 [[-.4,.13,.24],[-.16,.08,.32],[-.13,-.14,.22],[-.23,-.23,.38]],
 [[.21,.06,.26],[.12,-.05,.18],[.25,.12,.33],[.16,-.16,.43]],
 [[.24,.08,.23],[.12,.06,.17],[.18,-.08,.31],[.19,-.11,.32]],
 [[.19,.11,.26],[.11,-.11,.25],[.13,.13,.23],[.06,-.19,.38]],
 [[.18,.08,.22],[.09,-.07,.25],[.16,.14,.29],[.1,-.19,.38]],
 [[.31,.22,.19],[.06,.13,.21],[.21,.2,.18],[.04,.27,.35]],
 [[.32,.1,.28],[.11,.08,.35],[.08,-.16,.33],[.17,-.19,.49]],
 [[-.34,.13,.28],[-.16,.04,.22],[0,0,0],[.04,.12,.1]],
 [[.28,.1,.19],[.09,-.05,.22],[.11,.14,.33],[.17,.21,.4]],
 [[-.31,.11,.26],[-.1,.1,.21],[-.12,.08,.36],[-.21,-.2,.33]],
 [[.28,.18,.28],[.16,.09,.14],[.33,.21,.32],[.07,.28,.47]],
 [[.23,.1,.15],[.19,.08,.25],[.37,.21,.34],[.08,.12,.41]],
 [[-.21,-.06,.32],[-.09,-.07,.31],[-.07,-.08,.3],[-.12,-.17,.48]],
 [[.43,.19,.18],[.16,-.09,.16],[.26,.25,.33],[.39,.23,.37]],
 [[.29,.07,.22],[.12,-.08,.36],[.35,.1,.23],[.13,-.18,.42]],
 [[.05,-.06,.13],[.04,.07,.11],[.03,.14,.14],[.07,-.16,.29]],
 [[.07,-.08,.24],[.04,-.11,.21],[.05,.17,.37],[.07,-.23,.49]],
 [[-.27,.19,.29],[-.11,.1,.33],[-.21,.17,.28],[-.16,-.21,.38]]
]

export function castPose(rig,id,slot,f,scale){
 if(slot<0||f<=0||f>=1||!Number.isFinite(f))return
 const style=id===20&&rig.getVoid?.()?21:id
 const [twist,pitch,spread]=styles[style][slot]
 const envelope=Math.sin(Math.PI*f)*scale
 const pulse=(time,width)=>Math.exp(-(((f-time)/width)**2))*envelope
 const load=pulse(.17,.12),hit=pulse(.36,.106),settle=pulse(.62,.18)
 const beat=hit-.75*load-.29*settle
 const {torso,head,arms}=rig
 const contact=Math.min(1,hit*1.18)
 const aim=(joint,x,y,z,w=contact)=>{
  const r=joint.rotation
  r.set(r.x+(x-r.x)*w,r.y+(y-r.y)*w,r.z+(z-r.z)*w)
 }
 // Shoulder drive, staggered recoil and weight transfer.
 if(id!==10){
  const magic=id===5||id===6||id===8||id===16||id===18
  const recoil=pulse(.472,.084),returning=pulse(.71,.14)
  const force=slot===3?1.28:slot===2?.83:1
  const tilt=(magic?-.08:.14)*(load-recoil)*force
  torso.rotation.x+=tilt
  head.rotation.x-=tilt*.74
  torso.rotation.z+=twist*(load-.76*recoil+.28*returning)
  for(const {s,a,el,knee} of arms){
   const lag=pulse(s>0?.485:.527,.106)
   a.rotation.x+=force*(.21*load-.17*hit+.14*lag)
   a.rotation.z+=s*force*(magic?.32:.18)*(hit-.62*lag)
   el.rotation.x+=force*(.24*hit-.22*lag)
   if(!magic&&slot!==2)knee.rotation.x+=.12*(load+lag)
   if(id===5&&rig.root.userData.corrupt){
    const spiral=Math.sin(f*Math.PI*(slot===0?6:3)+s)*envelope
    a.rotation.z+=s*(spiral*.42+.32*load)
    a.rotation.y+=s*.36*(hit-returning)
    el.rotation.x-=.42*load+.27*spiral
   }
  }
 }
 const roll=twist*beat
 torso.rotation.y+=roll
 torso.rotation.x+=pitch*beat
 head.rotation.y-=roll*.64
 head.rotation.x-=pitch*beat*.61
 const heavy=id===3||id===9||id===14
 if(heavy)torso.position.y-=.064*load+.035*settle
 if(id===3&&slot===0){
  // Square the chest before the palms meet, with a short recoil into the hips.
  const clap=Math.min(1,1.32*pulse(.368,.146))
  aim(torso,.21,0,0,clap)
  aim(head,-.12,0,0,clap)
  torso.position.y-=.105*load+.086*settle
 }
 if(id===3&&slot===3){torso.position.y-=.27*hit;torso.rotation.x+=.74*hit-.28*load;head.rotation.x-=.37*hit}
 if(id===1&&slot===2){torso.rotation.x+=.49*hit;head.rotation.x-=.34*hit}
 if(id===4&&slot===3){head.rotation.x-=.26*load;torso.rotation.z+=.17*beat}
 if(id===11&&slot===3)head.rotation.x+=.16*hit
 if(id===15&&slot===1)head.rotation.y+=.31*(hit-settle)
 // Keep the torso over the support leg while reaching or withdrawing.
 const wind=Math.min(1,pulse(.18,.109)*1.73)
 const follow=pulse(.55,.145)
 // Brace the hips first; the release travels through the chest into the emitter.
 if(id===2){
  torso.rotation.x+=(slot===3?.24:.11)*wind-(slot===3?.19:.08)*follow
  torso.position.y-=.055*wind
  head.rotation.x-=.12*(wind-follow)
 }
 if(id===4){
  torso.rotation.y-=.23*wind-.17*follow
  torso.position.y-=.06*wind
  if(slot===1)torso.rotation.z+=.14*(wind-contact)
 }
 if(id===13){
  torso.rotation.y-=.38*wind-.27*follow
  torso.rotation.x+=.14*wind-.11*contact
  head.rotation.y+=.2*(wind-follow)
  torso.position.y-=.075*wind+.04*follow
 }
 if(id===14){
  const bite=slot===3
  const lunge=bite?Math.min(1,pulse(.41,.106)*1.14):contact
  torso.rotation.x+=(bite?.55:.29)*lunge-.33*wind
  head.rotation.x-=(bite?.42:.27)*lunge+.22*wind
  head.rotation.z+=(bite?.25:.09)*(lunge-follow)
  torso.position.y-=.15*wind+.09*follow
 }
 if(id===20){
  const dark=style===21
  torso.rotation.x+=(slot===2?.6:dark?.32:-.18)*contact+.15*wind
  head.rotation.x-=(slot===2?.48:dark?.27:-.13)*contact
  torso.rotation.z+=(dark?-.16:.11)*(contact-follow)
  torso.position.y+=.16*hit-.11*wind
 }
 for(const {s,a,el,leg,knee,foot} of arms){
  const lead=s*twist>0
  const reach=slot===0&&!lead?.38:1
  a.rotation.z+=s*spread*reach*(hit-.59*load+.21*settle)
  el.rotation.x+=reach*spread*(.48*hit-.73*load-.18*settle)
  if(slot===0)a.rotation.x+=(lead?-.17:.12)*beat
  if(id===1){
   const rake=Math.sin((f-.18)*Math.PI*4)*envelope
   if(slot===0||slot===3){
    a.rotation.y+=s*.64*rake
    a.rotation.x-=.4*hit
    el.rotation.x+=.36*hit-.35*load
   }
   if(slot===2){a.rotation.x-=.72*hit;knee.rotation.x+=.58*(lead?load:hit)}
  }
  if((id===3||id===9)&&slot===3){
   // Let both fists meet the floor under the shoulders at the same instant.
   const smash=Math.min(1,1.18*pulse(.39,.145))
   if(s<0){
    torso.position.y+=(-.31-torso.position.y)*smash
    aim(torso,1.16,0,0,smash)
    aim(head,-.79,0,0,smash)
   }
   aim(a,-1.08,0,-s*.17,smash)
   aim(el,-.22,0,0,smash)
   knee.rotation.x+=.52*smash
  }
  if(id===1&&slot===2){
   aim(a,-1.57-torso.rotation.x,0,s*.46)
   aim(el,-.26,0,0)
  }
  if(id===4&&s<0&&slot===3){
   aim(a,-2.95,0,-.48)
   aim(el,-.19,0,0)
  }
  if(id===5){
   const circle=Math.sin(2*Math.PI*f+s*.7)*envelope
   a.rotation.y+=s*(slot===2?.78:.35)*circle
   el.rotation.x+=.31*circle
   a.rotation.z+=s*(slot===3?.48:.22)*beat
  }
  if(id===10){
   const command=slot===3||slot===1
   if(command){
    aim(a,-1.1,s*.18,s*.96,wind)
    aim(el,-1.15,0,0,wind)
    aim(a,-1.36,s*.16,s*.58)
   }
   a.rotation.x-=command?.5*beat:slot===2?-.55*hit:lead?.33*beat:0
   el.rotation.x+=(command?.45:.22)*hit
   a.rotation.y+=s*(command?.45:.21)*beat
  }
  if(id===14){
   const grasp=slot===3||slot===2
   aim(a,-.46,0,s*1.26,wind)
   aim(el,-1.26,0,0,wind)
   aim(a,-1.41-torso.rotation.x,s*(grasp?.26:.04),s*(slot===1?.68:.51))
   aim(el,grasp?-.34:-.56,0,0)
   a.rotation.z-=s*.49*follow
   el.rotation.x-=.62*follow
   knee.rotation.x+=.46*wind
  }
  if(id===20){
   const dark=style===21,right=s<0
   aim(a,-.47,0,-s*.16,wind)
   aim(el,-1.74,0,0,wind)
   if(slot===0){
    aim(a,right?-1.58-torso.rotation.x:dark?.34:-.57,0,s*(right?.36:dark?.46:.83))
    aim(el,right?-.09:dark?-.38:-1.29,0,0)
   }else if(slot===1){
    aim(a,dark?-1.48:-.81,s*(dark?.48:0),s*(dark?1.17:.15))
    aim(el,dark?-.27:-1.59,0,0)
    a.rotation.z+=s*(dark?-.6:.78)*follow
   }else if(slot===2){
    aim(a,right?-1.67-torso.rotation.x:.51,0,s*(dark?.61:.18))
    aim(el,right?-.08:-.34,0,0)
    leg.rotation.x+=contact*(right?.35:.82)
    knee.rotation.x+=(right?.69:.12)*contact
   }else{
    aim(a,dark?-1.21:-2.83,0,s*(dark?1.32:.67))
    aim(el,dark?-.35:-.12,0,0)
    leg.rotation.z+=s*.22*contact
   }
  }
  // Secondary gestures use their own delay instead of mirroring both arms.
  const delayed=pulse(s<0?.29:.465,.113)
  switch(id){
   case 0:
    if(slot===0&&s>0){a.rotation.y+=.55*(wind-follow);el.rotation.x-=.55*wind}
    if(slot===1)el.rotation.x-=.31*wind
    if(slot===2){leg.rotation.x-=.4*s*contact;knee.rotation.x+=.3*wind}
    break
   case 2:
    if(slot===0&&s>0){aim(a,-1.52-torso.rotation.x,0,.31);aim(el,-.12,0,0)}
    if(slot===1){a.rotation.z-=s*.45*wind;el.rotation.x-=.6*delayed}
    if(slot===2){
     aim(a,.42,0,s*.22);aim(el,-.16,0,0)
     leg.rotation.x+=s*.24*contact;knee.rotation.x+=.31*wind
    }
    if(slot===3){
     aim(a,-.52,0,s*.62,wind);aim(el,-1.18,0,0,wind)
     aim(a,.21,0,s*.48);aim(el,-.23,0,0)
     leg.rotation.z+=s*.1*contact;knee.rotation.x+=.22*wind
    }
    break
   case 3:
    if(slot===0){
     // Open both shoulders, clap at the contact beat, then recoil.
     aim(a,-.82,0,s*1.26,wind)
     const clap=Math.min(1,1.32*pulse(.368,.146))
     aim(a,-1.166,0,-s*.431,clap)
     aim(el,-.33,0,0,clap)
     a.rotation.z+=s*.66*follow*(1-clap)
     knee.rotation.x+=.24*wind+.18*follow
    }else if(slot===1){
     aim(a,-.56,0,s*.68)
     aim(el,-1.44,-s*.27,0)
    }else if(slot===2){
     aim(a,s>0?-2.39:-1.1,0,s*.69)
     aim(el,-.62,0,0)
     leg.rotation.x-=s>0?.77*hit:.15*hit
     knee.rotation.x+=s>0?.95*hit:.41*hit
    }
    break
   case 4:
    if(slot===0&&s<0){
     aim(a,-2.63,0,-.72,wind)
     aim(el,-.85,0,0,wind)
     aim(a,-1.54-torso.rotation.x,.08,-.43)
     aim(el,-.085,0,0)
    }
    if(slot===3&&s>0){aim(a,-.1,-.2,.95);aim(el,-.51,0,0)}
    if(slot===1){
     aim(a,s<0?-1.51:-.88,0,s*.37)
     aim(el,s<0?-.44:-1.24,0,0)
     knee.rotation.x+=.19*wind
    }
    if(slot===2){
     aim(a,s<0?-2.63:.38,0,s*.36)
     aim(el,s<0?-.21:-.61,0,0)
     knee.rotation.x+=(s<0?.47:.2)*contact
    }
    break
   case 6:
    if(s>0){
     a.rotation.y+=.37*(wind-follow)
     el.rotation.x-=.64*wind
     if(slot===3){aim(a,-2.39,0,.53);aim(el,-.23,0,0)}
    }
    break
   case 7:case 8:case 5:case 16:case 18:{
    const rotate=Math.sin(f*Math.PI*2+(s<0?0:1.27))*envelope
    const sweep=id===5?.48:id===8?.43:id===16?.28:id===18?.55:.3
    a.rotation.z+=s*sweep*(delayed-.74*wind)
    el.rotation.x+=sweep*(rotate-.63*wind)
    if(slot===3)a.rotation.x-=sweep*delayed
    if(slot===2){leg.rotation.x+=s*.27*hit;knee.rotation.x+=.29*delayed}
    break
   }
   case 9:
    if(slot===0&&lead){aim(a,-1.7,0,s*.23);aim(el,-.12,0,0)}
    if(slot===1)el.rotation.x-=.43*wind
    break
   case 11:
    if(slot===0&&s<0){
     a.rotation.z-=.78*wind;a.rotation.y-=.58*(contact-follow)
     el.rotation.x+=.48*hit
    }
    if(slot===3)a.rotation.z+=s*.47*wind
    break
   case 13:
    if(slot===0){
     if(s<0){
      aim(a,-1.12,-.43,-.96,wind);aim(el,-1.02,0,0,wind)
      aim(a,-1.38,.46,.37);aim(el,-.24,0,0)
      a.rotation.y+=.52*follow
     }else{aim(a,-.62,0,.54);aim(el,-1.05,0,0)}
    }else if(slot===1){
     aim(a,-.93,s*.29,s*.64);aim(el,-.87,0,0)
    }else if(slot===2){
     aim(a,.41,0,s*.71);aim(el,-.31,0,0)
     knee.rotation.x+=(s<0?.32:.61)*contact
    }else{
     aim(a,-.69,0,s*.41,wind);aim(el,-1.27,0,0,wind)
     aim(a,-1.28,s*.19,s*1.19);aim(el,-.27,0,0)
     leg.rotation.z+=s*.12*contact
    }
    break
   case 12:
    a.rotation.y+=s*.55*(delayed-wind)
    if(slot===2){el.rotation.x+=.28*hit;foot.rotation.x+=.22*follow}
    else if(slot===0)a.rotation.x-=.47*(delayed-follow)
    break
   case 15:
    if(slot===0&&s>0){aim(a,-1.45,0,.39);aim(el,-.14,0,0)}
    if(slot===2){
     if(s>0){aim(a,-2.72,0,.51);aim(el,-.12,0,0)}
     leg.rotation.x-=s*.46*delayed;knee.rotation.x+=.37*follow
    }
    if(slot===3)el.rotation.x-=.62*wind
    break
   case 17:
    if(slot!==1){
     const rake=slot===3?Math.sin(f*6*Math.PI)*envelope:delayed-follow
     a.rotation.y+=.88*s*rake
     a.rotation.x-=.58*delayed
     el.rotation.x+=.33*delayed-.53*wind
     knee.rotation.x+=.28*wind
    }
    break
   case 19:
    if(slot===0){aim(a,-1.53,0,.47*s);aim(el,-.16,0,0)}
    if(slot===1)el.rotation.x-=.86*delayed
    if(slot===2){a.rotation.x+=.55*hit;foot.rotation.x+=.25*hit}
    if(slot===3)a.rotation.z+=s*(.36*delayed-.54*wind)
    break
  }
  if(heavy)knee.rotation.x+=.13*load+.06*settle
  if(slot===2&&id!==11){
   knee.rotation.x+=(lead?.14:.055)*envelope
   foot.rotation.x+=.071*envelope
  }
 }
}
