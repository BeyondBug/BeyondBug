export const species=['Beetle','Ant','Ladybug','Spider','Firefly','Centipede'] as const;
export type Bug={x:number;y:number;angle:number;target:number;phase:number;speed:number;rest:number;kind:number;scale:number};
export function createBugs(count:number,w:number,h:number):Bug[]{return Array.from({length:count},(_,i)=>({x:Math.random()*w,y:Math.random()*h,angle:Math.random()*6.28,target:Math.random()*6.28,phase:Math.random()*6.28,speed:8+Math.random()*14,rest:0,kind:i%species.length,scale:.65+Math.random()*.6}));}
export function stepBug(b:Bug,dt:number,w:number,h:number,pointer:{x:number;y:number},obstacles:DOMRect[]){if(b.rest>0){b.rest-=dt;return}if(Math.random()<dt*.025)b.rest=1+Math.random()*3;
 if(Math.random()<dt*.4)b.target+=Math.random()*1.4-.7;
 const dx=b.x-pointer.x,dy=b.y-pointer.y,d=Math.hypot(dx,dy);if(d<95)b.target=Math.atan2(dy,dx)+(b.kind===1?Math.PI:0);
 if(b.x<28||b.x>w-28||b.y<28||b.y>h-28)b.target=Math.atan2(h/2-b.y,w/2-b.x);
 for(const r of obstacles)if(b.x>r.left-15&&b.x<r.right+15&&b.y>r.top-15&&b.y<r.bottom+15)b.target=Math.atan2(b.y-(r.top+r.bottom)/2,b.x-(r.left+r.right)/2);
 b.angle+=Math.atan2(Math.sin(b.target-b.angle),Math.cos(b.target-b.angle))*Math.min(dt*2,1);b.x=Math.max(5,Math.min(w-5,b.x+Math.cos(b.angle)*b.speed*dt));b.y=Math.max(5,Math.min(h-5,b.y+Math.sin(b.angle)*b.speed*dt));b.phase+=dt*b.speed*.6;}
export function drawBug(c:CanvasRenderingContext2D,b:Bug,skeleton:boolean){c.save();c.translate(b.x,b.y);c.rotate(b.angle+Math.PI/2);c.scale(b.scale,b.scale);const color=skeleton?'#8bffb0':b.kind===2?'#bb674e':b.kind===4?'#d5bc75':'#56704d';c.strokeStyle=skeleton?'#8bffb0':'#64815c';c.lineWidth=skeleton?.8:1.2;
 const pairs=b.kind===3?4:b.kind===5?10:3;
 for(let i=0;i<pairs;i++)for(const side of [-1,1]){const y=(i-(pairs-1)/2)*(b.kind===5?4:5);const gait=Math.sin(b.phase+i*1.8+side*Math.PI)*3;const kneeX=side*(b.kind===3?16:11),kneeY=y-3+gait;const footX=side*(b.kind===3?23:18),footY=y+7-gait;c.beginPath();c.moveTo(side*4,y);c.lineTo(kneeX,kneeY);c.lineTo(footX,footY);c.stroke();if(skeleton){c.beginPath();c.arc(kneeX,kneeY,1.5,0,Math.PI*2);c.stroke()}}
 const ellipse=(x:number,y:number,rx:number,ry:number,fill:string)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(!skeleton){c.fillStyle=fill;c.fill()}c.stroke()};
 if(b.kind===5){for(let i=9;i>=0;i--)ellipse(0,i*4-17,5-i*.2,3,color)}else if(b.kind===1){ellipse(0,9,5,7,color);ellipse(0,-1,3,4,color);ellipse(0,-9,4,4,color)}else{ellipse(0,4,b.kind===3?7:8,b.kind===3?9:11,color);ellipse(0,-8,5,5,'#364d30');c.beginPath();c.moveTo(0,-3);c.lineTo(0,15);c.stroke();if(b.kind===2&&!skeleton){for(const side of [-1,1])for(const y of [1,8]){c.beginPath();c.fillStyle='#151e15';c.arc(side*4,y,1.6,0,6.28);c.fill()}}}
 if(b.kind!==3){for(const s of [-1,1]){c.beginPath();c.moveTo(s*2,-10);c.quadraticCurveTo(s*(8+Math.sin(b.phase*.4)), -17,s*10,-21+Math.sin(b.phase)*2);c.stroke()}}
 if(b.kind===4&&!skeleton){c.shadowColor='#d5bc75';c.shadowBlur=15;c.fillStyle='#dfd08b';c.beginPath();c.ellipse(0,11,4,5,0,0,6.28);c.fill()}c.restore();}
