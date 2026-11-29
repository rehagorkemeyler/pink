/* =========================================================
   Animal Plink-oh!  —  game engine
   ========================================================= */
(() => {
'use strict';
const D = window.PLINK_DATA, A = window.SFX, M = window.Matter;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { const v = localStorage.getItem('plinkoh.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem('plinkoh.' + k, JSON.stringify(v)); } catch (e) {} } };

/* ================= SETTINGS ================= */
const LV = v => ['OFF', 'LOW', 'MED', 'HIGH'][v];
const OPTS = [
  { k: 'questions', label: 'Questions', vals: [true, false] },
  { k: 'qtimer', label: 'Question timer', vals: [0, 20, 30, 45], fmt: v => v ? v + ' sec' : 'OFF' },
  { k: 'teacher', label: 'Teacher mode', sub: 'Shows + / − buttons to fix scores', vals: [false, true] },
  { k: 'powerups', label: 'Power-ups', sub: 'Mystery bubbles on the board', vals: [true, false] },
  { k: 'extra', label: 'Extra power-ups', sub: 'Steal, swap, give & bomb cards', vals: [true, false] },
  { k: 'spikes', label: 'Spikes', sub: 'Spikes take away peg points', vals: [true, false] },
  { k: 'low', label: 'Low scores', sub: 'Buckets 1 / 2 / 3, no peg points', vals: [false, true] },
  { k: 'consol', label: 'Oops = mini drop', sub: 'Wrong answer still drops (pegs only)', vals: [false, true] },
  { k: 'fullscreen', label: 'Full screen', vals: [false, true] },
  { k: 'music', label: 'Music', vals: D.MUSIC.map(m => m.id), fmt: v => (D.MUSIC.find(m => m.id === v) || D.MUSIC[0]).name },
  { k: 'musicVol', label: 'Music volume', vals: [2, 3, 0, 1], fmt: LV },
  { k: 'sfxVol', label: 'Sounds', vals: [2, 3, 0, 1], fmt: LV },
  { k: 'voice', label: 'Game-show voice', vals: [true, false] },
  { k: 'zones', label: 'Drop zones', vals: [10, 7, 5] },
  { k: 'target', label: 'Winning score', sub: 'First team to reach it wins', vals: [200, 150, 250, 300, 100], fmt: v => v + ' points' }
];
const DEF = {}; OPTS.forEach(o => DEF[o.k] = o.vals[0]);
const S = Object.assign({}, DEF, store.get('settings', {}));
if (!OPTS.find(o => o.k === 'music').vals.includes(S.music)) S.music = DEF.music;
S.fullscreen = false;
const fmtVal = (o, v) => o.fmt ? o.fmt(v) : (v === true ? 'ON' : v === false ? 'OFF' : String(v));

/* ================= TEAMS & BALL SKINS ================= */
const TEAM_DEF = [
  { skin: 'tiger', mascot: 'Tigers', color: '#FF7A00' },
  { skin: 'zebra', mascot: 'Zebras', color: '#7C4DFF' },
  { skin: 'leopard', mascot: 'Leopards', color: '#E09B00' },
  { skin: 'giraffe', mascot: 'Giraffes', color: '#B8621B' },
  { skin: 'frog', mascot: 'Frogs', color: '#1FAA59' }
];
const savedNames = store.get('names', null);
const teams = TEAM_DEF.map((t, i) => ({ ...t, name: (savedNames && savedNames[i] && !/^Team \d+$/.test(savedNames[i])) ? savedNames[i] : t.mascot, score: 0, power: false }));

function seeded(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function makeSkin(type) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), R = seeded(type.length * 977 + type.charCodeAt(0));
  x.save(); x.beginPath(); x.arc(128, 128, 128, 0, Math.PI * 2); x.clip();
  const base = (a, b) => { const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 256, 256); };
  if (type === 'tiger') {
    base('#FFB13B', '#F06A00'); x.fillStyle = '#1D1208';
    for (let i = 0; i < 9; i++) {
      const left = i % 2 === 0, yc = 14 + i * 29 + R() * 8, len = 90 + R() * 70, t = 7 + R() * 6, w = (R() - .5) * 26;
      x.beginPath();
      if (left) { x.moveTo(-10, yc - t); x.quadraticCurveTo(len * .55, yc - t * .7 + w, len, yc + w * .6); x.quadraticCurveTo(len * .55, yc + t * .7 + w, -10, yc + t); }
      else { x.moveTo(266, yc - t); x.quadraticCurveTo(256 - len * .55, yc - t * .7 + w, 256 - len, yc + w * .6); x.quadraticCurveTo(256 - len * .55, yc + t * .7 + w, 266, yc + t); }
      x.fill();
    }
  } else if (type === 'zebra') {
    base('#FFFFFF', '#E6E6EE'); x.fillStyle = '#16161C';
    for (let y = -10, k = 0; y < 270; y += 36, k++) {
      const ph = R() * 6, th = 12 + R() * 6;
      x.beginPath(); x.moveTo(-5, y);
      for (let px = 0; px <= 260; px += 10) x.lineTo(px, y + Math.sin(px / 34 + ph) * 10);
      for (let px = 260; px >= 0; px -= 10) x.lineTo(px, y + th + Math.sin(px / 34 + ph) * 10 + Math.sin(px / 17) * 3);
      x.closePath(); x.fill();
    }
  } else if (type === 'leopard') {
    base('#FFD15C', '#E89A1C');
    for (let i = 0; i < 30; i++) {
      const cx = R() * 256, cy = R() * 256, r = 9 + R() * 7;
      x.fillStyle = '#C9741C'; x.beginPath(); x.arc(cx, cy, r * .8, 0, 7); x.fill();
      x.strokeStyle = '#2A1708'; x.lineWidth = 6; x.lineCap = 'round';
      const off = R() * 6;
      for (let a = 0; a < 4; a++) { x.beginPath(); x.arc(cx, cy, r, off + a * 1.57, off + a * 1.57 + 1.05); x.stroke(); }
    }
  } else if (type === 'giraffe') {
    base('#FFF4D6', '#F2DDB0');
    for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 6; gx++) {
      const cx = gx * 50 + (gy % 2) * 25 - 10 + R() * 8, cy = gy * 48 - 8 + R() * 8;
      x.fillStyle = R() > .5 ? '#B5651D' : '#A0521A'; x.beginPath();
      for (let a = 0; a < 7; a++) { const ang = a / 7 * Math.PI * 2, rr = 17 + R() * 6; const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr; a ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.closePath(); x.fill();
    }
  } else {
    base('#7BEA6A', '#139A3B'); x.fillStyle = '#0E1A10';
    for (let i = 0; i < 22; i++) { x.beginPath(); x.arc(R() * 256, R() * 256, 6 + R() * 13, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(255,240,90,.8)';
    for (let i = 0; i < 10; i++) { x.beginPath(); x.arc(R() * 256, R() * 256, 3 + R() * 4, 0, 7); x.fill(); }
  }
  const g = x.createRadialGradient(80, 70, 8, 128, 128, 150);
  g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,30,.42)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.restore();
  return c;
}
teams.forEach(t => { t.skinC = makeSkin(t.skin); t.ballURL = t.skinC.toDataURL(); });

/* ================= STAGE SCALE ================= */
const stage = $('#stage'); let stageScale = 1;
function fit() {
  stageScale = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(-50%,-50%) scale(${stageScale})`;
  Board.resize();
}

/* ================= SCHEDULER (pauses with menu) ================= */
let tasks = [];
const later = (ms, fn) => { const t = { t: ms, fn }; tasks.push(t); return t; };
const clearTasks = () => { tasks = []; };

/* ================= GAME STATE ================= */
const G = { active: false, state: 'title', round: 1, turn: 0, clock: 0, deck: [], q: null, revealed: false, suggest: null, qTime: 0, paused: false, bonus: false, level: 0 };
const cur = () => teams[G.turn];
const AMT = () => S.low ? { steal: 2, give: 2, bonus: 3, jackpot: 5, bomb: 2, nuke: 3, robin: 3, edit: 1 } : { steal: 20, give: 20, bonus: 25, jackpot: 50, bomb: 20, nuke: 25, robin: 30, edit: 5 };
/* The board gets bigger and wilder every round */
const LEVELS = [
  { vals: [10, 20, 30], movers: 0, glass: 0, bubbles: 1, spd: 1, news: '' },
  { vals: [10, 20, 30, 50], movers: 1, glass: 0, bubbles: 1, spd: 1, news: 'New 50 bucket! Moving pegs!' },
  { vals: [10, 20, 30, 50, 100], movers: 2, glass: 1, bubbles: 2, spd: 1.2, news: 'New 100 bucket! Glass shield!' },
  { vals: [10, 20, 30, 50, 100], movers: 3, glass: 2, bubbles: 2, spd: 1.5, news: 'More moving pegs! Double glass!' }
];
const LOW_MAP = { 10: 1, 20: 2, 30: 3, 50: 5, 100: 10 };
const levelFor = r => LEVELS[Math.min(LEVELS.length - 1, r - 1)];

/* ================= BOARD ================= */
const Board = (() => {
  const W = 1000, H = 1040, BTOP = 896, ROW0 = 226, ROWGAP = 100, ROWS = 7, PEG_R = 13, BALL_R = 22;
  const cv = $('#board'), ctx = cv.getContext('2d');
  const engine = M.Engine.create(); engine.gravity.y = 0.95; engine.positionIterations = 10; engine.velocityIterations = 8;
  const world = engine.world;
  let k = 1;
  const st = { zones: 10, hover: -1, lucky: [], pegs: [], bubbles: [], glass: [], buckets: [], balls: [], drop: null, nB: 3, time: 0,
               particles: [], texts: [], shake: 0, counterPop: 0, showZones: true, shuffleT: 1, flashes: [0, 0, 0, 0, 0] };

  // static frame
  const sOpt = { isStatic: true, restitution: 0.4, friction: 0, label: 'wall' };
  M.Composite.add(world, [
    M.Bodies.rectangle(-30, H / 2, 60, H * 3, sOpt), M.Bodies.rectangle(W + 30, H / 2, 60, H * 3, sOpt),
    M.Bodies.rectangle(W / 2, H + 30, W * 2, 60, sOpt)
  ]);
  const TRI_Y = [1, 3, 5].map(r => ROW0 + r * ROWGAP);
  TRI_Y.forEach(y => {
    M.Composite.add(world, M.Bodies.fromVertices(52 / 3, y, [[{ x: 0, y: y - 58 }, { x: 52, y }, { x: 0, y: y + 58 }]], { ...sOpt, label: 'tri' }));
    M.Composite.add(world, M.Bodies.fromVertices(W - 52 / 3, y, [[{ x: W, y: y - 58 }, { x: W, y: y + 58 }, { x: W - 52, y }]], { ...sOpt, label: 'tri' }));
  });
  let dividers = [], divN = 0;
  function buildDividers(n) {
    if (n === divN) return;
    dividers.forEach(b => M.Composite.remove(world, b)); dividers = []; divN = n;
    for (let i = 1; i < n; i++) {
      const x = W * i / n;
      dividers.push(M.Bodies.rectangle(x, (BTOP + H) / 2 + 6, 16, H - BTOP, sOpt), M.Bodies.circle(x, BTOP - 2, 8, sOpt));
    }
    M.Composite.add(world, dividers);
  }

  const pegPos = [];
  for (let r = 0; r < ROWS; r++) {
    const y = ROW0 + r * ROWGAP, n = r % 2 === 0 ? 6 : 5;
    for (let i = 0; i < n; i++) pegPos.push({ r, x: r % 2 === 0 ? W * (i + .5) / 6 : W * (i + 1) / 6, y });
  }

  // halftone pattern
  const pat = (() => { const p = document.createElement('canvas'); p.width = p.height = 14; const c = p.getContext('2d'); c.fillStyle = 'rgba(255,255,255,.09)'; c.beginPath(); c.arc(4, 4, 2.1, 0, 7); c.fill(); c.beginPath(); c.arc(11, 11, 2.1, 0, 7); c.fill(); return ctx.createPattern(p, 'repeat'); })();

  function resize() {
    k = Math.min(2.2, (window.devicePixelRatio || 1) * stageScale);
    cv.width = Math.round(W * k); cv.height = Math.round(H * k);
  }
  const zoneX = i => W * (i + .5) / st.zones;
  const zoneAt = x => clamp(Math.floor(x / W * st.zones), 0, st.zones - 1);
  const slotX = s => W * (s + .5) / st.nB;
  const slotW = () => W / st.nB;

  /* ---- per-turn reset ---- */
  function clearPegs() {
    st.pegs.forEach(p => p.body && M.Composite.remove(world, p.body)); st.pegs = [];
    st.bubbles.forEach(b => b.body && M.Composite.remove(world, b.body)); st.bubbles = [];
    st.glass.forEach(g => g.body && M.Composite.remove(world, g.body)); st.glass = [];
  }
  function removeBalls() { st.balls.forEach(b => M.Composite.remove(world, b.body)); st.balls = []; }
  function reset(lv) {
    clearPegs(); removeBalls();
    lv = lv || LEVELS[0];
    st.zones = S.zones; st.drop = null; st.showZones = true; st.texts = []; st.hover = -1;
    // which rows slide left and right
    const moveRows = shuffle([1, 2, 3, 4, 5]).slice(0, lv.movers);
    // spikes
    const spikeIdx = new Set();
    if (S.spikes) {
      const cand = pegPos.map((p, i) => i).filter(i => pegPos[i].r >= 1);
      const n = 1 + (Math.random() < .55 ? 1 : 0) + (lv.movers >= 2 && Math.random() < .5 ? 1 : 0);
      shuffle(cand).slice(0, n).forEach(i => spikeIdx.add(i));
    }
    pegPos.forEach((p, i) => {
      const spike = spikeIdx.has(i), mv = moveRows.includes(p.r);
      const body = M.Bodies.circle(p.x, p.y, spike ? 16 : PEG_R, { isStatic: true, restitution: spike ? 0.9 : 0.5, friction: 0, label: spike ? 'spike' : 'peg' });
      const peg = { ...p, baseX: p.x, body, spike, hit: false, alive: true, gold: false, popT: 0, rot: Math.random() * 6,
        mv: mv ? { amp: 44, spd: 0.0011 * lv.spd * (p.r % 2 ? -1 : 1), ph: p.r * 1.3 } : null };
      body.plugin.ref = peg; M.Composite.add(world, body); st.pegs.push(peg);
    });
    // mystery bubbles (on rows that do not move)
    if (S.powerups) {
      const rows = shuffle([1, 2, 3, 4].filter(r => !moveRows.includes(r) && !moveRows.includes(r + 1)));
      for (let k = 0; k < lv.bubbles && k < rows.length; k++) {
        const r = rows[k], y = ROW0 + r * ROWGAP + 50;
        const xs = (r % 2 === 0 ? [1, 2, 3, 4, 5].map(i => W * i / 6) : [0, 1, 2, 3, 4, 5].map(i => W * (i + .5) / 6)).filter(x => x > 120 && x < W - 120);
        const x = pick(xs);
        const body = M.Bodies.circle(x, y, 30, { isStatic: true, isSensor: true, label: 'bubble' });
        const bu = { x, y, body, taken: false }; body.plugin.ref = bu;
        M.Composite.add(world, body); st.bubbles.push(bu);
      }
    }
    // lucky zones
    st.lucky = shuffle([...Array(st.zones).keys()]).slice(0, st.zones >= 7 ? 2 : 1);
    // buckets (more and bigger as the game goes on)
    const vals = lv.vals.map(v => S.low ? LOW_MAP[v] : v), n = vals.length;
    const sameN = st.buckets.length === n;
    const prev = sameN ? st.buckets.map(b => b.slot) : null;
    st.nB = n; buildDividers(n);
    const order = shuffle([...Array(n).keys()]);
    const sparkRanks = shuffle([...Array(n - 1).keys()]).slice(0, n >= 4 ? 2 : 1);
    st.buckets = vals.map((v, i) => ({ val: v, rank: i, slot: order[i], from: prev ? prev[i] : order[i],
      stars: sparkRanks.includes(i) ? 3 : 0 }));
    st.flashes = Array(n).fill(0);
    st.shuffleT = sameN ? 0 : 1;
    // glass shields over the best buckets
    for (let k = 0; k < lv.glass; k++) {
      const bk = st.buckets[n - 1 - k];
      const body = M.Bodies.rectangle(slotX(bk.slot), BTOP - 18, W / n - 30, 16, { isStatic: true, restitution: 0.7, label: 'glass' });
      const g = { bk, body, broken: false, t: 0 }; body.plugin.ref = g;
      M.Composite.add(world, body); st.glass.push(g);
    }
  }
  const bucketAt = slot => st.buckets.find(b => b.slot === slot);

  /* ---- dropping ---- */
  function makeBall(x, y, r, team) {
    const body = M.Bodies.circle(x, y, r, { restitution: 0.52, friction: 0.01, frictionAir: 0.006, density: 0.003, label: 'ball' });
    const ball = { body, r, team, trail: [], landed: false, still: 0 };
    body.plugin.ref = ball; M.Composite.add(world, body); st.balls.push(ball);
    return ball;
  }
  function drop(zone, opts) {
    const team = cur();
    st.showZones = false; st.hover = zone;
    st.drop = { team, zone, lucky: st.lucky.includes(zone) && !opts.mini, pegHits: 0, pegPts: 0, landed: [], stars: 0,
                x2: false, magnet: false, ghost: false, gold: false, mini: !!opts.mini, t: 0, splitAt: 0, done: false };
    const boosts = opts.boost ? [opts.boost] : [];
    const giant = boosts.includes('giant');
    makeBall(zoneX(zone) + rnd(-5, 5), 60, giant ? BALL_R * 2 : BALL_R, team);
    M.Body.setVelocity(st.balls[0].body, { x: rnd(-.6, .6), y: 0 });
    boosts.forEach(b => applyBoost(b, true));
    A.play('drop'); A.play('pluck', { gain: .6 }); A.rollStart(); A.musicDuck(.55);
  }
  function applyBoost(type, quiet) {
    const d = st.drop; if (!d) return;
    if (type === 'giant') st.balls.forEach(b => { if (b.r < 40) { M.Body.scale(b.body, 2, 2); b.r *= 2; } });
    if (type === 'multi') { if (st.balls.length) split(st.balls[0]); else d.splitAt = 1; }
    if (type === 'gold') { d.gold = true; st.pegs.forEach(p => { if (p.alive && !p.spike) p.gold = true; }); }
    if (type === 'magnet') d.magnet = true;
    if (type === 'x2') d.x2 = true;
    if (type === 'ghost') d.ghost = true;
    banner(POWER[type].name, POWER[type].short);
    if (!quiet) { A.play('powerup'); A.play('vo_' + type); }
  }
  function split(ball) {
    const p = ball.body.position;
    [-1, 1].forEach(s => {
      const nb = makeBall(p.x + s * 12, p.y - 4, ball.r, ball.team);
      M.Body.setVelocity(nb.body, { x: s * rnd(2.5, 4), y: -1.5 });
    });
    A.play('zap');
  }

  M.Events.on(engine, 'collisionStart', e => {
    for (const pr of e.pairs) {
      const a = pr.bodyA, b = pr.bodyB;
      const bb = a.label === 'ball' ? a : b.label === 'ball' ? b : null; if (!bb) continue;
      const o = bb === a ? b : a, ball = bb.plugin.ref;
      if (o.label === 'peg') hitPeg(o.plugin.ref, ball);
      else if (o.label === 'spike') hitSpike(o.plugin.ref, ball);
      else if (o.label === 'bubble') hitBubble(o.plugin.ref, ball);
      else if (o.label === 'glass') hitGlass(o.plugin.ref, ball);
    }
  });
  function hitPeg(peg, ball) {
    const d = st.drop; if (!d || peg.hit) return;
    peg.hit = true; peg.popT = performance.now();
    const v = (peg.gold ? 3 : 1) * (d.lucky ? 2 : 1);
    d.pegHits++; if (!S.low) d.pegPts += v;
    st.counterPop = 1;
    A.plink(d.pegHits - 1, peg.gold);
    burst(peg.x, peg.y, peg.gold ? '#FFD23F' : '#BFE3FF', 10);
    if (!S.low) floatText('+' + v, peg.x, peg.y - 10, peg.gold ? '#FFD23F' : '#fff', 40);
    const vel = ball.body.velocity; M.Body.setVelocity(ball.body, { x: vel.x + rnd(-.7, .7), y: vel.y });
  }
  function hitSpike(peg, ball) {
    const d = st.drop; if (!d) return;
    const now = performance.now(); if (peg.cool && now - peg.cool < 600) return; peg.cool = now;
    if (d.ghost) { floatText('BOO! Safe!', peg.x, peg.y - 30, '#E1D5FF', 44); A.play('slime'); return; }
    const lost = d.pegPts; d.pegPts = 0; st.shake = 16;
    A.play('spike'); A.play('boom', { gain: .7 });
    burst(peg.x, peg.y, '#FF4D4D', 26);
    floatText(lost ? 'OUCH! −' + lost : 'OUCH!', peg.x, peg.y - 34, '#FF6B6B', 58);
  }
  function hitGlass(g, ball) {
    if (!st.drop || g.broken) return;
    g.broken = true; g.t = performance.now(); st.shake = 10;
    A.shatter();
    const x = slotX(g.bk.slot), w = W / st.nB - 34;
    for (let i = 0; i < 34; i++) st.particles.push({ x: x + rnd(-w / 2, w / 2), y: BTOP - 16, vx: rnd(-4, 4), vy: rnd(-7, -1), g: .3, life: 1, s: rnd(3, 8), c: pick(['#E6FBFF', '#B3EEFF', '#FFFFFF', '#8FD8F0']), conf: true, rot: rnd(0, 6), vr: rnd(-.4, .4) });
    floatText('CRASH!', x, BTOP - 70, '#CFF6FF', 60);
  }
  function hitBubble(bu, ball) {
    const d = st.drop; if (!bu || bu.taken || !d) return;
    bu.taken = true; M.Composite.remove(world, bu.body);
    burst(bu.x, bu.y, '#FF5CF0', 30); burst(bu.x, bu.y, '#FFE45C', 20);
    const avail = ['giant', 'multi', 'gold', 'magnet', 'x2', 'ghost'].filter(t => !(t === 'giant' && ball.r > 30) && !(t === 'magnet' && d.magnet) && !(t === 'x2' && d.x2) && !(t === 'gold' && d.gold) && !(t === 'ghost' && d.ghost));
    const t = pick(avail.length ? avail : ['multi']);
    if (t === 'multi') { split(ball); banner(POWER.multi.name, POWER.multi.short); A.play('powerup'); A.play('vo_multi'); }
    else applyBoost(t, false);
  }

  function landBall(ball) {
    const d = st.drop; ball.landed = true; M.Composite.remove(world, ball.body);
    const x = ball.body.position.x, slot = clamp(Math.floor(x / (W / st.nB)), 0, st.nB - 1), bk = bucketAt(slot);
    d.landed.push(bk); st.flashes[slot] = 1;
    const shown = d.mini ? 0 : bk.val * (d.x2 ? 2 : 1);
    floatText(d.mini ? 'pegs only' : '+' + shown, slotX(slot), BTOP - 40, '#fff', d.mini ? 50 : 96);
    burst(slotX(slot), BTOP + 30, ['#4EE29A', '#FFD23F', '#FF5C8A', '#5AA2FF'], 46, true);
    if (!d.mini) { A.play(['j_NES14', 'j_SAX02', 'j_STEEL02', 'j_STEEL02', 'j_STEEL02'][bk.rank]); if (bk.rank >= 3) { A.fanfare(); st.shake = 8; if (!S.low) A.play(bk.val === 100 ? 'vo_p100' : 'vo_p50', { delay: .5 }); } }
    else A.play('pluck');
    if (bk.stars && !d.mini && (S.powerups || S.extra)) { d.stars = 1; later(500, () => A.play('j_PIZZA04')); }
  }

  /* ---- step ---- */
  function step(dt) {
    const d = st.drop;
    st.time += dt;
    st.pegs.forEach(p => { if (p.mv && p.alive) { p.x = p.baseX + Math.sin(st.time * p.mv.spd + p.mv.ph) * p.mv.amp; M.Body.setPosition(p.body, { x: p.x, y: p.y }); } });
    st.glass.forEach(g => { if (g.broken && g.body) { M.Composite.remove(world, g.body); g.body = null; } });
    if (d && !d.done) {
      d.t += dt;
      if (d.magnet) {
        const tx = slotX(st.buckets[st.buckets.length - 1].slot);
        st.balls.forEach(b => { if (!b.landed && b.body.position.y > 300) { const f = clamp((tx - b.body.position.x) * 0.0000014, -0.00032, 0.00032) * b.body.mass; M.Body.applyForce(b.body, b.body.position, { x: f, y: 0 }); } });
      }
      M.Engine.update(engine, 1000 / 60);
      st.pegs.forEach(p => { if (p.hit && p.alive && performance.now() - p.popT > 90) { p.alive = false; M.Composite.remove(world, p.body); } });
      st.balls.forEach(b => {
        if (b.landed) return;
        const v = b.body.velocity, sp = Math.hypot(v.x, v.y);
        if (sp > 17) M.Body.setVelocity(b.body, { x: v.x / sp * 17, y: v.y / sp * 17 });
        b.trail.push({ x: b.body.position.x, y: b.body.position.y }); if (b.trail.length > 14) b.trail.shift();
        if (sp < .25) { b.still += dt; if (b.still > 1100) { M.Body.setVelocity(b.body, { x: rnd(-3, 3), y: -2.5 }); b.still = 0; } } else b.still = 0;
        if (b.body.position.y > BTOP + 46 || d.t > 30000) landBall(b);
      });
      if (st.balls.length && st.balls.every(b => b.landed)) { d.done = true; A.rollStop(true); A.musicDuck(1); later(900, () => Game.dropFinished(d)); }
    }
  }

  /* ---- drawing ---- */
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function outlined(txt, x, y, size, fill = '#fff', stroke = 8) {
    ctx.font = `${size}px 'Lilita One', 'Fredoka', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = stroke; ctx.strokeStyle = '#1B1E5C';
    ctx.fillStyle = '#1B1E5C'; ctx.fillText(txt, x, y + stroke * .55);
    ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y);
  }
  function sparkle(x, y, s, col = '#fff', rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .28 : s, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#1B1E5C'; ctx.stroke(); ctx.restore();
  }
  function drawBall(x, y, r, ang, team, alpha = 1) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,40,.25)'; ctx.beginPath(); ctx.ellipse(3, r * .9, r * .8, r * .28, 0, 0, 7); ctx.fill();
    ctx.save(); ctx.rotate(ang); ctx.drawImage(team.skinC, -r, -r, r * 2, r * 2); ctx.restore();
    ctx.lineWidth = Math.max(3, r * .16); ctx.strokeStyle = '#1B1E5C'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(-r * .35, -r * .42, r * .26, r * .15, -.6, 0, 7); ctx.fill();
    ctx.restore();
  }
  function draw(t) {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    const sh = st.shake; st.shake *= .88;
    ctx.save(); if (sh > .5) ctx.translate(rnd(-sh, sh), rnd(-sh, sh));
    // background
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3D9BFF'); g.addColorStop(1, '#1D6FE6');
    ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40); ctx.fillStyle = pat; ctx.fillRect(-20, -20, W + 40, H + 40);
    // column under aim / ball
    const d = st.drop;
    let colZone = st.hover;
    if (d && st.balls[0] && !st.balls[0].landed) colZone = zoneAt(st.balls[0].body.position.x);
    if (colZone >= 0) { const cw = W / st.zones; const cg = ctx.createLinearGradient(0, 0, 0, BTOP); cg.addColorStop(0, 'rgba(10,30,120,.32)'); cg.addColorStop(1, 'rgba(10,30,120,0)'); ctx.fillStyle = cg; ctx.fillRect(colZone * cw, 0, cw, BTOP); }
    // side triangles
    TRI_Y.forEach(y => [0, 1].forEach(side => {
      ctx.beginPath();
      if (!side) { ctx.moveTo(0, y - 64); ctx.lineTo(58, y); ctx.lineTo(0, y + 64); } else { ctx.moveTo(W, y - 64); ctx.lineTo(W - 58, y); ctx.lineTo(W, y + 64); }
      ctx.closePath(); ctx.fillStyle = '#2462D8'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1748B0'; ctx.stroke();
    }));
    // magnet field
    if (d && d.magnet) {
      const tx = slotX(st.buckets[st.buckets.length - 1].slot);
      for (let i = 0; i < 4; i++) { const ph = ((t / 900) + i / 4) % 1; ctx.strokeStyle = `rgba(255,92,138,${.5 * (1 - ph)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(tx, BTOP + 40, 40 + ph * 320, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    }
    // pegs
    const now = performance.now();
    st.pegs.forEach(p => {
      if (p.spike) {
        p.rot += .035; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(255,60,60,${.18 + .12 * Math.sin(t / 200)})`; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill();
        ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 9 : 27, a = i * Math.PI / 4 + (i % 2 ? .25 : 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fillStyle = '#16182A'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#4A4F7A'; ctx.stroke();
        ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.restore();
        return;
      }
      if (!p.alive) {
        const e = (now - p.popT) / 260; if (e < 1) { ctx.strokeStyle = `rgba(255,255,255,${1 - e})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p.x, p.y, PEG_R + e * 26, 0, 7); ctx.stroke(); }
        return;
      }
      const sc = p.hit ? 1.4 : 1, r = PEG_R * sc;
      const pg = ctx.createRadialGradient(p.x - 4, p.y - 5, 2, p.x, p.y, r);
      if (p.gold) { pg.addColorStop(0, '#FFF6B0'); pg.addColorStop(1, '#F2B300'); } else { pg.addColorStop(0, '#7DBBFF'); pg.addColorStop(1, '#2459E0'); }
      ctx.fillStyle = 'rgba(0,0,60,.25)'; ctx.beginPath(); ctx.arc(p.x + 2, p.y + 4, r, 0, 7); ctx.fill();
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
      ctx.lineWidth = 3.5; ctx.strokeStyle = '#13207A'; ctx.stroke();
      if (p.gold) sparkle(p.x + 10, p.y - 11, 7, '#fff', t / 400);
    });
    // mystery bubble
    st.bubbles.forEach(b => { if (b.taken) return;
      const y = b.y + Math.sin(t / 380 + b.x) * 5;
      const rg = ctx.createRadialGradient(b.x - 9, y - 10, 3, b.x, y, 32);
      rg.addColorStop(0, '#fff'); rg.addColorStop(.6, '#FFC4F5'); rg.addColorStop(1, '#B04CFF');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(b.x, y, 30, 0, 7); ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = '#1B1E5C'; ctx.stroke();
      outlined('?', b.x, y + 2, 40, '#FFE45C', 6);
      for (let i = 0; i < 3; i++) { const a = t / 600 + i * 2.1; sparkle(b.x + Math.cos(a) * 44, y + Math.sin(a) * 44, 7, '#FFE45C', a); }
    });
    // buckets
    st.shuffleT = Math.min(1, st.shuffleT + 1 / 40);
    const e = st.shuffleT < 1 ? 1 - Math.pow(1 - st.shuffleT, 3) : 1;
    const BCOL = [['#25D4EA', '#0BA5C2'], ['#5BB4FF', '#2F80ED'], ['#FF7FA6', '#F0457A'], ['#B98CFF', '#7C4DFF'], ['#FFE066', '#F2A900']];
    const bw = W / st.nB, big = st.nB >= 5 ? 74 : st.nB === 4 ? 84 : 92;
    st.buckets.forEach(bk => {
      const sx = (bk.from + (bk.slot - bk.from) * e) * bw, fl = st.flashes[bk.slot] || 0;
      const by = BTOP + 10 - (st.shuffleT < 1 ? Math.sin(st.shuffleT * Math.PI) * 40 : 0);
      ctx.save();
      const mini = d && d.mini;
      ctx.globalAlpha = mini ? .55 : 1;
      rr(sx + 8, by, bw - 16, H - by - 6, 16);
      const bgc = ctx.createLinearGradient(0, by, 0, H); bgc.addColorStop(0, BCOL[bk.rank][0]); bgc.addColorStop(1, BCOL[bk.rank][1]);
      ctx.fillStyle = bgc; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#1B1E5C'; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(sx + 14, by + 6, bw - 28, 22, 10); ctx.fill();
      if (bk.rank === 4) { ctx.save(); ctx.globalAlpha = .35 + .25 * Math.sin(t / 200); ctx.fillStyle = '#fff'; rr(sx + 8, by, bw - 16, H - by - 6, 16); ctx.fill(); ctx.restore(); }
      if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; rr(sx + 8, by, bw - 16, H - by - 6, 16); ctx.fill(); }
      outlined(String(bk.val), sx + bw / 2, by + 78 - fl * 10, big + fl * 30, '#fff', 11);
      if (d && d.x2 && !mini) { ctx.save(); ctx.translate(sx + bw - 46, by + 30); ctx.rotate(.25); rr(-34, -20, 68, 40, 12); ctx.fillStyle = '#FFD23F'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); outlined('×2', 0, 1, 30, '#fff', 6); ctx.restore(); }
      ctx.restore();
      if (bk.stars && (S.powerups || S.extra) && !mini) for (let i = 0; i < bk.stars; i++) {
        const sx2 = sx + bw / 2 + (i - (bk.stars - 1) / 2) * (st.nB >= 5 ? 34 : 44), tw = 1 + .15 * Math.sin(t / 220 + i * 2);
        sparkle(sx2, by - 22, 19 * tw, '#E9F6FF', Math.sin(t / 900 + i) * .2);
      }
    });
    st.flashes = st.flashes.map(f => Math.max(0, f - .03));
    // bucket posts
    for (let i = 1; i < st.nB; i++) { const x = W * i / st.nB; ctx.fillStyle = '#1B1E5C'; rr(x - 8, BTOP - 10, 16, H - BTOP + 10, 8); ctx.fill(); }
    // glass shields
    st.glass.forEach(g => {
      if (g.broken) return;
      const bk = g.bk, gx = (bk.from + (bk.slot - bk.from) * e) * bw + 15, gw = bw - 30, gy = BTOP - 26;
      ctx.save(); ctx.shadowColor = 'rgba(160,240,255,.9)'; ctx.shadowBlur = 14 + 6 * Math.sin(t / 250); rr(gx, gy, gw, 18, 6);
      const gg = ctx.createLinearGradient(0, gy, 0, gy + 18); gg.addColorStop(0, 'rgba(230,252,255,.95)'); gg.addColorStop(1, 'rgba(140,215,245,.8)');
      ctx.fillStyle = gg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1B1E5C'; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) { const lx = gx + 20 + k * gw / 4 + ((t / 20) % (gw / 4)); if (lx < gx + gw - 10) { ctx.beginPath(); ctx.moveTo(lx, gy + 11); ctx.lineTo(lx + 9, gy + 3); ctx.stroke(); } }
      ctx.restore();
    });
    // zones / counter
    if (st.showZones) {
      const cw = W / st.zones;
      for (let i = 0; i < st.zones; i++) {
        const x = i * cw, hov = i === st.hover && G.state === 'aim', lucky = st.lucky.includes(i);
        const up = hov ? -4 : 0;
        rr(x + 5, 8 + up, cw - 10, 104, 14);
        const zg = ctx.createLinearGradient(0, 8, 0, 112); zg.addColorStop(0, hov ? '#1E46B8' : '#3678F2'); zg.addColorStop(1, hov ? '#132F86' : '#2258D6');
        ctx.fillStyle = zg; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = lucky ? '#FFD23F' : '#163A9C'; ctx.stroke();
        outlined(String(i + 1), x + cw / 2, 62 + up, Math.min(76, cw * .62), lucky ? '#FFE27A' : '#4C8DFF', 0);
        ctx.font = `${Math.min(76, cw * .62)}px 'Lilita One'`; ctx.fillStyle = hov ? '#5C93FF' : '#5B97FF';
        if (lucky) sparkle(x + cw - 20, 26 + up, 12, '#fff', t / 500);
      }
      if (G.state === 'aim') {
        const zi = st.hover >= 0 ? st.hover : Math.floor(st.zones / 2);
        drawBall(zoneX(zi), 62 + Math.sin(t / 220) * 4, BALL_R * (G.boost === 'giant' ? 1.8 : 1.2), t / 900, cur());
        if (st.hover < 0) outlined('Pick a drop zone!', W / 2, 160, 46, '#FFE27A', 8);
        else if (st.lucky.includes(st.hover) && !(Game.mini())) outlined('LUCKY ZONE! Pegs ×2', W / 2, 160, 42, '#FFE27A', 8);
      }
    } else if (d) {
      st.counterPop *= .86;
      if (!S.low) {
        outlined(String(d.pegPts), W / 2, 72, 110 + st.counterPop * 40, d.lucky ? '#FFE27A' : '#fff', 12);
        outlined(d.lucky ? 'PEG POINTS ×2 LUCKY!' : 'PEG POINTS', W / 2, 150, 26, d.lucky ? '#FFE27A' : '#fff', 5);
      }
    }
    // balls
    st.balls.forEach(b => {
      if (b.landed) return;
      b.trail.forEach((p, i) => { ctx.fillStyle = b.team.color; ctx.globalAlpha = i / b.trail.length * .35; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.1, b.r * (i / b.trail.length) * .9), 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      drawBall(b.body.position.x, b.body.position.y, b.r, b.body.angle, b.team);
    });
    // particles
    st.particles = st.particles.filter(p => p.life > 0);
    st.particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life -= .022; p.rot += p.vr;
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.conf) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-6, -3, 12, 6); ctx.restore(); }
      else { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.1, p.s * p.life), 0, 7); ctx.fill(); }
    });
    ctx.globalAlpha = 1;
    // floating texts
    st.texts = st.texts.filter(x => x.life > 0);
    st.texts.forEach(x => { x.y -= 1.1; x.life -= .016; ctx.globalAlpha = Math.min(1, x.life * 2); outlined(x.txt, x.x, x.y, x.size * (1 + Math.max(0, x.life - .85) * 2), x.c, Math.max(5, x.size / 7)); });
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function burst(x, y, col, n, conf) {
    for (let i = 0; i < n; i++) {
      const a = conf ? rnd(-Math.PI * .95, -Math.PI * .05) : rnd(0, Math.PI * 2), sp = conf ? rnd(5, 13) : rnd(2, 6);
      st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: conf ? .32 : .08, life: 1, s: rnd(3, 7), c: Array.isArray(col) ? pick(col) : col, conf, rot: rnd(0, 6), vr: rnd(-.3, .3) });
    }
  }
  function floatText(txt, x, y, c, size) { st.texts.push({ txt, x, y, c, size, life: 1.2 }); }

  /* ---- input ---- */
  function toBoard(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  cv.addEventListener('pointermove', e => {
    if (G.state !== 'aim' || G.paused) return;
    const z = zoneAt(toBoard(e).x); if (z !== st.hover) { st.hover = z; A.play('tick', { gain: .5 }); }
  });
  cv.addEventListener('pointerleave', () => { if (G.state === 'aim') st.hover = -1; });
  cv.addEventListener('pointerdown', e => {
    if (G.state !== 'aim' || G.paused) return;
    Game.dropAt(zoneAt(toBoard(e).x));
  });

  return { resize, reset, drop, step, draw, applyBoost, removeBalls, floatText, burst, st, W, H,
    shuffleSound() { A.play('shuffle'); A.play('shake', { gain: .6 }); } };
})();

/* ================= POWER-UPS ================= */
const POWER = {
  // board boosts: used IMMEDIATELY as a bonus drop
  giant:  { name: 'GIANT BALL!', short: 'Your ball is HUGE!', ic: '🏐', boost: true, w: 3, say: 'Giant ball!' },
  multi:  { name: 'MULTI-BALL!', short: '3 balls = 3 buckets!', ic: '🎱', boost: true, w: 4, say: 'Multi ball!' },
  gold:   { name: 'GOLDEN PEGS!', short: 'Every peg is worth 3!', ic: '🌟', boost: true, w: 2, say: 'Golden pegs!' },
  magnet: { name: 'MAGNET!', short: 'Pulled to the best bucket!', ic: '🧲', boost: true, w: 3, say: 'Magnet!' },
  x2:     { name: 'DOUBLE BUCKET!', short: 'Bucket points ×2!', ic: '2️⃣', boost: true, w: 3, say: 'Double bucket!' },
  ghost:  { name: 'GHOST BALL!', short: 'Spikes can\'t hurt you!', ic: '👻', boost: true, w: 1, say: 'Ghost ball!' },
  // instant cards
  jackpot:{ name: 'JACKPOT!', short: '+{jackpot} points!', ic: '💰', w: 4, say: 'Jackpot!' },
  bonus:  { name: 'BONUS!', short: '+{bonus} points', ic: '🍌', w: 3, say: 'Bonus points!' },
  double: { name: 'DOUBLE IT!', short: 'Your score ×2!', ic: '✨', w: 3, say: 'Double your score!' },
  swapTop:{ name: 'SWAP WITH #1!', short: 'Swap scores with the leader', ic: '👑', w: 4, say: 'Swap with the leader!', notLeader: true },
  copycat:{ name: 'COPYCAT!', short: 'Copy the leader\'s score', ic: '🐒', w: 2, say: 'Copycat!', notLeader: true },
  robin:  { name: 'ROBIN HOOD!', short: 'Take {robin} from the leader', ic: '🏹', w: 3, say: 'Robin Hood!', notLeader: true },
  hole:   { name: 'BLACK HOLE!', short: 'The leader loses half!', ic: '🕳️', w: 3, say: 'Black hole!', notLeader: true },
  reverse:{ name: 'REVERSE!', short: 'Last place becomes first!', ic: '🔃', w: 2, say: 'Reverse the scores!' },
  shuffle:{ name: 'SCORE STORM!', short: 'All scores get mixed up!', ic: '🌪️', w: 2, say: 'Score storm!' },
  nuke:   { name: 'MEGA BOMB!', short: 'Every other team −{nuke}', ic: '💥', w: 3, say: 'Mega bomb!' },
  steal:  { name: 'STEAL!', short: 'Take {steal} from a team', ic: '🦝', w: 1, say: 'Steal!' },
  give:   { name: 'BE KIND!', short: 'Give {give} to a team', ic: '🎁', w: 1, say: 'Be kind!' },
  bomb:   { name: 'BOMB!', short: 'Oh no! You lose {bomb}', ic: '💣', w: 3, say: 'Oh no! Bomb!' }
};
const powerText = (type, key) => POWER[type][key].replace(/\{(\w+)\}/g, (m, k) => AMT()[k]);

/* ================= UI: SCOREBOARD & KEY WORDS ================= */
const CROWN = '<svg class="crown" viewBox="0 0 64 44"><path d="M4 40 L8 10 L22 24 L32 4 L42 24 L56 10 L60 40Z" fill="#FFD23F" stroke="#1B1E5C" stroke-width="4" stroke-linejoin="round"/></svg>';
const STAR = (on) => `<svg viewBox="0 0 24 24"><path d="M12 1.5l2.6 7.6 7.9.3-6.3 4.9 2.3 7.7L12 17.4 5.5 22l2.3-7.7L1.5 9.4l7.9-.3z" fill="${on ? '#fff' : 'rgba(27,30,92,.18)'}" stroke="${on ? '#1B1E5C' : 'none'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
function renderScores() {
  const html = '<h3>Scores</h3>' + teams.map((t, i) => `
    <div class="team" data-i="${i}" style="--tc:${t.color}">
      ${CROWN}
      <div class="ball" style="background-image:url(${t.ballURL})"></div>
      <div><div class="nm">${esc(t.name)}</div><div class="stars"></div></div>
      <div class="pts">0</div>
      <div class="edit"><button data-d="1">+</button><button data-d="-1">−</button></div>
    </div>`).join('');
  $('#scoreboard').innerHTML = html;
  $$('#scoreboard .edit button').forEach(b => b.addEventListener('click', e => {
    const i = +b.closest('.team').dataset.i; teams[i].score = Math.max(0, teams[i].score + (+b.dataset.d) * AMT().edit);
    A.play('click'); updateScores(i);
  }));
  updateScores();
}
function updateScores(bumpI) {
  const max = Math.max(...teams.map(t => t.score));
  $$('#scoreboard .team').forEach((el, i) => {
    const t = teams[i];
    el.querySelector('.pts').textContent = t.score;
    el.classList.toggle('now', G.active && i === G.turn);
    el.classList.toggle('lead', max > 0 && t.score === max);
    const showStars = S.powerups || S.extra;
    el.querySelector('.stars').innerHTML = showStars && t.power ? '<span class="pw" title="Power-up ready">✦✦✦</span>' : '';
    if (bumpI === i || bumpI === 'all') { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  });
  updateRace();
}
function renderRace() {
  $('#goalN').textContent = S.target;
  $('#track').innerHTML = teams.map((t, i) => `<div class="lane" style="--tc:${t.color}"><div class="rail"></div><div class="runner" id="run${i}"><div class="rb" style="background-image:url(${t.ballURL})"></div><b>0</b></div></div>`).join('');
  updateRace();
}
function updateRace() {
  teams.forEach((t, i) => { const r = $('#run' + i); if (!r) return; r.style.bottom = (Math.min(1, t.score / S.target) * 100) + '%'; r.querySelector('b').textContent = t.score; });
}
function highlightKW() {}

/* ================= OVERLAY HELPERS ================= */
const overlay = $('#overlay');
function setOverlay(html) { overlay.innerHTML = html || ''; }
function banner(big, small) {
  const b = $('#banner'); b.innerHTML = esc(big) + (small ? `<small>${esc(small)}</small>` : '');
  b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
}
const pic = (key, extra = '') => `<div class="pic ${extra}"><img src="${D.IMG[key]}" alt="${esc(D.nameOf(key))}" draggable="false" style="object-position:${D.posOf(key)}"><div class="emo">${D.EMOJI[key] || '🐾'}</div><label>${esc(D.nameOf(key))}</label></div>`;
const pics = q => `<div class="pics">${pic(q.a)}<div class="vs">VS</div>${pic(q.b)}</div>`;
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.parentNode) t.parentNode.classList.add('noimg'); }, true);

/* ================= FX CANVAS (confetti) ================= */
const FX = (() => {
  const c = $('#fx'), x = c.getContext('2d'); let parts = [], until = 0;
  const COLS = ['#FF5C8A', '#FFD23F', '#4EE29A', '#5AA2FF', '#FF9F1C', '#B04CFF'];
  function burst(n, cx = 960, cy = 400, spread = 1) {
    for (let i = 0; i < n; i++) { const a = rnd(-Math.PI, 0), s = rnd(8, 22) * spread; parts.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(0, 6), vr: rnd(-.3, .3), c: pick(COLS), w: rnd(10, 18), h: rnd(6, 10), life: 1 }); }
  }
  function rain(ms) { until = performance.now() + ms; }
  function step() {
    if (performance.now() < until) for (let i = 0; i < 6; i++) parts.push({ x: rnd(0, 1920), y: -20, vx: rnd(-2, 2), vy: rnd(3, 7), r: rnd(0, 6), vr: rnd(-.2, .2), c: pick(COLS), w: rnd(10, 18), h: rnd(6, 10), life: 1.6 });
    x.clearRect(0, 0, 1920, 1080);
    parts = parts.filter(p => p.life > 0 && p.y < 1120);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.r += p.vr; p.life -= .006; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.globalAlpha = Math.min(1, p.life); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore(); });
  }
  return { burst, rain, step };
})();

