// Dual-form rig for Sentry (Golden Guardian) & The Void, plus sunlight cast-shadow erasure VFX.
import * as T from 'three'
import {g,pi,tau,sides,shape,sculpt,patch,lock,cord,oval,cube,jewel,disk,ring,band,bake,mantle,metal,fabric,skin,light,hair,leather,abyss} from './tailor.js'
import {hands} from './relics.js'
import {portrait} from './portraits.js'

const {sin,cos,abs,min,max}=Math,clamp=x=>min(1,max(0,x)),mix=(a,b,q)=>a+(b-a)*q

// Rich comic Saffron-Gold + Deep Midnight Cobalt + natural warm skin (zero plastic chrome on suit)
const goldSuit=0xe39b18,goldHi=0xf5ba3e,goldSeam=0xa4620a,skinTone=0xdba27a
const navyDeep=0x0a132c,navyYoke=0x132656,navyBelt=0x091024,goldTrim=0xf3ca58
const blondeCore=0xe4a830,blondeHi=0xfde28b,blondeDeep=0x965e12
const voidInk=0x010103,voidEdge=0x101320,voidEye=0xffe066,voidGlint=0xfff7c2

const mirror=(pts,s)=>pts.map(([x,...rest])=>[s*x,...rest])

function sBuckle(p,glyphCol,ringCol,bgCol,z,mBody=leather,mGlow=light){
  const b=g(p,0,-.062,z)
  band(p,bgCol,-.062,.286,.092,.198,mBody)
  disk(b,bgCol,0,0,0,.098,.024,mBody)
  ring(b,ringCol,0,0,.016,.094,.010,mGlow===light?metal:mBody,32)
  if(glyphCol!==null){
    cord(b,glyphCol,[
      [.048,.044,.025],[.015,.060,.027],[-.032,.050,.026],[-.046,.019,.025],
      [-.018,.002,.027],[.026,-.004,.027],[.049,-.028,.025],[.026,-.055,.026],
      [-.022,-.059,.026],[-.050,-.040,.025]
    ],.011,mGlow)
    oval(b,glyphCol,.049,.043,.025,.011,.011,.007,mGlow)
    oval(b,glyphCol,-.051,-.039,.025,.011,.011,.007,mGlow)
  }
  return b
}

function goldenHair(h){
  // Seamless low hairline crown cap (natural comic brow, zero tall square block)
  sculpt(h,blondeDeep,[
    [.058,.134,.136,0,.010],[.106,.146,.146,0,.008],[.152,.146,.144,0,-.002],[.188,.108,.112,0,-.012],[.208,.046,.058,0,-.022]
  ],hair,24,.84)
  // Swept-back golden waves gliding close over the smooth dome into shoulder-length mane
  for(let j=0;j<12;j++){
    const f=j/11,x=(f-.5)*.25
    lock(h,j%2?blondeHi:blondeCore,[
      [x*.68,.116,.158-abs(x)*.16],
      [x*.90,.160+.005*cos(f*3)-abs(x)*.08,.102],
      [x*1.12,.146-abs(x)*.06,-.012],
      [x*1.20,.048,-.126],
      [x*1.08,-.145,-.165]
    ],.036,hair,1.85)
  }
  for(let s of sides){
    for(let i=0;i<8;i++){
      const hue=[blondeCore,blondeHi,blondeDeep,blondeCore][(i+(s+1))%4],l=i/8
      lock(h,hue,[
        [s*(.012+.018*l),.142,.138-l*.13],
        [s*(.094+.022*l),.142-.014*l,.096-l*.14],
        [s*(.158+.022*l),.068-.012*l,.048-l*.16],
        [s*(.178+.028*l),-.052,.015-.16*l],
        [s*(.202+.036*l),-.175-.04*l,-.035-.14*l]
      ],.035,hair,1.72)
    }
    lock(h,blondeHi,[[s*.006,.126,.155],[s*.078,.130,.150],[s*.134,.064,.126],[s*.162,-.042,.084],[s*.184,-.142,.042]],.024,hair,1.6)
    lock(h,blondeCore,[[s*.042,.134,.146],[s*.112,.114,.132],[s*.156,.028,.100],[s*.174,-.090,.048]],.022,hair,1.6)
  }
}

