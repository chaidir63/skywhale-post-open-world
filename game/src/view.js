import {islands,distance,clamp,stars,currents} from './archipelago.js'
import {target,dock} from './postal-service.js'
import {c,group,box,oval,path,gradient,cream,ink,gold,star,sparkle,label} from './illustration.js'
import {sky} from './cloud-sea.js'
import {skywhale} from './skywhale.js'
import {floatingIsle} from './floating-isles.js'
export function camera(s,look){
 const x=640-232*look,y=443
 const zoom=1+.9*Math.max(0,...islands.map(i=>1-distance(i,s)/275))**2
 const objects=islands.map(i=>{
 const d=distance(i,s),a=clamp(1-(d-73)/194,0,1),near=a*a*(3-2*a)
 const k=.46
 return {i,d,x:x+(i.x-s.x)*zoom*(1-near)+look*535*near,y:y+(i.y-s.y)*zoom*(1-near)-41*near,k:k+(i===target(s)? .22:0)*(1-near)+.66*near,near}
 }).sort((a,b)=>a.k-b.k)
 return {x,y,objects}
}
function route(view,s,t){
 const goal=view.objects.find(o=>o.i===target(s))
 if(goal.d<86)return
 const {x,y}=view,X=goal.x,Y=goal.y-14
 const d='M'+x+' '+y+' Q'+((x+X)/2)+' '+(Math.min(y,Y)-114)+' '+X+' '+Y
 c.save();c.setLineDash([15,16]);c.lineDashOffset=-t*24;path(d,null,'#814028',12);path(d,null,'#ffed75',7);c.restore()
}
export function drawWorld(s,view,t){
 sky(s,t)
 const {x,y}=view
 for(const [X,Y] of currents)group(X-s.x+x,Y-s.y+y,1,()=>{
 for(let i=0;i<3;i++)group(i*21-23+Math.sin(t*4)*6,0,1,()=>{path('M-65 -11H-6L10 0 -6 11H-56',null,'#18bfcd99',9);path('M-62 -11H-6L10 0 -6 11H-56',null,'#ebffff',4)})
 },-.22)
 route(view,s,t)
 stars.forEach(([X,Y],j)=>{if(s.found.includes(j))return
 group(x+X-s.x,y+Y-s.y+6*Math.sin(t*3+j),1,()=>{oval(0,0,28,28,'#fffc994f');star(0,0,18);sparkle(18,-18,5)})})
 for(const o of view.objects){if(o.x< -250||o.x>1530||o.y< -200||o.y>1030)continue
 group(o.x,o.y,o.k,()=>floatingIsle(o.i,t))}
 const v=Math.hypot(s.vx,s.vy)
 for(let j=0;j<30;j++){
 const u=(t*(.4+v*.001)+j*.137)%1
 group(x-s.face*(60+u*460),y+Math.sin(j*17)*78+u*35,.3+u,()=>{oval(0,0,j%5+2,j%5+2,'#ffffff6b',cream,1);if(j%4===0)sparkle(8,6,7)})
 if(v>165)box((j*271-t*480*s.face%1450+1450)%1450-100,(j*171)%720,50*v/250,2,1,'#ffffff99')
 }
 group(x,y+Math.sin(t*2)*7,.98,()=>skywhale(s,t),clamp(s.vy/1050,-.19,.19)*s.face,s.face)
}
