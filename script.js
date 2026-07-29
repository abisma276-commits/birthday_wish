/* ==========================================================
   Happy Birthday Hamza — behaviour
   All text lives in content.js. This file shouldn't need editing.
   ========================================================== */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- bind CONTENT into [data-c] slots ---------- */
const dig = (path) => path.split('.').reduce((o, k) => (o ?? {})[k], CONTENT);

$$('[data-c]').forEach(el => {
  const v = dig(el.dataset.c);
  if (v != null) el.innerHTML = v;
});

$('.ticket-est').textContent = 'EST. ' + (new Date().getFullYear() - CONTENT.age);


/* ---------- page navigation ---------- */
let current = 'p1';

function goTo(id) {
  if (id === current) return;
  $('#' + current).classList.remove('is-active');
  $('#' + id).classList.add('is-active');
  current = id;
  window.scrollTo(0, 0);
  if (id === 'p2') buildPk();
  if (id === 'p3') buildGrove();
  if (id === 'p4') revealLetter();
}

$$('[data-go]').forEach(b => b.addEventListener('click', () => goTo(b.dataset.go)));


/* ==========================================================
   PAGE 1 · the gate
   ========================================================== */
const form   = $('#loginForm');
const pw     = $('#pw');
const hintEl = $('#hint');
const ticket = $('.ticket');
let   misses = 0;

pw.placeholder = CONTENT.login.placeholder;

const normalise = (s) => s.toLowerCase().replace(/\s+/g, '');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (normalise(pw.value) === normalise(CONTENT.password)) {
    hintEl.classList.remove('show');
    pw.classList.remove('wrong');
    burst(70);
    setTimeout(() => goTo('p2'), 520);
    return;
  }

  // wrong
  const hints = CONTENT.login.hints;
  hintEl.textContent = hints[Math.min(misses, hints.length - 1)];
  hintEl.classList.add('show');
  misses++;

  pw.classList.add('wrong');
  ticket.classList.remove('shake');
  void ticket.offsetWidth;              // restart the animation
  ticket.classList.add('shake');
  pw.select();
});

pw.addEventListener('input', () => pw.classList.remove('wrong'));


/* ==========================================================
   PAGE 2 · penalty shootout
   Six zones, keeper picks one at random — so he scores ~83%
   of the time. Generous, without being obviously rigged.
   ========================================================== */
const ZONES  = 6;                       // 3 across, 2 high
const pkEl   = $('#pk');
const zonesEl= $('#zones');
const keeper = $('#keeper');
const ball   = $('#ball');
const shout  = $('#shout');
const shotsEl= $('#pkShots');

let taken  = 0;
let scored = 0;
let busy   = false;
let pkBuilt = false;

// centre of zone i, as percentages of the goal
const zonePos = (i) => ({
  left: ((i % 3) + 0.5) / 3 * 100,
  top:  ((i / 3 | 0) + 0.5) / 2 * 100
});

function buildPk() {
  if (pkBuilt) return;
  pkBuilt = true;

  $('#pkOf').textContent = CONTENT.pk.shots;

  for (let i = 0; i < ZONES; i++) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Shoot here');
    b.addEventListener('click', () => shoot(i));
    zonesEl.appendChild(b);
  }

  for (let i = 0; i < CONTENT.pk.shots; i++) {
    shotsEl.appendChild(document.createElement('i'));
  }
}

