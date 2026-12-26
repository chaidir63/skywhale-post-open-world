import {stars,currents,clamp,distance} from './archipelago.js'
import {dock} from './postal-service.js'
export function fly(s,input,dt,emit){
 s.time+=dt
 let {x,y,boost,point}=input
 if(point){x=point.x-s.x;y=point.y-s.y}
 const d=Math.hypot(x,y)
 s.wind=Math.max(0,s.wind-dt)
 if(currents.some(([x,y])=>distance(s,{x,y})<41)){
 if(!s.wind)emit('gust','Tailwind!')
 s.wind=1.25;s.energy=1
 }
 if(!boost||s.energy>.35)s.tired=false
 s.boosting=!!(boost&&d&&!s.tired)
 s.energy=clamp(s.energy+dt*(s.boosting?(s.gear===3?0:-.38):.22),0,1)
 if(!s.energy)s.tired=true
 const speed=(s.gear?200:151)*(s.boosting?1.78:1)*(s.wind?1.55:1)
 const scale=point?Math.min(3.8,speed/(d||1)):speed/(d||1)
 const ease=1-Math.exp(-dt*(point&&d<80?12:d?5:7))
 s.vx+=(x*scale-s.vx)*ease;s.vy+=(y*scale-s.vy)*ease
 s.x=clamp(s.x+s.vx*dt,-975,930);s.y=clamp(s.y+s.vy*dt,-410,370)
 if(Math.abs(s.vx)>18)s.face=Math.sign(s.vx)
 const island=dock(s)
 if(island&&!s.visited.includes(island.id)){
 s.visited.push(island.id);emit('discover',island.name+' discovered')
 }
 stars.forEach(([x,y],id)=>{
 if(!s.found.includes(id)&&distance(s,{x,y})<32){s.found.push(id);s.stars++;s.coins+=3;emit('star','+3 coins')}
 })
}
