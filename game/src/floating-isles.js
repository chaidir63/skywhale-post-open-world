import {c,group,box,oval,path,ink,cream,gold,gradient} from './illustration.js'
import {landmark} from './landmarks.js'
function tree(x,y,k,hue){group(x,y,k,()=>{
 path('M0 0V-88 M0 -17l-19 -20',null,'#783e33',10)
 for(const [x,y,r] of [[-21,-62,28],[22,-74,33],[0,-105,36]]){
 oval(x,y,r,r*1.18,hue,'#364653',3);oval(x-5,y-8,r*.84,r*.85,'#fffb814d');oval(x-11,y-18,7,9,'#fff7a66b')}
 },x*.0006)}
export function floatingIsle(i,t){
 const hue=['#56b749','#ff7090','#64c848','#9e6cdb','#ef7e33'][i.id]
 path('M-211 6 L-189 72 -147 92 -124 137 -93 133 -75 170 -54 158 -14 206 16 187 40 130 64 154 104 117 136 106 150 70 183 67 214 6Z',gradient(0,23,0,197,'#55384a','#985951','#4d4163','#363f68'),ink,5)
 path('M-178 46 L-145 74 -119 129 -147 89Z M-122 41 L-88 59 -78 146Z M-71 78 L-38 67 -17 190Z M35 63 L86 55 52 122Z M107 55 L145 34 131 90 83 120Z','#e594686b')
 path('M-44 56 L-18 100 1 194 25 130 21 61 M156 47 L173 57 202 29 M-162 61 L-118 71 -93 127Z','#3c305977')
 oval(0,11,216,47,'#348454',ink,4)
 for(let j=0;j<22;j++){const x=-202+19*j,y=22+23*Math.cos(x/130);oval(x,y,17,13+9*Math.cos(j*7),j%3?'#40904a':'#75b52e')}
 oval(0,0,216,44,'#a7d83e','#45502d',4);oval(-6,-5,207,39,'#ceec62');oval(0,2,126,26,'#ffcf77')
 for(const [x,y,k] of [[-157,-8,.89],[-112,-16,1.26],[142,-13,1.14],[182,-5,.72]])tree(x,y,k,hue)
 for(let j=0;j<8;j++){let x=j*38-139;box(x,-29,7,36,3,'#ab6238',ink)}path('M-158 -16H141',null,'#85422a',6)
 landmark(i,t)
 for(const x of [-176,126])for(let j=0;j<4;j++){oval(x+j*14,12,17,14,'#449b42');oval(x+j*14,6,13,11,'#89ca32');oval(x+j*14,4,5,5,j%2?cream:gold)}
 for(const x of [-119,92,155,-52]){group(x,42,1,()=>{path('M0 0q-13 32 2 58',null,'#205a50',4);for(let j=0;j<6;j++)oval(-4+(j%2?6:-6),j*9,7,5,j%2?'#66a937':'#479648')})}
 if(i.id!==4){group(49,27,1,()=>{
 path('M-11 0 H19 L25 320 H-22Z',gradient(0,0,0,320,'#54ecfa','#9cffff76','#afffff00'));for(let j=0;j<11;j++)box(j%3*11-10,(j*47+t*94)%235,3,26,2,'#ffffffa6')})}
 for(let j=0;j<7;j++)box(-67-j*24,16+j*2,24,18,3,'#aa5830',wood,3)
 for(const x of [-202,-146,-91])box(x,18,10,38,3,'#e69246',wood,3)
}
const wood='#693435'