function shoot(zone) {
  if (busy || taken >= CONTENT.pk.shots) return;
  busy = true;

  $('#pkHelp').classList.add('hide');

  const dive   = Math.floor(Math.random() * ZONES);
  const isGoal = dive !== zone;
  const target = zonePos(zone);
  const dPos   = zonePos(dive);

  // keeper dives
  keeper.style.left = dPos.left + '%';
  keeper.style.top  = dPos.top  + '%';
  keeper.style.transform =
    `translate(-50%,-50%) rotate(${dPos.left < 50 ? -55 : dPos.left > 50 ? 55 : 0}deg)`;

  // ball flies
  ball.classList.remove('reset');
  ball.classList.add('kick');
  ball.style.left = target.left + '%';
  ball.style.top  = (isGoal ? target.top : dPos.top) + '%';
  ball.style.transform = 'translate(-50%,-50%) rotate(720deg)';

  setTimeout(() => {
    taken++;
    if (isGoal) scored++;

    $$('i', shotsEl)[taken - 1].classList.add(isGoal ? 'scored' : 'missed');

    shout.textContent = isGoal ? CONTENT.pk.goalShout : CONTENT.pk.saveShout;
    shout.classList.toggle('miss', !isGoal);
    shout.classList.remove('show');
    void shout.offsetWidth;
    shout.classList.add('show');

    if (isGoal) burst(45);

    setTimeout(() => {
      if (taken >= CONTENT.pk.shots) { finishPk(); return; }
      resetBall();
      busy = false;
    }, 950);
  }, 400);
}

function resetBall() {
  ball.classList.remove('kick');
  ball.classList.add('reset');
  ball.style.left = '50%';
  ball.style.top  = '124%';
  ball.style.transform = 'translate(-50%,-50%)';

  keeper.style.left = '50%';
  keeper.style.top  = '62%';
  keeper.style.transform = 'translate(-50%,-50%)';
}

function finishPk() {
  pkEl.classList.add('locked');
  $('#pkFinal').textContent = scored;

  setTimeout(() => {
    pkEl.hidden = true;
    const res = $('#pkResult');
    res.hidden = false;
    res.classList.add('show');
    burst(110);
  }, 700);
}

// SIUUU easter egg on the portrait
$$('.portrait').forEach(p => p.addEventListener('click', () => burst(40)));


/* ==========================================================
   PAGE 3 · the grove
   ========================================================== */
const grove     = $('#grove');
const revealEl  = $('#mangoReveal');
const countEl   = $('#mangoCount');
let   groveBuilt = false;
let   opened     = 0;

const MANGO_SVG = `
<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M44 12c9 4 14 14 12 24-2 11-12 20-24 20-9 0-16-6-17-14C14 32 24 18 36 13c3-1 6-2 8-1z"
        fill="url(#g)"/>
  <path d="M42 13c2-4 6-6 9-6-1 4-3 7-6 8z" fill="#3E8A2E"/>
  <ellipse cx="27" cy="32" rx="5" ry="8" fill="#fff" opacity=".24" transform="rotate(-24 27 32)"/>
  <defs>
    <linearGradient id="g" x1="20" y1="14" x2="46" y2="54" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFC845"/><stop offset=".55" stop-color="#F58B1F"/><stop offset="1" stop-color="#E0541B"/>
    </linearGradient>
  </defs>
</svg>`;

function buildGrove() {
  if (groveBuilt) return;
  groveBuilt = true;

  $('#mangoTotal').textContent = CONTENT.mangoes.length;

  // safety valve — never let him get stranded on this page
  setTimeout(() => $('#toFinal').classList.add('show'), 30000);

  CONTENT.mangoes.forEach((line, i) => {
    const b = document.createElement('button');
    b.className = 'mango';
    b.innerHTML = MANGO_SVG;
    b.style.animationDelay = (i * 55) + 'ms';
    b.setAttribute('aria-label', 'Mango ' + (i + 1));

    b.addEventListener('click', () => {
      if (!b.classList.contains('opened')) {
        b.classList.add('opened');
        opened++;
        countEl.textContent = opened;
        if (opened === CONTENT.mangoes.length) {
          $('#toFinal').classList.add('show');
          burst(50);
        }
      }
      revealEl.textContent = line;
      revealEl.classList.add('show');
      revealEl.classList.remove('pop');
      void revealEl.offsetWidth;
      revealEl.classList.add('pop');
    });

    grove.appendChild(b);
  });
}


/* ==========================================================
   PAGE 4 · full time
   ========================================================== */
let letterDone = false;

