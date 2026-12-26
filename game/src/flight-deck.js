import {newFlight,interact,action} from './postal-service.js'
import {fly} from './whale-flight.js'
import {load,save,shot} from './logbook.js'
import {camera,drawWorld} from './view.js'
import {instruments,mapPoint} from './instruments.js'
import {islands,distance} from './archipelago.js'
import {sound,unlock} from './sound.js'
let s=load(),look=s.face,view=camera(s,look),point,pause=false,mute=false,message,frozen=!!shot,t=s.time
const keys=new Set()
function feedback(type,text){
 if(!mute)sound(type)
 message={text,life:1.6,count:({star:3,deliver:20,upgrade:16,pickup:7})[type]||0}
}
function command(k){
 unlock();frozen=false
 if(k==='m')mute=!mute
 if(['escape','p'].includes(k)&&s.done<12){pause=!pause;keys.clear();save(s);return}
 if(pause||s.done===12){if(k==='r'){s=newFlight();pause=false;message=point=null;t=0;save(s)}return}
 if(k==='e'){interact(s,feedback);save(s)}
 if(k==='q')s.cargo.reverse()
 if(['a','d','w','s','arrowleft','arrowright','arrowup','arrowdown'].includes(k))point=null
 keys.add(k)
}
window.onkeydown=e=>{if(!e.repeat)command(e.key.toLowerCase())}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{keys.clear();save(s)}
window.onpagehide=()=>save(s)
document.querySelector('canvas').onpointerdown=e=>{
 const rect=e.target.getBoundingClientRect(),x=e.offsetX*1280/rect.width,y=e.offsetY*720/rect.height
 if(s.done===12)return command('r')
 if(pause)return command('p')
 if(y>625&&x>1100)return command(x>1181?'p':'m')
 if(action(s)&&y>605&&x>400&&x<884)return command('e')
 unlock();frozen=false
 if(x<310&&y>530){point=islands.find(i=>distance(mapPoint(i),{x,y})<22)??{x:(x-163)/.124,y:(y-622)/.156};return}
 point=[...view.objects].reverse().find(o=>Math.abs(x-o.x)<205*o.k&&y>o.y-215*o.k&&y<o.y+130*o.k)?.i??{x:s.x+x-view.x,y:s.y+y-view.y}
}
const held=(a,b)=>Number(keys.has(a)||keys.has(b))
let last=performance.now(),saved=last
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(!pause&&!frozen&&s.done<12){
 t+=dt
 const input={x:held('d','arrowright')-held('a','arrowleft'),y:held('s','arrowdown')-held('w','arrowup'),boost:keys.has('shift'),point}
 fly(s,input,dt,feedback)
 if(point&&distance(point,s)<3)point=null
 if(message&&(message.life-=dt)<=0)message=null
 look+=(s.face-look)*(1-Math.exp(-dt*6))
 if(now-saved>1000){save(s);saved=now}
 }
 view=camera(s,look);drawWorld(s,view,t);instruments(s,view,t,message,pause,mute)
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
