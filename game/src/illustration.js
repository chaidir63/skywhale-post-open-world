export const c=document.querySelector('canvas').getContext('2d'), ink='#143353',cream='#fffae5',gold='#ffce47'
c.lineJoin=c.lineCap='round'
export function group(x,y,scale,draw,angle=0,flip=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale*flip,scale);draw();c.restore()}
export function gradient(x,y,X,Y,...colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function paint(p,fill,line,w){if(fill){c.fillStyle=fill;c.fill(p)}if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke(p)}}
export function path(d,f,l,w=2){paint(new Path2D(d),f,l,w)}
export function oval(x,y,r,h,f,l,w=2){const p=new Path2D();p.ellipse(x,y,r,h,0,0,Math.PI*2);paint(p,f,l,w)}
export function box(x,y,a,b,r,f,l,w=2){const p=new Path2D();p.roundRect(x,y,a,b,r);paint(p,f,l,w)}
export function label(text,x,y,size,color=cream,align='center',edge=null){c.font='900 '+size+'px Trebuchet MS, sans-serif';c.textAlign=align;c.textBaseline='middle';if(edge){c.lineWidth=5;c.strokeStyle=edge;c.strokeText(text,x,y)}c.fillStyle=color;c.fillText(text,x,y)}
export function sparkle(x,y,r,color=cream){group(x,y,r/10,()=>path('M0 -13 Q1 -1 10 0 Q1 1 0 13 Q-1 1 -10 0 Q-1 -1 0 -13',color))}
export function star(x,y,r){group(x,y,r/20,()=>{path('M0 -20 L6 -7 20 -5 10 5 12 19 0 12 -13 19 -10 5 -20 -5 -6 -7Z',gold,'#be6927',5);path('M0 -20 L6 -7 20 -5 10 5 12 19 0 12 -13 19 -10 5 -20 -5 -6 -7Z',null,cream,2);path('M0 -14 L0 0 -13 -4 -4 -5Z',cream)})}
