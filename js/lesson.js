/* =========================================================
   Lesson flow: 1 Warm-up  ->  2 Key Words Race  ->  3 Plink-oh!
   ========================================================= */
(() => {
'use strict';
const D = window.PLINK_DATA, A = window.SFX;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const teams = () => (window.PLINK_DEBUG && window.PLINK_DEBUG.teams) || [];
const photo = (k, cls = '') => `<div class="lp ${cls}"><img src="${D.IMG[k]}" alt="${esc(D.nameOf(k))}" style="object-position:${D.posOf(k)}" onerror="this.parentNode.classList.add('noimg')"><div class="emo">${D.EMOJI[k] || '🐾'}</div></div>`;
const art = k => (/^[aeiou]/i.test(D.nameOf(k)) ? 'An ' : 'A ') + D.nameOf(k);

/* ---------------- step bar ---------------- */
const STEPS = [['warmup', 'Warm-up'], ['race', 'Key Words'], ['title', 'Plink-oh!']];
function stepBar(cur) {
  return `<nav class="stepbar">${STEPS.map(([id, label], i) =>
    `<button class="${id === cur ? 'on' : ''}" data-step="${id}"><i>${i + 1}</i>${label}</button>`).join('<span class="sep"></span>')}</nav>`;
}
function goStep(id) {
  A.init(); A.play('click');
  $$('.screen').forEach(s => s.classList.toggle('show', s.id === id));
  A.musicDuck(id === 'warmup' ? 0.35 : id === 'race' ? 0.6 : 1);
  if (id === 'race' && !R.started) renderRace();
  if (id === 'warmup') renderWarm();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(b.dataset.step); });

/* =========================================================
   1. WARM-UP: look at two animals and compare them
   ========================================================= */
const PAIRS = [
  { a: 'elephant', b: 'mouse', adj: 'big', comp: 'bigger' },
  { a: 'cheetah', b: 'tortoise', adj: 'fast', comp: 'faster' },
  { a: 'giraffe', b: 'horse', adj: 'tall', comp: 'taller' },
  { a: 'hippo', b: 'rabbit', adj: 'heavy', comp: 'heavier' },
  { a: 'lion', b: 'cat', adj: 'strong', comp: 'stronger' },
  { a: 'snake', b: 'frog', adj: 'long', comp: 'longer' },
  { a: 'shark', b: 'goldfish', adj: 'dangerous', comp: 'more dangerous' },
  { a: 'peacock', b: 'chicken', adj: 'colorful', comp: 'more colorful' }
];
const W = { i: 0, shown: false };
const warm = document.createElement('section');
warm.id = 'warmup'; warm.className = 'screen lesson';
$('#stage').insertBefore(warm, $('#options'));

function renderWarm() {
  const p = PAIRS[W.i];
  warm.innerHTML = `${stepBar('warmup')}
    <div class="wu">
      <h2 class="lh">Look and compare!</h2>
      <p class="lsub">Look at the two animals. What is different?</p>
      <div class="vsrow">
        <figure class="vcard l">${photo(p.a)}<figcaption>${esc(D.nameOf(p.a))}</figcaption></figure>
        <div class="vs">VS</div>
        <figure class="vcard r">${photo(p.b)}<figcaption>${esc(D.nameOf(p.b))}</figcaption></figure>
      </div>
      <div class="askrow">
        <div class="ask">Which one is <b>${esc(p.adj)}</b>?</div>
      </div>
      <div class="model ${W.shown ? 'show' : ''}">${esc(art(p.a))} is <b>${esc(p.comp)}</b> than ${esc(art(p.b).toLowerCase())}.</div>
      <div class="wnav">
        <button class="btn yellow sq" id="wPrev" aria-label="Previous" ${W.i === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button>
        <button class="btn green" id="wShow">${W.shown ? 'Hide the sentence' : 'Show the sentence'}</button>
        <span class="wcount">${W.i + 1} / ${PAIRS.length}</span>
        <button class="btn yellow sq" id="wNext" aria-label="Next" ${W.i === PAIRS.length - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>
      </div>
      <p class="hintline">Teacher: ask first, let them guess, then show the sentence. Keys: ← → and Space.</p>
    </div>`;
  $('#wPrev').onclick = () => warmGo(-1);
  $('#wNext').onclick = () => warmGo(1);
  $('#wShow').onclick = warmToggle;
}
function warmGo(d) {
  const n = W.i + d; if (n < 0 || n >= PAIRS.length) return;
  W.i = n; W.shown = false; A.play('pluck'); A.whoosh(d > 0); renderWarm();
}
function warmToggle() { W.shown = !W.shown; A.play(W.shown ? 'confirm_up' : 'click'); if (W.shown) A.chime(); renderWarm(); }

/* =========================================================
   2. KEY WORDS: everyone writes, 3-2-1 show, say it together
   ========================================================= */
const SKIP = new Set(['sloth', 'koala', 'flamingo', 'chameleon', 'polarbear', 'camel']);
const R = { started: false, phase: 'rules', n: 8, secs: 15, deck: [], i: 0, t: 0, timer: null, step: 'write', lastSec: -1 };
const race = document.createElement('section');
race.id = 'race'; race.className = 'screen lesson';
$('#stage').insertBefore(race, $('#options'));

function buildDeck(n) {
  const words = D.WORDS.filter(w => !SKIP.has(w.a));
  const by = {}; words.forEach(w => (by[w.rule] = by[w.rule] || []).push(w));
  Object.values(by).forEach(shuffle);
  const order = ['er', 'r', 'double', 'ier', 'more', 'irregular'], out = [];
  while (out.length < n) { let added = false; for (const r of order) { const w = by[r] && by[r].pop(); if (w && out.length < n) { out.push(w); added = true; } } if (!added) break; }
  return shuffle(out);
}
const gapped = w => esc(w.ex).replace(esc(w.comp), '<u>______</u>');

function renderRace() {
  R.started = true;
  if (R.phase === 'rules') renderRules();
  else if (R.phase === 'card') renderCard();
  else renderEnd();
}
function renderRules() {
  race.innerHTML = `${stepBar('race')}
    <div class="rr">
      <h2 class="lh">Key Words</h2>
      <div class="howbox big">
        <h3>How to play</h3>
        <table class="howt">
          <tr><td class="ic">👀</td><td>Look at the two animals and the word: <span class="ex">tall</span></td></tr>
          <tr><td class="ic">✏️</td><td>Write the answer in your notebook: <span class="ex">taller</span></td></tr>
          <tr><td class="ic">⏱️</td><td>You have <b>${R.secs} seconds</b>. Do not show it yet!</td></tr>
          <tr><td class="ic">🙌</td><td><b>3, 2, 1, Show!</b> Everyone shows their notebook.</td></tr>
          <tr><td class="ic">🗣️</td><td>Check the answer and say it together!</td></tr>
        </table>
        <div class="rfoot">
          <button class="opt" id="rN">Cards: <b>${R.n}</b></button>
          <button class="opt" id="rS">Time: <b>${R.secs} sec</b></button>
          <button class="btn green big" id="rGo"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Let's start!</button>
        </div>
      </div>
    </div>`;
  $('#rN').onclick = () => { const v = [8, 10, 12, 6]; R.n = v[(v.indexOf(R.n) + 1) % v.length]; A.play('select'); renderRules(); };
  $('#rS').onclick = () => { const v = [15, 20, 30]; R.secs = v[(v.indexOf(R.secs) + 1) % v.length]; A.play('select'); renderRules(); };
  $('#rGo').onclick = startRace;
}
function startRace() {
  R.deck = buildDeck(R.n); R.i = 0; R.phase = 'card';
  A.play('v_ready'); A.whoosh(); newCard();
}
function newCard() {
  R.step = 'write'; R.t = R.secs; R.lastSec = -1;
  renderCard(); startTimer();
}
function startTimer() {
  clearInterval(R.timer);
  const t0 = performance.now(), start = R.t;
  R.timer = setInterval(() => {
    if ($$('.screen.modal.show').length) return;
    R.t = Math.max(0, start - (performance.now() - t0) / 1000);
    paintTimer();
    const s = Math.ceil(R.t);
    if (s !== R.lastSec) { R.lastSec = s; if (s <= 3 && s > 0) A.play('v_' + s); else if (s <= 6 && s > 0) A.play('tick'); }
    if (R.t === 0) { clearInterval(R.timer); showTime(); }
  }, 100);
}
function paintTimer() {
  const ring = $('#rring'), sec = $('#rsec'); if (!ring) return;
  ring.style.strokeDashoffset = 377 * (1 - R.t / R.secs);
  ring.style.stroke = R.t < 5 ? '#FF4D4D' : '#2EC27E';
  sec.textContent = Math.ceil(R.t);
}
function renderCard() {
  const w = R.deck[R.i], c = D.RULES[w.rule].color, st = R.step;
  const side = st === 'write'
    ? `<p class="rtip">Write it in your notebook!<br>Do not show it yet.</p>
       <button class="btn yellow" id="rAct">Stop the time</button>`
    : st === 'show'
    ? `<p class="rtip">Everyone, show your notebook!</p>
       <button class="btn green" id="rAct">Show the answer</button>`
    : `<p class="rtip">Say it together!<br><b>${esc(w.comp)}!</b></p>
       <button class="btn blue" id="rAct">${R.i === R.deck.length - 1 ? 'Finish' : 'Next card'}<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>`;
  race.innerHTML = `${stepBar('race')}
    <div class="rc">
      <div class="rtop"><span class="rnum">Card ${R.i + 1} / ${R.deck.length}</span></div>
      <div class="rmid">
        <div class="bigcard ${st === 'answer' ? 'flip' : ''}" style="--c:${c}" id="bigCard"><div>
          <div class="bf"><div class="bpics"><figure>${photo(w.a)}<figcaption>${esc(D.nameOf(w.a))}</figcaption></figure><span class="bvs">VS</span><figure>${photo(w.b)}<figcaption>${esc(D.nameOf(w.b))}</figcaption></figure></div><div class="bw"><p class="bq">${gapped(w)}</p><span class="bword">${esc(w.base)}</span></div></div>
          <div class="bb"><span class="rtag">${esc(D.RULES[w.rule].label)}</span><b>${esc(w.comp)}</b><p>${esc(w.ex)}</p></div>
        </div></div>
        <div class="rside">
          <div class="rtimer ${st !== 'write' ? 'done' : ''}"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" class="bgc"/><circle cx="70" cy="70" r="60" id="rring" class="fg"/></svg><span id="rsec">${Math.ceil(R.t)}</span></div>
          ${side}
        </div>
      </div>
      ${st === 'show' ? '<div class="showbig">SHOW!</div>' : ''}
    </div>`;
  paintTimer();
  $('#rAct').onclick = raceAct;
}
function showTime() { clearInterval(R.timer); R.t = 0; R.step = 'show'; A.play('open'); A.play('v_go'); renderCard(); }
function raceAct() {
  if (R.step === 'write') showTime();
  else if (R.step === 'show') { R.step = 'answer'; A.play('pluck'); A.chime(); renderCard(); }
  else nextCard();
}
function nextCard() {
  if (R.i < R.deck.length - 1) { R.i++; A.whoosh(); newCard(); }
  else { clearInterval(R.timer); R.phase = 'end'; renderEnd(); }
}
function renderEnd() {
  race.innerHTML = `${stepBar('race')}
    <div class="re">
      <h2 class="lh">Great job!</h2>
      <div class="donebox">
        <p>Now you know the key words.</p>
        <p class="big">Are you ready for <b>Plink-oh!</b>?</p>
      </div>
      <div class="title-btns">
        <button class="btn yellow" id="rAgain">Play again</button>
        <button class="btn green big" id="rPlink"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Go to Plink-oh!</button>
      </div>
    </div>`;
  A.fanfare(); A.play('v_congratulations', { delay: .6 });
  $('#rAgain').onclick = () => { R.phase = 'rules'; A.play('click'); renderRules(); };
  $('#rPlink').onclick = () => goStep('title');
}

/* ---------------- title screen gets the step bar too ---------------- */
$('#title').insertAdjacentHTML('afterbegin', stepBar('title'));

/* ---------------- after "Tap to start", open the warm-up ---------------- */
$('#gateBtn').addEventListener('click', () => setTimeout(() => goStep('warmup'), 0));

/* ---------------- keys ---------------- */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || $$('.screen.modal.show').length) return;
  if (warm.classList.contains('show')) {
    if (e.key === 'ArrowRight') warmGo(1);
    else if (e.key === 'ArrowLeft') warmGo(-1);
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); warmToggle(); }
  } else if (race.classList.contains('show') && R.phase === 'card') {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); raceAct(); }
  }
});
renderWarm();
})();