/* ================= GAME FLOW ================= */
const Game = {
  mini: () => !!G.mini,
  dropAt(zone) {
    if (G.state !== 'aim') return;
    G.state = 'drop'; setTurnInfo(G.mini ? 'Mini drop: pegs only!' : 'Go, go, go!');
    Board.drop(zone, { mini: G.mini, boost: G.boost });
    updateScores();
  },
  dropFinished(d) { showResult(d); }
};

function setTurnInfo(t) { $('#turnInfo').textContent = t; }

function startGame() {
  A.init();
  teams.forEach(t => { t.score = 0; t.power = false; });
  // the Key Words Race winner(s) start Plink-oh! with a power-up (used once)
  if (Array.isArray(window.LESSON_BONUS)) { window.LESSON_BONUS.forEach(i => { if (teams[i]) teams[i].power = true; }); window.LESSON_BONUS = null; }
  G.usedPairs = new Set();
  G.active = true; G.round = 1; G.turn = 0; G.paused = false; G.clock = 0; G.level = 0; G.bonus = false; G.boost = null;
  G.deck = [];
  clearTasks();
  renderScores(); renderRace(); showScreen(null);
  A.musicPlay(musicFile());
  A.whoosh();
  beginTurn();
}
function musicFile() { return (D.MUSIC.find(m => m.id === S.music) || D.MUSIC[0]).file; }

