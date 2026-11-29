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
const photo = (k, cls = '') => `<div class="lp ${cls}"><img src="${D.IMG[k]}" alt="${esc(D.nameOf(k))}" onerror="this.parentNode.classList.add('noimg')"><div class="emo">${D.EMOJI[k] || '🐾'}</div></div>`;
const art = k => (/^[aeiou]/i.test(D.nameOf(k)) ? 'An ' : 'A ') + D.nameOf(k);

/* ---------------- step bar ---------------- */
const STEPS = [['warmup', 'Warm-up'], ['race', 'Key Words Race'], ['title', 'Plink-oh!']];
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
   2. KEY WORDS RACE: 5 teams write the comparative
   ========================================================= */
const SKIP = new Set(['sloth', 'koala', 'flamingo', 'chameleon', 'polarbear', 'camel']);
const R = { started: false, phase: 'rules', n: 8, secs: 20, deck: [], i: 0, t: 0, timer: null, shown: false, marks: [], lastSec: -1 };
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
const PTS = 10;
const gapped = w => esc(w.ex).replace(esc(w.comp), '<u>______</u>');
function cardPoints(m) { const pts = Array(5).fill(0); m.forEach(ti => pts[ti] += PTS); return pts; }
function totals() { const tot = Array(5).fill(0); R.marks.forEach(m => cardPoints(m).forEach((p, i) => tot[i] += p)); return tot; }

