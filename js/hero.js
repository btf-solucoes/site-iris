// Partículas decorativas: movimento suave, com pausa fora da tela.
(() => {
  const canvas = document.querySelector('.hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,frame=0,last=0,elapsed=0,visible=true,points=[];
  function resize() {
    w=canvas.clientWidth; h=canvas.clientHeight;
    const compact=w<=600;
    const dpr=Math.min(devicePixelRatio||1,compact?1.5:2);
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(compact?36:75,Math.max(18,Math.round(w*h/18000)));
    points=Array.from({length:count},()=>({x:Math.random(),y:Math.random(),r:.45+Math.random()*1.2,s:3+Math.random()*8,phase:Math.random()*Math.PI*2}));
  }
  function stop(){if(frame) cancelAnimationFrame(frame);frame=0;last=0;}
  function draw(t){
    frame=0;
    if(motion.matches||document.hidden||!visible)return;
    if(last && t-last<32){frame=requestAnimationFrame(draw);return;}
    elapsed+=last?Math.min((t-last)/1000,.1):0;last=t;
    ctx.clearRect(0,0,w,h);
    for(const p of points){
      const x=p.x*w+Math.sin(elapsed*.22+p.phase)*9;
      const y=((p.y*h-elapsed*p.s)%h+h)%h;
      const alpha=.12+.28*(.5+.5*Math.sin(elapsed*.7+p.phase));
      ctx.fillStyle='rgba(100,205,255,'+alpha+')';
      ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function sync(){stop();if(!motion.matches&&!document.hidden&&visible&&w&&h)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,w,h);}
  resize();
  if('ResizeObserver' in window)new ResizeObserver(()=>{resize();sync();}).observe(canvas);
  else window.addEventListener('resize',()=>{resize();sync();},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  if(motion.addEventListener)motion.addEventListener('change',sync);
  else if(motion.addListener)motion.addListener(sync);
  sync();
})();
