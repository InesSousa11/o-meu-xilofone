import { CONFIG, PAINTS } from './config.js';
import { SONGS, THEMES, NOTE_NAMES } from './songs.js';
import { ART, ICONS, GIFT } from './art.js';
import { wakeAudio, sleepAudio, playNote, playRun } from './audio.js';

const $ = (selector) => document.querySelector(selector);
const BARS = CONFIG.bars.map((bar, index) => ({ ...bar, index, ...PAINTS[bar.paint] }));
const BAR = new Map(BARS.map((bar) => [bar.note, bar]));
const CREAM = '#FFF6E6';
const PINE = '#17493B';
const PAPER = '#FFFDF8';
const VERSION = 2;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

const name = CONFIG.name.trim();
let current = '';      // name of the screen being shown
let shownAt = 0;       // when it appeared, to ignore leftover taps
let soundOn = store.get('sound') !== 'off';

// ---------- Screens ----------

const isRealApp = Boolean(window.Capacitor?.isNativePlatform?.()); // the App Store version
const onHomeScreen = navigator.standalone === true
  || window.matchMedia('(display-mode: standalone)').matches
  || window.matchMedia('(display-mode: fullscreen)').matches;

let painted = [CREAM, CREAM];
let gap = 0; // height of the strip at the bottom that iOS doesn't let the app draw on

// `below` colours that strip, so that it looks like part of the screen.
function paint(color, below = color) {
  painted = [color, below];
  document.documentElement.style.backgroundColor = gap ? below : color;
  document.body.style.backgroundColor = color;
  $('meta[name="theme-color"]').content = color;
}

// iOS 26 can give a home screen app less height than the screen really has
// (WebKit bug 301108). Everything is laid out inside the height we really got.
function fit() {
  const upright = window.innerHeight > window.innerWidth;
  const missing = onHomeScreen && upright ? screen.height - document.body.getBoundingClientRect().height : 0;
  gap = missing > 0 && missing < 130 ? Math.round(missing) : 0;
  document.documentElement.style.setProperty('--gap', `${gap}px`);
  document.documentElement.classList.toggle('on-home-screen', onHomeScreen);
  paint(...painted);
}

function show(screen, color = CREAM, below = color) {
  stopTimer();
  for (const el of document.querySelectorAll('.screen')) el.hidden = el.dataset.name !== screen;
  $('#toast').hidden = true;
  current = screen;
  shownAt = performance.now();
  paint(color, below);
  if (['song', 'free', 'create'].includes(screen)) keepAwake();
  else letSleep();
}

// ---------- Touch helpers ----------

const inside = (el, e) => {
  const r = el.getBoundingClientRect();
  return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
};

// Small hands press long and slide, which a normal "click" often misses.
// This counts as a tap whenever the finger lifts while still on the button.
function onTap(el, action, guard = 350) {
  let startedHere = false;
  const go = () => { if (performance.now() - shownAt > guard) action(); };
  el.addEventListener('pointerdown', () => { startedHere = true; el.classList.add('pressed'); });
  el.addEventListener('pointercancel', () => { startedHere = false; el.classList.remove('pressed'); });
  el.addEventListener('pointerup', (e) => {
    el.classList.remove('pressed');
    if (startedHere && inside(el, e)) go();
    startedHere = false;
  });
  el.addEventListener('click', (e) => { if (e.detail === 0) go(); }); // keyboard, VoiceOver
}

let toastTimer = 0;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

function animate(el, frames, options) {
  if (calm.matches || !el.animate) return null;
  return el.animate(frames, options);
}

// ---------- Keep the screen on while playing (where supported) ----------

let wakeLock = null;
let wantAwake = false;
async function keepAwake() {
  wantAwake = true;
  if (!('wakeLock' in navigator) || wakeLock) return;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (!wantAwake) { lock.release(); return; }
    wakeLock = lock;
    lock.addEventListener('release', () => { wakeLock = null; });
  } catch { /* low battery mode, or not supported */ }
}
function letSleep() {
  wantAwake = false;
  if (wakeLock) wakeLock.release();
}

