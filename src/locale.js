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
 ['Counter','Block a hit to add 16 damage and a second row to your next shield throw.'],
 ['Kinetic charge','Absorbed damage powers your next attack, up to +34.'],
 ['Arc reactor','Pulse and Boost build up to 3 cells. Unibeam spends them for +10 each.'],
 ['Rage','Lower health increases your damage by up to 30%.'],
 ['Stormcaller','Throw Mjolnir to add 18 damage to the next Bifrost or Storm.'],
 ['Twin gate & Levitation','After Portal, your next Bolts hit two rows and deal 15 extra damage. Eye of Agamotto (6s) and Mirror Dimension grant Cloak flight.'],
 ['Stone cycle','Power cycles through extra damage, phasing, shielding, slowing time and healing.'],
 ['Corona','Excess healing from Solar Renewal becomes a shield for 4s.'],
 ['Omen','Spark builds up to 3 marks. Tempest spends each for +12 damage.'],
 ['Battering ram','Drive converts half your remaining shield into damage and consumes the shield.'],
 ['Rune legion','Collect 5 runes to summon. Foes target one of three Dooms at random. Recharge after the bots leave.']
]
const tips=[
 ['Khiên nảy','Dodge the flying shield. The next throw can switch lanes.'],
 ['Vuốt Vibranium','Avoid the violet claw marks before the kinetic pulse.'],
 ['Loạt tia đẩy','Palm blasts may cover two lanes. Follow the rune.'],
 ['Địa chấn gamma','Craters resist basic attacks. Dodge, shield or fly.'],
 ['Sấm sét','Blue lightning can hit you in flight. Watch the road.'],
 ['Chiều không gian gương','Both portals strike together. Stay on the rune.'],
 ['Găng tay vô cực','Five stones cycle through shockwaves, portals, bursts, lightning and rays.'],
 ['Trụ mặt trời','Stay clear of the orange light pillar.'],
 ['Gai bão tố','Avoid the violet lightning.'],
 ['Cú đấm thép','Switch lanes before the fists come down.'],
 ['Khe nứt lục bảo','Green rifts open in two lanes. Follow the safe rune.']
]
export const role=i=>L(kits[i].role,roles[i])
export const talent=(i,voidMode=false)=>voidMode&&kits[i]?.voidTrait?L(kits[i].voidTrait.slice(0,2),kits[i].voidTrait.slice(2)):L(traits[i],passive[i])
export const attack=i=>L(tips[i][0],data[i][1])
export const hint=i=>L(data[i][6],tips[i][1])
const skills=[
 ['Khiên nảy','Ném','Bounce the shield through the nearest enemy row.'],
 ['Khiên Vibranium','Thủ','Block up to 42 damage for 3s.'],
 ['Xung phong','Lao','Rush through all hazards for 1.2s.'],
 ['Tử thủ','Tử thủ','Sweep two rows and restore 14 HP.'],
 ['Vuốt Vibranium','Vuốt','Rake a row with three vibranium claws.'],
 ['Giáp động năng','Hấp thụ','Block up to 30 damage for 3s and store kinetic energy.'],
 ['Vồ trong bóng tối','Vồ','Dodge for 1.1s. Spending kinetic charge refreshes Q.'],
 ['Bùng nổ động năng','Bùng nổ','Hit two rows. With kinetic charge, hit three and slow time for 1.15s.'],
 ['Tia đẩy','Tia đẩy','A palm pulse hits one row, or two while airborne.'],
 ['Giáp nano','Sửa giáp','Restore 12 HP and gain 23 shield for 3s.'],
 ['Phản lực','Tăng tốc','Fly over ground threats for 2.4s.'],
 ['Pháo ngực','Pháo','Pierce three rows with the chest reactor.'],
 ['Trọng quyền','Đấm','Crush the front row with a heavy punch.'],
 ['Tái tạo gamma','Hồi máu','Recover 27 HP in a gamma burst.'],
 ['Nhảy thiên thạch','Thiên thạch','Leap over ground threats for 1.6s.'],
 ['Hủy thiên diệt địa','Đập','Shatter two rows, including craters.'],
 ['Ném Mjolnir','Ném búa','Spin Mjolnir through the front row.'],
 ['Hộ thuẫn bão tố','Hộ thể','Block up to 36 damage for 3s.'],
 ['Cầu Bifrost','Bifrost','Rise on a rainbow beam for 2s.'],
 ['Thần sấm','Gọi sét','Call lightning down on three rows.'],
 ['Tia Balthakk','Tia phép','Cast an arcane seal into the front row.'],
 ['Con mắt Agamotto','Ngưng đọng','Freeze time, monsters and bosses in place for 6s, fly on your Cloak, gain 30 shield and continuously heal 6 HP/s.'],
 ['Nhẫn dịch chuyển','Mở cổng','Phase through all hazards for 1.6s.'],
 ['Chiều không gian gương','Gương','Suck all monsters into the Mirror Dimension, deal 165 boss damage, and fly for 4.2s.'],
 ['Đá sức mạnh','Sức mạnh','Launch a cosmic pulse into the front row.'],
 ['Đá thực tại','Thực tại','Bend reality to block 34 damage for 3s.'],
 ['Không gian và thời gian','Dịch chuyển','Phase for 1.3s and slow travel for 2s.'],
 ['Hội tụ năm viên đá','Hội tụ','Unite five stones to erase three rows and craters.'],
 ['Thương bình minh','Thương','Pierce the front row with a solar lance.'],
 ['Tái sinh mặt trời','Hồi máu','Restore 22 HP.'],
 ['Cánh lửa','Cất cánh','Soar above the road for 2s.'],
 ['Nhật thực','Nhật thực','Scorch two rows in a solar flare.'],
 ['Tia nguyền','Tia sét','Strike the front row with violet lightning.'],
 ['Màn sao','Màn sao','Absorb 32 damage for 3s.'],
 ['Bước chân ma','Bước ma','Become intangible for 1.4s.'],
 ['Bão sao','Bão sao','Summon a star storm across three rows.'],
 ['Thiết quyền','Đấm','Drive an iron fist into the front row.'],
 ['Thành lũy','Phòng thủ','Absorb 48 damage for 3s.'],
 ['Xung kích','Tăng tốc','Charge with 1.2s of invulnerability.'],
 ['Đứt gãy địa tầng','Địa chấn','Split two rows, including craters.'],
 ['Tia ma thuật','Tia phép','Fire a magic ray. Each bot adds 35% damage.'],
 ['Trường lực','Khiên','Gain 24 shield for 2.4s. Each bot adds 8 shield.'],
 ['Phản lực','Bay','Fly for 1.8s. Bots fly and collect across lanes.'],
 ['Quân đoàn Doombot','Phân thân','Two bots copy your casts for 10s. Reset all basic skills, then recharge them in 1s.']
]
roles.push(...night.map(n=>n.en))
passive.push(...night.map(n=>n.trait.slice(2)))
tips.push(...night.map(n=>[n.attack[1],n.attack[3]]))
skills.push(...night.flatMap(n=>n.skills.map(a=>a.translation)))
export function skillText(hero,i,voidMode=false){
 const vs=voidMode&&kits[hero]?.voidSkills?.[i]
 if(vs){
  const [vi,short,english]=vs.translation
  return {name:L(vi,vs.name),short:L(short,vs.short),text:L(vs.text,english),title:L(vi+' / '+vs.name,vs.name)}
 }
 const a=kits[hero].skills[i], [vi,short,english]=skills[4*hero+i]
 return {name:L(vi,a.name),short:L(short,a.short),text:L(a.text,english),title:L(vi+' / '+a.name,a.name)}
}
export const helpEN=`<h2>Crownfall</h2>
<p>Open <strong>Heroes</strong> to compare stats, passives and skills. Drag to turn the model. Tap a skill to preview its effects. Auto starts in your hero’s realm and changes scenery every 540 m.</p>
<p>Swipe or tap left and right to switch lanes. Tap a skill to cast. On a keyboard use A/D or the arrow keys, Q, E, F and R (or 1–4). Use Space, ↑, Jump or swipe up to clear walls and small ground enemies. Dodge or block tall gates and boss attacks. Press P or Esc to pause.</p>
<p>Follow the green runes. Every four in a row raise the score multiplier up to ×5. Missing a rune or taking damage breaks the chain. Red orbs restore 24 HP or give 45 points at full health.</p>
<p><strong>Doctor Doom</strong> needs 5 runes. Press R to summon two bots and reset Q, E and F. For 10s each recharges in 1s. Each bot adds 35% beam damage, 8 shield and flies alongside you.</p>
<p>Red sights mark incoming attacks. Enemies randomly pick one of three Dooms. Shots aimed at decoys cannot damage you. Dodge or shield if targeted. Walls and gates remain hazardous.</p>
<p>R starts its 6s cooldown on cast. During Legion, runes still score points. Collect 5 new runes once the bots leave. Other heroes use their own cooldowns.</p>
<p>Attack skills hit the boss and nearby enemy rows. Matching resistance reduces damage by 12%. Basic attacks cannot break craters. Lightning reaches flying heroes.</p>
<p>In Endless, Doom replaces the boss matching your hero. Practice any matchup without affecting your record. Open the scroll to review active time, achievements, and equipable titles.</p>
<p><strong>New Mechanics:</strong> Lane-swap, jump, or block just before impact for a <strong>Perfect Dodge/Guard</strong> (cooldown shave, bonus combo &amp; points). Grab <strong>Golden Overcharge Orbs</strong> for instant recharge, race through <strong>Surge Speed Gates</strong> for tempo bursts, draft 1-of-3 <strong>Roguelite Blessings</strong> after Endless bosses, or conquer the 5-boss <strong>Boss Rush</strong> gauntlet.</p>`
