import {night} from './midnight.js'
// All values are game rules. Each power uses the same stats in the HUD and in combat.
export const classes=['Vật lý','Phép','Năng lượng','Vũ trụ']
export const typeColors=['#ffba75','#d6a9ff','#76eaff','#ffd76e']
export const worlds=[
 ['Jade Citadel',0x1b6549,0x59ffab,0x13271d,0x132f23],
 ['Polar Crown',0x355d89,0x81dfff,0x3d607a,0x224779],
 ['Solar Forge',0x813025,0xff7927,0x472821,0x8a230d],
 ['Astral Rift',0x492581,0xdf83ff,0x31213d,0x5d01ad],
 ['Sunken Wilds',0x5c672a,0xdef967,0x2a4120,0x586314],
 ['Neon Reach',0x253176,0xff53bb,0x14253a,0xb33d88],
 ['Vermilion Pass',0x874852,0xffb485,0x40182c,0x672234],
 ['Abyssal Garden',0x104560,0x44ffe4,0x102a43,0x175073],
 ['Desert Observatory',0xa2502b,0xffde82,0x623324,0x985621],
 ['Lunar Shipyard',0x282751,0xadc6ff,0x202741,0x444597]
]
const skill=(name,short,cd,power,type,fx,text,extra={})=>({name,short,cd,power,type,fx,text,...extra})
// name, identity, HP, default world, four powers
export const kits=[
 ['Captain America','Tiên phong',150,1,[
 skill('Shield Ricochet','Toss',2.7,33,0,'disc','Ném khiên nảy xuyên hàng địch gần nhất.'),
 skill('Vibranium Guard','Guard',5,0,0,'guard','Đỡ tối đa 42 sát thương trong 3 giây.',{guard:42,time:3}),
 skill('Charging Strike','Rush',5.2,23,0,'rush','Lao tới và miễn sát thương trong 1,2 giây.',{dash:1.2}),
 skill('Final Stand','Rally',10,78,0,'star','Quét hai hàng địch, hồi 14 HP.',{rows:2,heal:14})]],
 ['Black Panther','Sát thủ',112,3,[
 skill('Vibranium Claws','Claws',2.1,28,0,'slash','Cào xuyên hàng địch bằng vuốt Vibranium.'),
 skill('Kinetic Suit','Absorb',5.2,0,2,'guard','Chặn 30 sát thương trong 3 giây và tích động năng.',{guard:30,time:3,store:true}),
 skill('Shadow Pounce','Pounce',4.6,24,0,'rush','Nhảy vồ, miễn sát thương 1,1 giây. Tiêu động năng để hồi ngay Q.',{dash:1.1}),
 skill('Kinetic Release','Nova',9,65,2,'nova','Quét hai hàng. Nếu có động năng, quét ba hàng và làm chậm 1,15 giây.',{rows:2})]],
 ['Iron Man','Xạ thủ',126,5,[
 skill('Repulsor','Pulse',2.4,29,2,'laser','Bắn xung từ lòng bàn tay. Khi đang bay, xuyên hai hàng.'),
 skill('Nanotech Shell','Repair',6,0,2,'guard','Hồi 12 HP và tạo 23 khiên trong 3 giây.',{guard:23,time:3,heal:12}),
 skill('Jet Boost','Boost',5,0,2,'flight','Bay vượt chướng ngại trong 2,4 giây.',{fly:2.4}),
 skill('Unibeam','Unibeam',9,108,2,'ray','Bắn xuyên ba hàng địch bằng tia năng lượng từ ngực.',{rows:3})]],
 ['Hulk','Đấu sĩ',182,4,[
 skill('Heavy Fist','Punch',3.2,43,0,'slam','Đấm vỡ hàng đầu.'),
 skill('Gamma Recovery','Regen',8,0,0,'heal','Hồi 27 HP bằng năng lượng gamma.',{heal:27}),
 skill('Meteor Leap','Leap',5.6,21,0,'jump','Bật nhảy qua vật cản trong 1,6 giây.',{fly:1.6}),
 skill('World Breaker','Smash',12,83,0,'quake','Đập vỡ hai hàng địch và cả hố sâu.',{rows:2,crush:true})]],
 ['Thor','Thần sấm',146,1,[
 skill('Mjolnir Throw','Hammer',3,36,0,'hammer','Phóng Mjolnir xuyên hàng đầu.'),
 skill('Storm Ward','Ward',5.7,0,1,'guard','Chặn 36 sát thương trong 3 giây.',{guard:36,time:3}),
 skill('Bifrost','Bifrost',5.5,17,1,'flight','Bay lên theo cầu vồng Bifrost trong 2 giây.',{fly:2}),
 skill('God of Thunder','Storm',10,78,1,'bolt','Gọi sét đánh ba hàng địch.',{rows:3})]],
 ['Doctor Strange','Pháp sư',108,3,[
 skill('Bolts of Balthakk','Bolts',2.4,31,1,'magic','Phóng ấn phép vào hàng đầu.'),
 skill('Eye of Agamotto','Time Stop',9,0,1,'guard','Ngưng đọng thời gian khiến mọi thứ xung quanh, quái và boss đứng im, bay trên áo choàng 6 giây, tạo khiên 30 và hồi 6 HP mỗi giây.',{freeze:6,fly:6,guard:30,time:6,regen:6,regenHeal:3,regenStep:.5}),
 skill('Sling Ring','Portal',5,12,1,'portal','Xuyên qua mọi hiểm họa trong 1,6 giây.',{dash:1.6}),
 skill('Mirror Dimension','Mirror',10,165,1,'mirror','Tạo thế giới gương hút sạch quái vật, gây 165 sát thương lên boss và bay 4,2 giây.',{rows:6,slow:2.5,fly:4.2,crush:true,mirrorVortex:true})]],
 ['Thanos','Titan',156,3,[
 skill('Power Stone','Power',3,37,3,'nova','Phóng năng lượng vũ trụ vào hàng đầu.'),
 skill('Reality Stone','Reality',6,0,3,'guard','Bẻ cong thực tại để chặn 34 sát thương trong 3 giây.',{guard:34,time:3}),
 skill('Space & Time','Warp',5.8,17,3,'portal','Miễn sát thương 1,3 giây và làm chậm 2 giây.',{dash:1.3,slow:2}),
 skill('Five-Stone Convergence','Gauntlet',12,94,3,'stones','Kết hợp 5 viên đá, xóa ba hàng địch và hố sâu.',{rows:3,crush:true})]],
 ['Solar Regent','Sứ giả',120,2,[
 skill('Dawn Spear','Spear',2.5,29,2,'laser','Phóng thương mặt trời xuyên hàng đầu.'),
 skill('Solar Renewal','Sunrise',7,0,2,'heal','Hồi 22 HP.',{heal:22}),
 skill('Wing Flare','Wings',5,15,2,'flight','Bung cánh bay trong 2 giây.',{fly:2}),
 skill('Solar Eclipse','Flare',10,87,2,'ray','Thiêu đốt hai hàng địch.',{rows:2})]],
 ['Storm Oracle','Thuật sư',110,5,[
 skill('Hex Spark','Spark',2.3,30,1,'bolt','Gọi tia chớp tím đánh hàng đầu.'),
 skill('Astral Veil','Veil',5.5,0,1,'guard','Chặn 32 sát thương trong 3 giây.',{guard:32,time:3}),
 skill('Ghost Walk','Ghost',5,12,1,'portal','Miễn sát thương 1,4 giây.',{dash:1.4}),
 skill('Star Tempest','Tempest',10.5,89,1,'mirror','Gọi bão sao trên ba hàng địch.',{rows:3})]],
 ['Iron Colossus','Đỡ đòn',170,2,[
 skill('Iron Crush','Crush',3.3,42,0,'slam','Giáng nắm đấm thép xuống hàng đầu.'),
 skill('Bulwark','Wall',6,0,0,'guard','Chặn 48 sát thương trong 3 giây.',{guard:48,time:3}),
 skill('Overdrive','Drive',5.2,18,0,'rush','Húc thẳng, miễn sát thương trong 1,2 giây.',{dash:1.2}),
 skill('Seismic Fault','Quake',11,84,0,'quake','Tạo địa chấn phá hai hàng địch và hố sâu.',{rows:2,crush:true})]],
 ['Doctor Doom','Pháp sư công nghệ',132,0,[
 skill('Arcane Beam','Beam',3,39,1,'doom','Bắn tia phép. Mỗi bản sao bắn thêm 35% sát thương.'),
 skill('Force Field','Shield',4,0,2,'guard','Tạo 24 khiên trong 2,4 giây. Mỗi bản sao thêm 8 khiên.',{guard:24,time:2.4}),
 skill('Jet Flight','Flight',4,0,2,'flight','Bay 1,8 giây. Doombot cùng bay và nhặt Rune ở hai làn còn lại.',{fly:1.8}),
 skill('Doombot Legion','Bots',6,0,2,'bots','Gọi hai bản sao trong 10 giây. Ba chiêu đầu hồi ngay, sau đó chỉ mất 1 giây mỗi lần dùng.',{bots:10})]]
].map(([name,role,hp,world,skills])=>({name,role,hp,world,skills}))
kits.push(...night)
export const hpBoss=[185,208,228,264,288,310,375,292,312,330,295,...night.map(n=>n.boss)]
export const icons={
 knives:'M6 34L12 26 8 22 18 27 33 5 14 21 17 23M7 6L19 16M25 22L34 32M27 33L34 26',
 mirage:'M14 6L25 11 24 21 16 29 8 21 6 11ZM12 15L15 17M20 15L17 17M25 6L34 12 33 25 24 34 19 31',
 trick:'M5 10L12 20 5 30M14 10L21 20 14 30M22 6L36 20 22 34',
 weave:'M20 36V21L5 11M20 21L34 9M20 24L8 21 4 16M20 27L32 22 35 17M20 20V6M13 6L20 13 27 6M15 36L20 31 25 36',
 twin:'M4 10L11 6 17 12 11 18 4 14ZM24 28L30 22 36 27 36 33 29 36ZM15 15L34 5M24 26L5 36M11 26L30 14',
 rebuild:'M20 4L34 12V28L20 36 6 28V12ZM13 20H27M20 13V27',
 grav:'M4 14L20 5 36 14 20 10ZM8 20L20 15 32 20M12 27L20 22 28 27M17 33L20 30 23 33',
 swarm:'M4 12L13 6 19 13 13 19ZM21 13L27 6 36 12 27 19ZM12 26L20 20 28 26 20 35ZM16 26H24',

 scrap:'M3 29L16 5 21 17 4 33ZM18 31l9-20 9-5-6 19-15 12ZM5 7l3 8 3-10Z',
 bubble:'M20 3a17 17 0 1 0 .01 0M20 8a7 12 0 1 0 .01 24 7 12 0 1 0-.01-24M4 21Q20 10 36 21Q20 30 4 21',
 levitate:'M3 27q17 16 34 0M9 23q11 9 22 0M20 23V3L9 16l11-5 11 5L20 3M9 36h22',
 emp:'M15 4A17 17 0 0 0 6 30M25 36A17 17 0 0 0 34 10M15 10Q5 14 11 27M25 30Q35 25 29 13M24 3 14 22h6l-4 15 12-20h-6Z',
 snikt:'M2 36Q8 15 21 3L8 31ZM10 37Q17 15 29 3L16 32ZM19 37Q25 17 38 4L25 32Z',
 factor:'M6 4Q32 13 20 21T7 37M34 4Q8 13 20 21T33 37M11 7H29M15 13H25M13 29H27M9 34H31M3 20h9M7 16v8M28 20h9M33 16v8',
 feral:'M3 33Q7 12 32 9L26 4L38 8L29 19 32 12Q16 16 3 33ZM11 34l10-10-4 10M21 34l9-12-4 12',
 rage:'M2 3l15 10h6L38 3l-7 21-11 13L9 24ZM10 13l8 8-6-1ZM30 13l-8 8 6-1ZM16 28h8l-4-6Z',
 chain:'M13 19l-6 6a6 6 0 0 0 9 9l6-6M18 12l6-6a6 6 0 0 1 9 9l-6 6M13 27l14-14',
 blaze:'M18 3Q38 19 31 30Q21 43 9 32Q2 24 12 13L15 21Q21 16 18 3ZM20 22Q32 35 20 36Q10 36 20 22Z',
 cycle:'M11 21a8 8 0 1 0 .1 0M31 21a8 8 0 1 0 .1 0M11 29l9-15 11 15-7-22h-7M9 15h8l5 12H11',
 stare:'M2 20Q20 0 38 20Q20 40 2 20ZM20 13a7 7 0 1 0 .01 0M20 17v6',
 crescent:'M30 5A17 17 0 1 0 35 29Q9 31 30 5Z',
 linen:'M10 33L4 19 9 6 29 4 36 17 30 33 20 37ZM6 15l26-5M5 20l29-5M8 26l24-6M11 31l20-5',
 glide:'M2 7l18 9 18-9-4 17Q26 21 20 35Q13 21 6 24ZM20 16v17',
 khonshu:'M5 5Q19 22 35 5L27 23 20 37 14 23ZM13 17l5 4m9-4-5 4M20 24v10',
 blade:'M4 36l9-9m-7-7 14 14M11 25L26 8 37 3 31 14 15 29ZM14 26L33 7',
 abyss:'M4 5l16 8 16-8-4 19-12 13L8 24ZM12 13l8 6 8-6-8 17Z',
 wings:'M20 32Q21 6 38 4L35 28Q25 20 20 32Q14 20 5 28L2 4Q19 6 20 32M4 7l9 17M36 7l-9 17',
 dragon:'M3 3l15 9h4L37 3 31 18 35 24 20 38 5 24 9 18ZM10 16l7 8-6-3M30 16l-7 8 6-3M16 30h8',
 lash:'M3 36Q5 5 35 7Q14 11 3 36ZM12 37Q19 13 38 19Q23 19 12 37ZM21 37Q30 23 37 31',
 mend:'M20 36C-4 20 6 0 20 11C34 0 44 20 20 36ZM11 21h6l3-6 4 12 2-6h5',
 pounce:'M7 33L5 14 14 22 20 3 26 22 35 14 33 33ZM8 33Q20 25 33 33',
 jaws:'M4 10Q20 15 36 10L32 30 20 37 8 30ZM6 13l5 8 4-8 5 9 5-9 4 8 5-8M12 32l3-7 5 9 5-9 3 7',
 web:'M20 2v36M2 20h36M6 6l28 28M34 6L6 34M20 6L30 10 34 20 30 30 20 34 10 30 6 20 10 10ZM20 13l7 7-7 7-7-7Z',
 sense:'M2 14l9 2-4-8 8 5M38 14l-9 2 4-8-8 5M6 20l12 6Q10 38 6 20ZM34 20l-12 6Q30 38 34 20Z',
 swing:'M36 3L13 26 3 22M36 3Q38 22 22 34L12 27M9 35l7-8M20 12l6 1 1 6',
 waldo:'M20 34L6 22 4 9 10 15 11 20 20 28 29 20 30 15 36 9 34 22ZM20 27V3l-5 7 5 6 5-6-5-7',

 disc:'M20 3a17 17 0 1 0 .01 0M20 10l3 7 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1Z',
 guard:'M20 3 35 9v9q-1 12-15 19Q6 30 5 18V9ZM20 8 10 13v5q1 8 10 14 9-6 10-14v-5ZM20 8v24',
 flight:'M20 11v20M18 15 3 7l3 10 12 6M22 15l15-8-3 10-12 6M8 23l8 5m16-5-8 5M17 34l3 3 3-3',
 bots:'M20 3 9 10v14l5 10 6 3 6-3 5-10V10ZM12 14l6 3m10-3-6 3M16 28v-4h8v4M6 11 2 16v10l5 5m27-20 4 5v10l-5 5',
 laser:'M6 26 33 4 15 31ZM5 33l3 3M2 27l7 9M14 26l20-18M20 32l16-14',
 ray:'M18 4 35 31 5 31ZM18 12l10 15H11ZM18 20l19-17M20 22 38 6',
 slam:'M7 13v-4h6v6V6h6v9V5h6v10V8h6v14l-6 9v5H13v-6l-8-8v-6l9 3-1 6',
 quake:'M4 8l9 11-5 4 8 6-3 7M35 5 25 17l6 6-11 11M18 3l3 11-6 7 5 7',
 rush:'M6 7l14 13L6 33M16 7l14 13-14 13M27 12l9 8-9 8',
 jump:'M7 23 20 6l13 17-13-7ZM20 20v17M12 25v7m16-7v7',
 bolt:'M23 2 8 22h10l-2 16 16-22H21ZM6 10l-2 6m27 11-5 6',
 hammer:'M5 16 19 3l9 9-14 14ZM19 21l13 14 4-4-13-14',
 magic:'M20 4a16 16 0 1 0 .01 0M20 6 32 27H8ZM20 34 8 13h24Z',
 mirror:'M20 3 35 20 20 37 5 20ZM20 3l4 14-7 5 3 15M5 20l12 2m7-5 11 3',
 star:'M20 3l5 11 12 1-9 9 3 12-11-7-11 7 3-12-9-9 12-1Z',
 slash:'M4 29 20 4 11 28ZM12 33 28 7 19 32ZM22 36 37 11 29 34Z',
 nova:'M20 3v8m0 18v8M3 20h8m18 0h8M8 8l6 6m12 12 6 6M8 32l6-6m12-12 6-6M20 11a9 9 0 1 0 .01 0',
 portal:'M33 16a14 14 0 1 0-7 15Q13 35 13 20a9 9 0 1 1 9 8q-7-2-2-8',
 stones:'M20 3 36 15 30 34H10L4 15ZM20 11l8 7-3 9H15l-3-9ZM20 3v8M4 15l8 3m16 0 8-3M10 34l5-7m10 0 5 7',
 heal:'M14 5h12v9h9v12h-9v9H14v-9H5V14h9Z',
 doom:'M20 3 9 18l11 19 11-19ZM20 3v34M9 18h22M3 10l4 5m30-5-4 5',
 solarBeam:'M20 4v32M4 20h32M8 8l24 24M32 8L8 32M20 12a8 8 0 1 0 .01 0',
 reconstruct:'M20 4l13 8v16l-13 8-13-8V12ZM20 11l6 9-6 9-6-9ZM11 15l18 10M29 15L11 25',
 supersonic:'M4 32L20 4l16 28-16-8ZM20 12v22M9 28l11-7 11 7',
 voidShift:'M20 3a17 17 0 1 0 .01 0M20 3v34M12 14l-5 6 5 6M28 14l5 6-5 6',
 voidHand:'M11 36V20l-4-6 3-2 4 6V7h3v11V5h3v13V7h3v11l3-9 3 1-4 13v13ZM12 29h14',
 tendrils:'M20 34Q6 24 4 7Q14 14 19 25Q24 10 36 5Q33 22 21 34ZM8 31Q18 18 28 31',
 shadowRift:'M20 3L29 15l-9 10 9 12-18-13 9-9-9-12ZM6 10l6 6M34 30l-6-6',
 solarDawn:'M20 4l4 10 10-4-4 10 10 4-10 4 4 10-10-4-4 10-4-10-10 4 4-10-10-4 10-4-4-10 10 4ZM20 14a6 6 0 1 0 .01 0'
}
export function icon(k){return '<svg viewBox="0 0 40 40"><path d="'+icons[k]+'"/></svg>'}
export const enemyStats={
 gate:[24,24,1],wall:[36,28,0],fiend:[26,23,0],drone:[32,26,2],brute:[61,37,0],wisp:[19,30,1],mimic:[42,33,3],strike:[28,38,1]
}
export const resist=[0,2,2,0,1,1,3,2,1,0,1,...night.map(n=>n.res)]
export const dealt=(raw,element,id)=>Math.max(1,Math.round(raw*(resist[id]===element?.88:1)))