// ---------- Xylophone drawing, shared by several screens ----------

function paintBar(el, bar) {
  el.style.setProperty('--color', bar.color);
  el.style.setProperty('--ink', bar.ink);
  el.classList.toggle('pale', bar.paint === 'white');
}

function buildBars(container, { labels = false, tag = 'div' } = {}) {
  container.replaceChildren(...BARS.map((bar, i) => {
    const el = document.createElement(tag);
    el.className = 'bar';
    el.dataset.index = i;
    paintBar(el, bar);
    el.style.setProperty('--length', `${100 - i * 5.2}%`);
    el.style.setProperty('--i', i);
    if (labels) {
      const label = document.createElement('span');
      label.textContent = bar.label;
      el.append(label);
    }
    return el;
  }));
}

// ---------- Matching the colours of the real xylophone ----------

let picked = 0; // the bar being coloured

function setPaints(paints) {
  paints.forEach((paint, i) => Object.assign(BARS[i], { paint, ...PAINTS[paint] }));
  document.querySelectorAll('.bar').forEach((el) => paintBar(el, BARS[el.dataset.index]));
}

function loadPaints() {
  try {
    const saved = JSON.parse(store.get('paints'));
    if (Array.isArray(saved) && saved.length === BARS.length && saved.every((p) => Object.hasOwn(PAINTS, p))) setPaints(saved);
  } catch { /* nothing saved, or unreadable: keep the starting colours */ }
}

function showPicked() {
  [...$('#picker-bars').children].forEach((el, i) => {
    el.setAttribute('aria-pressed', i === picked);
    el.setAttribute('aria-label', `Lâmina ${i + 1}, ${BARS[i].name}`);
  });
  [...$('#swatches').children].forEach((el) => el.setAttribute('aria-pressed', el.dataset.paint === BARS[picked].paint));
}

function buildPicker() {
  buildBars($('#picker-bars'), { tag: 'button' });
  [...$('#picker-bars').children].forEach((el, i) => onTap(el, () => { picked = i; showPicked(); }));
  $('#swatches').replaceChildren(...Object.entries(PAINTS).map(([paint, { name: label, color }]) => {
    const el = document.createElement('button');
    el.className = 'swatch';
    el.dataset.paint = paint;
    el.style.background = color;
    el.setAttribute('aria-label', label);
    onTap(el, () => {
      setPaints(BARS.map((bar, i) => (i === picked ? paint : bar.paint)));
      store.set('paints', JSON.stringify(BARS.map((bar) => bar.paint)));
      picked = Math.min(picked + 1, BARS.length - 1); // on to the next bar
      showPicked();
    });
    return el;
  }));
  onTap($('#reset-paints'), () => {
    setPaints(CONFIG.bars.map((bar) => bar.paint));
    store.set('paints', '');
    picked = 0;
    showPicked();
  });
  showPicked();
}

function showSettings() {
  store.set('settings-seen', 'yes');
  picked = 0;
  showPicked();
  show('settings');
  $('[data-name="settings"]').scrollTop = 0;
  $('#version').textContent = `Versão ${VERSION} · ${screen.width}×${screen.height} · ${Math.round(document.body.getBoundingClientRect().height)}`;
}

// ---------- Home ----------

const TINTS = {
  duck: '#C9E9F6', balloon: '#FFDFB5', star: '#35477F', cow: '#CDE7BF', guitar: '#F9D3C6', bell: '#D9D0F0',
  bread: '#FBE3C0', bus: '#CFE6F5', sun: '#CBEAF7', boat: '#D3ECD9', santa: '#CFE7D6', sheep: '#CDE7BF',
  angel: '#F8DCE6', tree: '#F6D9D3', rainbow: '#CFE9F8', trumpet: '#E3D8F3', moon: '#35477F', heart: '#FCDCE7',
};
const NIGHT = ['star', 'moon'];

let theme = THEMES.some((t) => t.id === store.get('theme')) ? store.get('theme')
  : (new Date().getMonth() === 11 ? 'xmas' : 'kids');

