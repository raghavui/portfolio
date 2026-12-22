(()=>{
 const page=$('#classic'),theme=$('#theme'),search=$('.filters input'),results=$('#results');
 const projects=[...page.querySelectorAll('#work details')],buttons=[...page.querySelectorAll('.filters button')];
 const groups=['Backend','Backend','AI Backend','Real-time Backend','AI'];
 let filter='All';
 function update(){
  const query=search.value.trim().toLowerCase();
  let count=0;
  projects.forEach((item,i)=>{
   const match=(filter==='All'||groups[i].includes(filter))&&item.textContent.toLowerCase().includes(query);
   item.hidden=!match;
   if(match)item.open=count++===0;
  });
  results.textContent=count?'':'No matching projects. Try another search or category.';
 }
 buttons.forEach(b=>b.onclick=()=>{
  filter=b.textContent;
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
  update();
 });
 search.oninput=update;
 const sun=theme.innerHTML;
 function palette(day){
  page.classList.toggle('day',day);
  theme.innerHTML=day?'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg>':sun;
  theme.title='Switch to '+(day?'dark':'light')+' theme';theme.setAttribute('aria-label',theme.title);
 }
 try{palette(localStorage.getItem('rv-palette')==='day')}catch{palette(false)}
 theme.onclick=()=>{palette(!page.classList.contains('day'));try{localStorage.setItem('rv-palette',page.classList.contains('day')?'day':'night')}catch{}};
 const progress=$('.progress');
 function track(){progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
 addEventListener('scroll',track,{passive:true});new ResizeObserver(track).observe(page);
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  const glow=document.createElement('div');
  glow.className='glow';
  glow.style.transform='translate3d(65vw,30vh,0)';
  $('.sky').append(glow);
  let x,y,pending=false;
  page.addEventListener('pointermove',e=>{
   if(e.buttons)return;
   x=e.clientX;y=e.clientY;
   if(pending)return;
   pending=true;
   requestAnimationFrame(()=>{
    pending=false;
    glow.style.transform='translate3d('+x+'px,'+y+'px,0)';
   });
  },{passive:true});
 }
})();