// Passive descriptions shown in the inspection view and guide.
export const traits=[
 ['Phản kích','Chặn đòn để lần ném khiên kế tiếp tăng 16 sát thương và xuyên thêm một hàng.'],
 ['Tích động năng','Sát thương hấp thụ cộng vào đòn tiếp theo, tối đa 34.'],
 ['Lò phản ứng','Pulse và Boost tích tối đa 3 mức. Mỗi mức tăng 10 sát thương cho Unibeam.'],
 ['Cuồng nộ','Máu càng thấp, sát thương càng cao, tăng tối đa 30%.'],
 ['Gọi sấm','Ném búa để tăng 18 sát thương cho Bifrost hoặc Storm kế tiếp.'],
 ['Cổng đôi & Phi hành','Qua cổng để Bolts kế tiếp cộng 15 sát thương và xuyên hai hàng. Con mắt Agamotto (6 giây) và chiêu cuối cho phép bay trên áo choàng.'],
 ['Vòng đá vô cực','Mỗi lần dùng Power luân phiên tăng 12 sát thương, né đòn, tạo khiên, làm chậm hoặc hồi máu.'],
 ['Nhật hoa','Máu hồi dư từ Solar Renewal trở thành khiên trong 4 giây.'],
 ['Điềm báo','Mỗi Spark tích một dấu ấn, tối đa 3. Tempest tiêu thụ mỗi ấn để tăng 12 sát thương.'],
 ['Giáp xung kích','Drive tiêu thụ toàn bộ khiên còn lại để tăng sát thương bằng nửa số khiên.'],
 ['Quân đoàn Rune','Tích 5 Rune để dùng R. Boss chọn ngẫu nhiên giữa Doom và hai bản sao. Tích lại sau khi hết phân thân.']
]

traits.push(...night.map(n=>n.trait.slice(0,2)))