function voidHeadSculpt(h){
  // Rounded shadowy head + soft sleek tousled wavy dark silhouette (*Thunderbolts* Void, NO chunky crown bumps!)
  sculpt(h,voidInk,[
    [-.196,.042,.048,0,.074],[-.15,.090,.092,0,.052],[-.065,.130,.130,0,.026],
    [.036,.144,.150,0,.008],[.118,.146,.150],[.168,.114,.122],[.196,.054,.064]
  ],abyss,24,.88)
  sculpt(h,voidInk,[
    [.058,.142,.142,0,.008],[.112,.158,.154,0,.003],[.158,.154,.150,0,-.006],[.188,.112,.116,0,-.016]
  ],abyss,22,.92)
  // Smooth continuous flat ribbon waves hugging top of skull naturally (no segmented arch rolls)
  for(let j=0;j<11;j++){
    const f=j/10,x=(f-.5)*.26
    lock(h,voidInk,[
      [x*.72,.124,.146-abs(x)*.16],
      [x*.96,.162-abs(x)*.08,.098],
      [x*1.12,.142-abs(x)*.06,-.014],
      [x*1.10,.038,-.114]
    ],.034,abyss,1.8)
  }
  for(let s of sides){
    for(let i=0;i<7;i++){
      const l=i/7
      lock(h,voidInk,[
        [s*(.018+.020*l),.140,.132-l*.13],
        [s*(.102+.024*l),.138-.016*l,.088-l*.14],
        [s*(.162+.022*l),.068-.014*l,.042-l*.15],
        [s*(.178+.026*l),-.035,.012-.14*l],
        [s*(.188+.032*l),-.102-.035*l,-.032-.11*l]
      ],.034,abyss,1.6)
    }
    lock(h,voidInk,[[s*.012,.130,.148],[s*.092,.132,.138],[s*.150,.062,.104],[s*.168,-.028,.066]],.026,abyss,1.5)
    lock(h,voidInk,[[s*.142,.106,.082],[s*.180,.052,.042],[s*.188,-.018,-.018]],.021,abyss,1.4)
    patch(h,voidEye,mirror([[.028,.006],[.064,.020],[.102,.025],[.090,-.004],[.046,-.009]],s),.166,.006,light,.001)
    oval(h,voidGlint,.064*s,.009,.173,.017,.009,.004,light,s*.22)
  }
}

function voidBackTendril(parent,idx){
  const s=idx%2?1:-1,root=g(parent),bones=[]
  let prev=root
  const N=8
  for(let i=0;i<N;i++){
    const u=g(prev,0,i?.14:0,0)
    const r=.048*(1-i/N)+.007
    sculpt(u,voidInk,[[0,r,r],[.095,r*.82,r*.82],[.145,r*.76,r*.76]],abyss,8)
    if(i===N-1)jewel(u,voidInk,0,.04,0,r*.85,r*2.6,r*.85,abyss)
    prev=u;bones.push(u)
  }
  root.position.set(s*(.22+(idx>>1)*.11),.52-(idx>>1)*.14,-.175)
  return (t,attack,f)=>{
    const whip=attack*clamp(sin(pi*clamp(f)))
    root.rotation.set(-.34+whip*1.2,0,-s*(.62+(idx>>1)*.52+.24*sin(t*2.4+idx)+whip*.6))
    bones.forEach((b,i)=>{
      const wave=sin(i*.52-t*(4.2+whip*3.5)+idx*1.7)
      b.rotation.z=s*(.22*wave+.09-.18*whip)
      b.rotation.x=.16*cos(i*.45-t*3+idx)+whip*.24
    })
  }
}

