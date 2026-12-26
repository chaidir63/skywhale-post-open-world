import {newFlight} from './postal-service.js'
import {islands} from './archipelago.js'
export const shot=new URLSearchParams(location.search).get('shot')
export function load(){
 const s=newFlight()
 if(shot==='cover')return {...s,x:0,y:0,vx:182,vy:-32,done:4,cargo:[2],coins:48,stars:4,visited:[0,1,3,4],time:5}
 if(shot==='delivery')return {...s,x:islands[1].x,y:islands[1].y,cargo:[1],time:63,visited:[0,1]}
 if(shot==='workshop')return {...s,x:206,y:-279,face:-1,done:3,coins:24,stars:3,gear:1,time:84,visited:[0,1,3,4]}
 if(!shot)try{return JSON.parse(localStorage.getItem('whalepost-v1'))??s}catch{}
 return s
}
export function save(s){if(!shot)try{localStorage.setItem('whalepost-v1',JSON.stringify(s))}catch{}}
