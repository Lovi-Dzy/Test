// filepath: d:\code\SpringWeb\Test\src\main\resources\static\js\particles.js
// 简化的粒子背景：单画布、柔和拖尾、少量粒子、轻微鼠标/聚焦吸附
(function(){
  const canvas = document.getElementById('bg-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');

  // Configuration (easy to tune)
  const DENSITY_DIVISOR = 2000; // larger -> fewer particles
  const MIN_PARTICLES = 80;
  const MAX_PARTICLES = 200;
  const AMBIENT_DAMP = 0.995;
  const MOUSE_RADIUS = 200; // px
  const MOUSE_FORCE = 0.06; // gentle pull
  const FOCUS_FORCE = 0.18; // when input focused

  const colors = ['#6ef2ff','#b86aff','#ff6ad6','#ffd07a','#7affc9'];

  let dpr = window.devicePixelRatio || 1;
  let w = 0, h = 0;
  let particles = [];

  function setSize(){
    dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }

  function rand(min,max){ return Math.random()*(max-min)+min }

  // Interaction state
  const mouse = { x: w/2, y: h/2, active: false };
  const focus = { x: 0, y: 0, r: 0, active: false };

  function Particle(){ this.reset(); }
  Particle.prototype.reset = function(){
    this.x = rand(0, w);
    this.y = rand(0, h);
    this.vx = rand(-0.3,0.3);
    this.vy = rand(-0.2,0.2);
    this.size = rand(0.8,2.8);
    this.life = Math.floor(rand(120,420));
    this.ttl = this.life;
    this.color = colors[Math.floor(rand(0,colors.length))];
  };
  Particle.prototype.step = function(){
    // ambient damping
    this.vx *= AMBIENT_DAMP;
    this.vy *= AMBIENT_DAMP;

    // subtle flow (very gentle)
    this.vx += Math.cos((this.y+this.x)*0.0006)*0.0008;
    this.vy += Math.sin((this.x-this.y)*0.0006)*0.0008;

    // mouse attraction
    if(mouse.active){
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < MOUSE_RADIUS){
        const f = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;
        this.vx += (dx/dist) * f;
        this.vy += (dy/dist) * f;
      }
    }

    // focus attraction (input focus)
    if(focus.active){
      const dx = focus.x - this.x;
      const dy = focus.y - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < focus.r * 1.8){
        const f = (1 - dist / (focus.r*1.8)) * FOCUS_FORCE;
        this.vx += (dx/dist) * f;
        this.vy += (dy/dist) * f;
      }
    }

    this.x += this.vx;
    this.y += this.vy;
    this.ttl--;

    // wrap-around for pleasant density
    if(this.x < -20) this.x = w + 20;
    if(this.x > w + 20) this.x = -20;
    if(this.y < -20) this.y = h + 20;
    if(this.y > h + 20) this.y = -20;

    if(this.ttl <= 0) this.reset();
  };

  Particle.prototype.draw = function(){
    const alpha = Math.max(0, Math.min(1, this.ttl/this.life));
    ctx.globalAlpha = alpha * 0.7;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(0.4, this.size*0.5), 0, Math.PI*2);
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  function init(){
    setSize();
    particles = [];
    const target = Math.max(MIN_PARTICLES, Math.min(MAX_PARTICLES, Math.floor((w*h)/DENSITY_DIVISOR)));
    for(let i=0;i<target;i++) particles.push(new Particle());
    loop();
  }

  function clear(){
    // soft fade to create gentle trails
    ctx.fillStyle = 'rgba(6,7,10,0.16)';
    ctx.fillRect(0,0,w,h);
  }

  function loop(){
    clear();
    for(const p of particles) { p.step(); p.draw(); }
    requestAnimationFrame(loop);
  }

  // events
  window.addEventListener('resize', ()=>{ setSize(); });
  window.addEventListener('mousemove', (e)=>{ mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; });
  window.addEventListener('mouseleave', ()=>{ mouse.active = false; });
  window.addEventListener('mouseenter', (e)=>{ mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; });

  window.addEventListener('focusin', (e)=>{
    const t = e.target;
    if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)){
      const r = t.getBoundingClientRect();
      focus.x = r.left + r.width/2; focus.y = r.top + r.height/2;
      focus.r = Math.max(80, Math.min(260, Math.max(r.width, r.height)));
      focus.active = true;
    }
  });
  window.addEventListener('focusout', (e)=>{ focus.active = false; });

  window.addEventListener('DOMContentLoaded', init);

})();
