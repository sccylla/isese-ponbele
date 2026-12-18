(() => {
  const shelf = document.querySelector('.ip-topics');
  const control = document.querySelector('.motion-toggle');
  if (!shelf || !control) return;
  const tau = Math.PI*2;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = false, frame = 0, last = 0, time = 0;
  try { paused ||= localStorage.getItem('ip-pause-art') === 'yes'; } catch {}
  const scenes = [...shelf.querySelectorAll('.artifact')].map((el, index) => {
    const [back, front] = [...el.querySelectorAll('canvas')].map(c=>c.getContext('2d'));
    return {el,index,back,front,energy:0};
  });
  if(scenes.some(s=>!s.back || !s.front)) return;

  function ring(ctx,x,y,r,color,width=1,start=0,end=tau){
    ctx.beginPath(); ctx.arc(x,y,r,start,end);
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
  }
  function star(ctx,x,y,r,alpha){
    ctx.save(); ctx.translate(x,y); ctx.globalAlpha=alpha;
    ctx.fillStyle='#fff6c6'; ctx.shadowColor='#ffad36'; ctx.shadowBlur=9;
    ctx.beginPath();ctx.moveTo(0,-r);
    for(let i=0;i<4;i++){
      ctx.quadraticCurveTo(0,0,r,0);ctx.rotate(Math.PI/2);
    }
    ctx.fill(); ctx.restore();
  }
  function draw(s,t){
    const {index:k,back:b,front:f,energy:e,w,h}=s;
    if(!w || !h) return;
    for(const c of [b,f]) c.clearRect(-w/2,-h/2,w,h);
    const R=Math.min(h*.46,w*.43);
    b.save(); f.save();
    b.scale(R,R); f.scale(R,R);
    ring(b,0,0,1,'#ffdb952f',.006);
    // Tiny points of light in the space behind each carving.
    for(let i=0;i<30;i++){
      const phase=(i*.618+t*(.065+.011*(i%5)))%1;
      const x=(Math.sin(i*43+k)*.89+.045*Math.sin(t+i))*w/(2*R);
      const y=(.5-phase)*h/R;
      b.fillStyle='rgba(255,212,131,'+Math.sin(phase*Math.PI)*(.36+e*.4)+')';
      b.beginPath(); b.arc(x,y,.004+.003*(i%4),0,tau); b.fill();
    }
    if(k===0){
      // Sparks rise in the warm air alongside the doorway.
      for(let i=0;i<16;i++){
        const p=(t*.31+i*.381)%1;
        const x=(i%2?1:-1)*(.66+(i%7)*.067+.12*Math.sin(i+4*p));
        star(f,x,.85-1.83*p,.026+.032*(i%3)+e*.024,Math.sin(Math.PI*p)*.87);
      }
    }else if(k===1){
      for(let j=0;j<3;j++){
        const angle=t*(j%2?-.72:.58)+j*2.1;
        const radius=.94+j*.105;
        b.setLineDash([.016,.062]);
        ring(b,0,0,radius,'#ffe29d80',.012,angle,angle+tau);
        b.setLineDash([]);
        ring(b,0,0,radius,'#ffda85',.009,angle,angle+1);
        star(b,radius*Math.cos(angle+1),radius*Math.sin(angle+1),.086+e*.05,1);
      }
    }else if(k===2){
      for(let i=0;i<36;i++){
        const a=t*.12+i*tau/36;
        b.beginPath();b.moveTo(.58*Math.cos(a),.58*Math.sin(a));
        b.lineTo(1.23*Math.cos(a),1.23*Math.sin(a));
        b.strokeStyle='#ffcd6429';b.lineWidth=i%2?.008:.025;b.stroke();
      }
      [[.07,-.85],[-.33,.13],[.45,.41],[-.45,.55],[.2,-.22]].forEach(([x,y],i)=>{
        const p=Math.pow(.5+.5*Math.sin(t*2.9+i*2.5),5);
        star(f,x,y,p*(.16+e*.09),p);
      });
    }else{
      // Paired pulses expand away from the drum heads.
      for(let i=0;i<4;i++){
        const p=(t*.58+Math.floor(i/2)*.5)%1;
        const a=i%2?-.45:Math.PI-.45;
        ring(b,0,0,.66+.84*p,'rgba(255,222,155,'+(1-p)*.9+')',.012+e*.01,a-.75,a+.75);
      }
    }
    b.restore(); f.restore();
  }
  function resize(){
    const d=Math.min(devicePixelRatio||1,2);
    for(const s of scenes){
      s.w=s.el.clientWidth;s.h=s.el.clientHeight;
      for(const c of [s.back,s.front]){
        c.canvas.width=Math.round(s.w*d);c.canvas.height=Math.round(s.h*d);
        c.setTransform(d,0,0,d,c.canvas.width/2,c.canvas.height/2);
      }
      draw(s,time);
    }
  }
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(now-last<32) return;
    const dt=Math.min(.08,(now-last)/1000); last=now; time+=dt;
    for(const s of scenes){
      s.energy+=(Number(s.el.parentElement.matches(':hover,:focus-visible,:active'))-s.energy)*.18;
      draw(s,time);
    }
  }
  function sync(){
    cancelAnimationFrame(frame);
    const label=paused?'Play icon animations':'Pause icon animations';
    control.title=label;control.setAttribute('aria-label',label);
    control.dataset.action=paused?'play':'pause';
    if(visible&&!paused&&!document.hidden) frame=requestAnimationFrame(tick);
  }
  control.hidden=false;
  control.addEventListener('click',()=>{
    paused=!paused;
    try{localStorage.setItem('ip-pause-art',paused?'yes':'no');}catch{}
    sync();
  });
  reduced.addEventListener('change',event=>{if(event.matches){paused=true;sync();}});
  document.addEventListener('visibilitychange',sync);
  resize();sync();
  new ResizeObserver(resize).observe(shelf);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(shelf);
})();
