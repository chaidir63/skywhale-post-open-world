import {c,group,box,oval,path,cream,ink,gold,star,label} from './illustration.js'
import {islands,clamp,distance} from './archipelago.js'
import {action,target,dock} from './postal-service.js'
import {parcel} from './courier.js'
export function mapPoint(p){return {x:163+p.x*.124,y:622+p.y*.156}}
function chart(s){
 box(23,538,280,161,30,'#17355280');box(23,533,280,161,30,ink,cream,5);box(31,541,264,145,24,'#236489')
 c.save();c.clip(new Path2D('M40 549H286V679H40Z'))
 for(let i=0;i<9;i++)box(42+i*34,543,1,150,0,'#ffffff29')
 for(let i=0;i<5;i++)box(36,551+i*33,255,1,0,'#ffffff29')
 const p=mapPoint(s),q=mapPoint(target(s))
 c.setLineDash([5,7]);path('M'+p.x+' '+p.y+'L'+q.x+' '+q.y,null,gold,4);c.restore()
 for(const i of islands){const {x,y}=mapPoint(i)
 if(i===target(s))oval(x,y,22,22,null,gold,4)
 oval(x,y,15,13,i.color,ink,3);label(i.name[0],x,y+1,16,ink)}
 group(p.x,p.y,1,()=>path('M18 0L-10 11 -5 0 -10 -11Z',cream,ink,3),Math.hypot(s.vx,s.vy)>10?Math.atan2(s.vy,s.vx):s.face===1?0:Math.PI)
}
function pill(x,y,w,h,fill=ink){box(x,y+5,w,h,h/2,'#12305550');box(x,y,w,h,h/2,fill,cream,4)}
function coin(x,y){oval(x,y,20,21,'#f89a24','#ffef93',3);oval(x,y,14,15,gold,'#dd7722',2);box(x-3,y-9,6,18,2,'#df7c21')}
export function instruments(s,view,t,message,pause,mute){
 chart(s)
 pill(26,24,408,70);parcel(71,59,.51);label(s.done+'/12',111,61,34,cream,'left');coin(238,59);label(s.coins,270,61,33,gold,'left');star(353,58,21);label(s.stars,386,61,31,cream)
 const goal=target(s),d=distance(s,goal),here=dock(s),a=action(s)
 const quest=s.cargo.length?'Deliver to '+goal.name:here?.id===0?'Pick up mail':'Return to Post Office'
 pill(116,108,205,32);box(122,114,Math.max(1,193*s.energy),20,10,s.wind?gold:'#42e6d7');label(s.wind?'TAILWIND':'SHIFT   BOOST',218,125,15,ink,'center',s.energy<.83?cream:null)
 pill(818,24,436,70);label(quest,1036,61,32)
 const obj=view.objects.find(o=>o.i===goal)
 if(!a&&d>=86){
 const X=clamp(obj.x+(goal.id===2?-142:0),96,1182),Y=clamp(obj.y-obj.k*(goal.id===2?185:230)-31,137,494)
 group(X,Y,1,()=>{path('M-14 18L0 37 14 18',gold,ink,4);box(-78,-23,156,46,20,gold,ink,4);
 group(-49,0,1,()=>path('M14 0L-9 -10 -5 0 -9 10Z',ink),Math.atan2(goal.y-s.y,goal.x-s.x));label(Math.ceil(d)+' m',17,2,23,ink)})
 }
 if(a){pill(406,618,473,71,gold);box(424,630,48,48,11,ink);label('E',448,656,30);label(a,672,656,27,ink)}
 else{pill(407,640,466,49);label(s.cargo.length>1?'Q  Switch destination   •   Shift  Boost':'WASD  Fly    •    Click map    •    W = Workshop',640,666,19)}
 pill(1115,635,136,55);path('M1134 657H1141L1151 648V676L1141 667H1134Z',cream);path(mute?'M1159 655l13 14m0 -14l-13 14':'M1158 655q7 7 0 14M1165 650q12 12 0 24',null,cream,3);box(1181,648,2,30,1,'#d3faff66');box(1203,650,7,25,2,cream);box(1216,650,7,25,2,cream)
 if(message){label(message.text,640,179,28,cream,'center',ink);for(let j=0;j<message.count;j++){const k=(1-message.life/1.6);star(640+Math.sin(j*31)*180*k,263-200*k*Math.cos(j*31)+130*k*k,9*(1-k))}}
 if(pause||s.done===12){box(0,0,1280,720,0,'#0e214a99');box(295,158,690,404,48,ink,cream,6);label(s.done===12?'All 12 delivered!':'Flight paused',640,230,54,gold);label(s.done===12?s.stars+' stars   •   '+s.coins+' coins   •   '+s.gear+' upgrades':'WASD / arrows to fly   •   Shift to boost',640,310,26);label(s.done===12?'The sky post is closed for the day.':'Click the map to travel. E to trade or deliver.',640,361,24);label(s.done===12?'R   Start again':'P   Resume      R   Restart      M   Sound',640,468,28,gold)}
}
