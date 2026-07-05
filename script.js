document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('current-year').textContent=new Date().getFullYear();

    const navbar=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>40)},{passive:true});

    const menuBtn=document.getElementById('menu-btn'),overlay=document.getElementById('mobile-overlay');
    if(menuBtn&&overlay){
        menuBtn.addEventListener('click',()=>{menuBtn.classList.toggle('active');overlay.classList.toggle('active');document.body.style.overflow=overlay.classList.contains('active')?'hidden':''});
        overlay.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{menuBtn.classList.remove('active');overlay.classList.remove('active');document.body.style.overflow=''}));
    }

    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));

    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t){window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-navbar.offsetHeight-10,behavior:'smooth'})}})});

    const form=document.getElementById('jacmad-form');
    if(form){form.addEventListener('submit',e=>{e.preventDefault();const btn=form.querySelector('.submit-btn'),og=btn.textContent;btn.textContent='Sending...';btn.disabled=true;btn.style.opacity='.7';setTimeout(()=>{btn.textContent='✓ Message Sent';btn.style.background='#3a7d44';btn.style.borderColor='#3a7d44';setTimeout(()=>{form.reset();btn.textContent=og;btn.disabled=false;btn.style.opacity='';btn.style.background='';btn.style.borderColor=''},3000)},1500)})}

    // Floating particles
    const canvas=document.getElementById('particles');
    if(canvas){
        const c=document.createElement('canvas');c.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0';
        canvas.appendChild(c);const ctx=c.getContext('2d');
        let w,h;function resize(){w=c.width=window.innerWidth;h=c.height=window.innerHeight}resize();window.addEventListener('resize',resize);
        const pts=[];for(let i=0;i<40;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.5+.5,o:Math.random()*.4+.1});
        function draw(){ctx.clearRect(0,0,w,h);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(212,165,57,${p.o})`;ctx.fill()});requestAnimationFrame(draw)}draw()
    }
});
