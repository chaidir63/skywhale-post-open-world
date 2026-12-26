import {islands,parcels,upgrades,distance} from './archipelago.js'
export function newFlight(){
 return {x:-805,y:140,vx:0,vy:0,face:1,done:0,cargo:[],coins:0,stars:0,found:[],gear:0,energy:1,wind:0,visited:[0],time:0}
}
export function dock(s){return islands.find(i=>distance(s,i)<86)}
export function target(s){return islands[s.cargo[0]??0]}
export function action(s){
 const here=dock(s)?.id
 if(s.done===12)return
 if(here===0&&!s.cargo.length)return 'Pick up '+(s.gear>=2&&s.done<11?'2 parcels':'parcel')
 if(s.cargo.includes(here))return 'Deliver parcel'
 if(here===4&&s.gear<3)return upgrades[s.gear].join('  ·  ')+' coins'
}
export function interact(s,emit){
 if(!action(s))return
 const here=dock(s).id
 if(!here){
 s.cargo=parcels.slice(s.done,s.done+(s.gear>=2?2:1))
 emit('pickup','Bound for '+target(s).name)
 }else if(s.cargo.includes(here)){
 s.cargo.splice(s.cargo.indexOf(here),1);s.done++;s.coins+=12;s.stars++
 emit('deliver','Delivered!   +12 coins   +1 star')
 }else{
 const [name,cost]=upgrades[s.gear]
 if(s.coins<cost)return emit('hint','Need '+(cost-s.coins)+' more coins')
 s.coins-=cost;s.gear++;emit('upgrade',name+' equipped!')
 }
}
