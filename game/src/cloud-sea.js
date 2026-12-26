import {c,group,box,oval,path,gradient,cream,ink} from './illustration.js'
const wrap=(v,n)=>((v%n)+n)%n
function cloud(x,y,k){group(x,y,k,()=>{
 const bank='M-214 18 Q-202 -9 -170 -5 Q-157 -48 -108 -32 C-119 -105 -41 -136 8 -88 Q60 -88 64 -43 Q115 -68 141 -21 Q181 -29 199 12 Q90 43 -214 18Z'
 path(bank,gradient(0,-88,0,32,'#fffef2','#fff7df','#ccdff5','#9cbfe8'))
 path('M-162 9 Q-143 -13 -120 -9 Q-93 -40 -62 -16 Q-28 -21 -12 4 Q-5 -47 39 -33 Q83 -19 76 3 Q114 -25 138 3 Q110 -8 73 21Z','#fffcf580')
 oval(-45,20,179,5,'#fff8ed80')
 })}
export function sky(s,t){
 const dusk=(1-Math.cos(s.time*.043))*.5
 box(0,0,1280,720,0,gradient(0,0,0,690,'#2398e7','#6bdcf7','#ffefd4','#99cdf5'))
 c.globalAlpha=dusk*.88;box(0,0,1280,720,0,gradient(0,0,0,690,'#635ccb','#ff958e','#ffe7a9','#997adc'));c.globalAlpha=1
 const sun=755-s.x*.045
 const glow=c.createRadialGradient(sun,146,21,sun,146,294);glow.addColorStop(0,'#fffdc6ee');glow.addColorStop(1,'#fff3c000');box(0,0,1280,470,0,glow);oval(sun,146,57,57,'#fffbd5')
 group(sun,146,1,()=>path('M0 0L-382 607H-616Z M0 0L-662 607H-725Z M0 0L-82 607H-213Z','#fffbe427'))
 for(let i=0;i<17;i++){
 const x=wrap(i*257-s.x*.09-t*3,1670)-200,y=285+97*Math.sin(i*23)-s.y*.09
 c.globalAlpha=.33;cloud(x,y,.28+i%4*.15)
 }
 for(let i=0;i<11;i++){
 const x=wrap(i*237-s.x*.17,1550)-105,y=345+Math.cos(i*41)*108-s.y*.15
 group(x,y,.45+i%3*.18,()=>{path('M-86 0L-55 32 -21 43 4 86 38 29 60 34 84 0 39 -7 23 -65 10 -53 1 -103 -18 -34 -43 -48 -60 -8Z','#347bb3');oval(0,-3,88,12,'#52b3b5')})
 }
 c.globalAlpha=1
 for(let row=0;row<3;row++)for(let i=0;i<10;i++){
 const x=wrap(i*207-s.x*(.2+row*.16)-t*(5+row*3)+row*73,2070)-350,y=499+row*135+Math.sin(i*11+row)*54-s.y*.14
 cloud(x,y,.85+row*.38+Math.sin(i*3)*.24)
 }
 for(let i=0;i<7;i++)group(wrap(i*33+666+t*9-s.x*.24,1360)-30,243+Math.sin(i*3)*30-s.y*.16,.5+i%3*.23,()=>{const a=6*Math.sin(t*4+i);path('M-13 '+a+' Q-7 -4 0 3 Q7 -4 13 '+a,null,'#265c80',2.7)})
}