function beginTurn() {
  G.state = 'intro'; G.mini = false; G.bonus = false; G.boost = null;
  const lvIdx = Math.min(LEVELS.length - 1, G.round - 1), lv = LEVELS[lvIdx];
  if (lvIdx > G.level) {            // the board levels up at the start of a new round
    G.level = lvIdx; G.state = 'levelup';
    Board.reset(lv); updateScores();
    setOverlay(`<div class="intro levelup"><p class="lvtag">ROUND ${G.round}</p><h2>The board is changing!</h2><p>${esc(lv.news)}</p></div>`);
    A.fanfare(); A.whoosh(); A.play('vo_r' + (lvIdx + 1), { delay: .3 });
    later(4200, introTurn);
    return;
  }
  Board.reset(lv);
  introTurn();
}
function introTurn() {
  G.state = 'intro'; updateScores();
  $('#roundNo').textContent = G.round;
  const t = cur();
  setTurnInfo(t.name + ' — get ready!');
  setOverlay(`<div class="intro"><div class="bigball" style="background-image:url(${t.ballURL})"><span>${esc(t.name)}</span></div><p>Your turn, ${esc(t.name)}!</p></div>`);
  A.play('v_ready', { delay: .25 }); A.play('j_NES12', { delay: .9, gain: .8 });
  const go = () => { if (G.state !== 'intro') return; S.questions ? showQuestion() : startAim(false); };
  overlay.querySelector('.intro').addEventListener('click', go);
  later(2600, go);
}