// Wrap a bare hand built by relics.js so goldSub holds Sentry skin & voidSub holds pitch-black abyssVoid fingers on the same articulated bones.
function buildVoidHandOverlay(handObj){
  const goldList=[],voidList=[]
  const bones=[handObj.palm||handObj.hand.children[0],handObj.thumb,handObj.thumb.children[0]]
  for(const f of handObj.fingers)bones.push(f.finger,f.mid,f.tip)
  for(const bone of bones){
    const orig=[...bone.children].filter(o=>o.userData?.geo)
    const gSub=g(bone),vSub=g(bone)
    for(const o of orig){
      bone.remove(o);gSub.add(o)
      const vo=new T.Object3D()
      vo.position.copy(o.position);vo.rotation.copy(o.rotation);vo.scale.copy(o.scale).multiplyScalar(1.02)
      vo.userData={geo:o.userData.geo,c:voidInk,m:abyss}
      vSub.add(vo)
    }
    bake(gSub);bake(vSub)
    goldList.push(gSub);voidList.push(vSub)
  }
  return {goldList,voidList}
}

export function sentryRig(parent,wristPose){
  const root=g(parent,0,0,0,'sentry-20')
  const torso=g(root,0,0,0,'torso'),head=g(torso,0,.985,.022,'head')
  const goldGroups=[],voidGroups=[]
  const addDual=bone=>{const gg=g(bone),vg=g(bone);goldGroups.push(gg);voidGroups.push(vg);return [gg,vg]}

  const [gTorso,vTorso]=addDual(torso)
  const [gHead,vHead]=addDual(head)

  // Golden Sentry Torso: broad V-tapered tactical bodysuit (NO protruding boob spheres, clean integrated shoulder mantle!)
  sculpt(gTorso,navyBelt,[[-.24,.215,.142],[-.12,.254,.172],[-.03,.264,.176]],fabric,22,.82)
  sculpt(gTorso,goldSuit,[
    [-.05,.264,.174],[.10,.262,.162],[.26,.314,.178],
    [.39,.408,.212],[.50,.442,.214],[.58,.418,.196]
  ],fabric,24,.82)
  // Smooth continuous midnight-navy shoulder/collar mantle built directly into the upper torso volume (flush seam!)
  sculpt(gTorso,navyDeep,[
    [.565,.426,.198],[.635,.432,.198],[.705,.32,.168],[.755,.17,.135]
  ],fabric,24,.84)
  for(const s of sides){
    const path=a=>a.map(([x,y,z])=>[x*s,y,z])
    // Crisp flush anatomical seam lines (pectorals, ribs, abs) — flat comic linework, no protruding balloons
    cord(gTorso,goldSeam,path([[.018,.385,.213],[.18,.372,.206],[.33,.408,.182]]),.006,fabric)
    cord(gTorso,goldSeam,path([[.02,.325,.202],[.14,.318,.194],[.23,.265,.168]]),.005,fabric)
    cord(gTorso,goldSeam,path([[.015,.225,.186],[.095,.222,.178],[.165,.185,.156]]),.005,fabric)
    cord(gTorso,goldSeam,path([[.015,.125,.176],[.09,.122,.168],[.155,.088,.148]]),.005,fabric)
    // Sleek flush midnight-navy V-collar lapel trim
    cord(gTorso,goldTrim,path([[0,.435,.214],[.16,.515,.208],[.36,.585,.178],[.44,.615,.125]]),.008,metal)
  }
  // Athletic neck + flush dark-navy belt with glowing Golden 'S' emblem
  sculpt(gTorso,skinTone,[[.73,.116,.116],[.81,.112,.106],[.90,.11,.102],[.96,.116,.115]],skin,16)
  sBuckle(gTorso,0xffe885,goldTrim,navyBelt,.192,leather,light)

  // The Void Torso: pure pitch-black Vantablack abyss silhouette (zero specular plastic)
  sculpt(vTorso,voidInk,[
    [-.24,.22,.145],[-.04,.268,.178],[.12,.268,.166],[.27,.32,.182],
    [.40,.415,.216],[.52,.448,.22],[.62,.42,.198],[.72,.29,.156],[.79,.124,.12]
  ],abyss,24,.82)
  sculpt(vTorso,voidInk,[[.73,.118,.118],[.81,.114,.108],[.90,.112,.104],[.96,.118,.116]],abyss,16)
  sBuckle(vTorso,null,voidEdge,voidInk,.195,abyss,abyss)

  // Heads
  portrait(gHead,20,navyDeep,skinTone)
  goldenHair(gHead)
  voidHeadSculpt(vHead)

  // Capes (Void cloak triggers pure ink matte in tailor.js!)
  const goldCape=mantle(torso,20,navyYoke)
  const voidCape=mantle(torso,20,0x030306)

  // Back tendrils for The Void
  const voidTendrilGroup=g(torso)
  const backTendrils=Array.from({length:6},(_,i)=>voidBackTendril(voidTendrilGroup,i))
  voidGroups.push(voidTendrilGroup)

  // Tapered athletic limbs & Dual-Form Hands
  const arms=sides.map(s=>{
    const a=g(torso,s*.438,.588,0,'shoulder'),el=g(a,0,-.439,0,'elbow'),wrist=g(el,0,-.408,0,'wrist')
    const leg=g(root,s*.162,-.214,0,'hip'),knee=g(leg,0,-.611,0,'knee'),foot=g(knee,0,-.596,0,'ankle')
    const [ga,va]=addDual(a),[gel,vel]=addDual(el),[gleg,vleg]=addDual(leg),[gknee,vknee]=addDual(knee),[gfoot,vfoot]=addDual(foot)

    // Golden Limbs (contoured fabric sleeves/legs + sleek navy gauntlets & tall cuffed boots, seamless joints)
    oval(ga,navyDeep,0,.02,0,.135,.142,.135,fabric)
    sculpt(ga,navyDeep,[[-.09,.122,.128],[-.01,.148,.154],[.065,.142,.146],[.12,.11,.108],[.148,.038,.058]],fabric,18)
    sculpt(ga,goldSuit,[[-.445,.076,.078],[-.38,.088,.095],[-.29,.116,.126],[-.185,.134,.144],[-.085,.124,.128]],fabric,18)
    oval(gel,goldSuit,0,0,0,.084,.092,.084,fabric)
    sculpt(gel,navyDeep,[[-.408,.066,.064],[-.335,.079,.082],[-.21,.101,.108],[-.095,.122,.122],[-.02,.092,.092],[.02,.066,.064]],leather,16,.78)
    band(gel,goldTrim,-.098,.125,.018,.128,metal)
    oval(gleg,goldSuit,0,0,0,.136,.142,.144,fabric)
    sculpt(gleg,goldSuit,[[-.62,.084,.088],[-.52,.108,.116],[-.38,.136,.142],[-.21,.156,.166],[-.04,.148,.16],[.08,.12,.128]],fabric,18)
    oval(gknee,navyDeep,0,.02,0,.096,.108,.108,leather)
    // Tall midnight-navy Sentry boots (clean seamless cuff over knee, zero toy gaps)
    sculpt(gknee,navyDeep,[[-.612,.076,.08],[-.53,.086,.092],[-.38,.098,.116,0,-.008],[-.21,.122,.144,0,-.016],[-.09,.126,.138,0,-.012],[.03,.108,.114],[.085,.102,.108]],leather,18,.82)
    band(gknee,goldTrim,.078,.107,.015,.113,metal)
    sculpt(gfoot,navyDeep,[[-.128,.106,.198,0,.074],[-.095,.112,.202,0,.072],[-.045,.104,.174,0,.056],[.012,.088,.112],[.044,.072,.084]],leather,14,.78)

    // Void Silhouette Limbs (abyss Vantablack!)
    sculpt(va,voidInk,[[-.445,.078,.08],[-.38,.09,.097],[-.29,.118,.128],[-.185,.136,.146],[-.01,.15,.156],[.065,.144,.148],[.12,.112,.11],[.15,.04,.06]],abyss,18)
    oval(vel,voidInk,0,0,0,.085,.093,.085,abyss)
    sculpt(vel,voidInk,[[-.408,.068,.066],[-.335,.081,.084],[-.21,.103,.11],[-.095,.124,.124],[-.02,.094,.094],[.02,.068,.066]],abyss,16,.78)
    sculpt(vleg,voidInk,[[-.612,.084,.088],[-.52,.108,.116],[-.38,.136,.142],[-.21,.154,.166],[-.04,.144,.154],[.095,.09,.118]],abyss,18)
    oval(vknee,voidInk,0,0,0,.092,.103,.105,abyss)
    sculpt(vknee,voidInk,[[-.608,.078,.082],[-.53,.088,.094],[-.38,.1,.118,0,-.008],[-.21,.124,.146,0,-.016],[-.09,.128,.14,0,-.012],[.02,.098,.106]],abyss,18,.82)
    sculpt(vfoot,voidInk,[[-.128,.108,.2,0,.075],[-.095,.114,.204,0,.073],[-.045,.106,.176,0,.057],[.012,.09,.114],[.044,.074,.086]],abyss,14,.78)

    const grasp=hands(wrist,s,20,skinTone,navyDeep)
    const vh=buildVoidHandOverlay(grasp)
    goldGroups.push(...vh.goldList);voidGroups.push(...vh.voidList)
    return {s,a,el,wrist,leg,knee,foot,...grasp}
  })

  for(const grp of [...goldGroups,...voidGroups])bake(grp)
  let isVoid=false
  function setForm(v){
    isVoid=!!v
    for(const o of goldGroups)o.visible=!isVoid
    for(const o of voidGroups)o.visible=isVoid
    goldCape.mesh.visible=!isVoid
    voidCape.mesh.visible=isVoid
  }
  setForm(false)

  // Outstretched Void palm (arms[0] = s=-1, character's right hand = screen-left in Hero Chooser!)
  const anchor=g(arms[0].hand,0,-.11,.045,'palmBeam')
  function motion(t,cycle,lean,fly,skill,power,stone,run,boss=false,phase=0,entry=0,portrait=0){
    const breath=sin(2.46*t+1.3),idle=(1-run)*(1-portrait),hover=1
    const q=skill===0?power:0,guard=skill===1?power:0,move=skill===2?power:0,ult=skill===3?power:0
    const cast=q||boss?max(q,boss?power:0):0
    if(head.userData.eyes&&!isVoid){
      const blink=(t+1.7)%4.7
      const open=blink<.15?1-.95*sin(pi*blink/.15):1
      for(const eye of head.userData.eyes)eye.scale.y=open
    }
    const entrance=entry*(1-portrait)
    const floatY=.048*sin(t*2.8)+.02*breath
    const tiltFwd=(isVoid?.06:.22)*run+.42*move*(isVoid?.45:1)+(.08+.12*sin(t*1.8))*fly
    torso.position.y=floatY
    torso.rotation.set(
      (.04+tiltFwd-.18*ult-.08*q*(isVoid?1:.2))*(1-portrait)+.03*breath,
      (isVoid?.22*q+.12*guard:.10*sin(t*1.4)*idle)+(entrance*(isVoid?.22:-.24)),
      -lean*(.24+.14*fly)
    )
    head.rotation.set(
      .03-torso.rotation.x*.74-.08*ult,
      -.64*torso.rotation.y+.14*lean,
      -.21*torso.rotation.z+.03*breath*idle
    )
    const pose=(1-run)*(1-portrait)*(skill>=0?1-power:1)
    if(pose){
      torso.rotation.y+=pose*(isVoid?-.20:.16)
      head.rotation.y-=pose*(isVoid?-.26:.22)
      torso.rotation.z+=pose*.04*breath
    }
    for(const L of arms){
      const {s,a,el}=L,right=s<0
      // Floating aerial leg silhouette: clean heroic knee poise
      let legX=right?-.28+.05*breath:.16+.04*breath
      let bend=right?.52+.05*sin(t*2.6):.16
      if(move){legX=mix(legX,right?-.36:.28,move);bend=mix(bend,right?.68:.10,move)}
      if(ult){legX=mix(legX,-.16,ult);bend=mix(bend,.36,ult)}
      L.leg.rotation.set(legX,0,s*(.11+.05*lean+.04*idle))
      L.knee.rotation.set(bend,0,0)
      L.foot.rotation.set(.34+.08*fly,0,0)

      // Golden Sentry commanding flight arms vs The Void outstretched 5-finger open right palm (screen-left!)
      let ax=isVoid?(right?-1.22:-.12):(right?-.24:.18),az=isVoid?(right?.62:.34):(.38+.04*breath),ex=isVoid?(right?-.16:-.42):-.36
      if(run){
        ax=mix(ax,isVoid?(right?-1.18:.24):(right?.32:.28),run)
        az=mix(az,isVoid?(right?.58:.32):.34,run)
        ex=mix(ex,isVoid?(right?-.14:-.4):-.32,run)
      }
      if(move){
        ax=mix(ax,isVoid?(right?-1.48:.22):(right?-1.72:.45),move)
        ex=mix(ex,-.14,move);az=mix(az,isVoid?(right?.66:.48):.22,move)
      }
      if(cast){
        if(isVoid){
          // Iconic *Thunderbolts* Void Touch: right arm thrust cleanly out & forward past shoulder silhouette
          ax=mix(ax,right?-1.42:.16,cast)
          ex=mix(ex,right?-.06:-.48,cast)
          az=mix(az,right?.78:.38,cast)
        }else{
          ax=mix(ax,right?-1.48:-1.05,cast);ex=mix(ex,-.14,cast);az=mix(az,right?.32:.52,cast)
        }
      }
      if(guard){
        ax=mix(ax,isVoid?-1.18:-.76,guard)
        ex=mix(ex,isVoid?-.20:-.84,guard)
        az=mix(az,isVoid?.86:.62,guard)
      }
      if(ult){
        ax=mix(ax,-1.95,ult);ex=mix(ex,-.16,ult);az=mix(az,1.02,ult)
      }
      a.rotation.set(ax+entrance*(right?-.22:.16),0,s*(az+entrance*.2))
      el.rotation.set(ex,0,0)

      // Display open 5-finger palm unmistakably on Void Touch / Void idle without discontinuous step on portrait transition
      const rawAim=isVoid&&right?max(.85,cast,guard,ult):max(cast,guard,ult)
      const aimMix=clamp(rawAim*(1-portrait))
      wristPose(L,20,aimMix)
      L.flex(t,power,isVoid&&right?1:isVoid?.88:clamp(.42+.58*max(cast,guard,ult)))
    }
    const capeFn=isVoid?voidCape:goldCape
    capeFn(t,run,hover,lean,max(power,move)+.45*entrance)
    if(isVoid){
      const attack=max(cast,guard,ult)
      for(const fn of backTendrils)fn(t,attack,phase)
    }
  }

  return {
    root,torso,head,arms,wings:[],hand:anchor,setForm,getVoid:()=>isVoid,
    tuck(h){
      for(const {s,leg,knee,foot,a} of arms){
        leg.rotation.x=mix(leg.rotation.x,s<0?-1.05:.18,h)
        knee.rotation.x=mix(knee.rotation.x,s<0?1.18:.42,h)
        foot.rotation.x+=.28*h;a.rotation.z+=s*.24*h
      }
      torso.rotation.x+=h*.16
    },
    pose(t,f=0,stone=0,boss=false){motion(t,0,0,1,boss?0:-1,f,stone,0,boss)},
    reveal(t,f,entry,portrait){motion(t,0,0,1,-1,f,0,0,false,0,entry,portrait)},
    run(t,cycle,lean,fly,skill,power,stone=0,phase=0){motion(t,cycle,lean,max(.55,fly),skill,power,stone,1,false,phase)},
    demo(t,skill,power,fly=0,phase=.5){motion(t,0,0,max(.75,fly),skill,power,0,0,false,phase)}
  }
}

