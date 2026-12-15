// Portraits for the five exposed faces. Build the cheek, orbital rim, mouth and
// distinctive profiles separately so the silhouettes read even in side light.
import {g,pi,sides,sculpt,patch,lock,cord,oval,cube,jewel,disk,ring,band,black,onyx,gold,bronze,silver,steel,white,crimson,sky,metal,skin,light,hair,leather,fabric} from './tailor.js'
const profiles={
 18:[-.214,.048,.107,.139,.14,.13,.82],
 // chin height / chin width / jaw width / cheek width / temple / high forehead / squareness
 0:[-.208,.069,.136,.149,.145,.135,.72],
 3:[-.235,.108,.176,.177,.16,.135,.68],
 4:[-.215,.072,.132,.155,.146,.146,.82],
 5:[-.227,.042,.108,.136,.142,.14,.96],
 6:[-.255,.106,.17,.158,.166,.144,.67]
}
export function portrait(h,k,body,base){
 const cap=k===0,hulk=k===3,thor=k===4,doc=k===5,titan=k===6
 const [chin,tip,jaw,bone,temple,fore,square]=profiles[k]
 const dark=hulk?0x26481f:titan?0x52295d:doc?0x844436:0x914735
 const mid=hulk?0x528532:titan?0x8c4a96:doc?0xbb755b:0xc77b56
 const lit=hulk?0x76aa43:titan?0xba73c3:doc?0xe8a884:0xf3ab74
 const roots=thor?0x814324:hulk?0x0e1c14:titan?0x412142:0x16141a
 const ink=titan?0x321832:hulk?0x101909:0x381f21
 const skinColor=doc?0xd78e70:thor?0xd88b5c:base
 const slots=h.userData.eyes=[]
 h.scale.set(...(titan?[1.17,1.1,1.12]:hulk?[1.25,1.05,1.13]:doc?[1,1.045,1]:thor?[1.05,1.03,1.04]:[1.02,1.02,1]))
 sculpt(h,skinColor,[[chin,tip,.066,0,.077],[chin+.019,tip+.023,.092,0,.063],[chin+.065,jaw,.121,0,.034],[-.086,jaw,.133,0,.025],[-.026,bone,.153,0,.013],[.016,temple,.148,0,.006],[.068,temple,.161,0,.001],[.133,fore,.153],[.178,.114,.138],[.21,.072,.099],[.22,.04,.058]],skin,26,square)
 const ridge=doc?.023:hulk?.043:titan?.036:.03,projection=doc?.225:titan?.196:hulk?.205:.211
 // Connected bridge and nostril wings.
 sculpt(h,skinColor,[[-.073,ridge*.39,.019,0,.166],[-.057,ridge,.023,0,projection-.026],[-.044,ridge*.85,.026,0,projection-.026],[.003,ridge*.52,.022,0,.169],[.037,ridge*.39,.011,0,.156],[.057,ridge*.58,.009,0,.145]],skin,12,.71)
 const mouthY=hulk?-.112:titan?-.105:doc?-.113:-.103
 for(let s of sides){
 const path=pts=>pts.map(([x,y,z])=>[s*x,y,z])
 const stroke=(color,pts,w,m=skin)=>cord(h,color,path(pts),w,m)
 const line=(color,pts,w,m=skin)=>lock(h,color,path(pts),w,m)
 const cut=(color,pts,z,d=.007,m=skin)=>patch(h,color,pts.map(([x,y])=>[x*s,y]),z,d,m,.0007)
 const browZ=hulk?.187:.172
 const y=hulk?.003:titan?.008:doc?.013:.011
 if(!titan){
 oval(h,mid,temple*s,-.02,-.002,.027,.055,.032,skin)
 oval(h,dark,(temple+.008)*s,-.019,.016,.011,.03,.015,skin)
 }
 oval(h,mid,s*ridge*.8,-.055,projection-.034,.014,.012,.014,skin)
 oval(h,ink,s*ridge*.68,-.061,projection-.023,.009,.004,.003,skin)
 stroke(mid,[[ridge*.94,-.056,projection-.046],[ridge*1.33,-.042,.166],[.042,-.015,.157]],.0035)
 if(!cap){
 // Oblique malar planes, a hollow below the cheek and a nasolabial crease.
 line(skinColor,[[.031,-.027,.15],[bone*.64,-.037,.139],[bone*.86,-.019,.093]],doc?.027:.031)
 line(mid,[[bone*.87,-.045,.101],[bone*.66,-.066,.125],[jaw*.72,-.097,.118]],doc?.012:.008)
 line(lit,[[.046,-.027,.164],[.086,-.021,.159],[bone*.78,-.01,.135]],.003)
 line(dark,[[ridge*1.13,-.059,.17],[.071,-.078,.155],[jaw*.68,-.123,.131]],hulk||titan?.004:.0028)
 }
 // Different orbital inclinations, sclera openings and irises.
 const eye=g(h,0,y,0,'eyelids');slots.push(eye)
 const w=titan?.115:hulk?.114:doc?.096:.104,sl=hulk?.021:titan?.016:doc?.012:thor?.011:.008
 const ep=(col,pts,z,kind=skin)=>patch(eye,col,pts.map(([x,Y])=>[s*x,Y]),z,.003,kind,.00045)
 ep(ink,[[.017,.009],[.041,.02],[w-.014,sl+.018],[w+.009,sl+.008],[w-.019,sl-.014],[.058,-.016],[.029,-.011]],.167)
 ep(thor?0xb5faff:hulk?0xdfefac:0xf7e6d9,[[.027,.003],[.063,.011],[w-.025,sl+.01],[w-.002,sl+.005],[w-.023,sl-.006],[.052,-.009],[.033,-.006]],.171,thor?light:skin)
 if(!thor){
 const x=(w*.599)*s,R=hulk?.012:doc?.0105:.011
 oval(eye,ink,x,.003,.176,R+.001,R+.001,.003,skin)
 oval(eye,k===18?0x69fca9:titan?0x54c5fc:hulk?0xc8f538:doc?0x488882:0x4a90b1,x,.003,.179,R*.84,R*.91,.002,titan||hulk?light:skin)
 oval(eye,black,x,.004,.181,R*.49,R*.71,.002,skin)
 oval(eye,white,x-.002,.008,.184,.0025,.0024,.001,light)
 }else line(sky,[[.027,.017,.18],[.062,.02,.179],[.103,.031,.173]],.005,light)
 if(!cap){
 const rise=doc?(s===1?.037:.024):hulk?.014:thor?.024:.018
 line(hulk?0x476d29:mid,[[.009,y+.022,browZ-.015],[.063,y+rise+.007,browZ-.018],[w,y+rise+.013,.133],[temple*.88,y+.021,.086]],hulk?.033:.022)
 line(roots,[[.014,y+.013,browZ],[.056,y+rise,browZ+.001],[w-.007,y+rise+.008,.168],[w+.03,y+rise-.009,.118]],hulk?.012:doc?.009:.007,hair)
 if(!thor)line(dark,[[.033,y-.019,.172],[.062,y-.022,.168],[w+.006,y-.005,.149]],.0023)
 if(doc||titan||hulk){
 line(dark,[[.009,.036,browZ+.002],[.016,.058,.166],[.014,.08,.158]],.0025)
 for(let n=0;n<2;n++)stroke(mid,[[.004,.076+.019*n,.163-n*.001],[.055,.079+.016*n,.156],[.093,.088+.014*n,.136]],.0017)
 }
 }
 if(hulk){
 line(0x254824,[[.023,.036,.182],[.068,.053,.185],[.128,.061,.168],[.154,.035,.098]],.007)
 line(mid,[[.076,-.054,.157],[.103,-.065,.149],[.138,-.105,.108]],.006)
 }else{
 const lip=titan?.085:doc?.067:.063,ly=mouthY
 line(ink,[[0,ly,.176],[.018,ly+.002,.175],[lip*.75,ly-(titan?-.001:.004),.169],[lip,ly+(k===18?.008*s:titan?.009:-.008),.153]],titan?.005:.004)
 line(mid,[[0,ly-.014,.168],[lip*.54,ly-.014,.165],[lip*.72,ly-.011,.155]],.006)
 }
 if(cap){
 // Short blue mask with side wings, cheek cutouts and chin strap.
 cut(body,[[0,.113],[.088,.105],[.146,.064],[.141,-.018],[.116,-.044],[.066,-.035],[.013,-.039],[0,-.061]],.151,.012,leather)
 stroke(0x081729,[[.144,.033,.054],[.136,-.092,.092],[.084,-.171,.148],[0,-.19,.166]],.016,leather)
 stroke(steel,[[.14,.038,.072],[.123,-.024,.144],[.079,-.035,.164],[.029,-.031,.166]],.003,metal)
 stroke(white,[[.039,.074,.175],[.01,.162,.159],[0,.171,.156]],.009,metal)
 cut(white,[[.128,.064],[.198,.108],[.158,.021],[.138,.011]],.054,.022,metal)
 cut(silver,[[.134,.027],[.187,.062],[.161,.011],[.144,-.015]],.055,.019,metal)
 cube(h,steel,s*.124,-.117,.128,.025,.047,.016,metal,-s*.41)
 }
 if(titan){
 // Broad cheek guards frame the recessed purple face and fluted chin.
 stroke(gold,[[0,.059,.178],[s*.007+.121,.085,.159],[.211,.183,.067]],.021,metal)
 cut(gold,[[.117,.085],[.18,.149],[.186,-.047],[.158,-.106],[.141,-.029]],.105,.042,metal)
 stroke(bronze,[[.149,.08,.146],[.163,.001,.145],[.155,-.067,.15]],.006,metal)
 jewel(h,gold,.179*s,.16,.043,.046,.147,.055,metal,-s*.412)
 for(let i=0;i<5;i++){
 let x=.011+i*.021,z=.181-.023*(i/4)**2
 line(0x542556,[[x*.83,-.144,z-.008],[x,-.189,z],[x*.93,-.244+.024*(i/4)**2,z-.012]],.0048)
 line(0xc986c3,[[x*.83+.007,-.15,z-.008],[x+.008,-.19,z],[x*.93+.008,-.236+.024*(i/4)**2,z-.012]],.0025)
 }
 }
 }
 if(cap){
 sculpt(h,body,[[.056,.159,.165],[.132,.151,.17],[.197,.118,.136],[.227,.059,.093],[.231,.018,.033]],leather,24,.84)
 patch(h,body,[[-.027,.089],[.027,.089],[.012,-.002],[0,-.017],[-.012,-.002]],.166,.018,leather,.002)
 for(let s of sides){
 cord(h,0x0f2440,[[s*.144,.005,.14],[s*.121,.043,.158],[s*.056,.048,.165],[s*.017,.023,.181]],.006,leather)
 cord(h,0x456794,[[.037*s,.063,.169],[.091*s,.084,.146],[.143*s,.079,.08]],.004,leather)
 }
 cube(h,white,0,.108,.176,.054,.011,.01,metal)
 oval(h,mid,0,-.15,.151,.035,.007,.006,skin)
 return
 }
 if(titan){
 sculpt(h,0x1b2235,[[.072,.178,.158],[.135,.181,.169],[.194,.14,.144],[.238,.087,.099],[.256,.015,.057]],metal,18,.76)
 patch(h,gold,[[-.027,.088],[0,.25],[.027,.088],[0,.047]],.158,.02)
 sculpt(h,base,[[-.259,.077,.046,0,.087],[-.229,.118,.069,0,.098],[-.17,.12,.055,0,.116],[-.132,.079,.033,0,.126]],skin,18,.67)
 return
 }
 if(hulk){
 patch(h,ink,[[-.1,-.128],[-.083,-.091],[-.043,-.085],[.021,-.083],[.082,-.092],[.101,-.122],[.067,-.153],[-.055,-.158]],.154,.019,skin,.003)
 for(let j=-4;j<=4;j++){
 const x=j*.019,z=.18-.009*(j/4)**2
 cube(h,0xffebc8,x,-.098-.011*(j/4)**2,z,.018,.021,.009,skin,-j*.049)
 cube(h,0xd2ccad,x*.86,-.144+.009*(j/4)**2,z,.016,.014,.008,skin,j*.036)
 }
 sculpt(h,base,[[-.229,.079,.048,0,.104],[-.197,.109,.046,0,.129],[-.155,.059,.022,0,.139]],skin,18,.69)
 sculpt(h,roots,[[.092,.162,.153],[.152,.182,.176],[.192,.151,.154],[.213,.085,.102]],hair,19)
 for(let j=0;j<30;j++){
 const x=.15*Math.sin(j*2.4),y=.155+.021*Math.cos(j*42.4),l=(j%8)/8
 lock(h,[0x122019,0x192819,0x253022][j%3],[[x,.125,.054],[x-.024,.167+.02*l,.094],[x+.026,y+.081-.043*Math.abs(x/.15),.059],[x+.047*Math.sin(j),.195+.061*l-.016*Math.cos(j*4),-.023]],.032,hair)
 if(j<14)lock(h,j%2?roots:0x1b2c21,[[x,.16,.085],[x+.025,.157,.155-.035*Math.abs(x/.15)],[x-.019,.046+l*.053,.17-.057*Math.abs(x/.151)]],.032)
 if(j<6)for(const s of sides)lock(h,roots,[[.128*s,.129,.071-j*.022],[.164*s,.112,.055-j*.027],[.164*s,.007+j*.008,.046-j*.02]],.024)
 }
 return
 }
 if(thor){
 // Windswept long golden hair with a loose temple lock and braided beard.
 sculpt(h,0x935024,[[.087,.153,.159],[.153,.173,.177],[.21,.147,.155],[.244,.07,.094]],hair,20)
 for(let s of sides){
 for(let i=0;i<8;i++){
 const hue=[0xd58c38,0xffc967,0xb76d2b,0xe4a447][(i+(s+1))%4],l=i/8
 lock(h,hue,[[s*.014-.039,.162,.147-l*.217],[s*.074-.009,.208+.054*Math.sin(l*4+s*1.7),.138-l*.208],[s*(.155+.036*l),.136+.053*Math.cos(i*1.6),.098-l*.247],[s*(.153+.055*l),-.048,.093-l*.255],[s*(.162+.064*l),-.18,.03-.243*l],[s*(.236+l*.068),-.242-.135*l+.045*Math.sin(i*53),.066-.246*l]],.037,hair,1.26)
 lock(h,hue,[[s*.144,.033,.002-.027*i],[s*(.176+.012*Math.sin(i)),-.143,.005-.025*i],[s*(.209-.064*l),-.273,.034-.029*i],[s*(.34-.104*l),-.351+.089*Math.cos(i),.009-.021*i]],.036,hair)
 
 lock(h,i%2?roots:0x995524,[[s*(.13-.009*i),-.025-.01*i,.089+i*.008],[s*.118,-.14,.114+i*.007],[s*(.032+.012*i),-.24-.064*Math.sin(i),.118]],.028,hair)
 }
 lock(h,roots,[[s*.004,-.075,.177],[s*.052,-.081,.176],[s*.094,-.122,.147]],.016,hair)
 for(let n=0;n<5;n++)lock(h,n%2?0x935229:0x814123,[[n*s*.014,-.136,.161],[n*s*.015,-.188,.157],[s*.009*n,-.274-.019*Math.cos(n),.114]],.02,hair)
 }
 for(let j=0;j<6;j++){
 let x=.034*j
 lock(h,j%2?0xffbb53:0xd8963d,[[-.116+x,.142,.102],[x-.077,.216+.018*Math.sin(j),.138],[x+.015,.226-.047*Math.cos(j),.057],[.157,.098,-.054]],.037,hair)
 }
 for(let j=-4;j<=4;j++){
 let x=j*.02
 lock(h,j%3?0x844426:0xb46929,[[x,-.124,.128],[x*.98,-.178,.16],[x*.87,-.223,.142],[x*.71,-.298+.048*Math.abs(j/4),.097]],.025,hair)
 }
 lock(h,0xf6cb78,[[0,.176,.154],[-.092,.183,.169],[-.112,.113,.169],[-.127,.041,.151],[-.103,.009,.128]],.019,hair)
 return
 }
 if(k===18)return
 // Strange's narrow goatee, pointed temples, white streaks and swept forelock.
 sculpt(h,0x11131c,[[.087,.137,.15],[.148,.163,.167],[.222,.131,.16],[.249,.059,.129]],hair)
 for(let s of sides){
 for(let i=0;i<6;i++){
 const a=i*.019
 lock(h,i===2||i===4?0x858b99:0xe1e3df,[[s*.111,.067+a*.49,.097-a],[s*.163,.092,.062-a],[s*.165,.093,-.015-a],[s*(.129+.004*i),.158,-.085-a]],.021,hair,1.46)
 lock(h,0x151621,[[s*.14,.198,.024-a],[s*.134,.081,.041-a],[s*.129,-.019,.051-a]],.027)
 }
 lock(h,0x17141b,[[s*.003,-.076,.178],[s*.039,-.08,.18],[s*.068,-.095,.16],[s*.086,-.138,.139]],.011,hair)
 lock(h,0x14141b,[[s*.074,-.119,.143],[s*.052,-.177,.16],[s*.021,-.219,.15],[0,-.249,.152]],.013,hair)
 }
 for(let j=-5;j<=5;j++){
 const x=j*.022
 lock(h,j%3===0?0x292b35:0x11121b,[[x,.109+Math.abs(x)*.32,.141-x*x],[x+.056,.195+.038*Math.sin(j*.87),.14-.027*Math.sin(j)],[x+.022,.241+.029*Math.sin(j*.67),.009],[x-.069,.19,-.154]],.04,hair,1.25)
 }
 sculpt(h,0x12141d,[[-.243,.012,.017,0,.129],[-.192,.042,.035,0,.128],[-.146,.025,.016,0,.152]],hair,14)
 lock(h,roots,[[-.096,.19,.138],[-.081,.131,.183],[-.015,.111,.191],[.022,.065,.176],[.064,.083,.154]],.013)
}
// Custom crests with different silhouettes for the three rulers.
export function crest(h,k,body){
 const sun=k===7,oracle=k===8
 const trim=sun?gold:oracle?0x9e6bcb:steel,lit=sun?0xffdf76:oracle?0xeaaaff:0xff6017
 sculpt(h,oracle?0x110c21:sun?0x67200d:0x1c222b,[[-.216,.071,.071,0,.066],[-.123,.138,.124,0,.022],[.04,.162,.158],[.157,.146,.14],[.213,.047,.08]],metal,18,.7)
 for(const s of sides){
 const cut=(color,pts,z,d=.017,m=metal)=>patch(h,color,pts.map(([x,y])=>[x*s,y]),z,d,m,.002)
 if(sun){
 for(let j=0;j<4;j++)cut(j%2?0xc17419:0xffcb5e,[[.035,.142-j*.043],[.212+j*.013,.338-j*.094],[.152,.04-j*.041],[.066,-.022-j*.042]],.073-j*.006)
 cut(gold,[[0,.223],[.081,.117],[.18,.162],[.107,.047],[0,-.006]],.151)
 cut(lit,[[.019,.018],[.125,.048],[.072,-.004],[.042,-.018]],.17,.008,light)
 cut(0xfcc250,[[.136,.034],[.06,-.034],[.019,-.118],[.089,-.171],[.133,-.06]],.136)
 }else if(oracle){
 cut(0x261e45,[[0,.189],[.134,.101],[.121,-.084],[0,-.226]],.141)
 cut(0xa882ed,[[.024,.003],[.128,.036],[.055,-.016]],.168,.008,light)
 for(let i=0;i<3;i++)cord(h,i===0?lit:trim,[[s*(.15-i*.016),.087,.151],[s*(.117-i*.016),-.033,.17],[s*(.034+i*.016),-.193,.149]],.004,i?metal:light)
 jewel(h,trim,s*.176,.126,.104,.035,.155,.029,metal,-s*.29)
 }else{
 cut(steel,[[0,.203],[.151,.169],[.191,.101],[.177,.048],[0,.032]],.121,.045)
 cut(0x302e33,[[0,-.039],[.17,-.007],[.142,-.167],[.089,-.221],[0,-.219]],.135,.036)
 cube(h,body,s*.165,-.029,.023,.09,.261,.19,metal,-s*.091)
 for(let j=0;j<3;j++)cube(h,j===0?lit:bronze,s*(.017+.032*j),-.121,.178,.014,.111,.012,j===0?light:metal,-s*.13)
 for(let j=0;j<3;j++)cube(h,bronze,s*.183,.032+j*.059,.132,.072,.023,.06,metal)
 }
 }
 if(sun){
 jewel(h,0xffc154,0,-.042,.189,.05,.155,.082,metal)
 jewel(h,lit,0,.119,.182,.023,.079,.024,light)
 for(let j=0;j<14;j++){let a=j*pi/7;jewel(h,gold,.264*Math.sin(a),.047+.264*Math.cos(a),-.169,.022,.1,.017,metal,-a)}
 }else if(oracle){
 for(let j=0;j<2;j++)ring(h,j?gold:lit,0,.097,.172,.029+j*.016,.004,j?metal:light)
 jewel(h,lit,0,.097,.174,.011,.027,.01,light)
 }else{
 cube(h,lit,0,.011,.179,.283,.023,.012,light)
 for(let j=-1;j<=1;j++)cube(h,steel,.077*j,.166,.026,.05,.139,.31,metal)
 }
}
