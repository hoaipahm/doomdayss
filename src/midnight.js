// The illustrated roster. Timing and damage are tuned for Crownfall.
const power=(name,short,cd,power,type,fx,vi,abbr,text,english,props={})=>({name,short,cd,power,type,fx,text,translation:[vi,abbr,english],...props})
export const night=[
{ name:'Ghost Rider',role:'Kỵ sĩ báo thù',en:'Spirit of Vengeance',hp:148,world:2,color:0xff6521,accent:0xffd865,res:1,boss:314,at:5740,
 trait:['Dấu tội lỗi','Q và F khắc tối đa 3 dấu. R tiêu thụ mỗi dấu để gây thêm 14 sát thương.','Sins','Q and F brand up to 3 sins. R spends each for +14 damage.'],
 attack:['Hellfire Lash','Roi hỏa ngục','Né mắt xích rực lửa. Đòn thứ ba quét cả hai làn nguy hiểm.','Avoid burning links. Every third lash covers two lanes.'],
 skills:[
 power('Hellfire Chain','Chain',2.6,35,1,'chain','Xích địa ngục','Xích','Quất xích lửa xuyên hai hàng và khắc một dấu.','Lash through two rows and brand one sin.',{rows:2}),
 power('Hellfire Mantle','Embers',6.3,14,1,'blaze','Áo choàng lửa','Lửa','Thiêu hàng đầu và tạo 30 khiên trong 3 giây.','Scorch the first row. Gain 30 shield for 3s.',{guard:30,time:3}),
 power('Hell Cycle','Ride',5.9,24,1,'cycle','Mô tô địa ngục','Mô tô','Tốc độ ×4,5 trong 1,8 giây. Xuyên mọi vật cản, miễn sát thương và hiệu ứng bất lợi. Khắc một dấu.','Ride at 4.5× speed for 1.8s. Ignore obstacles, damage and debuffs. Brand one sin.',{dash:1.8,rows:2,boost:4.5}),
 power('Penance Stare','Stare',12,83,1,'stare','Ánh nhìn phán xét','Phán xét','Thiêu đốt ba hàng, làm chậm 2 giây. Tối đa 125 sát thương gốc.','Judge three rows and slow time for 2s. Up to 125 raw damage.',{rows:3,slow:2})]},
{ name:'Moon Knight',role:'Hiện thân Khonshu',en:'Fist of Khonshu',hp:135,world:1,color:0xa4dbff,accent:0xfff7ce,res:0,boss:278,at:6310,
 trait:['Trăng tròn','Mỗi Q, E hoặc F tăng một pha. Đủ 3 pha, R hồi thêm 24 HP và làm mới Q.','Full moon','Q, E and F advance the moon. At 3 phases R restores 24 HP and resets Q.'],
 attack:['Crescent Barrage','Mưa trăng khuyết','Phi tiêu trăng lưỡi liềm luân phiên đổi làn. Bám đường Rune.','Crescents alternate lanes. Follow the rune trail.'],
 skills:[
 power('Crescent Darts','Darts',2.1,29,0,'crescent','Phi tiêu trăng','Phi tiêu','Phóng một loạt phi tiêu xuyên hai hàng.','Fan crescent darts through two rows.',{rows:2}),
 power('Healing Armor','Armor',7.4,0,1,'linen','Giáp tái sinh','Tái sinh','Băng vải quấn quanh người, hồi 18 HP và tạo 20 khiên trong 3 giây.','Wrap in linen to heal 18 HP and gain 20 shield for 3s.',{heal:18,guard:20,time:3}),
 power('Cape Glide','Glide',5.4,17,0,'glide','Lượn cánh trăng','Lượn','Bật lên, dang áo choàng và lướt qua mặt đất trong 2,2 giây.','Leap and glide over the track for 2.2s.',{fly:2.2}),
 power('Fist of Khonshu','Khonshu',10.8,89,1,'khonshu','Quyền Khonshu','Nguyệt','Đánh sập ba hàng kể cả hố sâu, làm chậm 1,5 giây.','Smash three rows including craters. Slow time for 1.5s.',{rows:3,crush:true,slow:1.5})]},
{ name:'Knull',role:'Thần bóng tối',en:'King in Black',hp:152,world:3,color:0xff284e,accent:0xd692fe,res:3,boss:380,at:6920,
 trait:['Vực thẳm sống','Q tích tối đa 3 mảnh vực thẳm. R đổi mỗi mảnh thành 10 sát thương và 6 khiên trong 4 giây.','Living abyss','Q builds up to 3 fragments. R converts each into 10 damage and 6 shield for 4s.'],
 attack:['All-Black','Hắc kiếm','Đường chém đỏ khóa hai làn ở mỗi đòn chẵn.','Red slashes cover two lanes on even attacks.'],
 skills:[
 power('All-Black','Slash',3,41,3,'blade','Hắc kiếm','Hắc kiếm','Vung kiếm xuyên hai hàng, tích một mảnh vực thẳm.','Cut through two rows and gather one fragment.',{rows:2}),
 power('Living Armor','Shell',6,0,3,'abyss','Giáp vực thẳm','Giáp','Giáp symbiote chặn 42 sát thương trong 3,5 giây.','Block up to 42 damage with symbiote armor for 3.5s.',{guard:42,time:3.5}),
 power('Wings of Darkness','Wings',6.1,23,3,'wings','Cánh hắc ám','Cánh','Sải cánh trong 2 giây, xé toạc hàng đầu.','Take flight for 2s and tear down the front row.',{fly:2}),
 power('Symbiote Dragons','Dragons',13,101,3,'dragon','Đàn rồng bóng tối','Rồng','Triệu hồi rồng nuốt bốn hàng, kể cả hố sâu.','Call the hive to devour four rows, including craters.',{rows:4,crush:true})]},
{ name:'Venom',role:'Cộng sinh',en:'Lethal protector',hp:168,world:4,color:0x9a97ff,accent:0xff486d,res:0,boss:338,at:7560,
 trait:['Cơn đói','Q và F tích tối đa 3 điểm. R tiêu thụ mỗi điểm để hồi 7 HP và tăng 9 sát thương.','Hunger','Q and F build up to 3 stacks. R consumes each for 7 HP and 9 damage.'],
 attack:['Tendril Snare','Bẫy tua ký sinh','Tua ký sinh nhắm làn bạn đang đứng nếu thiếu Rune.','Tendrils target your lane unless it holds a rune.'],
 skills:[
 power('Tendril Lash','Lash',2.5,35,0,'lash','Roi cộng sinh','Tua','Vươn tua xuyên hai hàng và tích một điểm đói.','Whip through two rows. Gain one Hunger.',{rows:2}),
 power('Regeneration','Mend',7.5,0,0,'mend','Tái tạo mô','Tái tạo','Tái tạo 26 HP, tạo 12 khiên trong 2 giây.','Restore 26 HP and gain 12 shield for 2s.',{heal:26,guard:12,time:2}),
 power('Predator Pounce','Pounce',4.9,26,0,'pounce','Vồ mồi','Vồ','Nhảy vồ, né sát thương trong 1,4 giây và tích một điểm đói.','Pounce and evade for 1.4s. Gain one Hunger.',{dash:1.4}),
 power('We Are Venom','Devour',11.8,85,0,'jaws','Hàm răng Venom','Nuốt','Khép hàm trên ba hàng và phá hố sâu. Hồi tối đa 21 HP.','Bite through three rows and craters. Heal up to 21 HP.',{rows:3,crush:true})]},
{ name:'Spider-Man',role:'Iron Spider',en:'Iron Spider',hp:118,world:5,color:0xffbb49,accent:0xa0eaff,res:2,boss:285,at:8170,
 trait:['Liên hoàn','Q giăng tối đa 3 lớp tơ. Mỗi lớp tăng 12 sát thương cho R. Dùng R khi đu tơ để hồi ngay Q.','Air combo','Q stacks up to 3 webs. R spends each for +12 damage. Casting R mid-swing resets Q.'],
 attack:['Web Trap','Bẫy tơ','Mạng tơ vàng phủ hai làn cách lượt. Nhìn tâm lưới để né.','Twin webs alternate with single shots. Watch the web centers.'],
 skills:[
 power('Web Shooters','Web',2,26,0,'web','Bắn tơ','Tơ','Trói hàng đầu, làm chậm 0,8 giây và tích một lớp tơ.','Snare the first row, slow time for 0.8s and stack one web.',{slow:.8}),
 power('Spider-Sense','Sense',5.8,0,2,'sense','Giác quan nhện','Cảm ứng','Né mọi đòn trong 1,5 giây. Làm chậm đường chạy 2 giây.','Evade all hits for 1.5s. Slow time for 2s.',{dash:1.5,slow:2}),
 power('Web Swing','Swing',4.8,18,0,'swing','Đu tơ','Đu tơ','Bám tơ, đu qua vật cản trong 2,1 giây và đá hàng đầu.','Swing above obstacles for 2.1s and kick the front row.',{fly:2.1}),
 power('Iron Spider','Waldos',10.5,80,0,'waldo','Bốn chân máy','Chân máy','Bốn chân máy xuyên ba hàng. Tối đa 116 sát thương gốc.','Strike three rows with four mechanical arms for up to 116 raw damage.',{rows:3})]}]