/* ---------- questions ---------- */
// Questions never repeat until the whole bank has been used (remembered between games on this computer),
// and the same two animals do not come twice in one game.
const pairOf = q => [q.a, q.b].sort().join('+');
function nextQ() {
  let used = store.get('usedQ', []);
  if (!G.deck.length) {
    let idx = D.Q.map((q, i) => i).filter(i => !used.includes(i));
    if (idx.length < 10) { used = []; idx = D.Q.map((q, i) => i); }
    G.deck = shuffle(idx);
  }
  if (!G.usedPairs) G.usedPairs = new Set();
  const last = G.q;
  let k = G.deck.findIndex(i => !G.usedPairs.has(pairOf(D.Q[i])) && (!last || D.Q[i].t !== last.t));
  if (k < 0) k = G.deck.findIndex(i => !G.usedPairs.has(pairOf(D.Q[i])));
  if (k < 0) k = 0;
  const i = G.deck.splice(k, 1)[0];
  G.usedPairs.add(pairOf(D.Q[i]));
  used.push(i); store.set('usedQ', used);
  return D.Q[i];
}
function gapHTML(s, fill) { return esc(s).replace('____', `<span class="gap">${fill ? esc(fill) : '&nbsp;'}</span>`); }

function showQuestion() {
  const q = G.q = nextQ(), T = D.TYPES[q.t], t = cur();
  G.state = 'question'; G.revealed = false; G.suggest = null; G.qTime = S.qtimer;
  setTurnInfo(t.name + ' — answer!');
  highlightKW(q);
  let body = '';
  switch (q.t) {
    case 'compare': body = pics(q) + `<div class="adj">${esc(q.adj)}</div>`; break;
    case 'fill': body = pics(q) + `<div class="prompt" id="qp">${gapHTML(q.q)}<small>( ${esc(q.adj)} )</small></div>`; break;
    case 'fix': body = pics(q) + `<div class="prompt" id="qp">${esc(q.q)}</div>`; break;
    case 'tf': body = pics(q) + `<div class="prompt">${esc(q.q)}</div><div class="opts"><button class="opt" data-v="1">TRUE</button><button class="opt" data-v="0">FALSE</button></div>`; break;
    case 'choose': body = pics(q) + `<div class="prompt" id="qp">${gapHTML(q.q)}</div><div class="opts">${q.opts.map((o, i) => `<button class="opt" data-v="${i}">${esc(o)}</button>`).join('')}</div>`; break;
    case 'scramble': {
      const words = q.ans.replace(/\.$/, '').split(' ');
      let mixed; do { mixed = shuffle(words.map((w, i) => ({ w, i }))); } while (mixed.map(m => m.w).join(' ') === words.join(' '));
      body = pics(q) + `<div class="built" id="built"></div><div class="tiles" id="tiles">${mixed.map((m, k) => `<button class="tile" data-k="${k}">${esc(m.w)}</button>`).join('')}</div>`;
      break;
    }
    case 'which': body = pics(q) + `<div class="prompt">${esc(q.q)}</div>`; break;
    case 'riddle': body = `<div class="pics">${pic(q.a, 'single blur')}</div><ul class="clues">${q.clues.map(c => `<li>${esc(c)}</li>`).join('')}</ul><div class="prompt" style="font-size:46px">Who am I?</div>`; break;
    case 'speak': body = pics(q) + `<div class="prompt" style="font-size:44px">Compare them! Use one word:</div><div class="chips">${q.words.map(w => `<span class="adj">${esc(w)}</span>`).join('')}</div>`; break;
    case 'act': body = pics(q) + `<div class="prompt" style="font-size:46px">${esc(q.q)}</div>`; break;
  }
  const timer = S.qtimer ? `<div class="qtimer" id="qtimer"><svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="31" stroke="rgba(255,255,255,.35)"/><circle id="qring" cx="37" cy="37" r="31" stroke="#fff" stroke-dasharray="194.8" stroke-dashoffset="0" stroke-linecap="round"/></svg><b class="out" id="qsec">${S.qtimer}</b></div>` : '';
  setOverlay(`<div class="qcard" style="--qc:${T.color}">
    <div class="qhead"><span class="qtype">${T.label}</span><span class="qwho"><i style="background-image:url(${t.ballURL})"></i>${esc(t.name)}</span>${timer}</div>
    <div class="qbody">${body}<div class="hint">${T.hint}</div></div>
    <div class="qfoot" id="qfoot"><div class="qbtns"><button class="btn yellow mid" id="revealBtn">Show answer</button></div></div>
  </div>`);
  A.chime();
  $('#revealBtn').addEventListener('click', () => reveal());
  overlay.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => choose(b)));
  if (q.t === 'scramble') setupScramble(q);
}
function choose(btn) {
  if (G.revealed) return;
  const q = G.q, v = +btn.dataset.v;
  const right = q.t === 'tf' ? (v === 1) === q.tf : v === q.ans;
  A.play(right ? 'confirm' : 'error');
  reveal(right, btn);
}
function setupScramble(q) {
  const words = q.ans.replace(/\.$/, '').split(' '), built = [];
  const bEl = $('#built');
  const redraw = () => { bEl.innerHTML = built.map((b, i) => `<button class="tile" data-b="${i}">${esc(b.w)}</button>`).join(''); bEl.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => { if (G.revealed) return; const it = built.splice(+t.dataset.b, 1)[0]; it.el.classList.remove('used'); A.play('click'); redraw(); })); };
  $$('#tiles .tile').forEach(t => t.addEventListener('click', () => {
    if (G.revealed || t.classList.contains('used')) return;
    t.classList.add('used'); built.push({ w: t.textContent, el: t }); A.play('select'); redraw();
    if (built.length === words.length) {
      const right = built.map(b => b.w).join(' ') === words.join(' ');
      bEl.classList.add(right ? 'right' : 'wrong'); A.play(right ? 'confirm' : 'error');
      later(500, () => reveal(right));
    }
  }));
}
function reveal(auto, chosenBtn) {
  if (G.state !== 'question' || G.revealed) return;
  G.revealed = true; const q = G.q;
  A.play('open');
  let ans = '';
  switch (q.t) {
    case 'fill': $('#qp').innerHTML = gapHTML(q.q, q.ans); ans = q.q.replace('____', q.ans); break;
    case 'fix': $('#qp').innerHTML = esc(q.q).replace(esc(q.wrong), `<span class="bad">${esc(q.wrong)}</span> <span class="fixed">${esc(q.ans)}</span>`); ans = q.q.replace(q.wrong, q.ans); break;
    case 'tf': overlay.querySelectorAll('.opt').forEach(b => { const isRight = (+b.dataset.v === 1) === q.tf; b.classList.add(isRight ? 'right' : (b === chosenBtn ? 'wrong' : 'dim')); }); ans = (q.tf ? 'TRUE! ' : 'FALSE! ') + q.ans; break;
    case 'choose': overlay.querySelectorAll('.opt').forEach(b => { const isRight = +b.dataset.v === q.ans; b.classList.add(isRight ? 'right' : (b === chosenBtn ? 'wrong' : 'dim')); }); $('#qp').innerHTML = gapHTML(q.q, q.opts[q.ans]); ans = q.q.replace('____', q.opts[q.ans]); break;
    case 'riddle': { const p = overlay.querySelector('.pic'); p.classList.remove('blur'); ans = "I'm " + q.ans + '!'; break; }
    default: ans = q.ans;
  }
  const foot = $('#qfoot');
  foot.innerHTML = `<div class="answer ${auto === true ? 'ans-good' : ''}">${esc(ans)}</div>
    <div class="qbtns"><button class="btn red" id="oopsBtn"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>Oops</button><button class="btn green" id="okBtn"><svg class="tick" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>Okay</button></div>`;
  $('#oopsBtn').addEventListener('click', () => verdict(false));
  $('#okBtn').addEventListener('click', () => verdict(true));
  if (auto === true || auto === false) {
    G.suggest = auto;
    (auto ? $('#okBtn') : $('#oopsBtn')).classList.add('pick');
    G.autoT = later(2600, () => verdict(auto));
  }
}
function verdict(ok) {
  if (G.state !== 'question' || !G.revealed) return;
  if (G.autoT) { tasks = tasks.filter(t => t !== G.autoT); G.autoT = null; }
  G.state = 'verdict';
  if (ok) {
    A.play('v_correct'); A.play('j_NES12', { delay: .2 });
    const r = $('#boardWrap').getBoundingClientRect(), sr = stage.getBoundingClientRect();
    FX.burst(90, (r.left - sr.left + r.width / 2) / stageScale, 520);
    const t = cur(), usePower = t.power && (S.powerups || S.extra);
    banner('CORRECT!', usePower ? 'Time for your power-up!' : 'Now drop your ball!');
    later(2700, () => { if (usePower) { t.power = false; updateScores(); powerCard(t); } else startAim(false); });
  } else {
    A.play('v_wrong'); A.play('j_PIZZA01', { delay: .2 });
    if (S.consol) { banner('OOPS!', 'Mini drop: pegs only'); later(2700, () => startAim(true)); }
    else { banner('OOPS!', 'Better luck next time!'); later(3000, () => { setOverlay(''); nextTurn(); }); }
  }
}

