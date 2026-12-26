import {group,box,oval,path,ink,cream,gold,gradient,star} from './illustration.js'
import {parcel} from './courier.js'
const wood='#743d30', shadow='#413653'
function pennant(x,y,t,color){group(x,y,1,()=>{
 path('M0 4V-79',null,wood,5);oval(0,-80,6,6,gold,wood)
 path('M0 -74 q22 -9 52 0 l-14 10 14 12 q-20 -8 -52 3Z',color,wood,3)
},.04*Math.sin(t*5))}
function lamp(x,y){box(x-10,y-16,20,32,8,ink,wood,3);box(x-6,y-11,12,20,5,'#ffe583');path('M'+x+' '+(y-10)+'v21',null,wood,2)}
function lighthouse(t){
 group(2,0,1,()=>{
 pennant(0,-244,t,'#ff493b')
 path('M-51 0 L-30 -183 H30 L51 0Z',gradient(-41,0,43,0,'#ffcdaa',cream,'#c7c2cf'),ink,5)
 path('M-45 -43 L-40 -86 H40 L45 -43Z M-35 -127 L-30 -179 H30 L35 -127Z',gradient(-39,0,40,0,'#ff9c53','#ff4839','#b62c40'))
 box(-38,-240,76,57,3,'#ffaf21',ink,6)
 for(const x of [-27,-5,17])box(x,-234,15,40,2,'#fff9a8')
 path('M-53 -239 Q-40 -264 0 -275 Q40 -264 53 -239Z','#ed4036',ink,5)
 box(-55,-189,110,14,5,ink);path('M-52 -190v-23h104v23 M-43 -213v23M43 -213v23',null,ink,4)
 for(const y of [-144,-95])lamp(-1,y)
 box(-17,-39,34,48,14,wood,ink,4);oval(6,-16,3,3,gold)
 path('M26 -225 L330 -288 V-172 L26 -201Z',gradient(29,0,327,0,'#fffe9bcc','#fffaca00'))
 })
}
function cottage(id,color,t){
 if(id===4){
 for(const x of [-58,44]){box(x,-174,31,104,4,shadow,ink,4);box(x-5,-187,41,20,4,'#e98338',ink,4);for(let j=0;j<4;j++)oval(x+15+8*j,-200-j*20-(t*12)%20,10+3*j,10+j*2,'#fff9ee99')}
 }else pennant(0,-157,t,color)
 box(-98,-105,196,106,4,'#f6ac60',wood,5);box(-87,-99,174,95,3,'#ffdf97');
 for(let i=-2;i<3;i++)box(i*42-4,-94,8,92,1,wood)
 path('M-123 -87 L-74 -154 H74 L123 -87Z',color,wood,6)
 for(let i=0;i<3;i++)path('M'+(-85-i*13)+' '+(-139+i*19)+' h'+(170+i*26),null,'#752c413d',6)
 box(-125,-94,250,12,6,wood)
 box(-24,-64,48,65,15,wood,shadow,4);box(-17,-58,34,55,12,'#a45031');oval(11,-23,4,4,gold)
 for(const x of [-62,62]){box(x-17,-63,34,42,4,'#9cebf0',wood,5);group(x,-42,1,()=>path('M0 -19V19M-16 0H16',null,wood,4));box(x-23,-22,46,10,3,color,wood)}
 if(id===3||id===1){for(let i=-4;i<=4;i++)box(i*26-13,-97,26,38,10,i%2?cream:color,wood,2)}
 oval(0,-125,49,48,wood,ink,3);oval(0,-125,43,42,color,gold,4)
 group(0,-125,.87,()=>{
 if(!id){box(-37,-26,74,52,4,cream,wood,4);path('M-36 -24 L0 4 36 -24',null,wood,5);oval(0,4,9,9,redSeal)}
 if(id===1){oval(0,1,39,24,'#ffa034',wood,5);path('M-24 -13l9 14M-6 -19l9 14M13 -16l9 14',null,cream,6)}
 if(id===3)star(0,0,32)
 if(id===4){for(let j=0;j<8;j++)group(0,0,1,()=>box(-8,-40,16,20,3,gold),j*Math.PI/4);oval(0,0,30,30,gold);oval(0,0,14,14,ink)}
 },-.13)
 if(id===0||id===4){parcel(-113,-13,.46);parcel(-148,-8,.34)}
 if(id===3)for(let j=0;j<6;j++)oval(90+j*10,-10-j%2*10,12,13,j%2?gold:'#fe5656',wood)
}
const redSeal='#ef3838'
export function landmark(i,t){if(i.id===2)lighthouse(t);else cottage(i.id,i.color,t)}
