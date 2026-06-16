/* ===== Navbar scroll + mobile toggle ===== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

navToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('.nav-links a').forEach((a) =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

/* ===== Reveal on scroll ===== */
const revealEls = document.querySelectorAll(
  '.section-head, .card, .step, .plan, .cta-card, .faq details, .footer-inner'
);
revealEls.forEach((el) => el.classList.add('reveal'));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), (i % 4) * 70);
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

/* ===== Card cursor glow ===== */
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ===== Email forms ===== */
function wireForm(form) {
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const note = document.getElementById('formNote');
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    if (!valid) {
      if (note) { note.textContent = 'Geçerli bir e-posta gir.'; note.className = 'form-note err'; }
      input.focus();
      return;
    }
    // TODO: backend bağlandığında burada API'ye POST at.
    const btn = form.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Eklendi ✓';
    btn.disabled = true;
    input.value = '';
    if (note) { note.textContent = 'Teşekkürler! Listeye eklendin.'; note.className = 'form-note ok'; }
    setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 2500);
  });
}
wireForm(document.getElementById('accessForm'));
wireForm(document.getElementById('accessForm2'));

/* ===== Animated particle orb (hero centerpiece) ===== */
(function orb() {
  const canvas = document.getElementById('orb');
  if (!canvas) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  let w, h, cx, cy, dpr, R;
  const N = reduce ? 0 : 260;
  const pts = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth;
    w = canvas.width = size * dpr;
    h = canvas.height = size * dpr;
    cx = w / 2; cy = h / 2;
    R = Math.min(w, h) * 0.36;
  }

  // Distribute points on a sphere (fibonacci)
  function build() {
    pts.length = 0;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * 2.39996323; // golden angle
      pts.push({ x: Math.cos(phi) * r, y, z: Math.sin(phi) * r });
    }
  }

  let ax = 0, ay = 0;
  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    ay = t * 0.00018;
    ax = Math.sin(t * 0.0002) * 0.35;
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const cosX = Math.cos(ax), sinX = Math.sin(ax);

    // soft core glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
    g.addColorStop(0, 'rgba(109,124,255,0.20)');
    g.addColorStop(0.5, 'rgba(155,109,255,0.06)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2); ctx.fill();

    for (const p of pts) {
      // rotate Y then X
      let x = p.x * cosY - p.z * sinY;
      let z = p.x * sinY + p.z * cosY;
      let y = p.y * cosX - z * sinX;
      z = p.y * sinX + z * cosX;

      const persp = 1 / (2 - z); // depth
      const sx = cx + x * R * persp * 1.6;
      const sy = cy + y * R * persp * 1.6;
      const depth = (z + 1) / 2; // 0..1
      const size = (0.6 + depth * 1.8) * dpr;

      // color shift by depth
      const r = Math.round(80 + depth * 80);
      const gg = Math.round(110 + depth * 50);
      const b = 255;
      ctx.fillStyle = `rgba(${r},${gg},${b},${0.25 + depth * 0.6})`;
      ctx.beginPath();
      ctx.arc(sx, sy, size, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize(); build();
  window.addEventListener('resize', () => { resize(); build(); });
  if (!reduce) requestAnimationFrame(frame);
  else {
    // static fallback glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
    g.addColorStop(0, 'rgba(109,124,255,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2); ctx.fill();
  }
})();