function makeCard(art, text, action) {
  const card = document.createElement('button');
  card.className = `card ${NIGHT.includes(art) ? 'night' : ''}`;
  card.style.background = TINTS[art] || '#F3E3C8';
  const picture = document.createElement('div');
  picture.className = 'card-art';
  picture.innerHTML = ART[art];
  const title = document.createElement('span');
  title.textContent = text;
  card.append(picture, title);
  onTap(card, action);
  return card;
}

function showCards() {
  const cards = [...SONGS, ...mySongs].filter((s) => s.theme === theme).map((s) => {
    const card = makeCard(s.art, s.title, () => openSong(s));
    card.dataset.song = s.id;
    return card;
  });
  if (theme === 'mine') {
    const make = makeCard('heart', 'Criar música', showCreate);
    make.classList.add('make-card');
    make.id = 'make-song';
    make.querySelector('.card-art').innerHTML = ICONS.plus;
    cards.unshift(make);
  }
  $('#cards').replaceChildren(...cards);
  $('#cards').scrollTop = 0;
  $('#mine-hint').hidden = !(theme === 'mine' && !mySongs.length);
  for (const tab of $('#tabs').children) tab.setAttribute('aria-pressed', tab.dataset.theme === theme);
}

function pickTheme(id) {
  theme = id;
  store.set('theme', id);
  showCards();
}

function buildHome() {
  if (name) $('#home-title').textContent = `O xilofone da ${name}`;
  buildBars($('#mini'));
  onTap($('#open-free'), () => show('free'));
  $('#tabs').replaceChildren(...THEMES.map((t) => {
    const tab = document.createElement('button');
    tab.className = 'tab';
    tab.dataset.theme = t.id;
    const picture = document.createElement('i');
    picture.innerHTML = ART[t.art];
    tab.append(picture, t.name);
    onTap(tab, () => pickTheme(t.id));
    return tab;
  }));
  showCards();
}

// ---------- A xylophone that can be played ----------

function makePlayable(area, onNote = () => {}) {
  buildBars(area, { labels: true });
  const bars = [...area.children];
  const fingers = new Map(); // finger -> bar it is on

  const barAt = (x) => {
    const r = area.getBoundingClientRect();
    return Math.min(BARS.length - 1, Math.max(0, Math.floor(((x - r.left) / r.width) * BARS.length)));
  };

  const hit = (index, x, y) => {
    playNote(BARS[index].note);
    wobble(bars[index]);
    sparkle(area, BARS[index].color, x, y);
    onNote(BARS[index].note);
  };

  area.addEventListener('pointerdown', (e) => {
    const index = barAt(e.clientX);
    fingers.set(e.pointerId, index);
    hit(index, e.clientX, e.clientY);
  });
  area.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    const index = barAt(e.clientX);
    if (index === fingers.get(e.pointerId)) return;
    fingers.set(e.pointerId, index);
    hit(index, e.clientX, e.clientY);
  });
  const lift = (e) => fingers.delete(e.pointerId);
  area.addEventListener('pointerup', lift);
  area.addEventListener('pointercancel', lift);
}

function wobble(bar) {
  animate(bar, [
    { transform: 'scale(1)' }, { transform: 'scale(1.06, .97)' },
    { transform: 'scale(.98, 1.01)' }, { transform: 'scale(1)' },
  ], { duration: 320, easing: 'ease-out' });
}

let sparkles = 0;
function sparkle(area, color, x, y) {
  if (sparkles > 16 || calm.matches) return;
  const el = document.createElement('i');
  el.className = 'sparkle';
  el.style.background = color;
  const r = area.getBoundingClientRect();
  el.style.left = `${x - r.left}px`;
  el.style.top = `${y - r.top}px`;
  area.append(el);
  sparkles += 1;
  const drift = (Math.random() - 0.5) * 90;
  const done = () => { el.remove(); sparkles -= 1; };
  const run = animate(el, [
    { transform: 'translate(-50%, -50%) scale(.4)', opacity: 1 },
    { transform: `translate(calc(-50% + ${drift}px), -190px) scale(1.2) rotate(${drift * 2}deg)`, opacity: 0 },
  ], { duration: 950, easing: 'cubic-bezier(.2,.7,.4,1)' });
  if (run) run.onfinish = done; else done();
}

