import assert from 'node:assert/strict'
import {islands,stars} from './game/src/archipelago.js'
import {newFlight,target,dock,interact,action} from './game/src/postal-service.js'
import {fly} from './game/src/whale-flight.js'
const s=newFlight(),events=[]
const record=type=>events.push(type)
function travel(point){
 for(let frame=0;frame<1200;frame++){
 fly(s,{point,boost:true},1/60,record)
 if(Math.hypot(s.x-point.x,s.y-point.y)<4)return
 }
 assert.fail('Unreachable '+JSON.stringify(point))
}
function use(){assert.ok(action(s));interact(s,record)}
for(let i=0;i<12;i++){
 if(!s.cargo.length){travel(islands[0]);use()}
 assert.ok(s.cargo.length)
 travel(target(s));assert.equal(dock(s),target(s));const before=s.coins;use()
 assert.equal(s.done,i+1);assert.equal(s.coins,before+12)
 if([0,2,6].includes(i)){travel(islands[4]);use()}
}
assert.equal(s.gear,3);assert.equal(s.visited.length,5);assert.equal(action(s),undefined)
assert.ok(events.includes('gust')&&events.includes('star'))
console.log(events.join(' → '),s.done,'delivered',s.gear,'upgrades',s.time.toFixed(1),'seconds')
