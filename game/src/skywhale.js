import {c,group,box,oval,path,ink,cream,gold,gradient,star,sparkle} from './illustration.js'
import {pilot,parcel} from './courier.js'
export function skywhale(s,t){
 const swim=Math.sin(t*3),sea=gradient(0,-100,0,118,'#42deee','#1185d6','#234ca7','#202f75')
 group(-211,1,1,()=>{
 path('M34 -17 Q-24 -39 -48 -90 Q-72 -154 -146 -145 Q-118 -135 -114 -107 Q-111 -62 -72 -53 Q-122 -64 -162 -15 Q-136 -24 -113 -15 Q-78 -3 -51 -22 Q-23 17 33 29Z',gradient(0,-150,0,18,'#43eeef','#199cdc','#2748a1'),ink,6)
 path('M-128 -139 Q-69 -121 -65 -79 M-142 -25 Q-107 -49 -76 -39',null,'#96faf8',5)
 path('M-53 -57 Q-34 -16 -15 -18 M-45 -53 Q-25 -25 -9 -27',null,gold,4)
 },swim*.19)
 const body='M-221 -19 C-112 -1 -95 -114 77 -117 C196 -124 304 -87 302 -2 C299 90 172 131 48 110 C-83 91 -131 27 -219 23 Q-238 5 -221 -19Z'
 path(body,sea,ink,6)
 c.save();c.clip(new Path2D(body))
 path('M-234 -9 C-96 7 -82 -102 84 -105 Q226 -115 289 -48 L266 -113 -14 -160Z','#8cfafa')
 path('M-225 11 C-74 3 -45 78 91 62 Q231 47 310 2 L283 137 -25 130Z','#173d8a')
 const belly='M-204 24 C-70 9 1 128 212 45 Q279 41 303 7 L316 136 -177 122Z'
 path(belly,gradient(0,44,0,113,'#fffde0','#ffeabe','#edb58c'),ink,4)
 c.save();c.clip(new Path2D(belly));for(let i=0;i<9;i++)path('M'+(24+i*34)+' '+(52-i*3)+' q38 35 12 82',null,'#bd835e',2.6);c.restore()
 for(let i=0;i<18;i++){const x=126+i*8;oval(x,-51+Math.sin(i*.77)*12,3+i%4,2+i%3,'#8decf3')}
 for(const [x,y,r] of [[-142,4,5],[-117,-11,8],[-87,-16,5],[-67,-38,10],[-39,-49,5],[139,-19,6],[176,-66,7],[264,-17,4]])sparkle(x,y,r)
 path('M-130 3 L-92 4 -66 -29 -40 -15 -17 -42',null,'#8ce8ff',1.8)
 for(const [x,y] of [[-92,4],[-66,-29],[-40,-15],[-17,-42]])oval(x,y,4,4,cream)
 for(const x of [-22,97])group(x,0,1,()=>{path('M0 -121 Q-18 -6 20 116',null,ink,24);path('M0 -121 Q-18 -6 20 116',null,'#9d4828',17);path('M5 -121 Q-13 -6 25 116',null,'#ffb949',4);box(-15,-45,24,30,4,gold,ink,3);box(-10,-39,14,18,2,'#763833')})
 c.restore()
 path('M-35 -101 Q40 -132 129 -114 L127 -67 Q57 -40 -28 -69Z','#be3034',ink,5)
 path('M-28 -78 Q59 -49 122 -77',null,gold,5)
 box(-44,-122,170,23,10,'#87412b',ink,4)
 if(s.cargo.length)parcel(-10,-155,.97)
 if(s.cargo.length>1)parcel(-84,-127,.64)
 path('M110 -125 Q182 -79 110 5',null,'#572e32',5);pilot(t)
 group(70,20,1,()=>{
 path('M0 -10 C-49 -21 -47 50 -170 102 Q-122 139 -46 107 C-4 91 35 49 35 11',gradient(0,0,12,129,'#178ed3','#284bb0','#102d69'),ink,5)
 path('M-159 103 Q-64 68 -26 13 Q-57 76 -131 109Z','#54e3f4');path('M-120 112 Q-56 91 -29 60',null,'#428fda',4)
 for(let i=0;i<4;i++)sparkle(-79+i*22,86-i*11,4+i%2*3)
 },swim*.14)
 oval(104,10,27,27,'#e68c23',ink,5);oval(104,10,21,21,'#18518d',gold,4);star(104,10,14)
 oval(211,7,21,23,cream,ink,4);oval(215,6,17,20,'#0d2746');oval(221,-2,6,6,'white');oval(210,15,3,3,'#7fedff')
 path('M195 -26 q10 -11 23 -6',null,ink,5);oval(185,34,18,7,'#fb9992');path('M202 45 Q217 39 223 45 Q266 58 300 12',null,ink,5)
}