function renderRace() {
  R.started = true;
  if (R.phase === 'rules') renderRules();
  else if (R.phase === 'card') renderCard();
  else renderEnd();
}
function renderRules() {
  race.innerHTML = `${stepBar('race')}
    <div class="rr">
      <h2 class="lh">Key Words Race</h2>
      <div class="howbox big">
        <h3>How to play</h3>
        <table class="howt">
          <tr><td class="ic">👥</td><td><b>5 teams.</b> <b>Everyone</b> writes on their own paper.</td></tr>
          <tr><td class="ic">🦒</td><td>Look at the two animals and the word: <span class="ex">tall</span></td></tr>
          <tr><td class="ic">✏️</td><td>A giraffe is <span class="ex">taller</span> than a horse. You have <b>${R.secs} seconds</b>.</td></tr>
          <tr><td class="ic">✋</td><td>Finished? <b>Raise your hand.</b> Stay in your seat!</td></tr>
          <tr><td class="ic">⭐</td><td>The <b>first correct hand</b> gets <b class="g">+${PTS}</b> for their team.</td></tr>
          <tr><td class="ic">🏆</td><td>The winner team starts Plink-oh! with a <b class="o">✦ power-up</b>.</td></tr>
        </table>
        <div class="rfoot">
          <button class="opt" id="rN">Cards: <b>${R.n}</b></button>
          <button class="opt" id="rS">Time: <b>${R.secs} sec</b></button>
          <button class="btn green big" id="rGo"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Start the race!</button>
        </div>
      </div>
    </div>`;
  $('#rN').onclick = () => { const v = [8, 10, 12, 6]; R.n = v[(v.indexOf(R.n) + 1) % v.length]; A.play('select'); renderRules(); };
  $('#rS').onclick = () => { const v = [20, 30, 15]; R.secs = v[(v.indexOf(R.secs) + 1) % v.length]; A.play('select'); renderRules(); };
  $('#rGo').onclick = startRace;
}
function startRace() {
  R.deck = buildDeck(R.n); R.i = 0; R.marks = R.deck.map(() => []); R.phase = 'card';
  A.play('v_ready'); A.whoosh(); newCard();
}
function newCard() {
  R.shown = false; R.t = R.secs; R.lastSec = -1;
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
    if (R.t === 0) { clearInterval(R.timer); A.play('error'); showAnswer(); }
  }, 100);
}
function paintTimer() {
  const ring = $('#rring'), sec = $('#rsec'); if (!ring) return;
  ring.style.strokeDashoffset = 377 * (1 - R.t / R.secs);
  ring.style.stroke = R.t < 5 ? '#FF4D4D' : '#2EC27E';
  sec.textContent = Math.ceil(R.t);
}
function renderCard() {
  const w = R.deck[R.i], c = D.RULES[w.rule].color, m = R.marks[R.i], tot = totals(), pts = cardPoints(m);
  race.innerHTML = `${stepBar('race')}
    <div class="rc">
      <div class="rtop"><span class="rnum">Card ${R.i + 1} / ${R.deck.length}</span></div>
      <div class="rmid">
        <div class="bigcard ${R.shown ? 'flip' : ''}" style="--c:${c}" id="bigCard"><div>
          <div class="bf"><div class="bpics"><figure>${photo(w.a)}<figcaption>${esc(D.nameOf(w.a))}</figcaption></figure><span class="bvs">VS</span><figure>${photo(w.b)}<figcaption>${esc(D.nameOf(w.b))}</figcaption></figure></div><div class="bw"><p class="bq">${gapped(w)}</p><span class="bword">${esc(w.base)}</span></div></div>
          <div class="bb"><span class="rtag">${esc(D.RULES[w.rule].label)}</span><b>${esc(w.comp)}</b><p>${esc(w.ex)}</p></div>
        </div></div>
        <div class="rside">
          <div class="rtimer ${R.shown ? 'done' : ''}"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" class="bgc"/><circle cx="70" cy="70" r="60" id="rring" class="fg"/></svg><span id="rsec">${Math.ceil(R.t)}</span></div>
          ${R.shown
            ? `<p class="rtip">Who was first and correct?<br><b>Tap their team.</b></p>
               <button class="btn blue" id="rNext">${R.i === R.deck.length - 1 ? 'See the winner!' : 'Next card'}<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>`
            : `<p class="rtip">Write it on your paper!<br>Finished? Raise your hand.</p>
               <button class="btn green" id="rShow">Show the answer</button>`}
        </div>
      </div>
      <div class="rteams ${R.shown ? 'pick' : ''}">${teams().map((t, i) => {
        const k = m.indexOf(i);
        return `<button class="rteam ${k >= 0 ? 'ok' : ''}" data-i="${i}" style="--tc:${t.color}">
          <span class="ball" style="background-image:url(${t.ballURL})"></span>
          <span class="nm">${esc(t.name)}</span><span class="sc">${tot[i]}</span>
          ${k >= 0 ? `<span class="plus">+${pts[i]}</span>` : ''}
        </button>`; }).join('')}</div>
    </div>`;
  paintTimer();
  if ($('#rShow')) $('#rShow').onclick = () => { clearInterval(R.timer); showAnswer(); };
  if ($('#rNext')) $('#rNext').onclick = nextCard;
  $$('.rteam').forEach(b => b.onclick = () => markTeam(+b.dataset.i));
}
function showAnswer() {
  if (R.shown) return;
  R.shown = true; A.play('pluck'); A.chime(); renderCard();
}
function markTeam(i) {
  if (!R.shown) return;
  const m = R.marks[R.i], k = m.indexOf(i);
  if (k >= 0) { m.splice(k, 1); A.play('click'); } else { m.length = 0; m.push(i); A.play('powerup'); }
  renderCard();
}
function nextCard() {
  if (R.i < R.deck.length - 1) { R.i++; A.whoosh(); newCard(); }
  else { clearInterval(R.timer); R.phase = 'end'; renderEnd(); }
}
function winners() { const tot = totals(), best = Math.max(...tot); return best > 0 ? tot.map((v, i) => v === best ? i : -1).filter(i => i >= 0) : []; }
function renderEnd() {
  const tot = totals(), T = teams(), order = T.map((t, i) => i).sort((a, b) => tot[b] - tot[a]), win = winners();
  race.innerHTML = `${stepBar('race')}
    <div class="re">
      <h2 class="lh">Race results</h2>
      <div class="rank">${order.map((i, k) => `
        <div class="rrow ${win.includes(i) ? 'win' : ''}" style="--tc:${T[i].color};animation-delay:${(order.length - k) * .12}s">
          <b class="pos">${k + 1}</b><span class="ball" style="background-image:url(${T[i].ballURL})"></span>
          <span class="nm">${esc(T[i].name)}</span><span class="sc">${tot[i]}</span>
          ${win.includes(i) ? '<span class="bonus">✦ power-up in Plink-oh!</span>' : ''}
        </div>`).join('')}</div>
      <div class="title-btns">
        <button class="btn yellow" id="rAgain">Race again</button>
        <button class="btn green big" id="rPlink"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Go to Plink-oh!</button>
      </div>
    </div>`;
  A.fanfare(); A.play(win.length > 1 ? 'v_its_a_tie' : 'v_congratulations', { delay: .6 });
  window.LESSON_BONUS = win;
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
    if ((e.key === ' ' || e.key === 'Enter') && !R.shown) { e.preventDefault(); clearInterval(R.timer); showAnswer(); }
    else if ((e.key === 'Enter' || e.key === 'ArrowRight') && R.shown) { e.preventDefault(); nextCard(); }
    else if (R.shown && /^[1-5]$/.test(e.key)) markTeam(+e.key - 1);
  }
});
renderWarm();
})();