/* ---------- aiming / dropping ---------- */
function startAim(mini, boost) {
  setOverlay(''); G.mini = mini; G.state = 'aim'; G.boost = boost || null;
  if (!boost) { Board.st.shuffleT = 0; Board.shuffleSound(); }
  setTurnInfo(cur().name + (boost ? ': power drop!' : ': pick a zone!'));
}
function showResult(d) {
  const t = d.team;
  const pegPart = S.low ? 0 : d.pegPts;
  const bucketVals = d.mini ? [] : d.landed.map(b => b.val);
  const bucketSum = bucketVals.reduce((a, b) => a + b, 0) * (d.x2 ? 2 : 1);
  const total = pegPart + bucketSum;
  const parts = [];
  if (!S.low) parts.push(`Pegs ${pegPart}`);
  if (!d.mini) parts.push(`Bucket${bucketVals.length > 1 ? 's' : ''} ${bucketVals.join(' + ')}${d.x2 ? ' ×2' : ''}`);
  setOverlay(`<div class="result"><div class="who" style="color:${t.color}">${esc(t.name)}</div><div class="tot" id="totN">+0</div><div class="sum">${parts.join('  +  ')}</div></div>`);
  let n = 0; const el = $('#totN'), stepN = Math.max(1, Math.ceil(total / 24));
  const tick = () => { n = Math.min(total, n + stepN); el.textContent = '+' + n; if (n < total) { A.play('chip' + (1 + n % 4), { gain: .5 }); later(40, tick); } else { A.play('stack'); } };
  tick();
  later(1500, () => {
    t.score += total; updateScores(teams.indexOf(t));
    if (checkWin()) return;
    if (total >= (S.low ? 5 : 50)) { A.fanfare(); FX.burst(60, 960, 300); }
    const earned = d.stars > 0 && !t.power;
    if (earned) {
      t.power = true;
      banner('POWER-UP WON!', 'Use it on your next turn!');
      A.play('j_PIZZA04'); A.play('powerup', { delay: .3 });
    }
    updateScores();
    later(earned ? 2900 : 1300, () => { setOverlay(''); nextTurn(); });
  });
}