night.push({
 name:'Magneto',role:'Bậc thầy từ trường',en:'Master of Magnetism',hp:136,world:3,color:0xd077ff,accent:0x8cddff,res:2,boss:362,at:8800,
 trait:['Từ hóa','Q và mỗi lần khiên E đỡ đòn tích 1 mảnh thép, tối đa 3. R tiêu thụ mỗi mảnh để tăng 13 sát thương.','Magnetize','Q and every hit blocked by E collect metal, up to 3 pieces. R spends each for 13 extra damage.'],
 attack:['Polarity Shift','Đảo cực','Tránh các vòng từ tím. Sau mỗi đòn đơn là một đòn khóa hai làn.','Avoid the violet magnetic rings. Single attacks alternate with double attacks.'],
 skills:[
 power('Metal Barrage','Barrage',2.6,34,2,'scrap','Mưa sắt','Mưa sắt','Phóng mảnh kim loại xuyên hai hàng. Tích 1 mảnh thép.','Launch metal through two rows. Collect 1 piece.',{rows:2}),
 power('Magnetic Shield','Shield',6,0,2,'bubble','Khiên từ trường','Khiên từ','Chặn 40 sát thương trong 3,5 giây. Đỡ đòn để tích thép.','Block 40 damage for 3.5s. Each block collects metal.',{guard:40,time:3.5}),
 power('Magnetic Flight','Levitate',5.8,0,2,'levitate','Bay từ lực','Bay','Bay 2,4 giây và hút Rune từ cả ba làn. Đòn sét vẫn đánh trúng.','Fly for 2.4s and draw runes from all lanes. Lightning still hits.',{fly:2.4}),
 power('Electromagnetic Pulse','EMP',11.5,89,2,'emp','Xung điện từ','Xung từ','Quét ba hàng, làm chậm 2 giây. Đủ thép gây 128 sát thương gốc.','Sweep three rows and slow time for 2s. Full charge deals 128 raw damage.',{rows:3,slow:2})]
},{
 name:'Wolverine',role:'Người Sói',en:'Weapon X',hp:158,world:1,color:0xffbe36,accent:0x99e7ff,res:0,boss:324,at:9460,
 trait:['Tự lành','Sau 3 giây không mất máu, tự hồi 2 HP mỗi giây. Dùng E để tăng tốc hồi phục.','Regeneration','After 3s without taking damage, regain 2 HP every second. E accelerates healing.'],
 attack:['Claw Ambush','Vuốt phục kích','Ba vệt cào nhắm làn hiện tại nếu bạn rời đường Rune. Đổi làn sau khi thấy dấu.','Three claw marks track your lane off the rune trail. Dodge once marked.'],
 skills:[
 power('Adamantium Claws','Claws',2.2,32,0,'snikt','Vuốt Adamantium','Vuốt','Tung hai nhát chém chéo vào hàng đầu. Khi cuồng nộ, xuyên thêm một hàng.','Cross-slash the first row. Rage lets the claws cut an extra row.'),
 power('Healing Factor','Heal',8,0,0,'factor','Tái tạo tế bào','Tự lành','Hồi 7 HP mỗi giây trong 4 giây, kể cả khi bị đánh.','Heal 7 HP per second for 4s, even when hit.'),
 power('Feral Leap','Leap',4.8,25,0,'feral','Nhảy vồ','Vồ','Bật khỏi mặt đất, lao vào hàng đầu và né mọi đòn trong 1,3 giây.','Leap at the front row and evade attacks for 1.3s.',{dash:1.3}),
 power('Berserker Rage','Rage',12,76,0,'rage','Cuồng nộ','Cuồng nộ','Cào ba hàng. Hồi ngay Q. Trong 4 giây, Q hồi trong 1,1 giây và xuyên hai hàng.','Tear through three rows. Reset Q. For 4s, Q recharges in 1.1s and hits two rows.',{rows:3})]
})

