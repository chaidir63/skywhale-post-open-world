import {c,group,box,oval,path,ink,cream,gold,gradient,star} from './illustration.js'
const leather='#783b33',red='#f13d39'
export function parcel(x,y,k=1){group(x,y,k,()=>{
 path('M-48 -34 L-24 -49 48 -41 48 33 23 46 -48 36Z','#ce6222',ink,5)
 path('M-48 -34 L24 -27 23 46 -48 36Z','#ffad38',leather,2)
 path('M-48 -34 L-24 -49 48 -41 24 -27Z','#ffe086',leather)
 path('M-48 -9 L24 -2 48 -15 V-2 L24 11 -48 4Z',red,leather)
 path('M-21 40 V-31 L4 -46 17 -45 -7 -30 V42Z',red,leather)
 group(-14,-3,1,()=>{box(-19,-13,38,26,3,cream,leather);path('M-18 -11 L0 2 18 -11',null,red,3);oval(0,2,5,5,red)},.1)
 path('M-44 12 V31 L-28 33 M43 16 V29 L33 34',null,'#ffe18c',4)
},-.09)}
export function pilot(t){group(72,-117,1,()=>{
 const wave=Math.sin(t*6)*8
 path('M-6 -30 C-51 -17 -57 '+(-70+wave)+' -120 '+(-50+wave)+' L-100 '+(-64+wave)+' -119 '+(-74+wave)+' C-50 '+(-86+wave)+' -53 -42 -5 -48Z',red,leather,4)
 path('M-9 -30 Q-38 6 -4 12 L29 5 20 -34Z',gradient(-20,0,20,0,'#be5528','#ffaf31','#ffe076'),ink,4)
 path('M-4 5 Q-18 19 15 20 L11 48 Q40 56 42 45 L32 38 40 9 Q36 -2 22 -1Z','#25496a',ink,4)
 path('M13 33 L34 36 34 42 Q52 45 43 54 L10 52Z',leather,ink,3)
 oval(10,-58,34,32,'#ffba79',ink,4)
 path('M-22 -38 Q-48 -84 -6 -97 Q31 -109 45 -75 L53 -71 Q57 -65 23 -66 L8 -52 Q-4 -30 -22 -38Z','#a14a2b',ink,4)
 path('M-20 -80 Q-3 -102 23 -88',null,'#ef9953',6)
 path('M-27 -69 L33 -81',null,ink,11)
 for(const x of [43,17]){oval(x,-77,13,15,gold,ink,3);oval(x,-77,9,11,'#1683a7',leather);path('M'+(x-5)+' -76 l7 -7',null,cream,4)}
 oval(-14,-53,13,16,leather,ink,3);oval(-14,-53,7,9,gold)
 oval(33,-54,3.5,6,ink);oval(22,-47,6,3,'#fc8259');path('M32 -42 q4 4 8 -1',null,ink,2)
 path('M-15 -41 Q2 -28 29 -34 L31 -22 Q9 -15 -18 -29Z',red,leather,3)
 path('M-2 -15 Q1 5 36 -6',null,ink,21);path('M-2 -15 Q1 5 36 -6',null,'#ffb832',14);oval(38,-8,10,10,leather,ink,3)
})}
