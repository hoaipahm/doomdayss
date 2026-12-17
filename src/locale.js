import {night} from './midnight.js'
import {kits,worlds,traits,classes} from './arsenal.js'
import {data} from './legends.js'
let en=false
try {en=localStorage.cfLanguage==='en'}catch{}
export const L=(vi,eng)=>en?eng:vi
export const language=()=>L('vi','en')
export function flip(){en=!en;try{localStorage.cfLanguage=language()}catch{}}
export const zone=i=>L(['Thành Ngọc Bích','Vương Miện Băng','Lò Lửa Mặt Trời','Khe Nứt Tinh Tú','Rừng Ngập','Đô Thị Neon','Đèo Hồng Diệp','Vườn Biển Sâu','Đài Thiên Văn Sa Mạc','Xưởng Tàu Mặt Trăng'][i],worlds[i][0])
export const category=i=>L(classes[i],['Physical','Arcane','Energy','Cosmic'][i])
const roles=['Vanguard','Assassin','Artillery','Brawler','Thunder god','Sorcerer','Cosmic titan','Sun herald','Arcanist','Juggernaut','Tech sorcerer']
const passive=[
 ['Counter','Perfect blocks bank a counter for R.'],
 ['Kinetic charge','Store up to 34 kinetic energy. Only R spends it.'],
 ['Arc reactor','Q and F charge three cells shared by E and R.'],
 ['Rage','Taking hits or smashing obstacles with Q or F builds up to three Rage.'],
 ['Stormcaller','Throw and recall the hammer for up to three storm charges.'],
 ['Mystic Mastery','Q/E/F build three seals. Hold R for 0.45s to open the Darkhold; tap R for Images of Ikonn.'],
 ['Stone cycle','Q, E and F light different pairs. Light all six to unlock R.'],
 ['Solar feathers','Flight and lane changes gather feathers for a sustained eclipse.'],
 ['Omen','Follow the omen for Q. During E arrows show safe lanes.'],
 ['Battering ram','E reduces damage. F smashes obstacles and creates faults for R.'],
 ['Rune legion','Collect five runes. Press R again while bots are active to detonate.']
]
const tips=[
 ['Khiên nảy','Dodge the flying shield. The next throw can switch lanes.'],
 ['Vuốt Vibranium','Avoid the violet claw marks before the kinetic pulse.'],
 ['Loạt tia đẩy','Palm blasts may cover two lanes. Follow the rune.'],
 ['Địa chấn gamma','Craters resist basic attacks. Dodge, shield or fly.'],
 ['Sấm sét','Blue lightning can hit you in flight. Watch the road.'],
 ['Chiều không gian gương','Both portals strike together. Stay on the rune.'],
 ['Găng tay vô cực','Six stones alternate attacks. Watch the lane warnings.'],
 ['Trụ mặt trời','Stay clear of the orange light pillar.'],
 ['Gai bão tố','Avoid the violet lightning.'],
 ['Cú đấm thép','Switch lanes before the fists come down.'],
 ['Khe nứt lục bảo','Green rifts open in two lanes. Follow the safe rune.']
]
export const role=i=>L(kits[i].role,roles[i])
export function talent(i,alternate=false){
 const t=alternate&&(kits[i]?.darkTrait||kits[i]?.voidTrait)
 const current=i===20?['Million Exploding Suns','Take 35% less damage. E heals 18 HP and builds up to three Stability.']:passive[i]
 return t?L(t.slice(0,2),t.slice(2)):L(traits[i],current)
}
export const attack=i=>L(tips[i][0],data[i][1])
export const hint=i=>L(data[i][6],tips[i][1])
const skills=[
 ['Khiên hồi tuyến','Ném','Pierce two rows. A counter adds 16 damage.'],
 ['Thế thủ tuyến đầu','Thủ','Block 42 for 3s. Time the block to gain a counter.'],
 ['Đón khiên xung trận','Lao','Catch within 2.2s of Q to mark enemies and break craters.'],
 ['Avengers, tập hợp!','Tử thủ','Heal 14 HP. Spend a counter to interrupt. Catch first for extra damage.'],
 ['Vuốt báo truy dấu','Vuốt','Mark for 5s to bypass resistance on follow-up hits.'],
 ['Giáp hấp lực','Hấp thụ','Absorb 30 damage for 3s to store energy.'],
 ['Vồ xuyên bóng','Vồ','Pounce on a mark for +18 damage and one quick recast.'],
 ['Wakanda chấn động','Bùng nổ','Discharge energy to slow and hit up to three extra rows.'],
 ['Xung đẩy song song','Tia đẩy','Hold 0.35s or fire in flight to mark and hit two rows.'],
 ['Tái phân bổ nano','Sửa giáp','Spend a cell for 12 HP and 23 shield. Empty grants 12 shield.'],
 ['Đổi trục phản lực','Tăng tốc','Fly for 2.4s and charge one cell.'],
 ['Unibeam quá tải','Pháo','Add 15 per cell. Full charge pierces five rows and craters.'],
 ['Vỗ tay sấm dậy','Vỗ tay','Clap through two rows to clear strikes and craters.'],
 ['Tái sinh gamma','Hồi máu','Heal 18 HP. Hold 0.35s to spend one Rage for 47 HP.'],
 ['Cú bật địa chấn','Thiên thạch','Leap for 1.6s. Break obstacles and craters to gain Rage.'],
 ['World Breaker','Đập','Each Rage adds one row and 20 damage. Full Rage staggers.'],
 ['Mjolnir hồi kích','Ném búa','Press Q again within 2.4s to recall through two rows.'],
 ['Vòng xoáy hộ thân','Hộ thể','Block 36. Recall a distant hammer for an extra strike.'],
 ['Cưỡi bão','Cưỡi bão','Fly for 2s. Chase the hammer to deal extra damage and charge.'],
 ['Lôi đình Asgard','Gọi sét','Spend charges for +19 each and interrupt with lightning.'],
 ['Lôi tiễn Balthakk','Lôi tiễn','Pierce 2 rows. Hold 0.8s for 76 damage and armor break. Boss hit grants 1 seal.'],
 ['Khiên Seraphim','Khiên','45 shield for 3s. Perfect block reflects 150%, stuns for 1.5s and grants 2 seals.'],
 ['Cổng Kamar-Taj','Mở cổng','Evading grants 1 seal. Redirect projectiles. Recast within 2s to return.'],
 ['Chiều không gian gương','Kính giới','Bind and slow by 80% for 4s. +15 per seal. At 6 seals hold R to transform.'],
 ['Sức mạnh và Tâm trí','Sức mạnh','Mark and pierce two rows. The mark empowers the snap.'],
 ['Thực tại và Linh hồn','Thực tại','Turn front-row walls, gates and mimics into shields.'],
 ['Không gian và Thời gian','Dịch chuyển','Phase to safety for 1.3s and slow the road for 2s.'],
 ['Cú búng tay Vô cực','Búng tay','Consume six stones to erase half the normal targets and interrupt.'],
 ['Thương bình minh','Thương','Plant a spear for 5s to add 17 damage to R.'],
 ['Mặt trời tái sinh','Hồi máu','Heal 22 HP. Overflow forms a corona.'],
 ['Cánh lửa vượt tầng','Cất cánh','Fly for 2s. Takeoff and lane changes leave up to three feathers.'],
 ['Nhật thực toàn phần','Nhật thực','Spend shield and feathers for one row and 14 damage per feather.'],
 ['Tia chớp tiên tri','Tia sét','Gain one omen or two in the predicted lane.'],
 ['Màn sao tiên kiến','Màn sao','Block 32, reveal safe lanes and earn an omen on a perfect block.'],
 ['Bước qua cõi sao','Bước ma','Phase for 1.4s. With an omen hit another row for +30.'],
 ['Bão sao định mệnh','Bão sao','Spend omens for +16 each. Three interrupt the boss.'],
 ['Nắm đấm thủy lực','Đấm','Within 5s of F hit an extra row for +20.'],
 ['Thành lũy thép','Phòng thủ','Gain 48 shield for 3s. Stay in lane for 9 more per second.'],
 ['Động cơ quá tải','Tăng tốc','Ram through barriers. Convert half your shield to damage.'],
 ['Đứt gãy địa tầng','Địa chấn','Detonate faults for +20 each and interrupt the boss.'],
 ['Tia phép Latveria','Tia phép','Bots crossfire through resistance. Blocks charge the next beam.'],
 ['Trường lực phân tầng','Khiên','Gain 24 shield for 2.4s plus 8 per bot.'],
 ['Phản lực hoán vị','Bay','Fly 1.8s. Bots move you to safety and collect across lanes.'],
 ['Quân đoàn Doombot','Phân thân','Deploy for 10s and reset Q/E/F. Detonate for 86 across three rows.']
]
roles.push(...night.map(n=>n.en))
passive.push(...night.map(n=>n.trait.slice(2)))
tips.push(...night.map(n=>[n.attack[1],n.attack[3]]))
skills.push(...night.flatMap(n=>n.skills.map(a=>a.translation)))
export function skillText(hero,i,voidMode=false){
 const vs=voidMode&&(kits[hero]?.darkSkills||kits[hero]?.voidSkills)?.[i]
 if(vs){
  const [vi,short,english]=vs.translation
  return {name:L(vi,vs.name),short:L(short,vs.short),text:L(vs.text,english),title:L(vi+' / '+vs.name,vs.name)}
 }
 const a=kits[hero].skills[i], [vi,short,english]=a.translation||skills[4*hero+i]
 return {name:L(vi,a.name),short:L(short,a.short),text:L(a.text,english),title:L(vi+' / '+a.name,a.name)}
}
export const helpEN=`<h2>Crownfall</h2>
<p>Open <strong>Heroes</strong> to compare stats, passives and skills. Drag to turn the model. Tap a skill to preview its effects. Auto starts in your hero’s realm and changes scenery every 540 m.</p>
<p>Swipe or tap left and right to switch lanes. Tap a skill to cast. On a keyboard use A/D or the arrow keys, Q, E, F and R (or 1–4). Use Space, ↑, Jump or swipe up to clear walls and small ground enemies. Dodge or block tall gates and boss attacks. Press P or Esc to pause.</p>
<p>Follow the green runes. Every four in a row raise the score multiplier up to ×5. Missing a rune or taking damage breaks the chain. Red orbs restore 24 HP or give 45 points at full health.</p>
<p><strong>Doctor Doom</strong> needs 5 runes. Press R to summon two bots and reset Q, E and F. For 10s each recharges in 1s. Each bot adds 35% beam damage, 8 shield and flies alongside you.</p>
<p>Red sights mark incoming attacks. Enemies randomly pick one of three Dooms. Shots aimed at decoys cannot damage you. Dodge or shield if targeted. Walls and gates remain hazardous.</p>
<p>Press R again to detonate both bots early. During Legion, runes still score points. Collect 5 new runes once the bots leave. Other heroes use their own cooldowns.</p>
<p>Attack skills hit the boss and nearby enemy rows. Matching resistance reduces damage by 12%. Basic attacks cannot break craters. Lightning reaches flying heroes.</p>
<p>In Endless, Doom replaces the boss matching your hero. Practice any matchup without affecting your record. Open the scroll to review active time, achievements, and equipable titles.</p>
<p><strong>New Mechanics:</strong> Lane-swap, jump, or block just before impact for a <strong>Perfect Dodge/Guard</strong> (cooldown shave, bonus combo &amp; points). Grab <strong>Golden Overcharge Orbs</strong> for instant recharge, race through <strong>Surge Speed Gates</strong> for tempo bursts, draft 1-of-3 <strong>Roguelite Blessings</strong> after Endless bosses, or conquer the 5-boss <strong>Boss Rush</strong> gauntlet.</p>`
