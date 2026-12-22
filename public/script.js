const $=s=>document.querySelector(s), clock=()=> $('.loc time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';
clock();setInterval(clock,10000);
$('.copy').onclick=async function(){try{await navigator.clipboard.writeText($('.email').textContent);this.textContent='Copied!'}catch{getSelection().selectAllChildren($('.email'));this.textContent='Email selected'}setTimeout(()=>this.textContent='Copy email',2200)};

const c=$('canvas'),ctx=c.getContext('2d'),{sin,cos,PI}=Math;
const density=Math.min(devicePixelRatio,1.5);
let angle=.28,tilt=-.36,drag,raf;
function point(t){
let x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-1.15*sin(3*t),a=x*cos(angle)-z*sin(angle),b=x*sin(angle)+z*cos(angle),d=y*cos(tilt)-b*sin(tilt);
return [a*.94-d*.342,a*.342+d*.94,y*sin(tilt)+b*cos(tilt)]}
function draw(){
let w=c.width,h=c.height,s=Math.min(w/7.85,h/7.5),rings=[];
ctx.clearRect(0,0,w,h);
for(let i=0;i<410;i++){
let t=i*2*PI/410,[x,y,z]=point(t),[u,v,k]=point(t+.001),dx=u-x,dy=v-y,dz=k-z;
rings.push({x,y,z,rot:Math.atan2(dy,dx)+PI/2,r:Math.abs(dz)/Math.hypot(dx,dy,dz)})}
let X=rings.map(p=>p.x),Y=rings.map(p=>p.y),cx=(Math.max(...X)+Math.min(...X))/2,cy=(Math.max(...Y)+Math.min(...Y))/2;
s=Math.min(w/(Math.max(...X)-Math.min(...X)+2),h/(Math.max(...Y)-Math.min(...Y)+1.98));
ctx.lineWidth=s*.014;ctx.strokeStyle='#20160f';ctx.fillStyle='#ff5624';
for(let p of rings.sort((a,b)=>a.z-b.z)){ctx.beginPath();ctx.ellipse(w/2+(p.x-cx)*s,h/2+(p.y-cy)*s,s*.81,s*.81*p.r,p.rot,0,2*PI);ctx.fill();ctx.stroke()}}
new ResizeObserver(()=>{c.width=Math.round(c.clientWidth*density);c.height=Math.round(c.clientHeight*density);draw()}).observe(c);
c.onpointerdown=e=>{cancelAnimationFrame(raf);raf=0;drag=[e.clientX,e.clientY,angle,tilt];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.011;tilt=drag[3]+(e.clientY-drag[1])*.009;if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}};
c.onlostpointercapture=()=>drag=null;
$('.spin').onclick=()=>{cancelAnimationFrame(raf);let a=angle,start=performance.now();function tick(now){let u=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.max(0,Math.min(1,(now-start)/750));angle=a+1.3*(1-(1-u)**3);draw();if(u<1)raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)};