/* ---------- power cards ---------- */
function powerCard(t) {
  G.state = 'power';
  const leaderScore = Math.max(...teams.map(o => o.score)), isLeader = t.score === leaderScore;
  // only offer cards that actually change something right now
  const a = AMT(), others = teams.filter(o => o !== t), scores = teams.map(o => o.score);
  const gap = leaderScore - t.score, spread = Math.max(...scores) - Math.min(...scores);
  const othersPts = others.reduce((sum, o) => sum + Math.min(o.score, a.nuke), 0);
  const useful = {
    double: t.score >= a.bonus / 2,
    swapTop: gap >= a.bonus / 2, copycat: gap >= a.bonus / 2,
    robin: gap >= a.bonus / 2 && leaderScore >= a.robin / 2,
    hole: leaderScore >= a.bonus / 2,
    reverse: spread >= a.bonus, shuffle: spread >= a.bonus,
    nuke: othersPts >= a.nuke,
    steal: others.some(o => o.score >= a.steal / 2),
    bomb: t.score > 0
  };
  const pool = Object.keys(POWER).filter(k => {
    const p = POWER[k];
    if (p.boost ? !S.powerups : !S.extra) return false;
    if (p.notLeader && isLeader) return false;
    if (k in useful && !useful[k]) return false;
    return true;
  });
  const n = pick([3, 4, 4, 5]), hand = [];
  while (hand.length < n && hand.length < pool.length) {
    const rest = pool.filter(k => !hand.includes(k)), tot = rest.reduce((a, k) => a + POWER[k].w, 0);
    let r = Math.random() * tot; hand.push(rest.find(k => (r -= POWER[k].w) < 0) || rest[0]);
  }
  setOverlay(`<div class="pc"><h2>PICK A POWER CARD!</h2><p>${esc(t.name)}, choose one card. Good luck!</p>
    <div class="cards c${hand.length}">${hand.map((h, i) => `<div class="card" data-i="${i}"><div class="f"><span>?</span></div><div class="b"><div class="ic">${POWER[h].ic}</div><h4>${POWER[h].name}</h4><p>${esc(powerText(h, 'short'))}</p></div></div>`).join('')}</div>
    <div id="pcAfter" style="min-height:120px;display:flex;flex-direction:column;align-items:center;gap:16px"></div></div>`);
  A.play('shuffle'); A.play('vo_pick', { delay: .2 });
  let chosen = false;
  overlay.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => {
    if (chosen) return; chosen = true;
    const type = hand[+c.dataset.i];
    A.rollStart(); A.play('select');
    c.classList.add('chosen');
    later(1200, () => { A.rollStop(true); c.classList.add('flip'); A.whoosh(); A.play('vo_' + type); });
    later(2300, () => overlay.querySelectorAll('.card').forEach(o => { if (o !== c) o.classList.add('flip', 'dim'); }));
    later(2500, () => applyCard(t, type));
  }));
}
function shakeStage() { const sb = $('#boardWrap'); sb.classList.remove('quake'); void sb.offsetWidth; sb.classList.add('quake'); }
function applyCard(t, type) {
  const a = AMT(), after = $('#pcAfter'), others = teams.filter(o => o !== t);
  const leader = () => teams.reduce((m, o) => o.score > m.score ? o : m, teams[0]);
  const finish = () => { if (G.state !== 'power') return; tasks = tasks.filter(x => x !== G.pcT); setOverlay(''); if (!checkWin()) startAim(false); };
  const done = (msg, bump) => {
    updateScores(bump);
    after.innerHTML = `<p style="margin:0;font-size:38px">${esc(msg)}</p><button class="btn green mid" id="pcGo">Drop your ball</button>`;
    $('#pcGo').addEventListener('click', finish);
    G.pcT = later(6000, finish);
  };
  const chooseTeam = (label, fn) => {
    after.innerHTML = `<p style="margin:0;font-size:36px">${esc(label)}</p><div class="targets">${others.map(o => `<button class="btn" style="background:${o.color}" data-i="${teams.indexOf(o)}">${esc(o.name)} · ${o.score}</button>`).join('')}</div>`;
    after.querySelectorAll('.targets .btn').forEach(b => b.addEventListener('click', () => { A.play('click'); fn(teams[+b.dataset.i]); }));
  };
  const big = () => { A.fanfare(); A.play('j_STEEL02'); FX.burst(110, 960, 420, 1.2); };
  const boom = () => { A.play('boom'); A.play('spike', { delay: .1 }); shakeStage(); };
  if (POWER[type].boost) {
    after.innerHTML = `<p style="margin:0;font-size:40px">Your ball gets ${esc(POWER[type].name)} Drop it now!</p>`;
    A.play('powerup');
    later(2600, () => startAim(false, type));
    return;
  }
  const L = leader();
  switch (type) {
    case 'jackpot': case 'bonus': t.score += a[type]; big(); return done(`+${a[type]} points for ${t.name}!`, teams.indexOf(t));
    case 'double': { const g = t.score; t.score *= 2; big(); return done(`${t.name} doubled to ${t.score}! (+${g})`, teams.indexOf(t)); }
    case 'swapTop': { const n = L.name; [L.score, t.score] = [t.score, L.score]; big(); A.play('shuffle'); return done(`${t.name} swapped scores with ${n}!`, 'all'); }
    case 'copycat': { t.score = L.score; big(); return done(`${t.name} copied ${L.name}: now ${t.score} points!`, teams.indexOf(t)); }
    case 'robin': { const n = Math.min(L.score, a.robin); L.score -= n; t.score += n; A.play('zap'); big(); return done(`${t.name} took ${n} points from ${L.name}!`, 'all'); }
    case 'hole': { const n = Math.floor(L.score / 2); L.score -= n; boom(); A.play('slime'); return done(`${L.name} fell into a black hole and lost ${n}!`, teams.indexOf(L)); }
    case 'reverse': { const sorted = teams.slice().sort((x, y) => y.score - x.score), sc = sorted.map(x => x.score).reverse(); sorted.forEach((x, i) => x.score = sc[i]); A.whoosh(false); big(); return done('Everything flipped! Last place is now first!', 'all'); }
    case 'shuffle': { const sc = shuffle(teams.map(x => x.score)); teams.forEach((x, i) => x.score = sc[i]); A.play('shuffle'); A.play('shake'); shakeStage(); return done('Score storm! All scores are mixed up!', 'all'); }
    case 'nuke': { others.forEach(o => o.score = Math.max(0, o.score - a.nuke)); boom(); FX.burst(120, 960, 500, 1.4); return done(`MEGA BOMB! Every other team loses ${a.nuke}!`, 'all'); }
    case 'bomb': { const n = Math.min(t.score, a.bomb); t.score -= n; boom(); A.play('j_SAX01', { delay: .3 }); return done(`Boom! ${t.name} loses ${n} points.`, teams.indexOf(t)); }
    case 'steal': return chooseTeam(`Steal ${a.steal} points from…`, o => { const n = Math.min(o.score, a.steal); o.score -= n; t.score += n; A.play('zap'); done(`${t.name} stole ${n} points from ${o.name}!`, 'all'); });
    case 'give': return chooseTeam(`Give ${a.give} points to…`, o => { o.score += a.give; A.play('j_NES12'); done(`So kind! ${o.name} gets ${a.give} points.`, teams.indexOf(o)); });
  }
}
function checkWin() {
  const best = teams.slice().sort((x, y) => y.score - x.score)[0];
  if (!G.active || best.score < S.target) return false;
  G.state = 'won'; clearTasks();
  banner(best.name.toUpperCase() + ' WIN!', 'Reached ' + S.target + ' points!');
  A.play('vo_win'); A.fanfare(); FX.burst(150, 960, 500, 1.3);
  later(3200, endGame);
  return true;
}