// ---------- Making a song ----------

const MAX_NOTES = 200;
const PICTURES = ['heart', 'star', 'duck', 'balloon', 'cow', 'sun', 'moon', 'boat', 'tree', 'rainbow', 'sheep', 'bus'];

let mySongs = [];      // songs made in the app
let take = [];         // the one being made: [note, seconds until the next one]
let takeAt = 0;        // when its last note was played
let takePicture = PICTURES[0];

// Saved songs become normal songs: lines of up to 8 notes, parts of up to 16.
function fromSaved({ id, title, art, notes: saved }) {
  const all = saved.map(([note, seconds]) => ({ note, beats: seconds, text: NOTE_NAMES[note], joins: false }));
  const lines = [];
  for (let i = 0; i < all.length; i += 8) lines.push(all.slice(i, i + 8));
  const parts = [];
  for (let i = 0; i < lines.length; i += 2) parts.push(lines.slice(i, i + 2));
  return { id, title, art, theme: 'mine', bpm: 60, parts, saved: { id, title, art, notes: saved } };
}

function loadMySongs() {
  try {
    const list = JSON.parse(store.get('my-songs'));
    const good = (x) => x && typeof x.id === 'string' && typeof x.title === 'string' && Object.hasOwn(ART, x.art)
      && Array.isArray(x.notes) && x.notes.length > 0 && x.notes.every(([n, t]) => BAR.has(n) && t > 0 && t < 10);
    if (Array.isArray(list)) mySongs = list.filter(good).map(fromSaved);
  } catch { /* nothing saved yet */ }
}

function storeMySongs(list) {
  const text = JSON.stringify(list.map((s) => s.saved));
  store.set('my-songs', text);
  if (store.get('my-songs') !== text) return false; // the phone refused to keep it
  mySongs = list;
  return true;
}

function showCreate() {
  show('create');
  showTake();
}

function showTake() {
  $('#take-notes').replaceChildren(...take.map(([note]) => {
    const dot = document.createElement('i');
    dot.style.background = BAR.get(note).color;
    dot.style.height = `${100 - BAR.get(note).index * 8}%`;
    return dot;
  }));
  $('#take-notes').scrollLeft = 1e6;
  $('#take-hint').hidden = take.length > 0;
  for (const id of ['#take-clear', '#take-undo', '#take-listen', '#take-save']) $(id).disabled = !take.length;
}

function addToTake(note) {
  if (timer) stopTake();
  if (take.length >= MAX_NOTES) { toast('A música já está muito comprida'); return; }
  const now = performance.now();
  // Long pauses are shortened, so stopping to think doesn't spoil the song.
  if (take.length) take.at(-1)[1] = Math.round(Math.min(2, Math.max(0.12, (now - takeAt) / 1000)) * 100) / 100;
  take.push([note, 1]);
  takeAt = now;
  showTake();
}

function stopTake() {
  stopTimer();
  $('#take-listen span').innerHTML = ICONS.listen;
  for (const dot of $('#take-notes').children) dot.classList.remove('now');
}

function playTake() {
  if (timer) { stopTake(); return; }
  $('#take-listen span').innerHTML = ICONS.stop;
  const dots = [...$('#take-notes').children];
  const step = (i) => {
    if (i >= take.length) { stopTake(); return; }
    const [note, seconds] = take[i];
    dots.forEach((dot, k) => dot.classList.toggle('now', k === i));
    dots[i].scrollIntoView({ block: 'nearest', inline: 'center' });
    playNote(note, { volume: 0.9 });
    wobble($('#create-bars').children[BAR.get(note).index]);
    timer = setTimeout(() => step(i + 1), seconds * 1000);
  };
  step(0);
}

function showPictures() {
  for (const el of $('#pictures').children) el.setAttribute('aria-pressed', el.dataset.art === takePicture);
}

