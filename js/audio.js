/* =========================================================
   Sound engine: Kenney CC0 samples + small Web Audio synths
   (drum roll, rising peg "plinks", fanfare sweep)
   Works on GitHub Pages (Web Audio) and from a local file
   (falls back to <audio> elements).
   ========================================================= */
window.SFX = (() => {
  const NAMES = [
    'v_ready','v_go','v_correct','v_wrong','v_power_up','v_congratulations','v_you_win','v_final_round','v_its_a_tie','v_1','v_2','v_3',
    'click','select','confirm','error','question','tick','drop','open','pluck',
    'glass1','glass2','glass3','glass4','glass5','glass6','chip1','chip2','chip3','chip4',
    'stack','shake','shuffle','spike','powerup','zap','boom','slime','confirm_up',
    'j_NES12','j_PIZZA02','j_SAX02','j_STEEL02','j_NES14','j_PIZZA04','j_PIZZA01','j_SAX01','j_NES11'
  ];
  // announcer lines (Michelle voice, ttsfree.com) in assets/voice/
  const VOICES = ['pick','giant','multi','gold','magnet','x2','ghost','jackpot','bonus','double','swapTop','copycat','robin','hole',
    'reverse','shuffle','nuke','steal','give','bomb','zero','p50','p100','r2','r3','r4','win','t1','t2','t3','t4','t5'];
  const LEVELS = [0, 0.35, 0.7, 1];
  let ctx = null, master = null, sfxLevel = 0.7, voiceOn = true, started = false;
  const buf = {};

  function init() {
    if (started) return; started = true;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = sfxLevel; master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    NAMES.forEach(n => load(n));
    VOICES.forEach(v => load('vo_' + v, 'assets/voice/' + v + '.mp3'));
  }
  async function load(n, path) {
    const url = path || 'assets/sfx/' + n + '.mp3';
    if (ctx && location.protocol !== 'file:') {
      try {
        const r = await fetch(url); if (!r.ok) throw 0;
        const ab = await r.arrayBuffer();
        buf[n] = await new Promise((res, rej) => ctx.decodeAudioData(ab, res, rej));
        return;
      } catch (e) { /* fall through */ }
    }
    const a = new Audio(url); a.preload = 'auto'; buf[n] = { el: a };
  }
  function resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); }

  function play(n, o = {}) {
    if (sfxLevel <= 0) return;
    if ((n.startsWith('v_') || n.startsWith('vo_')) && !voiceOn) return;
    const b = buf[n]; if (!b) return;
    const rate = o.rate || 1, gain = o.gain == null ? 1 : o.gain;
    if (b.el) {
      const a = b.el.cloneNode();
      a.volume = Math.max(0, Math.min(1, sfxLevel * gain));
      a.preservesPitch = false; a.mozPreservesPitch = false; a.webkitPreservesPitch = false;
      a.playbackRate = rate; a.play().catch(() => {});
      return;
    }
    resume();
    const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = gain;
    s.connect(g); g.connect(master); s.start(ctx.currentTime + (o.delay || 0));
  }

  /* ---- synth helpers ---- */
  function tone(freq, t0, dur, type = 'triangle', gain = 0.22) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  // Rising pentatonic "plink" for each peg hit
  const PENTA = [0, 2, 4, 7, 9];
  function plink(i, golden) {
    if (sfxLevel <= 0) return;
    if (!ctx) { play('glass' + (1 + (i % 6)), { gain: 0.8 }); return; }
    resume();
    const step = PENTA[i % 5] + 12 * Math.floor(i / 5);
    const f = 523.25 * Math.pow(2, Math.min(step, 36) / 12);
    const t = ctx.currentTime;
    tone(f, t, 0.35, 'triangle', golden ? 0.25 : 0.18);
    tone(f * 2, t, 0.18, 'sine', 0.07);
    if (golden) tone(f * 1.5, t + 0.04, 0.3, 'sine', 0.1);
    play('chip' + (1 + (i % 4)), { gain: 0.25, rate: 1 + (i % 3) * 0.08 });
  }
  function fanfare() {
    if (!ctx || sfxLevel <= 0) return; resume();
    const t = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => { tone(f, t + k * 0.09, 0.5, 'square', 0.06); tone(f, t + k * 0.09, 0.6, 'triangle', 0.14); });
  }
  function whoosh(up = true) {
    if (!ctx || sfxLevel <= 0) return; resume();
    const t = ctx.currentTime, n = noiseSrc(0.6), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.Q.value = 2;
    f.frequency.setValueAtTime(up ? 300 : 3000, t); f.frequency.exponentialRampToValueAtTime(up ? 3000 : 300, t + 0.5);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    n.connect(f); f.connect(g); g.connect(master); n.start(t); n.stop(t + 0.6);
  }
  let noiseBuf = null;
  function noiseSrc(sec) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
  }
  /* ---- suspense drum roll while the ball falls ---- */
  let roll = null;
  function rollStart() {
    if (!ctx || sfxLevel <= 0) return; rollStop(); resume();
    const t0 = ctx.currentTime; let next = t0, alive = true;
    const tick = () => {
      if (!alive) return;
      const now = ctx.currentTime, el = now - t0;
      while (next < now + 0.12) {
        const rate = Math.min(9 + el * 1.6, 20), amp = Math.min(0.05 + el * 0.012, 0.13);
        const s = noiseSrc(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.9;
        g.gain.setValueAtTime(amp * (0.8 + Math.random() * 0.4), next); g.gain.exponentialRampToValueAtTime(0.0001, next + 0.07);
        s.connect(f); f.connect(g); g.connect(master); s.start(next, Math.random()); s.stop(next + 0.08);
        next += 1 / rate;
      }
    };
    const id = setInterval(tick, 40); tick();
    roll = { stop() { alive = false; clearInterval(id); } };
  }
  function rollStop(crash) {
    if (roll) { roll.stop(); roll = null; }
    if (crash && ctx && sfxLevel > 0) {
      const t = ctx.currentTime, s = noiseSrc(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'highpass'; f.frequency.value = 3500;
      g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 1.2);
    }
  }

  /* ---- music ---- */
  const MUSIC_LV = [0, 0.16, 0.3, 0.5];
  const music = { el: null, file: null, level: 2, duck: 1, fadeId: null };
  function musicVol() { return MUSIC_LV[music.level] * music.duck; }
  function musicPlay(file) {
    if (music.file === file && music.el) { if (music.el.paused && music.level > 0) music.el.play().catch(() => {}); return; }
    const old = music.el;
    if (old) fadeOut(old);
    music.file = file;
    if (!file) { music.el = null; return; }
    const a = new Audio(file); a.loop = true; a.volume = 0; music.el = a;
    if (music.level > 0) a.play().catch(() => {});
    fadeTo(a, musicVol(), 900);
  }
  function fadeOut(a) { fadeTo(a, 0, 600, () => { a.pause(); a.src = ''; }); }
  function fadeTo(a, target, ms, done) {
    const from = a.volume, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      try { a.volume = Math.max(0, Math.min(1, from + (target - from) * k)); } catch (e) {}
      if (k < 1) requestAnimationFrame(step); else done && done();
    };
    requestAnimationFrame(step);
  }
  function musicLevel(l) {
    music.level = l;
    if (!music.el) return;
    if (l === 0) { music.el.pause(); return; }
    if (music.el.paused) music.el.play().catch(() => {});
    fadeTo(music.el, musicVol(), 300);
  }
  function musicDuck(d) { music.duck = d; if (music.el && music.level > 0) fadeTo(music.el, musicVol(), 400); }

  // bright rising arpeggio (used when a question appears / a turn starts)
  function chime() {
    if (sfxLevel <= 0) return;
    if (!ctx) { play('confirm_up'); return; }
    resume(); const t = ctx.currentTime;
    [659.25, 783.99, 987.77, 1318.5].forEach((f, k) => { tone(f, t + k * 0.07, 0.35, 'triangle', 0.16); tone(f * 2, t + k * 0.07, 0.15, 'sine', 0.05); });
  }
  // glass shatter: noise crash + tinkles
  function shatter() {
    if (sfxLevel <= 0) return;
    if (!ctx) { play('glass' + (1 + Math.floor(Math.random() * 6))); return; }
    resume(); const t = ctx.currentTime, s = noiseSrc(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'highpass'; f.frequency.value = 2500;
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.5);
    for (let i = 0; i < 7; i++) tone(2500 + Math.random() * 3500, t + Math.random() * 0.3, 0.25, 'sine', 0.06);
    play('glass' + (1 + Math.floor(Math.random() * 6)), { gain: 0.8 });
  }
  // text-to-speech announcer (for phrases the voice pack does not have)
  let ttsVoice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return null;
    const vs = speechSynthesis.getVoices(); if (!vs.length) return null;
    const pref = ['Google US English', 'Samantha', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Zira', 'Karen', 'Daniel', 'Google UK English Female'];
    for (const p of pref) { const v = vs.find(v => v.name.includes(p)); if (v) return v; }
    return vs.find(v => /^en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { ttsVoice = pickVoice(); };
  function say(text) {
    if (!voiceOn || sfxLevel <= 0 || !window.speechSynthesis) return;
    try {
      if (!ttsVoice) ttsVoice = pickVoice();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      if (ttsVoice) { u.voice = ttsVoice; u.lang = ttsVoice.lang; } else u.lang = 'en-US';
      u.rate = 1.02; u.pitch = 1.15; u.volume = Math.min(1, sfxLevel + 0.2);
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  return {
    init, play, plink, fanfare, whoosh, rollStart, rollStop, chime, shatter, say,
    musicPlay, musicLevel, musicDuck,
    setLevel(l) { sfxLevel = LEVELS[l]; if (master) master.gain.value = sfxLevel; },
    setVoice(v) { voiceOn = v; }
  };
})();