/* ---------- turn order & ending ---------- */
function nextTurn() {
  if (!G.active) return;
  G.turn++;
  if (G.turn >= teams.length) {
    G.turn = 0; G.round++;
  }
  beginTurn();
}
function endGame() {
  G.active = false; G.state = 'winner'; clearTasks(); Board.removeBalls(); A.rollStop(); setOverlay('');
  const sorted = teams.map((t, i) => ({ t, i })).sort((a, b) => b.t.score - a.t.score);
  const top = sorted.slice(0, 3);
  $('#podium').innerHTML = top.map((s, k) => `<div class="pod p${k + 1}"><div class="ball" style="background-image:url(${s.t.ballURL})"></div><div class="nm">${esc(s.t.name)}</div><div class="block"><b>${k + 1}</b><span>${s.t.score}</span></div></div>`).join('');
  $('#winSub').textContent = sorted[0].t.score >= S.target ? `${sorted[0].t.name} reached ${S.target} points!` : 'Final scores';
  $('#restList').innerHTML = sorted.slice(3).map((s, k) => `<div>${k + 4}. ${esc(s.t.name)} · ${s.t.score}</div>`).join('');
  showScreen('winner');
  A.musicPlay(D.WIN_MUSIC);
  const tie = sorted[1] && sorted[0].t.score === sorted[1].t.score;
  later(1300, () => { A.play(tie ? 'v_its_a_tie' : 'v_congratulations'); A.play('j_STEEL02'); A.fanfare(); FX.rain(7000); FX.burst(160, 960, 500, 1.3); });
}

/* ================= SCREENS ================= */
function showScreen(id) {
  $$('.screen').forEach(s => s.classList.toggle('show', s.id === id));
}
function openModal(id) {
  A.init(); A.play('open');
  $$('.screen.modal').forEach(s => s.classList.remove('show'));
  $('#' + id).classList.add('show');
  G.paused = G.active;
  if (id === 'options') renderOptions();
  if (id === 'wordbank') renderWordBank();
  if (id === 'credits') renderCredits();
}
function closeModals() {
  A.play('click');
  $$('.screen.modal').forEach(s => s.classList.remove('show'));
  G.paused = false;
}
$$('[data-open]').forEach(b => b.addEventListener('click', () => openModal(b.dataset.open)));
$$('[data-close]').forEach(b => b.addEventListener('click', closeModals));
$('#menuBtn').addEventListener('click', () => openModal('menu'));
$('#gearBtn').addEventListener('click', () => openModal('options'));
$('#skipBtn').addEventListener('click', () => {
  closeModals(); if (!G.active) return;
  clearTasks(); Board.removeBalls(); A.rollStop(); A.musicDuck(1); setOverlay(''); if (G.state !== 'won') nextTurn();
});
$('#endBtn').addEventListener('click', () => { closeModals(); if (G.active) endGame(); });
$('#restartBtn').addEventListener('click', goHome);
$('#homeBtn').addEventListener('click', goHome);
$('#againBtn').addEventListener('click', () => { A.play('click'); startGame(); });
function goHome() {
  closeModals(); G.active = false; G.state = 'title'; clearTasks(); Board.removeBalls(); A.rollStop(); A.musicDuck(1); setOverlay('');
  A.musicPlay(musicFile()); renderTeamSetup(); showScreen('title'); updateScores();
}

/* ---------- options ---------- */
function renderOptions() {
  const half = Math.ceil(OPTS.length / 2);
  const col = list => list.map(o => `<div class="orow"><div class="ol">${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div><button class="ov" data-k="${o.k}">${esc(fmtVal(o, S[o.k]))}</button></div>`).join('');
  $('#optGrid').innerHTML = `<div>${col(OPTS.slice(0, half))}</div><div>${col(OPTS.slice(half))}</div>`;
  $$('#optGrid .ov').forEach(b => b.addEventListener('click', () => {
    const o = OPTS.find(x => x.k === b.dataset.k), i = o.vals.indexOf(S[o.k]);
    S[o.k] = o.vals[(i + 1) % o.vals.length];
    b.textContent = fmtVal(o, S[o.k]); A.play('select');
    applySetting(o.k); store.set('settings', S);
  }));
}
function applySetting(k) {
  if (k === 'musicVol') A.musicLevel(S.musicVol);
  if (k === 'sfxVol') A.setLevel(S.sfxVol);
  if (k === 'voice') A.setVoice(S.voice);
  if (k === 'music' && G.state !== 'winner') A.musicPlay(musicFile());
  if (k === 'teacher') document.body.classList.toggle('teacher', S.teacher);
  if (k === 'fullscreen') { try { if (S.fullscreen) document.documentElement.requestFullscreen(); else if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} }
  if (k === 'powerups' || k === 'extra') updateScores();
  if (k === 'target') { renderRace(); if (G.active && G.state !== 'drop') checkWin(); }
}
document.addEventListener('fullscreenchange', () => { S.fullscreen = !!document.fullscreenElement; });

