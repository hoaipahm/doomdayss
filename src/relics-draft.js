import {L} from './locale.js'
import {icon} from './arsenal.js'

export const BLESSINGS=[
 {id:'chrono',tier:'rare',fx:'portal',vi:'Lõi Thời Gian',en:'Chrono Core',
  dVI:'Giảm 16% thời gian hồi mọi kỹ năng (Q/E/F/R).',dEN:'Reduce all skill cooldowns by 16%.',
  apply:s=>{s.cdMult*=.84}},
 {id:'prism',tier:'common',fx:'ray',vi:'Mũi Giáo Pha Lê',en:'Prism Edge',
  dVI:'+22% sát thương kỹ năng & +20% sát thương lên Boss.',dEN:'+22% skill damage and +20% Boss bonus damage.',
  apply:s=>{s.dmgMult+=.22;s.bossDmgMult+=.20}},
 {id:'aegis',tier:'common',fx:'guard',vi:'Khiên Ánh Sao',en:'Aegis Lattice',
  dVI:'+20% sức chống chịu khiên & tặng 14 khiên mỗi 4 Rune.',dEN:'+20% barrier strength and +14 shield every 4 Runes.',
  apply:s=>{s.shieldMult+=.20;s.runeShield+=14}},
 {id:'magnet',tier:'rare',fx:'levitate',vi:'Nam Châm Cổ Ngữ',en:'Rune Magnet',
  dVI:'Tự hút Rune, Viên máu & Tinh cầu Vàng từ làn kế bên.',dEN:'Auto-collect Runes, Medkits & Gold Orbs from adjacent lanes.',
  apply:s=>{s.magnet=1}},
 {id:'shadowstep',tier:'rare',fx:'trick',vi:'Bước Chân Bóng Ma',en:'Shadow Step',
  dVI:'Mở rộng cửa sổ Né Sát Nút (+0.12s); hồi 5 HP & giảm 1.5s hồi chiêu.',dEN:'Wider Perfect Dodge window (+0.12s); restore 5 HP & shave 1.5s CD.',
  apply:s=>{s.perfectWindow+=.12;s.perfectHeal+=5;s.perfectCd+=1.5}},
 {id:'heart',tier:'common',fx:'heal',vi:'Trái Tim Bất Diệt',en:'Titan Heart',
  dVI:'+32 Máu tối đa và hồi ngay 32 HP.',dEN:'+32 Max HP and heal 32 HP immediately.',
  apply:(s,api)=>{api.addMaxHp(32)}},
 {id:'spark',tier:'common',fx:'bolt',vi:'Lửa Cộng Hưởng',en:'Resonance Spark',
  dVI:'Sau khi tung Q, chiêu tấn công hoặc khiên kế tiếp tăng +35% hiệu lực.',dEN:'Casting Q empowers your next attack or shield by +35%.',
  apply:s=>{s.resonance=1}},
 {id:'pierce',tier:'rare',fx:'snikt',vi:'Sức Mạnh Khắc Hệ',en:'Elemental Pierce',
  dVI:'Xuyên giáp kháng hệ của Boss và cộng thêm +24% sát thương khắc hệ.',dEN:'Ignore Boss elemental resistance and deal +24% elemental bonus.',
  apply:s=>{s.pierce=1}},
 {id:'cadence',tier:'mythic',fx:'star',vi:'Xung Nhịp Vũ Trụ',en:'Cosmic Cadence',
  dVI:'Nâng giới hạn nhân chuỗi Rune lên ×7 và +40% điểm hạ mục tiêu.',dEN:'Raise max Rune combo multiplier to x7 and +40% kill bounty.',
  apply:s=>{s.chainCap=7;s.bountyMult+=.40}},
 {id:'phoenix',tier:'mythic',fx:'blaze',vi:'Hào Quang Tái Sinh',en:'Phoenix Ember',
  dVI:'Một lần mỗi ván hồi sinh ở 40% HP khi nhận đòn chí mạng.',dEN:'Once per run, cheat lethal damage and revive at 40% HP.',
  apply:s=>{s.revives+=1}},
 {id:'gale',tier:'common',fx:'wings',vi:'Đôi Cánh Bão Tố',en:'Gale Pinions',
  dVI:'+25% thời gian bay/lướt và phóng sóng chấn động khi tiếp đất.',dEN:'+25% flight/dash duration and emit shockwaves on landing.',
  apply:s=>{s.airMult+=.25;s.landShock=1}},
 {id:'shatter',tier:'rare',fx:'quake',vi:'Ấn Ký Phá Hủy',en:'Shatter Seal',
  dVI:'Mọi đòn Q và R đều phá hủy được hố sâu & tăng +20% kích cỡ va chạm.',dEN:'All Q and R casts crush craters and break guards.',
  apply:s=>{s.allCrush=true}}
]

export function createRelicState(){
 return {
  owned:[],cdMult:1,dmgMult:1,bossDmgMult:1,shieldMult:1,runeShield:0,
  magnet:0,perfectWindow:0,perfectHeal:0,perfectCd:0,resonance:0,resReady:false,
  pierce:0,chainCap:5,bountyMult:1,revives:0,airMult:1,landShock:0,allCrush:false
 }
}

export function rollBlessings(relics,count=3){
 const counts={}
 for(const id of relics.owned)counts[id]=(counts[id]||0)+1
 const SINGLETON=new Set(['magnet','pierce','shatter','spark','cadence','gale'])
 const pool=BLESSINGS.filter(b=>SINGLETON.has(b.id)?!counts[b.id]:(counts[b.id]||0)<2)
 const src=pool.length>=count?pool:[...BLESSINGS]
 const picked=[],temp=[...src]
 while(picked.length<count&&temp.length){
  const idx=Math.floor(Math.random()*temp.length)
  picked.push(temp.splice(idx,1)[0])
 }
 return picked
}

export function renderDraftCards(gridEl,choices,onSelect){
 gridEl.replaceChildren()
 choices.forEach((b,idx)=>{
  const card=document.createElement('button')
  card.type='button'
  card.className=`draftCard tier-${b.tier}`
  card.innerHTML=`<span class="draftKey">[${idx+1}]</span><i class="draftIcon">${icon(b.fx)}</i><span class="draftTier">${b.tier.toUpperCase()}</span><strong class="draftName"></strong><span class="draftDesc"></span>`
  card.querySelector('.draftName').textContent=L(b.vi,b.en)
  card.querySelector('.draftDesc').textContent=L(b.dVI,b.dEN)
  card.onclick=()=>onSelect(b)
  gridEl.append(card)
 })
}

export function renderRelicPills(containerEl,relics){
 containerEl.replaceChildren()
 const counts={}
 for(const id of relics.owned)counts[id]=(counts[id]||0)+1
 for(const [id,qty] of Object.entries(counts)){
  const b=BLESSINGS.find(x=>x.id===id)
  if(!b)continue
  const pill=document.createElement('span')
  pill.className=`relicPill tier-${b.tier}`
  pill.title=L(b.vi+' — '+b.dVI,b.en+' — '+b.dEN)
  pill.innerHTML=icon(b.fx)+(qty>1?`<em>×${qty}</em>`:'')
  containerEl.append(pill)
 }
}
