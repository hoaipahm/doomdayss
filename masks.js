import {portrait,crest} from './portraits.js'
import {g,pi,tau,sides,sculpt,patch,lock,cord,oval,cube,jewel,disk,ring,band,black,onyx,gold,bronze,silver,steel,white,crimson,sky,metal,skin,light,hair,fabric,leather} from './tailor.js'
const slit=(p,s,c,y,z,width=.103,lit=light)=>{
 const pts=[[.018,y+.004],[width+.023,y+.028],[width-.001,y-.006],[.041,y-.014]].map(([x,y])=>[x*s,y])
 patch(p,c,pts,z,.006,lit,.0006)
}
function mysticHood(h,c){
 const dark=0x04180f
 sculpt(h,dark,[[-.218,.162,.113,0,.004],[-.14,.2,.166],[.066,.193,.184],[.191,.156,.15],[.251,.054,.09]],fabric,20)
 const U=27,V=8
 for(let s of sides){
 for(let j=0;j<5;j++){
 const v=j/4
 lock(h,j%2?c:dark,[[s*.118,.149,.06-.14*v],[s*(.179+.027*v),.036,.095-.16*v],[s*(.193+.056*v),-.125,.08-.16*v],[s*(.278+.04*v),-.235,.057-.16*v]],.039,fabric)
 }
 }
 const path=[[-.271,-.228,.055],[-.211,-.087,.104],[-.16,.108,.171],[-.099,.178,.203],[0,.222,.22],[.099,.178,.203],[.16,.108,.171],[.211,-.087,.104],[.271,-.228,.055]]
 cord(h,c,path,.027,fabric)
 cord(h,0x4e8656,path.map(([x,y,z])=>[x*.978,y-.008,z+.018]),.005,fabric)
 // Overlapping panels at the crown of the hood.
 sculpt(h,c,[[-.19,.232,.177,0,-.073],[-.018,.211,.162,0,-.067],[.126,.185,.169,0,-.031],[.19,.157,.168,0,.013],[.22,.126,.158,0,.029],[.261,.074,.105,0,.013],[.289,.012,.022,0,-.023]],fabric,24)
 for(let s of sides){
 lock(h,c,[[0,.229,.211],[s*.068,.219,.163],[s*.13,.193,.104],[s*.199,.06,-.02]],.048,fabric)
 lock(h,0x0a331f,[[0,.245,.193],[s*.072,.231,.116],[s*.112,.194,-.053],[s*.155,.121,-.116]],.013,fabric)
 }
}
export function face(h,k,body,flesh,bot){
 const cap=k===0,pan=k===1,im=k===2,hulk=k===3,thor=k===4,doc=k===5,titan=k===6,doom=k===10
 const human=cap||hulk||thor||doc||titan,wide=hulk||titan
 if(human)return portrait(h,k,body,flesh)
 if(k>=7&&k<=9){
 if(k===8)mysticHood(h,0x4f2878)
 return crest(h,k,body)
 }
 const shade=doom?steel:body
 const jaw=wide?.132:.095
 sculpt(h,shade,[[-.206,.053,.057,0,.084],[-.19,jaw*.84,.092,0,.063],[-.126,jaw+.028,.123,0,.035],[-.035,.144,.149,0,.014],[.055,.151,.154,0,.006],[.121,.145,.154],[.18,.112,.128],[.211,.061,.072],[.217,.014,.039]],human?skin:pan?fabric:metal,18,im||doom?.72:.87)
 if(doom){
 const hood=bot?0x344e55:doom?0x105d38:0x542580
 mysticHood(h,hood)
 for(let s of sides){
 const cut=(pts,col,z,b=.003)=>patch(h,col,pts.map(([x,y])=>[x*s,y]),z,.012,metal,b)
 cut([[.001,.175],[.109,.14],[.14,.082],[.133,.051],[.019,.037]],silver,.161)
 cut([[.007,.04],[.133,.06],[.135,.011],[.028,-.005]],black,.172,.001)
 slit(h,s,doom?0x58ff9e:0xf431ff,.017,.187,.083)
 cut([[.034,-.007],[.137,.004],[.122,-.104],[.091,-.074]],steel,.16)
 cut([[.038,-.012],[.135,.005],[.104,-.041]],silver,.175)
 cut([[.126,-.038],[.108,-.145],[.066,-.192],[.064,-.101]],0x87969d,.152)
 cut([[.012,.043],[.027,-.024],[.043,-.074],[.002,-.086]],silver,.186)
 cord(h,black,[[s*.118,.111,.181],[s*.059,.097,.185],[s*.024,.049,.183]],.004)
 for(let [x,y] of [[.111,.081],[.105,-.056],[.078,-.14]])oval(h,white,s*x,y,.182,.008,.008,.006,metal)
 }
 patch(h,steel,[[-.067,-.074],[.067,-.074],[.087,-.158],[.044,-.193],[-.044,-.193],[-.087,-.158]],.153,.019)
 patch(h,black,[[-.056,-.097],[.056,-.097],[.063,-.146],[-.063,-.146]],.173,.007,metal)
 for(let i=-3;i<=3;i++)cube(h,silver,i*.016,-.121,.185,.006,.044,.008,metal)
 cord(h,silver,[[-.072,-.132,.184],[-.049,-.09,.187],[.049,-.09,.187],[.072,-.132,.184]],.008)
 
 return
 }
 if(im){
 const mask=im?gold:k===7?0xffd275:0x89888a,glow=k===9?0xff5625:k===7?0xffd76d:sky
 for(let s of sides){
 const cut=(pts,col,z,d=.018)=>patch(h,col,pts.map(([x,y])=>[x*s,y]),z,d,metal,.0025)
 cut([[0,.089],[.05,.089],[.072,.169],[.123,.146],[.143,.048],[.122,-.026],[.08,-.072],[0,-.064]],mask,.15)
 cut([[0,.025],[.124,.04],[.107,-.055],[.076,-.123],[0,-.12]],mask,.157)
 cut([[.01,.038],[.13,.059],[.126,.011],[.027,-.001]],black,.179,.004)
 slit(h,s,glow,.02,.187,.097)
 cut([[.137,.015],[.111,-.11],[.062,-.165],[.077,-.084]],body,.136)
 cut([[.001,-.121],[.072,-.123],[.053,-.178],[0,-.182]],mask,.149)
 cord(h,black,[[0,-.111,.182],[s*.053,-.111,.181],[s*.078,-.137,.176]],.005)
 const ear=g(h,s*.149,.002,-.012);ear.rotation.y=s*pi/2
 disk(ear,steel,0,0,0,.073,.022);disk(ear,body,0,0,.015,.062)
 ring(ear,mask,0,0,.027,.052,.005)
 }
 return
 }
 if(pan){
 h.scale.z=1.08
 jewel(h,0x222537,0,-.093,.149,.092,.101,.028,metal)
 for(const s of sides)for(let i=0;i<3;i++)cord(h,i===0?silver:0x554576,[[s*(.014+.018*i),.066,.173],[s*(.036+.018*i),.124,.152],[s*(.093+.014*i),.167,.087]],.004,metal)
 for(let s of sides){
 const line=(c,pts,r,m)=>cord(h,c,pts.map(([x,y,z])=>[s*x,y,z]),r,m)
 patch(h,black,[[s*.08,.155],[s*.157,.282],[s*.164,.092]],-.049,.099,metal,.008)
 line(steel,[[.042,.142,.145],[.119,.168,.081],[.155,.257,.047]],.009,metal)
 line(0x9674d7,[[.01,.062,.168],[.087,.12,.147],[.121,.163,.084]],.005,light)
 line(steel,[[.135,.113,.098],[.119,.038,.124],[.132,-.033,.096],[.068,-.171,.129]],.011,metal)
 line(0xaa81f7,[[.114,-.042,.134],[.067,-.062,.156],[.047,-.132,.159]],.005,light)
 slit(h,s,0xbbfff9,.018,.163,.092)
 for(let i=0;i<3;i++)line(steel,[[.015,-.076-i*.019,.173],[.047,-.091-i*.02,.165],[.074,-.116-i*.017,.145]],.0035,metal)
 }
 jewel(h,steel,0,-.056,.168,.034,.031,.015,metal)
 return
 }
}