/* ---------- word bank ---------- */
function renderWordBank() {
  $('#wbLegend').innerHTML = Object.entries(D.RULES).filter(([k]) => D.WORDS.some(w => w.rule === k)).map(([, r]) => `<span style="background:${r.color}">${esc(r.label)}</span>`).join('');
  $('#wbGrid').innerHTML = D.WORDS.map(w => { const c = D.RULES[w.rule].color; return `
    <div class="wcard" style="--c:${c}"><div>
      <div class="wf"><img src="${D.IMG[w.a]}" alt="" loading="lazy" onerror="this.outerHTML='<div class=emo>${D.EMOJI[w.a]}</div>'"><b>${esc(w.base)}</b></div>
      <div class="wbk"><b>${esc(w.comp)}</b><p>${esc(w.ex)}</p></div>
    </div></div>`; }).join('');
  $$('.wcard').forEach(c => c.addEventListener('click', () => { c.classList.toggle('flip'); A.play('pluck'); }));
}
$('#flipAll').addEventListener('click', () => { const cards = $$('.wcard'); const any = cards.some(c => !c.classList.contains('flip')); cards.forEach((c, i) => setTimeout(() => c.classList.toggle('flip', any), i * 25)); A.play('shuffle'); });

/* ---------- credits ---------- */
function renderCredits() {
  const files = Object.entries(D.IMG).map(([k, u]) => {
    const m = u.match(/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/);
    const f = m ? m[1] : ''; return `<a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${esc(D.nameOf(k))}</a>`;
  }).join(', ');
  $('#creditText').innerHTML = `
    <h4>Animal photos</h4><p>Wikimedia Commons, free licences (CC BY / CC BY-SA / public domain). Click a name to see the photographer and licence: ${files}.</p>
    <h4>Music (CC0, OpenGameArt)</h4><p>${D.MUSIC.map(m => `<a href="${m.page}" target="_blank" rel="noopener">${esc(m.name)}</a>`).join(', ')} ("Back In The 80s" by HoliznaCC0), <a href="https://opengameart.org/content/joyful-jungle" target="_blank" rel="noopener">Joyful Jungle (climax)</a>.</p>
    <h4>Sound effects & voice</h4><p>Kenney (CC0): Interface Sounds, Casino Audio, Sci-fi Sounds, Music Jingles, Voiceover Pack. <a href="https://kenney.nl" target="_blank" rel="noopener">kenney.nl</a>. Announcer lines: "Michelle" voice made with <a href="https://ttsfree.com" target="_blank" rel="noopener">TTSFree</a>.</p>
    <h4>Physics</h4><p><a href="https://brm.io/matter-js/" target="_blank" rel="noopener">Matter.js</a> (MIT licence).</p>
    <h4>Game idea</h4><p>Inspired by the Plink-oh! game mode on Baamboozle. Made for an A2 6th-grade comparatives lesson.</p>`;
}

/* ---------- title screen ---------- */
function renderTeamSetup() {
  $('#teamSetup').innerHTML = teams.map((t, i) => `<div class="tset" style="--tc:${t.color};animation-delay:${i * .08}s"><div class="ball" style="background-image:url(${t.ballURL})"></div><input value="${esc(t.name)}" maxlength="12" data-i="${i}" aria-label="Team ${i + 1} name"><small>Team ${i + 1}</small></div>`).join('');
  $$('#teamSetup input').forEach(inp => inp.addEventListener('input', () => { teams[+inp.dataset.i].name = inp.value.trim() || teams[+inp.dataset.i].mascot; store.set('names', teams.map(t => t.name)); renderScores(); }));
}
function renderOrbit() {
  const spots = [[110, 130], [330, 90], [1600, 90], [1810, 260], [90, 470], [1840, 540], [150, 800], [400, 970], [1530, 960], [1790, 820], [300, 330], [1620, 360]];
  const keys = shuffle(Object.keys(D.IMG)).slice(0, spots.length);
  $('#orbit').innerHTML = spots.map(([x, y], i) => `<div class="bub" style="left:${x - 75}px;top:${y - 75}px;animation-delay:${-i * .7}s;width:${i % 3 ? 140 : 170}px;height:${i % 3 ? 140 : 170}px"><img src="${D.IMG[keys[i]]}" alt="" onerror="this.outerHTML='<div class=emo>${D.EMOJI[keys[i]]}</div>'"></div>`).join('');
}
$('#startBtn').addEventListener('click', () => { A.play('click'); startGame(); });
// start title music on the first touch anywhere
window.addEventListener('pointerdown', function first() {
  window.removeEventListener('pointerdown', first);
  A.init(); A.setLevel(S.sfxVol); A.setVoice(S.voice); A.musicLevel(S.musicVol);
  if (!G.active) A.musicPlay(musicFile());
}, { once: false });

/* ---------- photo preloading ---------- */
(function preload() {
  const urls = Object.values(D.IMG); let ok = 0, bad = 0;
  const info = $('#loadInfo');
  const upd = () => { info.textContent = bad === urls.length ? 'No internet? The game will use animal icons instead of photos.' : (ok + bad < urls.length ? `Loading animal photos… ${ok}/${urls.length}` : `${ok} animal photos ready!`); };
  urls.forEach(u => { const im = new Image(); im.onload = () => { ok++; upd(); }; im.onerror = () => { bad++; upd(); }; im.src = u; });
  upd();
})();

/* ---------- keyboard ---------- */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  const anyModal = $$('.screen.modal.show').length > 0;
  if (e.key === 'Escape') { if (anyModal) closeModals(); else if (G.active) openModal('menu'); return; }
  if (e.key === 'f' || e.key === 'F') { S.fullscreen = !document.fullscreenElement; applySetting('fullscreen'); return; }
  if (e.key === 'm' || e.key === 'M') { S.musicVol = S.musicVol ? 0 : 2; applySetting('musicVol'); store.set('settings', S); return; }
  if (anyModal || G.paused) return;
  if (G.state === 'intro' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); overlay.querySelector('.intro') && overlay.querySelector('.intro').click(); }
  else if (G.state === 'question') {
    if (e.key === ' ') { e.preventDefault(); reveal(); }
    else if (e.key === 'Enter' && G.revealed) verdict(true);
    else if ((e.key === 'Backspace' || e.key === 'n' || e.key === 'N') && G.revealed) { e.preventDefault(); verdict(false); }
  } else if (G.state === 'aim') {
    if (/^[0-9]$/.test(e.key)) { const z = e.key === '0' ? 9 : +e.key - 1; if (z < Board.st.zones) Game.dropAt(z); }
    else if (e.key === ' ') { e.preventDefault(); Game.dropAt(Board.st.hover >= 0 ? Board.st.hover : Math.floor(Math.random() * Board.st.zones)); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { Board.st.hover = clamp((Board.st.hover < 0 ? Math.floor(Board.st.zones / 2) : Board.st.hover) + (e.key === 'ArrowLeft' ? -1 : 1), 0, Board.st.zones - 1); A.play('tick', { gain: .5 }); }
  } else if (G.state === 'power' && e.key === 'Enter') { const b = $('#pcGo'); b && b.click(); }
});

/* ================= MAIN LOOP ================= */
let last = performance.now(), acc = 0, lastSec = -1;
function loop(now) {
  try { tickAll(now); } catch (err) { console.error(err); }
  requestAnimationFrame(loop);
}
function tickAll(now) {
  const dt = Math.min(100, now - last); last = now;
  if (!G.paused) {
    // tasks
    const due = []; tasks.forEach(t => { t.t -= dt; if (t.t <= 0) due.push(t); });
    tasks = tasks.filter(t => t.t > 0); due.forEach(t => t.fn());
    // physics (fixed 60 Hz)
    acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 4) { Board.step(1000 / 60); acc -= 1000 / 60; n++; } if (n === 4) acc = 0;
    // game clock
    if (G.active && G.state !== 'winner') G.clock += dt / 1000;
    // question timer
    if (G.state === 'question' && !G.revealed && S.qtimer && G.qTime > 0) {
      G.qTime = Math.max(0, G.qTime - dt / 1000);
      const s = Math.ceil(G.qTime), ring = $('#qring');
      if (ring) { ring.style.strokeDashoffset = 194.8 * (1 - G.qTime / S.qtimer); ring.style.stroke = G.qTime < 5 ? '#FF4D4D' : '#fff'; $('#qsec').textContent = s; }
      if (s !== lastSec) { lastSec = s; if (s <= 3 && s > 0) A.play('v_' + s); else if (s <= 6 && s > 0) A.play('tick'); }
      if (G.qTime === 0) { A.play('error'); reveal(); }
    }
  }
  // clock display
  if (G.active) {
    const sec = Math.floor(G.clock), c = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    const el = $('#clock'); if (el.textContent !== c) el.textContent = c;
  }
  Board.draw(now);
  FX.step();
}

/* ================= BOOT ================= */
function boot() {
  document.body.classList.toggle('teacher', S.teacher);
  A.setLevel(S.sfxVol); A.setVoice(S.voice); A.musicLevel(S.musicVol);
  renderScores(); renderRace(); renderTeamSetup(); renderOrbit();
  $('#clock').textContent = '0:00';
  fit(); window.addEventListener('resize', fit);
  Board.reset(LEVELS[0]);
  $('#gateBtn').addEventListener('click', () => {
    A.init(); A.setLevel(S.sfxVol); A.setVoice(S.voice); A.musicLevel(S.musicVol);
    A.musicPlay(musicFile()); A.chime();
    $('#gate').classList.remove('show');
  });
  requestAnimationFrame(loop);
}
window.PLINK_DEBUG = { teams, G, Board };
const fontsReady = document.fonts ? Promise.race([
  Promise.all(["48px 'Lilita One'", "700 20px 'Fredoka'", "40px 'Bree Serif'"].map(f => document.fonts.load(f).catch(() => {}))),
  new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();
fontsReady.then(boot);
})();