function revealLetter() {
  if (letterDone) return;
  letterDone = true;

  const box = $('#letter');
  CONTENT.letter.forEach((para, i) => {
    const p = document.createElement('p');
    p.textContent = para;
    p.style.animationDelay = (400 + i * 900) + 'ms';
    box.appendChild(p);
  });

  if (CONTENT.song) {
    const player = $('#player');
    $('#audio').src = 'assets/' + CONTENT.song;
    player.hidden = false;
  }

  setTimeout(petalFall, 500);
}

const audio   = $('#audio');
const playBtn = $('#playBtn');

playBtn.addEventListener('click', () => {
  if (audio.paused) { audio.play(); playBtn.textContent = '❚❚'; }
  else              { audio.pause(); playBtn.textContent = '▶'; }
});
audio.addEventListener('ended', () => { playBtn.textContent = '▶'; });


/* ==========================================================
   confetti
   ========================================================== */
const cv  = $('#confetti');
const ctx = cv.getContext('2d');
let bits  = [];
let running = false;

function sizeCanvas() {
  const r = window.devicePixelRatio || 1;
  cv.width  = innerWidth  * r;
  cv.height = innerHeight * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
}
sizeCanvas();
addEventListener('resize', sizeCanvas);

const COLOURS = ['#E8B23C', '#F5D387', '#A4122F', '#046A38', '#F58B1F', '#F7F1E3'];
const PETALS  = ['#FFFDF7', '#F7F1E3', '#FFEAF0', '#F5D387', '#FFF4E2'];

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

/* confetti — pages 2 and 3, where it's actually a celebration */
function burst(n) {
  if (calm()) return;
  for (let i = 0; i < n; i++) {
    bits.push({
      kind: 'confetti',
      x: innerWidth / 2 + (Math.random() - .5) * 200,
      y: innerHeight * .42,
      vx: (Math.random() - .5) * 9,
      vy: Math.random() * -11 - 3,
      w: 5 + Math.random() * 6,
      h: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - .5) * .3,
      c: COLOURS[(Math.random() * COLOURS.length) | 0],
      life: 1
    });
  }
  wake();
}

/* lily petals — page 4. They drift rather than burst, and are
   staggered over `spread` ms so they keep falling as he reads. */
function petalFall(n = 55, spread = 14000) {
  if (calm()) return;
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      bits.push({
        kind: 'petal',
        x: Math.random() * innerWidth,
        y: -40,
        vy: .5 + Math.random() * .85,
        w: 8 + Math.random() * 6,
        h: 17 + Math.random() * 13,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - .5) * .022,
        sway: .5 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        c: PETALS[(Math.random() * PETALS.length) | 0],
        life: 1
      });
      wake();
    }, Math.random() * spread);
  }
}

function petalPath(b) {
  ctx.beginPath();
  ctx.moveTo(0, -b.h / 2);
  ctx.bezierCurveTo( b.w, -b.h * .18,  b.w, b.h * .30, 0, b.h / 2);
  ctx.bezierCurveTo(-b.w,  b.h * .30, -b.w, -b.h * .18, 0, -b.h / 2);
  ctx.fill();
}

function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  bits = bits.filter(b => b.life > 0);
  bits.forEach(b => {
    if (b.kind === 'petal') {
      b.phase += .022;
      b.y += b.vy;
      b.x += Math.sin(b.phase) * b.sway;      // drift side to side
      b.rot += b.spin;
      if (b.y > innerHeight + 50) b.life = 0;
    } else {
      b.vy += .32;
      b.x  += b.vx;
      b.y  += b.vy;
      b.rot += b.spin;
      if (b.y > innerHeight * .62) b.life -= .016;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(b.life, 0) * (b.kind === 'petal' ? .92 : 1);
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rot);
    ctx.fillStyle = b.c;
    if (b.kind === 'petal') petalPath(b);
    else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    ctx.restore();
  });

  if (bits.length) {
    requestAnimationFrame(tick);
  } else {
    running = false;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
}
