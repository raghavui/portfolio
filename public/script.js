const $=s=>document.querySelector(s), clock=()=> $('.loc time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';
clock();setInterval(clock,10000);
$('.copy').onclick=async function(){try{await navigator.clipboard.writeText($('.email').textContent);this.textContent='Copied!'}catch{getSelection().selectAllChildren($('.email'));this.textContent='Email selected'}setTimeout(()=>this.textContent='Copy email',2200)};
