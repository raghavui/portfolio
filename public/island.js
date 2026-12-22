(()=>{
const world=$('#island'),classic=$('#classic'),panel=$('#panel'),info=$('#info'),map=$('#map'),visit=$('#visit');
const projects=[...document.querySelectorAll('#work details')],bio=[...document.querySelectorAll('#about article')];
const names=['Banking','Satellite','AI lab','Campus','Cloud','Gallery'];
const labels=['Banking Transaction Management System','Satellite Irrigation Advisor','AI Question-Answer Helper','Education & skills','Experience & APIs','Certificates & chat'];
const keys=new Set(),pins=[];
let running=false,engine,loading=false,failed=false;
function openInfo(i){
 keys.clear();
 const project=n=>'<h3>'+projects[n].querySelector('b').innerHTML+'</h3><small>'+projects[n].querySelector('.meta').innerHTML+'</small>'+projects[n].querySelector('.desc').innerHTML;
 const article=n=>bio[n].outerHTML;
 const texts=[project(0),project(2),project(4)+article(3),article(1)+$('#about>div').innerHTML,article(0)+project(1),project(3)+article(2)+$('#certificates').innerHTML];
 info.innerHTML='<h2 id="placeTitle">'+(i<0?'Explore the island':names[i])+'</h2>'+(i<0?labels.map((l,j)=>'<button class="listing" data-go="'+j+'">'+l+'</button>').join(''):texts[i]);
 info.querySelectorAll('[id]:not(#placeTitle)').forEach(x=>x.removeAttribute('id'));
 for(const b of info.querySelectorAll('[data-go]'))b.onclick=()=>openInfo(+b.dataset.go);
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
$('#directory').onclick=()=>openInfo(-1);
names.forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.title=labels[i];b.onclick=()=>openInfo(i);pins.push(b);$('#places').append(b)});
function fallback(){
 failed=true;running=false;world.hidden=true;classic.hidden=false;
 const a=classic.querySelector('.mode');a.textContent='3D unavailable';a.href='#classic';a.title='WebGL is unavailable in this browser';
 location.replace('#classic');
}
function route(){
 const returning=classic.hidden;
 let hash=location.hash,active=!failed&&hash==='#world';
 if(panel.open)panel.close();keys.clear();running=active;world.hidden=!active;classic.hidden=active;
 if(!active){if(returning)requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'instant'}));return}
 if(engine){engine.resize();engine.start();return}
 if(loading)return;loading=true;
 const s=document.createElement('script');s.src='three.min.js';s.onerror=fallback;
 s.onload=()=>{try{engine=build();if(running){engine.resize();engine.start()}}catch(e){console.error(e);fallback()}};
 document.head.append(s);
}
addEventListener('hashchange',route);route();
function build(){
 const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-20,20,15,-15,.1,180);
 const render=new T.WebGLRenderer({antialias:true,alpha:false});
 render.setPixelRatio(Math.min(devicePixelRatio,1.4));map.append(render.domElement);
 render.domElement.addEventListener('webglcontextlost',fallback);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 scene.background=new T.Color(0x9ddbdd);
 scene.add(new T.HemisphereLight(0xfff9ed,0xa5bcbc,2.05));
 const sun=new T.DirectionalLight(0xffecd1,2.15);sun.position.set(-15,24,12);scene.add(sun);
 render.shadowMap.enabled=true;render.shadowMap.autoUpdate=false;render.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.1,far:75});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;
 const white=0xfff5df,blue=0x264459,glass=0x446978,orange=0xff5421,green=0x319872,dark=0x213942,gold=0xffb535;
 const cube=new T.BoxGeometry(),mats=new Map(),cyls=new Map(),trees=[],wheels=[],sites=[],spots=[],buoys=[],clouds=[];
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 function mesh(g,geo,col,x,y,z){if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:.85,flatShading:true}));let m=new T.Mesh(geo,mats.get(col));g.add(m);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
 function box(g,c,x,y,z,w,h,d){let m=mesh(g,cube,c,x,y,z);m.scale.set(w,h,d);return m}
 function tube(g,c,x,y,z,r,h,top=1,n=16){let key=top+'_'+n;if(!cyls.has(key))cyls.set(key,new T.CylinderGeometry(top,1,1,n));let m=mesh(g,cyls.get(key),c,x,y,z);m.scale.set(r,h,r);return m}
 const ball=new T.IcosahedronGeometry(1,1);
 function orb(g,c,x,y,z,r){let m=mesh(g,ball,c,x,y,z);m.scale.setScalar(r);return m}
 function tree(g,x,z,k){let a=group(g,x,0,z);a.scale.setScalar(k);tube(a,0x995339,0,.45,0,.12,.9);tube(a,green,0,1,0,.64,1.35,.08,8);tube(a,0x71b45b,0,1.52,0,.48,1.15,.03,8);trees.push(a)}
 function roof(g,x,y,z,w,d,c){for(let i of [-1,1])box(g,c,x+i*w*.242,y,z,w*.57,.22,d).rotation.z=-i*.42}
 for(let i=0;i<6;i++){
  let g=group(scene);sites.push(g);g.userData.site=i;
  box(g,0xaccf8d,0,.04,0,6.5,.18,4.8);
  box(g,white,0,.15,0,4.8,.18,3.7);
  tree(g,-2.65,-1.22,1.08);tree(g,2.63,-.55,.83);tree(g,-2.8,.7,.6);
  for(let x of [-2,2]){box(g,0xe6aa71,x,.3,1.95,1,.14,.35);for(let d of [-.32,.32])box(g,blue,x+d,.2,1.95,.08,.25,.25)}
 }
 const bank=sites[0];box(bank,0xe9c497,0,1.22,-.43,3.8,2.1,2.1);
 for(let x of [-1.65,-.55,.55,1.65]){tube(bank,white,x,1.36,1.16,.19,1.95);box(bank,white,x,2.27,1.16,.53,.19,.54)}
 box(bank,blue,0,1,.66,.86,1.65,.1);box(bank,white,0,2.48,0,4.4,.3,3.3);
 const tri=new T.Shape();tri.moveTo(-2.21,0);tri.lineTo(0,1);tri.lineTo(2.21,0);
 mesh(bank,new T.ExtrudeGeometry(tri,{depth:3.1,bevelEnabled:false}),0xffc36c,0,2.6,-1.55);
 roof(bank,0,3.14,0,4.65,3.5,0xd45435);tube(bank,white,0,2.96,1.59,.28,.1).rotation.x=Math.PI/2;
 const sat=sites[1];tube(sat,white,0,.53,0,1.56,.65);tube(sat,blue,0,1.23,0,.55,1.2,.62);
 const pivot=group(sat,0,1.92,0),dish=group(pivot);dish.rotation.x=.67;
 const bowl=mesh(dish,new T.SphereGeometry(1.98,32,10,0,Math.PI*2,Math.PI*.67,Math.PI*.33),white,0,1.8,0);bowl.material.side=T.DoubleSide;
 mesh(dish,new T.TorusGeometry(1.705,.07,8,36),orange,0,.8,0).rotation.x=Math.PI/2;
 tube(dish,blue,0,.85,0,.055,2);orb(dish,orange,0,1.85,0,.24);
 for(let x of [-2,2]){box(sat,blue,x,.58,.35,.78,.13,2).rotation.z=x*.12;for(let z of [-.3,.34,.98])box(sat,0x5999bc,x,.68,z,.66,.05,.54).rotation.z=x*.12}
 const lab=sites[2];tube(lab,blue,0,.93,0,1.87,1.45,1,12);
 for(let y of [.38,1.48,1.82])tube(lab,white,0,y,0,1.98,.21,1,12);
 mesh(lab,new T.SphereGeometry(1.48,16,8,0,Math.PI*2,0,Math.PI/2),0x46b9ba,0,1.85,0);
 const orbit=group(lab,0,2.85,0);mesh(orbit,new T.TorusGeometry(1.72,.055,8,40),gold,0,0,0).rotation.x=1.18;orb(orbit,orange,1.72,0,0,.19);
 function facade(g,w,h,c){box(g,c,0,h/2+.2,0,w,h,2.45);for(let x=-1.6;x<=1.61;x+=.8)for(let y=.82;y<h+.1;y+=.86){box(g,glass,x,y,1.24,.47,.55,.08);box(g,white,x,y-.28,1.33,.58,.07,.18)}box(g,blue,0,.8,1.32,.72,1.18,.15)}
 let school=sites[3];facade(school,4.25,1.9,0xe67950);roof(school,0,2.56,0,4.6,2.95,blue);
 box(school,white,0,2.18,.69,1.28,2.55,1.3);roof(school,0,3.63,.69,1.65,1.7,blue);
 tube(school,blue,0,2.89,1.38,.41,.12).rotation.x=Math.PI/2;
 for(let a of [0,1.9])box(school,white,.12*Math.sin(a),2.89+.12*Math.cos(a),1.46,.055,.29,.05).rotation.z=-a;
 let cloud=sites[4];facade(cloud,4.2,2.9,0x619dbc);
 for(let y of [.31,1.24,2.11,3.15])box(cloud,white,0,y,0,4.48,.14,2.66);
 for(let x of [-.63,0,.63])orb(cloud,white,x,3.73,0,x===0?.71:.48);
 let gallery=sites[5];facade(gallery,4.32,1.8,0xffbe4e);box(gallery,orange,0,2.12,0,4.6,.31,2.8);
 for(let x of [-1.6,0,1.6]){box(gallery,white,x,1.31,1.37,1.05,1.14,.13);box(gallery,x===0?orange:green,x,1.31,1.46,.74,.84,.05)}
 tube(gallery,gold,0,2.89,0,.33,1.22,2.42);for(let x of [-.65,.65])mesh(gallery,new T.TorusGeometry(.36,.09,8,16),gold,x,3.13,0);
 const car=group(scene,0,.05,0);
 box(car,orange,0,.48,0,1.15,.53,1.94);box(car,blue,0,.89,.12,.99,.54,1.02);box(car,orange,0,1.18,.12,1.1,.14,1.11);box(car,orange,0,.94,.12,1.02,.5,.12);
 for(let x of [-.57,.57])for(let z of [-.62,.62]){let w=group(car,x,.34,z);wheels.push(w);tube(w,0x202c35,0,0,0,.34,.24).rotation.z=Math.PI/2;tube(w,white,x*.23,0,0,.17,.05).rotation.z=Math.PI/2;box(w,blue,x*.28,0,0,.035,.07,.25)}
 for(let x of [-.37,.37]){box(car,0xfff4aa,x,.56,-.99,.23,.19,.09);box(car,0xb12d21,x,.56,.99,.28,.16,.09)}
 box(car,dark,0,.3,-1,1.14,.12,.1);
 function sailboat(x,z,angle){
  const g=group(sea,x,-1.35,z);g.rotation.y=angle;
  box(g,blue,0,.02,0,2.3,.27,.8);box(g,white,0,.22,0,2.46,.18,.95);
  tube(g,0x945034,0,1.17,0,.046,2.15);
  for(let side of [-1,1]){
   const path=new T.Shape();path.moveTo(.09*side,.45);path.lineTo(1.03*side,.45);path.lineTo(.09*side,side>0?2.2:1.78);
   mesh(g,new T.ExtrudeGeometry(path,{depth:.065,bevelEnabled:false}),side>0?white:orange,0,0,0)
  }
  for(let i=0;i<3;i++)box(g,white,-1.7-i*.56,-.11,0,.28,.04,.55+i*.28);
  buoys.push(g)
 }
 const terrain=group(scene),sea=group(scene);
 let w,h,mobile,closest=-1,frame=0,last=0,velocity=new T.Vector2(),heading=-.6,viewW,viewH;
 function clear(g){for(const m of [...g.children])g.remove(m)}
 function reset(){render.shadowMap.needsUpdate=true;car.position.set(mobile?0:-4.5,.05,mobile?4.4:0);velocity.set(0,0);heading=car.rotation.y=-.6;keys.clear()}
 reset();$('#homeCar').onclick=reset;
 function resize(){
  const W=world.clientWidth,H=world.clientHeight;if(!W||!H)return;
  mobile=W/H<.89;let cols=mobile?2:3,rows=6/cols;w=cols*9+1;h=rows*8.8+1;
  render.setSize(W,H,false);clear(terrain);clear(sea);spots.length=0;
  const tilt=mobile?.88:.78, yaw=mobile?.05:.16;
  const top=W<761?93:Math.max(100,W*.07),bottom=matchMedia('(pointer:coarse)').matches||W<=760?110:85;
  viewW=Math.max(w*Math.cos(yaw)+h*Math.sin(yaw)+2.7,((h*Math.cos(yaw)+w*Math.sin(yaw))*Math.sin(tilt)+6.4)*W/Math.max(H*.54,H-top-bottom));viewH=viewW*H/W;
  Object.assign(cam,{left:-viewW/2,right:viewW/2,top:viewH/2,bottom:-viewH/2});
  cam.position.set(Math.sin(yaw)*50*Math.cos(tilt),50*Math.sin(tilt),Math.cos(yaw)*50*Math.cos(tilt));cam.lookAt(0,0,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  box(terrain,0x69c9ca,0,-1.55,0,w+1.25,.16,h+1.25);
  box(terrain,0xbc8c60,0,-.91,0,w,1.15,h);box(terrain,0xf4dbac,0,-.24,0,w+.04,.48,h+.04);
  for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
   let x=(k-(cols-1)/2)*9,z=(j-(rows-1)/2)*8.8,i=j*cols+k;
   sites[i].position.set(x,0,z);spots.push({x,z});
   let pos=new T.Vector3(x,4.05,z-1.55).project(cam);
   pins[i].style.left=(pos.x+1)*50+'%';pins[i].style.top=(1-pos.y)*50+'%';
  }
  for(let j=1;j<rows;j++)for(let x=-w/2+1;x<w/2;x+=1.65)box(terrain,white,x,.018,j*8.8-(h-1)/2,.8,.025,.11);
  for(let j=1;j<cols;j++)for(let z=-h/2+1;z<h/2;z+=1.6)box(terrain,white,j*9-(w-1)/2,.02,z,.11,.026,.72);
  for(let i=0;i<220;i++){let x=32*Math.sin(i*72.36),z=32*Math.sin(i*2.33);if(Math.abs(x)<w/2+1&&Math.abs(z)<h/2+1)continue;box(sea,0xd1f0e9,x,-1.5,z,.35+i%7*.21,.015,.08).castShadow=false}
  for(let side of [-1,1]){let x=side*(w/2+1.7),z=side*2;for(let j=0;j<8;j++)box(sea,0xdb965a,x+side*(j-4)*.36,-.58,z,.32,.18,1.9);for(let d of [-.74,.74])tube(sea,0x905634,x+side,-.82,z+d,.13,1.46)}
  buoys.length=0;
  sailboat(-w*.32,h/2+3.15,.25);sailboat(w*.29,-h/2-3.15,-.35);
  for(let side of [-1,1])for(let j=0;j<3;j++){
   let x=side*(w*.33+j*1.18),z=side*(h/2+1.7+j*.48);
   tube(sea,orange,x,-1.12,z,.21,.66,.4);tube(sea,white,x,-1.01,z,.16,.13);
   mesh(sea,new T.TorusGeometry(.47,.035,6,20),white,x,-1.41,z).rotation.x=Math.PI/2
  }
  reset();drive(0);render.shadowMap.needsUpdate=true;paint(0);
 }
 function paint(t){render.render(scene,cam)}
 function drive(dt){
  let x=+keys.has('d')-keys.has('a'),z=+keys.has('s')-keys.has('w'),len=Math.hypot(x,z)||1;
  let p=car.position;
  velocity.lerp(new T.Vector2(x*7/len,z*7/len),1-Math.exp(-dt*10));
  if(x||z)heading=Math.atan2(-x,-z);
  car.rotation.y+=Math.atan2(Math.sin(heading-car.rotation.y),Math.cos(heading-car.rotation.y))*Math.min(1,dt*14);
  const free=(a,b)=>Math.abs(a)<w/2-.86&&Math.abs(b)<h/2-.86&&!spots.some(q=>Math.abs(q.x-a)<3.98&&Math.abs(q.z-b)<2.94);
  let a=p.x+velocity.x*dt,b=p.z+velocity.y*dt;
  if(free(a,p.z))p.x=a;if(free(p.x,b))p.z=b;
  for(let wheel of wheels)wheel.rotation.x-=velocity.length()*dt*3;
  const width=world.clientWidth,height=world.clientHeight;
  const screen=p.clone().project(cam);
  pins.forEach(pin=>{
   const dx=Math.abs(parseFloat(pin.style.left)/100-(screen.x+1)/2)*width;
   const dy=Math.abs(parseFloat(pin.style.top)/100-(1-screen.y)/2)*height;
   pin.style.opacity=dx<width/viewW+38&&dy<width/viewW+15?'.12':'1';
  });
  let near=-1,min=5.05;
  spots.forEach((q,i)=>{let d=Math.hypot(q.x-p.x,q.z-p.z);if(d<min){min=d;near=i}});
  if(near!==closest){closest=near;pins.forEach((b,i)=>b.classList.toggle('near',i===near));visit.hidden=near<0;$('#tip').hidden=near>=0;if(near>=0)visit.textContent='Open '+names[near]}
 }
 visit.onclick=()=>{if(closest>=0)openInfo(closest)};
 const key=e=>({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'})[e.key.toLowerCase()]||e.key.toLowerCase();
 addEventListener('keydown',e=>{if(!running||panel.open||e.altKey||e.ctrlKey||e.metaKey)return;let k=key(e);if(['w','a','s','d'].includes(k)){e.preventDefault();keys.add(k)}else if(k==='enter'&&closest>=0&&document.activeElement===document.body)openInfo(closest)});
 addEventListener('keyup',e=>keys.delete(key(e)));addEventListener('blur',()=>keys.clear());
 for(let b of document.querySelectorAll('#pad button')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onlostpointercapture=()=>keys.delete(b.dataset.key);b.oncontextmenu=e=>e.preventDefault()}
 const ray=new T.Raycaster();
 function hit(e){ray.setFromCamera({x:e.clientX/world.clientWidth*2-1,y:1-e.clientY/world.clientHeight*2},cam);let m=ray.intersectObjects(sites,true)[0]?.object;while(m&&m.userData.site===undefined)m=m.parent;return m?.userData.site}
 render.domElement.onclick=e=>{let i=hit(e);if(i!==undefined)openInfo(i)};
 let pointer;
 render.domElement.onpointermove=e=>{pointer=e};
 function tick(t){
  frame=0;if(!running)return;
  if(pointer){render.domElement.style.cursor=hit(pointer)===undefined?'default':'pointer';pointer=null}
  const moving=keys.size>0||velocity.length()>=.01;
  if(panel.open||(!moving&&t-last<32)){frame=requestAnimationFrame(tick);return}let dt=Math.min(.04,(t-last)/1000);last=t;
  if(moving||render.shadowMap.needsUpdate){
   drive(dt);render.shadowMap.needsUpdate=true;
  }
  if(!reduced||render.shadowMap.needsUpdate){
   if(!reduced){buoys.forEach((b,i)=>{b.rotation.z=Math.sin(t*.0018+i)*.065;b.position.y=-1.32+.07*Math.sin(t*.002+i)});pivot.rotation.y=Math.sin(t*.0005)*.85;orbit.rotation.y=t*.0007}paint(t)}
  frame=requestAnimationFrame(tick)
 }
 addEventListener('resize',()=>{if(running)resize()});
 return {resize,start(){if(!frame)frame=requestAnimationFrame(tick)}}
}
})();