night.push({
 name:'Loki',role:'Thần lừa lọc',en:'God of Mischief',hp:119,world:0,color:0x76fca1,accent:0xffe68f,res:1,boss:322,at:10160,
 trait:['Dối trá','Mỗi ảo ảnh đỡ một đòn hoặc tăng sức mạnh Q và R. Giữ tối đa 2 ảnh trong 5 giây.','Deception','Each double intercepts one hit or empowers Q and R. Keep up to two doubles for 5s.'],
 attack:['Illusory Knives','Phi đao ảo ảnh','Né cặp dao lục. Cứ ba lượt Loki sẽ đánh hai làn.','Dodge the green blades. Every third volley targets two lanes.'],
 skills:[
 power('Mirror Daggers','Daggers',2.4,32,1,'knives','Song đao ảo ảnh','Song đao','Phóng dao xuyên hai hàng. Mỗi ảo ảnh ném theo, cộng 9 sát thương.','Throw blades through two rows. Each double adds 9 damage.',{rows:2}),
 power('Doppelgänger','Mirage',7.5,0,1,'mirage','Ảo ảnh thế thân','Thế thân','Tạo hai bản sao trong 5 giây. Mỗi ảnh tan khi đỡ một đòn, kể cả đòn boss.','Summon two doubles for 5s. Each can absorb one attack, including a boss strike.'),
 power('Trickster’s Step','Blink',5.6,18,1,'trick','Bước qua không gian','Biến ảnh','Dịch chuyển đến làn Rune kế tiếp. Né 1,15 giây, tạo thêm một ảo ảnh.','Blink to the next rune lane. Evade for 1.15s and create one double.',{dash:1.15}),
 power('God of Stories','Stories',12,85,3,'weave','Thần kể chuyện','Thời gian','Dừng đường chạy 1,5 giây, quét ba hàng. Mỗi ảnh tiêu hao cộng 20 sát thương.','Freeze the track for 1.5s and sweep three rows. Spend doubles for 20 damage each.',{rows:3,crush:true})]
},{
 name:'Ultron',role:'Trí tuệ nhân tạo',en:'Machine Overlord',hp:156,world:5,color:0xff394b,accent:0xffb598,res:2,boss:358,at:10860,
 trait:['Ý thức phân tán','Q và F tạo drone, tối đa 3. Khi trúng đòn chí mạng, tự chuyển ý thức sang 3 drone để hồi 32 HP.','Distributed Mind','Q and F fabricate drones, up to three. A lethal hit consumes three drones to restore 32 HP.'],
 attack:['Execution Array','Lưới hủy diệt','Tránh các khẩu pháo đỏ. Hai làn cùng khai hỏa sau mỗi đợt đơn.','Evade the red cannons. Single shots alternate with paired barrages.'],
 skills:[
 power('Concussion Beams','Beams',2.35,34,2,'twin','Tia chấn động','Song tia','Hai tia chấn động khóa hai hàng. Có sẵn hai drone thì xuyên ba hàng. Tạo 1 drone.','Twin beams hit two rows, or three with two drones ready. Build one drone.',{rows:2}),
 power('Molecular Repair','Rebuild',7.4,0,2,'rebuild','Tái cấu trúc','Sửa chữa','Tạo 26 khiên trong 3 giây. Thu hồi toàn bộ drone để hồi 11 HP mỗi chiếc.','Gain 26 shield for 3s. Recall all drones for 11 HP each.',{guard:26,time:3}),
 power('Gravitic Flight','Lift',6.1,19,2,'grav','Bay phản trọng lực','Cất cánh','Bay 2,6 giây, tạo 1 drone. Sét vẫn đánh trúng.','Fly for 2.6s and build one drone. Lightning still hits.',{fly:2.6}),
 power('Ultron Imperative','Swarm',11.8,86,2,'swarm','Mệnh lệnh Ultron','Bầy máy','Quét ba hàng bằng pháo hội tụ. Tiêu hao drone, cộng 15 sát thương mỗi chiếc.','Converge on three rows. Spend drones for 15 damage each.',{rows:3,crush:true})]
},{
 name:'Sentry',role:'Hộ vệ Hoàng Kim',en:'Golden Guardian',hp:165,world:2,color:0xffc83b,accent:0x366cff,res:2,boss:390,at:11520,
 trait:['Triệu Mặt Trời','Bay vĩnh viễn. Dạng Thần giảm 35% sát thương nhận từ quái & boss. R chuyển dạng (12s) mở khóa 4 chiêu The Void (tổng 8 chiêu).','Million Exploding Suns','Always airborne. Sentry reduces damage from mobs and bosses by 35%. R transforms (12s) into The Void with alternate skills.'],
 voidTrait:['Thực Thể Hắc Ám','Bay vĩnh viễn. Chiêu giơ tay của The Void gây sát thương bóng đêm, ép quái và vật cản thành vệt bóng dưới nắng rồi biến mất (+3 HP).','Living Void','Always airborne. The Void extends its hand to erase mobs and obstacles into ground shadows (+3 HP) and sear bosses with darkness.'],
 attack:['Void Eclipse','Nhật Thực Hư Vô','Tránh tia mặt trời chói lòa và làn sóng bóng đêm nuốt chửng hai làn.','Avoid blinding solar flares and twin lanes of Void darkness.'],
 skills:[
  power('Solar Beam','Solar',2.3,42,2,'solarBeam','Tia Mặt Trời','Mặt trời','Phóng tia năng lượng triệu mặt trời xuyên hai hàng.','Project blazing solar beams through two rows.',{rows:2}),
  power('Molecular Reconstruction','Rebuild',5.5,0,2,'reconstruct','Tái Tạo Phân Tử','Phân tử','Tái cấu trúc phân tử: hồi 18 HP và tạo 45 khiên trong 3,5 giây.','Rebuild molecules to restore 18 HP and gain 45 shield for 3.5s.',{heal:18,guard:45,time:3.5}),
  power('Hypersonic Flight','Flight',4.8,28,2,'supersonic','Phi Thân Ánh Sáng','Siêu thanh','Lao vút siêu thanh trên không trong 2,3 giây, thổi bay hàng đầu.','Soar at hypersonic speed for 2.3s and blast the front row.',{fly:2.3}),
  power('Unleash the Void','The Void',12,92,3,'voidShift','Giải Phóng The Void','Hóa Quỷ','Hóa thân thành The Void (hồi ngay Q/E/F). Phá ba hàng, ép tan quái và vật cản thành bóng đen.','Transform into The Void, reset Q/E/F and shatter three rows into shadows.',{rows:3,crush:true,transform:true})
 ],
 voidSkills:[
  power('Void Touch','Void Hand',2.1,52,3,'voidHand','Bàn Tay Hư Vô','Bóng đêm','Giơ bàn tay xòe 5 ngón: boss nhận sát thương hắc ám, quái thường & vật cản biến thành vệt bóng rồi tan biến.','Extend an open hand to sear bosses with darkness and turn three rows of mobs and obstacles into ground shadows.',{rows:3,crush:true,shadowErase:true}),
  power('Infini-Tendrils','Tendrils',5,38,3,'tendrils','Xúc Tu Hư Vô','Xúc tu','Quất xúc tu bóng đêm xuyên hai hàng, ép tan vật cản thành vệt bóng và tạo 34 khiên trong 3 giây.','Whip Void tendrils across two rows to turn hazards into shadows and gain 34 shield for 3s.',{rows:2,guard:34,time:3,crush:true,shadowErase:true}),
  power('Shadow Rift','Rift',4.5,32,3,'shadowRift','Khe Nứt Bóng Tối','Khe nứt','Lao vào khe nứt hắc ám 2 giây, làm chậm 1,8 giây và nuốt chửng hai hàng thành bóng.','Tear a shadow rift through the sky for 2s, slow time for 1.8s and erase two rows.',{rows:2,fly:2,slow:1.8,crush:true,shadowErase:true}),
  power('Dawn of a Million Suns','Sentry',12,88,2,'solarDawn','Hoàng Kim Thần Lực','Hóa Thần','Trở lại dạng Thần Ánh Sáng (hồi ngay Q/E/F), phục hồi 26 HP và quét sạch ba hàng bằng bùng nổ mặt trời.','Revert to Golden Sentry, reset Q/E/F, heal 26 HP and unleash a three-row supernova.',{rows:3,crush:true,heal:26,transform:true})
 ]
})