function showSave() {
  stopTake();
  takePicture = PICTURES[mySongs.length % PICTURES.length];
  $('#song-name').value = '';
  $('#song-name').placeholder = `A minha música ${mySongs.length + 1}`;
  showPictures();
  show('save');
  $('[data-name="save"]').scrollTop = 0;
}

function saveTake() {
  $('#song-name').blur();
  const made = fromSaved({
    id: `mine-${Date.now()}`,
    title: $('#song-name').value.trim() || $('#song-name').placeholder,
    art: takePicture,
    notes: take,
  });
  if (!storeMySongs([...mySongs, made])) { toast('Não foi possível guardar neste iPhone'); return; }
  take = [];
  pickTheme('mine');
  show('home');
  toast('Música guardada!');
}

function buildCreate() {
  makePlayable($('#create-bars'), addToTake);
  onTap($('#take-clear'), () => { stopTake(); take = []; showTake(); });
  onTap($('#take-undo'), () => { stopTake(); take.pop(); showTake(); });
  onTap($('#take-listen'), playTake);
  onTap($('#take-save'), showSave);
  onTap($('#save-back'), showCreate);
  onTap($('#save-song'), saveTake);
  $('#song-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.target.blur(); });
  $('#song-name').addEventListener('blur', () => window.scrollTo(0, 0)); // iOS leaves the page moved
  $('#pictures').replaceChildren(...PICTURES.map((art) => {
    const el = document.createElement('button');
    el.className = 'picture';
    el.dataset.art = art;
    el.style.background = TINTS[art];
    el.innerHTML = ART[art];
    onTap(el, () => { takePicture = art; showPictures(); });
    return el;
  }));
}

// Deleting asks for a second tap.
function tapDelete() {
  const button = $('#delete-song');
  if (!button.classList.contains('sure')) {
    button.classList.add('sure');
    toast('Toca outra vez para apagar esta música');
    return;
  }
  storeMySongs(mySongs.filter((s) => s.id !== song.id));
  showCards();
  show('home');
  toast('Música apagada');
}

// ---------- Songs ----------

let song = null;
let part = 0;
let notes = [];        // notes being played now, each with its line
let at = 0;            // which note we are on
let mode = 'play';     // 'play' or 'listen'
let lastTap = 0;
let finishing = false;
let timer = 0;
let mallet = null;

function openSong(next) {
  song = next;
  for (const id of ['#intro-art', '#stage-art', '#done-art']) $(id).innerHTML = ART[song.art];
  $('#intro-title').textContent = song.title;
  $('#colour-hint').hidden = store.get('settings-seen') === 'yes';
  $('#delete-song').hidden = song.theme !== 'mine';
  $('#delete-song').classList.remove('sure');
  show('intro');
}

function buildStrip() {
  const strip = $('#strip');
  buildBars(strip);
  mallet = document.createElement('div');
  mallet.className = 'mallet';
  mallet.innerHTML = ICONS.mallet;
  strip.append(mallet);
}

// The panel with the small xylophone, at the bottom of the song screen.
const panelColor = (bar) => (bar.paint === 'white' ? '#FFE7BF' : PAPER);

function startSong(newMode, partIndex = 0) {
  const lines = newMode === 'listen' ? song.parts.flat() : song.parts[partIndex];
  const first = BAR.get(lines[0][0].note);
  show('song', first.color, panelColor(first));
  mode = newMode;
  part = partIndex;
  notes = lines.flatMap((line) => line.map((note, i) => ({ ...note, line, i })));
  at = 0;
  finishing = false;
  lastTap = performance.now();
  $('#stage').querySelectorAll('.wash').forEach((el) => el.remove());
  $('#stage').style.backgroundColor = first.color;
  $('#stage').classList.toggle('listening', mode === 'listen');
  $('#words').replaceChildren();
  showNote();
  if (mode === 'listen') timer = setTimeout(listenStep, 700);
}

function showWords(note) {
  const box = $('#words');
  if (note.i === 0 || !box.childElementCount) {
    box.replaceChildren();
    let word = null;
    note.line.forEach((n, i) => {
      if (!word) {
        word = document.createElement('span');
        word.className = 'word';
        if (i > 0) box.append(' ');
        box.append(word);
      }
      const syllable = document.createElement('span');
      syllable.className = 'syllable';
      syllable.textContent = n.text;
      word.append(syllable);
      if (!n.joins) word = null;
    });
  }
  box.querySelectorAll('.syllable').forEach((el, i) => el.classList.toggle('now', i === note.i));
}

function showNote() {
  const note = notes[at];
  const bar = BAR.get(note.note);
  const stage = $('#stage');
  stage.style.setProperty('--ink', bar.ink);
  stage.dataset.note = note.note;
  stage.classList.toggle('pale', bar.paint === 'white');
  showWords(note);

  const strip = $('#strip');
  [...strip.querySelectorAll('.bar')].forEach((el, i) => el.classList.toggle('now', i === bar.index));
  mallet.style.setProperty('--i', bar.index);

  const previous = at > 0 ? notes[at - 1].note : note.note;
  if (previous !== note.note) wash(bar);
}

// The new colour grows out of the bar that has to be hit.
function wash(bar) {
  const stage = $('#stage');
  const settle = () => { stage.style.backgroundColor = bar.color; if (current === 'song') paint(bar.color, panelColor(bar)); };
  const el = document.createElement('div');
  el.className = 'wash';
  el.style.backgroundColor = bar.color;
  const place = `${((bar.index + 0.5) / BARS.length) * 100}% 88%`;
  const run = animate(el, [
    { clipPath: `circle(0% at ${place})` }, { clipPath: `circle(150% at ${place})` },
  ], { duration: 380, easing: 'ease-in-out', fill: 'forwards' });
  if (!run) { settle(); return; }
  $('#words').before(el);
  run.onfinish = () => { if (el.isConnected) { settle(); el.remove(); } };
}

function hop() {
  animate($('#stage-art'), [
    { transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-9%) rotate(-5deg)' },
    { transform: 'translateY(0) rotate(3deg)' }, { transform: 'translateY(0) rotate(0)' },
  ], { duration: 380, easing: 'ease-out' });
  animate($('#ring'), [
    { transform: 'scale(.9)', opacity: 0.9 }, { transform: 'scale(1.55)', opacity: 0 },
  ], { duration: 520, easing: 'ease-out' });
}

function tapStage() {
  // Several fingers landing together count as one tap, and a resting palm
  // does nothing after its first touch.
  const now = performance.now();
  if (mode !== 'play' || finishing || now - lastTap < 250) return;
  lastTap = now;
  if (soundOn) playNote(notes[at].note, { volume: 0.6 });
  hop();
  if (at + 1 < notes.length) { at += 1; showNote(); return; }
  finishing = true;
  timer = setTimeout(celebrate, 650);
}

function listenStep() {
  const note = notes[at];
  playNote(note.note, { volume: 0.9 });
  hop();
  timer = setTimeout(() => {
    if (at + 1 < notes.length) { at += 1; showNote(); listenStep(); } else show('intro');
  }, note.beats * (60000 / song.bpm));
}

function stopTimer() {
  clearTimeout(timer);
  timer = 0;
}

function celebrate() {
  const more = part + 1 < song.parts.length;
  $('#next').hidden = !more;
  show('done');
  playRun(['C', 'E', 'G', "C'"], 0.12, 0.6);
  if (calm.matches) return;
  $('#confetti').replaceChildren(...Array.from({ length: 28 }, (_, i) => {
    const bit = document.createElement('i');
    bit.style.background = BARS[i % BARS.length].color;
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.setProperty('--delay', `${Math.random() * 0.7}s`);
    bit.style.setProperty('--time', `${2.4 + Math.random() * 1.4}s`);
    bit.style.setProperty('--spin', `${(Math.random() - 0.5) * 900}deg`);
    if (i % 3 === 0) bit.style.borderRadius = '50%';
    return bit;
  }));
}

// ---------- The present ----------

let giftTaps = 0;
let giftOpenedAt = 0;

function buildGift() {
  $('#gift-art').innerHTML = GIFT;
  buildBars($('#gift-bars'));
  $('#gift-tag').textContent = name ? `Para a ${name}` : '♥';
  $('#gift-hello').textContent = name ? `Feliz Natal, ${name}!` : 'Feliz Natal!';
  $('#snow').replaceChildren(...Array.from({ length: 22 }, () => {
    const flake = document.createElement('i');
    const size = 6 + Math.random() * 12;
    flake.style.width = flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.setProperty('--time', `${9 + Math.random() * 9}s`);
    flake.style.setProperty('--delay', `${-Math.random() * 18}s`);
    return flake;
  }));
}

function showGift() {
  giftTaps = 0;
  giftOpenedAt = 0;
  $('#gift-stage').className = 'gift-stage';
  show('gift', PINE);
}

function tapGift() {
  const now = performance.now();
  if (giftOpenedAt) {
    if (now - giftOpenedAt > 2600) show('home');
    return;
  }
  if (now - lastTap < 250) return;
  lastTap = now;
  giftTaps += 1;
  if (giftTaps < 3) {
    playNote(giftTaps === 1 ? 'C' : 'E', { volume: 0.7 });
    const turn = giftTaps * 4;
    animate($('#gift-wrap'), [
      { transform: 'rotate(0)' }, { transform: `rotate(-${turn}deg) scale(1.03)` },
      { transform: `rotate(${turn}deg) scale(1.03)` }, { transform: `rotate(-${turn / 2}deg)` },
      { transform: 'rotate(0)' },
    ], { duration: 520, easing: 'ease-in-out' });
    $('#gift-stage').classList.add(`tap-${giftTaps}`);
    return;
  }
  giftOpenedAt = now;
  store.set('gift', 'opened');
  $('#gift-stage').classList.add('open');
  playRun(BARS.map((b) => b.note), 0.12, 0.7);
}

// ---------- Start ----------

for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = ICONS[el.dataset.icon];

loadPaints();
buildPicker();
loadMySongs();
buildHome();
makePlayable($('#free'));
buildCreate();
buildStrip();
buildGift();

onTap($('#open-settings'), showSettings);
for (const el of document.querySelectorAll('[data-go-home]')) onTap(el, () => show('home'));
onTap($('#delete-song'), tapDelete);

onTap($('#listen'), () => startSong('listen'));
onTap($('#play'), () => startSong('play'));
// Longer guard here, so eager tapping at the end of a song doesn't skip the party.
onTap($('#again'), () => startSong('play', part + 1 < song.parts.length ? part : 0), 1100);
onTap($('#next'), () => startSong('play', part + 1), 1100);
$('#stage').addEventListener('pointerdown', tapStage);

$('#gift-stage').addEventListener('pointerdown', tapGift);
$('#gift-stage').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') tapGift(); });
onTap($('#replay-gift'), showGift);

$('#sound').checked = soundOn;
$('#sound').addEventListener('change', (e) => {
  soundOn = e.target.checked;
  store.set('sound', soundOn ? 'on' : 'off');
});

const start = () => (store.get('gift') === 'opened' ? show('home') : showGift());
onTap($('#skip-install'), start);

// iPhones only unlock sound when a finger lifts, so listen to all of these.
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
  document.addEventListener(type, wakeAudio, { capture: true, passive: true });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sleepAudio();
    if (current === 'song' && mode === 'listen') show('intro');
    if (current === 'create') stopTake();
  } else if (wantAwake) {
    keepAwake();
  }
});

// No zooming, scrolling, or long-press menus.
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest?.('.scroll')) e.preventDefault();
}, { passive: false });

for (const type of ['resize', 'orientationchange', 'pageshow']) window.addEventListener(type, fit);
fit();
setTimeout(fit, 400); // iOS sometimes settles on the final size a moment later

if (isRealApp || onHomeScreen) {
  start();
} else {
  // Links opened inside other apps use a browser that can't install anything.
  const ua = navigator.userAgent;
  $('#open-in-safari').hidden = !(/iPhone|iPad/.test(ua) && !/Safari\//.test(ua));
  show('install');
}

if (!isRealApp && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