// Normal-blended Void Ink Tendrils & Sunlight Cast-Shadow Silhouette Decals (real black ink shadows on road)
export function createVoidFX(scene){
  const root=new T.Group()
  scene.add(root)

  // Procedural cast-shadow silhouette texture (elongated human/beast shadow etched onto pavement in bright sun)
  const shTex=(()=>{
    const c=document.createElement('canvas');c.width=128;c.height=256
    const x=c.getContext('2d')
    x.clearRect(0,0,128,256)
    const grad=x.createRadialGradient(64,132,12,64,132,118)
    grad.addColorStop(0,'rgba(1,1,4,0.98)')
    grad.addColorStop(.62,'rgba(3,3,8,0.92)')
    grad.addColorStop(.86,'rgba(6,5,14,0.45)')
    grad.addColorStop(1,'rgba(0,0,0,0)')
    x.fillStyle=grad
    x.beginPath()
    x.ellipse(64,198,20,46,0,0,tau)
    x.ellipse(50,136,11,52,-.11,0,tau)
    x.ellipse(78,136,11,52,.11,0,tau)
    x.ellipse(64,88,26,40,0,0,tau)
    x.ellipse(64,36,16,21,0,0,tau)
    x.ellipse(32,82,9,36,.58,0,tau)
    x.ellipse(96,82,9,36,-.58,0,tau)
    x.fill()
    x.fillStyle='rgba(2,2,6,0.78)'
    for(let i=0;i<42;i++){
      const px=20+(i*73)%88,py=18+(i*97)%220
      x.beginPath();x.arc(px,py,1.6+(i%3),0,tau);x.fill()
    }
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
  })()

  const plane=new T.PlaneGeometry(1,1)
  const cyl=new T.CylinderGeometry(.045,.135,1,8,1,true)

  const shadows=Array.from({length:12},()=>{
    const mat=new T.MeshBasicMaterial({map:shTex,color:0x010104,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})
    const m=new T.Mesh(plane,mat);m.rotation.x=-pi/2;m.visible=false;root.add(m)
    return {m,mat,age:0,life:2.0,sx:2.1,sz:4.4,tilt:0}
  })

  const tendrils=Array.from({length:16},()=>{
    const mat=new T.MeshBasicMaterial({color:0x020206,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})
    const mesh=new T.Mesh(cyl,mat);mesh.visible=false;root.add(mesh)
    return {mesh,mat,age:0,life:.85,from:new T.Vector3(),to:new T.Vector3(),bend:0}
  })

  const voidSphereMat=new T.MeshBasicMaterial({color:0x010105,transparent:true,opacity:0,depthWrite:false})
  const voidSphere=new T.Mesh(new T.SphereGeometry(1,16,12),voidSphereMat)
  voidSphere.visible=false;root.add(voidSphere)

  let dimPulse=0
  const dir=new T.Vector3(),up=new T.Vector3(0,1,0)

  function eraseShadow(x,type,z){
    const s=shadows.find(o=>!o.m.visible)||shadows[0]
    const big=type==='gate'||type==='wall'||type==='brute'
    s.age=0;s.life=big?2.2:1.85
    s.sx=big?2.45:1.85;s.sz=big?5.1:3.9
    s.tilt=(x>0?-.24:x<0?.24:.08)+Math.sin(z)*.08
    s.m.position.set(x,.045,z)
    s.m.scale.set(s.sx*.45,s.sz*.25,1)
    s.m.rotation.set(-pi/2,0,s.tilt)
    s.m.visible=true;s.mat.opacity=.98
    const v=tendrils.find(t=>!t.mesh.visible)||tendrils[0]
    v.age=0;v.life=.58
    v.from.set(x,big?2.6:1.9,z+.25);v.to.set(x,.05,z-.4)
    v.bend=(x>=0?1:-1)*.35;v.mesh.visible=true;v.mat.opacity=.95
    dimPulse=Math.max(dimPulse,.86)
  }

  function touchBurst(fxX,fxY,tx,ty,tz,rows=3){
    dimPulse=Math.max(dimPulse,rows>=3?.94:.72)
    for(let i=0;i<5;i++){
      const v=tendrils.find(t=>!t.mesh.visible);if(!v)break
      v.age=0;v.life=.64+i*.06
      v.from.set(fxX+(i-2)*.18,fxY+.18+Math.sin(i)*.2,-.15)
      v.to.set(tx+(i-2)*.75,ty*.65,tz-i*1.2)
      v.bend=(i%2?1:-1)*(.45+i*.12);v.mesh.visible=true;v.mat.opacity=.94
    }
  }

  function transform(x,y,toVoid){
    dimPulse=toVoid?1:.35
    voidSphere.position.set(x,y+1.1,0)
    voidSphere.visible=true;voidSphereMat.opacity=toVoid?.95:.65
    voidSphere.scale.setScalar(.25)
    voidSphere.userData.age=0;voidSphere.userData.toVoid=toVoid
    if(toVoid)touchBurst(x,y+1.1,x,1.2,-14,3)
  }

  function step(dt,trackSpeed=0){
    dimPulse=Math.max(0,dimPulse-dt*1.25)
    for(const s of shadows){
      if(!s.m.visible)continue
      s.age+=dt;const u=s.age/s.life
      if(u>=1){s.m.visible=false;continue}
      s.m.position.z+=trackSpeed*dt
      const slap=min(1,u*8),fade=u<.6?1:1-(u-.6)/.4
      s.m.scale.set(s.sx*(.75+.35*slap+.22*u),s.sz*(.4+.7*slap+.45*u),1)
      s.mat.opacity=.96*fade*fade
    }
    for(const v of tendrils){
      if(!v.mesh.visible)continue
      v.age+=dt;const u=v.age/v.life
      if(u>=1){v.mesh.visible=false;continue}
      v.from.z+=trackSpeed*dt*.35;v.to.z+=trackSpeed*dt*.8
      dir.copy(v.to).sub(v.from)
      const len=max(.1,dir.length())
      dir.multiplyScalar(1/len)
      v.mesh.position.copy(v.from).lerp(v.to,min(1,u*2.4)*.5)
      v.mesh.quaternion.setFromUnitVectors(up,dir)
      const w=1.45*sin(pi*u)+.35
      v.mesh.scale.set(w,len*min(1,u*2.8),w)
      v.mat.opacity=.94*(1-u*u)
    }
    if(voidSphere.visible){
      const a=(voidSphere.userData.age+=dt)/0.65
      if(a>=1)voidSphere.visible=false
      else{
        const sz=voidSphere.userData.toVoid?.2+a*5.2:4.5*(1-a)+.2
        voidSphere.scale.setScalar(sz)
        voidSphereMat.opacity=(voidSphere.userData.toVoid?.94:.75)*sin(pi*a)
      }
    }
  }

  function reset(){
    dimPulse=0;voidSphere.visible=false
    for(const s of shadows)s.m.visible=false
    for(const v of tendrils)v.mesh.visible=false
  }

  return {eraseShadow,touchBurst,transform,step,reset,getDim:()=>dimPulse}
}
