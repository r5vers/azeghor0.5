/* ============================================================
   AZEGHOR · Sanctum core engine
   Nav chrome · ambient field · chart engine · interactions
   ============================================================ */
'use strict';
const SANCTUM = {};

/* ---------- Icon set (stroke, currentColor) ---------- */
SANCTUM.icon = (n) => ({
  command: '<path d="M4 13h7l2 5 4-12 2 6h3"/><rect x="3" y="3" width="18" height="18" rx="3"/>',
  core:    '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  signal:  '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  journal: '<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  database:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.6 3.1 3 7 3s7-1.4 7-3V6"/><path d="M5 12c0 1.6 3.1 3 7 3s7-1.4 7-3"/>',
  vault:   '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v0M12 12l2.5 2.5"/>',
  structure:'<path d="M3 17l4-4 3 3 5-7 4 5"/><path d="M3 21h18"/>',
  analytics:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.2a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 4.6 15a1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.2A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.2a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1h.2a2 2 0 0 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1z"/>',
  menu:    '<path d="M3 6h18M3 12h18M3 18h18"/>',
  search:  '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell:    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  clock:   '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bolt:    '<path d="M13 2 3 14h7l-1 8 10-12h-7z"/>',
  shield:  '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
}[n] || '');

SANCTUM.svg = (n, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SANCTUM.icon(n)}</svg>`;

/* ---------- Navigation map ---------- */
SANCTUM.nav = [
  { sect: 'Sanctum', items: [
    { id:'index',     href:'index.html',            icon:'command',   label:'Command Center' },
    { id:'ai-core',   href:'pages/ai-core.html',    icon:'core',      label:'AI Core' },
    { id:'signals',   href:'pages/signals.html',    icon:'signal',    label:'Live Signals' },
  ]},
  { sect: 'Archives', items: [
    { id:'journal',   href:'pages/journal.html',    icon:'journal',   label:'Trading Journal' },
    { id:'database',  href:'pages/database.html',   icon:'database',  label:'Database Center' },
  ]},
  { sect: 'Intelligence', items: [
    { id:'liquidity', href:'pages/liquidity.html',  icon:'vault',     label:'Liquidity Vault' },
    { id:'structure', href:'pages/structure.html',  icon:'structure', label:'Market Structure' },
    { id:'analytics', href:'pages/analytics.html',  icon:'analytics', label:'Analytics' },
  ]},
  { sect: 'System', items: [
    { id:'settings',  href:'pages/settings.html',   icon:'settings',  label:'Settings' },
  ]},
];

/* ---------- Build chrome (rail + topbar) ---------- */
SANCTUM.buildChrome = function () {
  const root = document.body;
  const page = root.dataset.page || 'index';
  const depth = root.dataset.depth === '1';      // page inside /pages
  const base = depth ? '../' : '';

  const sigil = `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e9e6dd"/><stop offset="0.5" stop-color="#c9a86a"/><stop offset="1" stop-color="#7a1426"/>
      </linearGradient>
    </defs>
    <path d="M24 3 L41 38 H32 L24 20 L16 38 H7 Z" fill="none" stroke="url(#sg)" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M24 12 v22" stroke="url(#sg)" stroke-width="1" opacity="0.6"/>
    <circle cx="24" cy="9" r="2.4" fill="url(#sg)"/>
  </svg>`;

  const navHtml = SANCTUM.nav.map(group => `
    <div class="nav-section"><span class="eyebrow">${group.sect}</span></div>
    ${group.items.map(it => `
      <a class="nav-link ${it.id===page?'active':''}" href="${base}${it.href}">
        ${SANCTUM.svg(it.icon)}<span>${it.label}</span>
      </a>`).join('')}
  `).join('');

  const rail = document.createElement('aside');
  rail.className = 'rail'; rail.id = 'rail';
  rail.innerHTML = `
    <a class="brand" href="${base}index.html">
      <span class="sigil">${sigil}</span>
      <span class="brand-text"><span class="name">AZEGHOR</span><span class="sub">Trading Sanctum</span></span>
    </a>
    <nav class="nav">${navHtml}</nav>
    <div class="rail-foot">
      <span class="avatar">Æ</span>
      <span class="meta"><b>Operator</b><br><span>Sanctum access · tier Ω</span></span>
    </div>`;

  // topbar lives inside existing .stage
  const stage = document.querySelector('.stage');
  const meta = SANCTUM.pageMeta[page] || { t:'Sanctum', s:'' };
  const topbar = document.createElement('header');
  topbar.className = 'topbar';
  topbar.innerHTML = `
    <button class="btn btn-icon menu-btn" id="menuBtn" aria-label="Menu">${SANCTUM.svg('menu')}</button>
    <div class="page-title"><b>${meta.t}</b><span>${meta.s}</span></div>
    <div class="spacer"></div>
    <span class="tick"><span class="dot live"></span> EURUSD <b id="t-eu">1.0864</b> <span class="up" id="d-eu">+0.12%</span></span>
    <span class="tick">XAUUSD <b id="t-xau">2387.4</b> <span class="down" id="d-xau">−0.34%</span></span>
    <span class="tick">${SANCTUM.svg('clock')}<b id="clock">--:--:--</b></span>
    <span class="tick" id="session-tick">London</span>`;

  const scrim = document.createElement('div');
  scrim.className = 'scrim'; scrim.id = 'scrim';

  document.body.prepend(rail);
  stage.prepend(topbar);
  document.body.appendChild(scrim);

  // mobile toggle
  const mb = document.getElementById('menuBtn');
  mb?.addEventListener('click', () => { rail.classList.toggle('open'); scrim.classList.toggle('show'); });
  scrim.addEventListener('click', () => { rail.classList.remove('open'); scrim.classList.remove('show'); });
};

SANCTUM.pageMeta = {
  index:    { t:'Command Center', s:'The sanctum observes all' },
  'ai-core':{ t:'AI Core', s:'A mind that never sleeps' },
  signals:  { t:'Live Signal Center', s:'Edicts of the engine' },
  journal:  { t:'Trading Journal', s:'The book of remembrance' },
  database: { t:'Database Center', s:'The hall of records' },
  liquidity:{ t:'Liquidity Vault', s:'Where hidden tides are read' },
  structure:{ t:'Market Structure', s:'The architecture of price' },
  analytics:{ t:'Analytics', s:'Measure of the discipline' },
  settings: { t:'Settings', s:'The control room' },
};

/* ---------- Clock + session + ticker drift ---------- */
SANCTUM.clock = function () {
  const el = document.getElementById('clock');
  const sess = document.getElementById('session-tick');
  function sessionName(h){ if(h>=8&&h<13)return 'London'; if(h>=13&&h<17)return 'London · NY'; if(h>=17&&h<22)return 'New York'; if(h>=0&&h<8)return 'Asia'; return 'After hours';}
  function tick(){
    const d=new Date();
    if(el) el.textContent=d.toUTCString().slice(17,25)+' UTC';
    if(sess) sess.textContent=sessionName(d.getUTCHours());
  }
  tick(); setInterval(tick,1000);

  // gentle price drift on the topbar ticks
  let eu=1.0864, xau=2387.4;
  setInterval(()=>{
    eu+= (Math.random()-0.5)*0.0006; xau+= (Math.random()-0.5)*0.6;
    const e=document.getElementById('t-eu'), x=document.getElementById('t-xau');
    if(e) e.textContent=eu.toFixed(4);
    if(x) x.textContent=xau.toFixed(1);
  },1400);
};

/* ============================================================
   AMBIENT FIELD — slow floating dust / embers
   ============================================================ */
SANCTUM.ambient = function () {
  const c = document.getElementById('ambient'); if(!c) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = c.getContext('2d');
  let w,h,dpr,parts=[];
  function size(){ dpr=Math.min(devicePixelRatio||1,2); w=c.width=innerWidth*dpr; h=c.height=innerHeight*dpr; }
  function seed(){ const n=reduce?0:Math.min(70, Math.floor(innerWidth/22));
    parts=Array.from({length:n},()=>({ x:Math.random()*w, y:Math.random()*h, r:(Math.random()*1.6+0.3)*dpr, vy:-(Math.random()*0.10+0.02)*dpr, vx:(Math.random()-0.5)*0.05*dpr, a:Math.random()*0.5+0.1, t:Math.random()*Math.PI*2 }));
  }
  function frame(){
    ctx.clearRect(0,0,w,h);
    for(const p of parts){
      p.t+=0.01; p.y+=p.vy; p.x+=p.vx+Math.sin(p.t)*0.06*dpr;
      if(p.y<-10){ p.y=h+10; p.x=Math.random()*w; }
      const tw=p.a*(0.6+0.4*Math.sin(p.t*1.6));
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
      g.addColorStop(0,`rgba(201,168,106,${tw})`);
      g.addColorStop(1,'rgba(201,168,106,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r*4,0,7); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  size(); seed(); addEventListener('resize',()=>{size();seed();},{passive:true});
  if(!reduce) requestAnimationFrame(frame);
};

/* ============================================================
   CANDLESTICK ENGINE — canvas, animated live candle
   usage: <canvas data-chart data-symbol="EURUSD" data-overlay="liquidity">
   ============================================================ */
SANCTUM.Chart = class {
  constructor(canvas, opts={}){
    this.c=canvas; this.ctx=canvas.getContext('2d');
    this.opts=Object.assign({ count:64, overlay:null, base:1.0860, vol:0.0016, decimals:4, accent:'#c9a86a' },opts);
    this.reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.candles=this.gen(); this.t=0;
    this.size(); addEventListener('resize',()=>this.size(),{passive:true});
    this.tick(); if(!this.reduce) this.loop();
  }
  gen(){
    const {count,base,vol}=this.opts; let p=base; const out=[];
    for(let i=0;i<count;i++){
      const drift=(Math.random()-0.48)*vol;
      const o=p, cl=p+drift, hi=Math.max(o,cl)+Math.random()*vol*0.6, lo=Math.min(o,cl)-Math.random()*vol*0.6;
      out.push({o,h:hi,l:lo,c:cl}); p=cl;
    } return out;
  }
  size(){ const dpr=Math.min(devicePixelRatio||1,2); const r=this.c.getBoundingClientRect();
    this.c.width=r.width*dpr; this.c.height=r.height*dpr; this.ctx.setTransform(dpr,0,0,dpr,0,0);
    this.w=r.width; this.h=r.height; this.draw(); }
  tick(){ // live forming candle
    setInterval(()=>{
      const last=this.candles[this.candles.length-1];
      const drift=(Math.random()-0.5)*this.opts.vol*0.5;
      last.c+=drift; last.h=Math.max(last.h,last.c); last.l=Math.min(last.l,last.c);
      if(Math.random()<0.18){ // close candle, open new
        const o=last.c; this.candles.push({o,h:o,l:o,c:o}); this.candles.shift();
      }
      if(this.reduce) this.draw();
    },900);
  }
  loop(){ const f=()=>{ this.t+=0.016; this.draw(); requestAnimationFrame(f); }; requestAnimationFrame(f); }
  draw(){
    const ctx=this.ctx, W=this.w, H=this.h; if(!W) return;
    ctx.clearRect(0,0,W,H);
    const padR=58, padB=22, padT=14, padL=10;
    const cw=W-padR-padL, ch=H-padB-padT;
    let hi=-1e9, lo=1e9; for(const k of this.candles){ hi=Math.max(hi,k.h); lo=Math.min(lo,k.l);}
    const pad=(hi-lo)*0.12; hi+=pad; lo-=pad; const span=hi-lo||1;
    const Y=v=>padT+ch-((v-lo)/span)*ch;
    const n=this.candles.length, step=cw/n, bw=Math.max(2,step*0.56);

    // grid
    ctx.lineWidth=1; ctx.font='10px Inter, sans-serif'; ctx.textBaseline='middle';
    for(let i=0;i<=4;i++){ const yy=padT+(ch/4)*i; const val=hi-(span/4)*i;
      ctx.strokeStyle='rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+cw,yy); ctx.stroke();
      ctx.fillStyle='rgba(125,130,144,0.8)'; ctx.fillText(val.toFixed(this.opts.decimals), padL+cw+8, yy);
    }

    // overlays behind candles
    if(this.opts.overlay==='liquidity') this.drawLiquidity(ctx,padL,cw,Y,hi,lo);
    if(this.opts.overlay==='structure') this.drawStructure(ctx,padL,cw,step,Y);

    // candles
    for(let i=0;i<n;i++){ const k=this.candles[i]; const x=padL+step*i+step/2;
      const up=k.c>=k.o; const col= up?'#4fae8b':'#c45163';
      const isLast=i===n-1;
      ctx.strokeStyle=col; ctx.fillStyle=col;
      ctx.globalAlpha=isLast?1:0.92;
      // wick
      ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(x,Y(k.h)); ctx.lineTo(x,Y(k.l)); ctx.stroke();
      // body
      const yo=Y(k.o), yc=Y(k.c); const top=Math.min(yo,yc); let bh=Math.abs(yc-yo); if(bh<1.2)bh=1.2;
      if(isLast){ ctx.shadowColor=col; ctx.shadowBlur=14; }
      ctx.fillRect(x-bw/2, top, bw, bh);
      ctx.shadowBlur=0; ctx.globalAlpha=1;
      if(isLast){ // last price line
        const yy=Y(k.c); ctx.strokeStyle='rgba(201,168,106,0.55)'; ctx.setLineDash([4,4]);
        ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+cw,yy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle='rgba(201,168,106,0.95)'; ctx.fillRect(padL+cw, yy-9, padR-2, 18);
        ctx.fillStyle='#0a0b0e'; ctx.font='bold 10px Inter'; ctx.fillText(k.c.toFixed(this.opts.decimals), padL+cw+8, yy);
      }
    }
  }
  drawLiquidity(ctx,padL,cw,Y,hi,lo){
    const levels=[ {v:hi-(hi-lo)*0.18,s:0.9,c:'#c01831'}, {v:hi-(hi-lo)*0.34,s:0.5,c:'#7b6bd6'}, {v:lo+(hi-lo)*0.22,s:0.75,c:'#6f93bd'}, {v:lo+(hi-lo)*0.4,s:0.4,c:'#c9a86a'} ];
    for(const L of levels){ const yy=Y(L.v); const g=ctx.createLinearGradient(0,yy-8,0,yy+8);
      g.addColorStop(0,'transparent'); g.addColorStop(0.5,this.hex(L.c,0.22*L.s)); g.addColorStop(1,'transparent');
      ctx.fillStyle=g; ctx.fillRect(padL,yy-8,cw,16);
      ctx.strokeStyle=this.hex(L.c,0.5*L.s); ctx.lineWidth=1; ctx.setLineDash([2,5]);
      ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+cw,yy); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  drawStructure(ctx,padL,cw,step,Y){
    const n=this.candles.length;
    // an order block + FVG zone using mid candles
    const obI=Math.floor(n*0.3), fvgI=Math.floor(n*0.62);
    const ob=this.candles[obI]; const fz1=this.candles[fvgI], fz2=this.candles[fvgI+2]||fz1;
    // order block
    ctx.fillStyle='rgba(111,147,189,0.12)'; ctx.strokeStyle='rgba(111,147,189,0.5)'; ctx.lineWidth=1;
    const obx=padL+step*obI; const oy1=Y(ob.h), oy2=Y(ob.l);
    ctx.fillRect(obx, oy1, cw-(obx-padL), oy2-oy1); ctx.strokeRect(obx, oy1, cw-(obx-padL), oy2-oy1);
    ctx.fillStyle='rgba(174,202,230,0.9)'; ctx.font='9px Inter'; ctx.fillText('ORDER BLOCK', obx+6, oy1+10);
    // FVG
    ctx.fillStyle='rgba(123,107,214,0.13)';
    const fx=padL+step*fvgI; const fy1=Y(fz1.l), fy2=Y(fz2.h);
    ctx.fillRect(fx, Math.min(fy1,fy2), cw-(fx-padL), Math.abs(fy2-fy1));
    ctx.fillStyle='rgba(195,185,242,0.9)'; ctx.fillText('FVG', fx+6, Math.min(fy1,fy2)+10);
  }
  hex(c,a){ const n=parseInt(c.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }
};

SANCTUM.initCharts = function(){
  document.querySelectorAll('[data-chart]').forEach(cv=>{
    const sym=cv.dataset.symbol||'EURUSD';
    const cfg = sym==='XAUUSD' ? {base:2387,vol:3.2,decimals:1} : {base:1.086,vol:0.0016,decimals:4};
    new SANCTUM.Chart(cv, Object.assign(cfg,{ overlay:cv.dataset.overlay||null }));
  });
};

/* ---------- Line / equity chart ---------- */
SANCTUM.line = function(canvas, data, color='#c9a86a', fill=true){
  const ctx=canvas.getContext('2d'); const dpr=Math.min(devicePixelRatio||1,2);
  const r=canvas.getBoundingClientRect(); canvas.width=r.width*dpr; canvas.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  const W=r.width,H=r.height, pad=8; const min=Math.min(...data),max=Math.max(...data),sp=max-min||1;
  const X=i=>pad+(i/(data.length-1))*(W-pad*2), Y=v=>pad+(1-(v-min)/sp)*(H-pad*2);
  let prog=0; const N=data.length;
  function frame(){
    prog=Math.min(1,prog+0.03); ctx.clearRect(0,0,W,H);
    const cut=Math.max(1,Math.floor(N*prog));
    ctx.beginPath(); for(let i=0;i<cut;i++){ const x=X(i),y=Y(data[i]); i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    if(fill){ ctx.lineTo(X(cut-1),H); ctx.lineTo(X(0),H); ctx.closePath();
      const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,SANCTUM.Chart.prototype.hex(color,0.28)); g.addColorStop(1,SANCTUM.Chart.prototype.hex(color,0));
      ctx.fillStyle=g; ctx.fill(); }
    ctx.beginPath(); for(let i=0;i<cut;i++){ const x=X(i),y=Y(data[i]); i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    ctx.strokeStyle=color; ctx.lineWidth=2; ctx.lineJoin='round'; ctx.shadowColor=color; ctx.shadowBlur=10; ctx.stroke(); ctx.shadowBlur=0;
    if(prog<1) requestAnimationFrame(frame);
  }
  frame();
};

/* ---------- Ring gauge (confidence / probability) ---------- */
SANCTUM.ring = function(canvas, pct, color='#c01831', label=''){
  const ctx=canvas.getContext('2d'); const dpr=Math.min(devicePixelRatio||1,2);
  const r=canvas.getBoundingClientRect(); canvas.width=r.width*dpr; canvas.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  const W=r.width,H=r.height, cx=W/2, cy=H/2, rad=Math.min(W,H)/2-10;
  let cur=0;
  function frame(){
    cur+=(pct-cur)*0.08; ctx.clearRect(0,0,W,H);
    ctx.lineWidth=8; ctx.lineCap='round';
    ctx.strokeStyle='rgba(255,255,255,0.07)'; ctx.beginPath(); ctx.arc(cx,cy,rad,0,7); ctx.stroke();
    const end=-Math.PI/2+(cur/100)*Math.PI*2;
    const g=ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,color); g.addColorStop(1,SANCTUM.Chart.prototype.hex(color,0.5));
    ctx.strokeStyle=g; ctx.shadowColor=color; ctx.shadowBlur=14;
    ctx.beginPath(); ctx.arc(cx,cy,rad,-Math.PI/2,end); ctx.stroke(); ctx.shadowBlur=0;
    ctx.fillStyle='#f3f1ea'; ctx.font=`600 ${rad*0.5}px Cinzel, serif`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(Math.round(cur)+'%', cx, cy-2);
    if(label){ ctx.fillStyle='#7d8290'; ctx.font='10px Inter'; ctx.fillText(label, cx, cy+rad*0.46); }
    if(Math.abs(pct-cur)>0.3) requestAnimationFrame(frame);
  }
  frame();
};

/* ---------- Counters ---------- */
SANCTUM.counters = function(){
  const els=document.querySelectorAll('[data-count]');
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{ if(!e.isIntersecting)return; io.unobserve(e.target);
    const el=e.target, to=parseFloat(el.dataset.count), dec=parseInt(el.dataset.dec||'0'), pre=el.dataset.pre||'', suf=el.dataset.suf||'';
    let s=0,t0=performance.now(), dur=1300;
    function f(t){ const k=Math.min(1,(t-t0)/dur); const e2=1-Math.pow(1-k,3); el.textContent=pre+(to*e2).toFixed(dec)+suf; if(k<1)requestAnimationFrame(f);} requestAnimationFrame(f);
  });},{threshold:0.4}); els.forEach(el=>io.observe(el));
};

/* ---------- Reveal + refraction + toggles ---------- */
SANCTUM.interactions = function(){
  const io=new IntersectionObserver((es)=>es.forEach((e,i)=>{ if(e.isIntersecting){ setTimeout(()=>e.target.classList.add('in'),(i%5)*60); io.unobserve(e.target);} }),{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  document.querySelectorAll('.refract').forEach(el=>el.addEventListener('mousemove',ev=>{
    const b=el.getBoundingClientRect(); el.style.setProperty('--mx',(ev.clientX-b.left)+'px'); el.style.setProperty('--my',(ev.clientY-b.top)+'px');
  }));

  document.querySelectorAll('.toggle').forEach(t=>t.addEventListener('click',()=>t.classList.toggle('on')));

  // generic search/filter for [data-filter]
  document.querySelectorAll('[data-filter]').forEach(inp=>{
    const target=document.querySelector(inp.dataset.filter);
    inp.addEventListener('input',()=>{ const q=inp.value.toLowerCase();
      target.querySelectorAll('[data-row]').forEach(row=> row.style.display = row.textContent.toLowerCase().includes(q)?'':'none');
    });
  });
};

/* ---------- Boot ---------- */
SANCTUM.boot = function(){
  SANCTUM.buildChrome();
  SANCTUM.clock();
  SANCTUM.ambient();
  SANCTUM.initCharts();
  SANCTUM.counters();
  SANCTUM.interactions();
  document.dispatchEvent(new Event('sanctum:ready'));
};
document.addEventListener('DOMContentLoaded', SANCTUM.boot);
