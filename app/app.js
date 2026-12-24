import { CONFIG, PAINTS } from './config.js';
import { SONGS, STEPS, THEMES, NOTE_NAMES, parseLine } from './songs.js';
import { ART, ICONS, GIFT } from './art.js';
import { wakeAudio, sleepAudio, playNote, playRun } from './audio.js';

const VERSION = 4;
const CREAM = '#FFF6E6';
const PINE = '#17493B';
const $ = (selector) => document.querySelector(selector);
const stage = $('#stage');
const viewBox = $('#view');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (low, value, high) => Math.min(high, Math.max(low, value));
const safeText = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const isRealApp = Boolean(window.Capacitor?.isNativePlatform?.()); // the App Store version
const onHomeScreen = !isRealApp && (navigator.standalone === true
  || window.matchMedia('(display-mode: standalone)').matches
  || window.matchMedia('(display-mode: fullscreen)').matches);

// ---------- What is remembered on this phone ----------

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
  // Saved lists are checked before use, so damaged data can never break the app.
  read(key, good, fallback) {
    try { const value = JSON.parse(store.get(key)); return good(value) ? value : fallback; } catch { return fallback; }
  },
};

const name = CONFIG.name.trim();
const BARS = CONFIG.bars.map((bar, index) => ({ ...bar, index, ...PAINTS[bar.paint] }));
const BAR = new Map(BARS.map((bar) => [bar.note, bar]));

const isPaints = (v) => Array.isArray(v) && v.length === BARS.length && v.every((p) => Object.hasOwn(PAINTS, p));
const setPaints = (paints) => paints.forEach((paint, i) => Object.assign(BARS[i], { paint, ...PAINTS[paint] }));
setPaints(store.read('paints', isPaints, CONFIG.bars.map((bar) => bar.paint)));

const stars = store.read('stars', (v) => v && typeof v === 'object' && !Array.isArray(v), {});
let favourites = store.read('favourites', (v) => Array.isArray(v) && v.every((x) => typeof x === 'string'), []);
let soundOn = store.get('sound') !== 'off';
let wordsOn = store.get('words') !== 'off';
let theme = ['fav', ...THEMES.map((t) => t.id)].includes(store.get('theme')) ? store.get('theme')
  : (new Date().getMonth() === 11 ? 'xmas' : 'kids');

// ---------- The screen ----------
//
// Everything is drawn sideways, about 393 units high, and scaled to the phone.
// When the phone is upright (or its rotation is locked) the drawing is turned,
// so the app always looks right once the phone is held sideways.

const G = { W: 852, H: 393, turned: false, left: 0, right: 0, bottom: 0 };
let view = '';
let shownAt = 0; // when the screen appeared, to ignore leftover taps

function paint(color) {
  document.documentElement.style.backgroundColor = color;
  document.body.style.backgroundColor = color;
  $('meta[name="theme-color"]').content = color;
}

function fit() {
  const body = document.body.getBoundingClientRect();
  const turned = body.height > body.width;
  const long = turned ? body.height : body.width;
  const short = turned ? body.width : body.height;
  const scale = Math.min(short / 393, long / 740);

  // iOS 26 can give a home screen app less height than the screen really has
  // (WebKit bug 301108). What it hides already covers part of the safe area.
  const missing = onHomeScreen && turned ? screen.height - body.height : 0;
  const hidden = missing > 0 && missing < 130 ? missing : 0;

  const edge = getComputedStyle($('#edges'));
  const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat(edge[`padding${side}`]) || 0);
  const next = {
    W: Math.round(long / scale),
    H: Math.round(short / scale),
    turned,
    left: Math.round((turned ? top : left) / scale),
    right: Math.round((turned ? Math.max(0, bottom - hidden) : right) / scale),
    bottom: Math.round((turned ? left : bottom) / scale),
  };
  const changed = Object.keys(next).some((k) => next[k] !== G[k]);
  Object.assign(G, next);
  stage.style.width = `${G.W}px`;
  stage.style.height = `${G.H}px`;
  stage.style.transform = turned ? `translateX(${body.width}px) rotate(90deg) scale(${scale})` : `scale(${scale})`;
  for (const [k, v] of Object.entries({ w: G.W, h: G.H, l: G.left, r: G.right, b: G.bottom })) stage.style.setProperty(`--${k}`, `${v}px`);
  // Not while typing a name: the keyboard also changes the size of the screen.
  if (changed && view && view !== 'save') show(view, { again: true });
}

const railWidth = () => Math.max(14, G.left - 8) + 88;
const sideLeft = () => Math.max(26, G.left);
const sideRight = () => Math.max(26, G.right);

function show(next, { again = false } = {}) {
  const box = viewBox.querySelector('.scroll');
  const keep = view === next && box ? [box.scrollLeft, box.scrollTop] : null;
  player?.stop();
  player = null;
  clearTimeout(timer);
  timer = 0;
  $('#install').hidden = true;
  stage.hidden = false;
  if (!again) { $('#toast').hidden = true; shownAt = performance.now(); }
  view = next;
  stage.dataset.view = next;
  stage.style.setProperty('--rail', `${railWidth()}px`);
  viewBox.innerHTML = VIEWS[next]();
  const now = viewBox.querySelector('.scroll');
  if (keep && now) [now.scrollLeft, now.scrollTop] = keep;
  paint(next === 'gift' ? PINE : CREAM);
  AFTER[next]?.(Boolean(keep));
  if (['play', 'free', 'create'].includes(next)) keepAwake(); else letSleep();
}

let toastTimer = 0;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

function animate(el, frames, options) {
  if (calm.matches || !el?.animate) return null;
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

// ---------- The xylophone ----------

let drawings = 0;
function xylophone(w, h, { names = true, lit = -1 } = {}) {
  drawings += 1;
  const id = `x${drawings}`, gap = w * 0.013, bw = (w - gap * 7) / 8, radius = Math.min(16, bw * 0.2);
  const rail = (a, b) => `<path d="M-14 ${h * a}L${w + 14} ${h * b}" stroke="url(#${id}w)" stroke-width="${h * 0.085}" stroke-linecap="round"/><path d="M-14 ${h * a - h * 0.018}L${w + 14} ${h * b - h * 0.018}" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>`;
  const bar = (b, i) => {
    const bh = h * (1 - i * 0.05), x = i * (bw + gap), y = (h - bh) / 2, cx = x + bw / 2;
    const box = `x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${radius}"`;
    const screw = (cy) => `<circle cx="${cx}" cy="${cy + 1.5}" r="7.5" fill="#000" opacity=".2"/><circle cx="${cx}" cy="${cy}" r="7" fill="#E4E9ED"/><path d="M${cx - 3.5} ${cy}h7" stroke="#8E9AA5" stroke-width="2" stroke-linecap="round"/>`;
    return `<g class="bar ${i === lit ? 'lit' : ''}" data-bar="${i}"><rect x="${x}" y="${y + 5}" width="${bw}" height="${bh}" rx="${radius}" fill="#000" opacity=".2"/><rect class="metal" ${box} fill="${b.color}"/><rect ${box} fill="url(#${id}s)"/>
      ${b.paint === 'white' ? `<rect ${box} fill="none" stroke="#4A2C14" stroke-opacity=".2" stroke-width="2"/>` : ''}
      <rect class="rim" x="${x + 1}" y="${y + 1}" width="${bw - 2}" height="${bh - 2}" rx="${radius - 1}" fill="none" stroke="#33261F" stroke-width="7"/>${screw(y + h * 0.1)}${screw(y + bh - h * 0.1)}
      ${names ? `<text x="${cx}" y="${h / 2 + 8}" text-anchor="middle" font-size="${Math.min(23, bw * 0.29)}" font-weight="700" fill="${b.ink}">${b.label}</text>` : ''}</g>`;
  };
  return `<svg class="xylo" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs>
    <linearGradient id="${id}w" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w}" y2="0"><stop stop-color="#C98F55"/><stop offset=".5" stop-color="#DDA76B"/><stop offset="1" stop-color="#C2854B"/></linearGradient>
    <linearGradient id="${id}s" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".06"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient></defs>
    ${rail(0.2, 0.31)}${rail(0.8, 0.69)}${BARS.map(bar).join('')}</svg>`;
}

const barElement = (i) => viewBox.querySelector(`.bar[data-bar="${i}"]`);

function strike(i, volume = 1) {
  playNote(BARS[i].note, { volume });
  const el = barElement(i);
  el?.classList.add('hit');
  setTimeout(() => el?.classList.remove('hit'), 180);
}

// ---------- Songs, the ones made here, and the learning path ----------

const PICTURES = ['heart', 'star', 'duck', 'balloon', 'cow', 'sun', 'moon', 'boat', 'tree', 'rainbow', 'sheep', 'bus'];
const TINTS = {
  duck: '#BFE5F5', balloon: '#FFDDB0', star: '#3D4F8F', cow: '#C6E6B8', guitar: '#F9CFC1', bell: '#D5CBF0', bread: '#FBDFB8',
  bus: '#C6E2F4', sun: '#C4E7F6', boat: '#CDEAD5', santa: '#C5E6CF', sheep: '#C6E6B8', angel: '#F8D5E1', tree: '#F6D2CB',
  rainbow: '#C6E6F8', trumpet: '#DDD0F2', moon: '#3D4F8F', heart: '#FCD5E3', shark: '#C6E8F5', hat: '#F7D6DE', flower: '#CEECCA',
  banjo: '#FBDCBE', bird: '#CBE7F7', blocks: '#F2E2C6', mountain: '#D5E1F4',
};

// Songs made in the app become normal songs, in parts of up to 16 notes.
function fromSaved(saved) {
  const all = saved.notes.map(([note, seconds]) => ({ note, beats: seconds, text: NOTE_NAMES[note], joins: false }));
  const parts = [];
  for (let i = 0; i < all.length; i += 16) parts.push([all.slice(i, i + 16)]);
  return { id: saved.id, title: saved.title, art: saved.art, theme: 'mine', bpm: 60, parts, saved };
}
const isSaved = (x) => x && typeof x.id === 'string' && typeof x.title === 'string' && Object.hasOwn(ART, x.art)
  && Array.isArray(x.notes) && x.notes.length > 0 && x.notes.every(([n, t]) => BAR.has(n) && t > 0 && t < 10);
let mySongs = store.read('my-songs', Array.isArray, []).filter(isSaved).map(fromSaved);

function storeMySongs(list) {
  const text = JSON.stringify(list.map((s) => s.saved));
  store.set('my-songs', text);
  if (store.get('my-songs') !== text) return false; // the phone refused to keep it
  mySongs = list;
  return true;
}

// A practice step is a song too. Its words are the names of the colours.
const practice = STEPS.filter((s) => s.notes).map((s) => ({
  id: s.id, title: s.title, bpm: 84, practice: true,
  parts: [[parseLine(s.notes.split(' ').join(' | '))]],
}));
const findSong = (id) => [...SONGS, ...mySongs, ...practice].find((s) => s.id === id);
const path = STEPS.map((s) => s.song ?? s.id);
const starsOf = (id) => clamp(0, Math.round(Number(stars[id]) || 0), 3);
const nextStep = () => path.find((id) => !starsOf(id)) ?? path[0];

let song = SONGS[0];
let part = 0;
let from = 'songs'; // where to go back to: 'songs' or 'learn'

function openSong(id, origin) {
  song = findSong(id) ?? SONGS[0];
  part = 0;
  at = 0;
  from = origin;
  show('play');
}

// ---------- Making a song ----------

const MAX_NOTES = 200;
let take = [];         // the song being made: [note, seconds until the next one]
let takeAt = 0;        // when its last note was played
let takePicture = PICTURES[0];

function addToTake(i) {
  if (timer) stopTake();
  if (take.length >= MAX_NOTES) { toast('A música já está muito comprida'); return; }
  const now = performance.now();
  // Long pauses are shortened, so stopping to think doesn't spoil the song.
  if (take.length) take.at(-1)[1] = Math.round(clamp(0.12, (now - takeAt) / 1000, 2) * 100) / 100;
  take.push([BARS[i].note, 1]);
  takeAt = now;
  showTake();
}

function showTake() {
  const tape = $('#tape');
  tape.innerHTML = take.length
    ? take.map(([note]) => `<i style="background:${BAR.get(note).color};height:${34 - BAR.get(note).index * 2}px"></i>`).join('')
    : 'Toca a tua música';
  tape.scrollLeft = 1e6;
  for (const id of ['undo', 'replay', 'keep']) viewBox.querySelector(`[data-do="${id}"]`).disabled = !take.length;
}

function stopTake() {
  clearTimeout(timer);
  timer = 0;
  viewBox.querySelector('[data-do="replay"]').innerHTML = `${ICONS.play}Ouvir`;
}

function playTake() {
  if (timer) { stopTake(); return; }
  viewBox.querySelector('[data-do="replay"]').innerHTML = `${ICONS.stop}Parar`;
  const step = (i) => {
    if (i >= take.length) { stopTake(); return; }
    strike(BAR.get(take[i][0]).index, 0.9);
    timer = setTimeout(() => step(i + 1), take[i][1] * 1000);
  };
  step(0);
}

function saveTake() {
  const field = $('#song-name');
  field.blur();
  const title = field.value.trim() || field.placeholder;
  const made = fromSaved({ id: `mine-${Date.now()}`, title, art: takePicture, notes: take });
  if (!storeMySongs([...mySongs, made])) { toast('Não foi possível guardar neste iPhone'); return; }
  take = [];
  pickTheme('mine');
  toast('Música guardada!');
}

// ---------- Playing: the notes and the colours glide together ----------

let player = null;
let timer = 0;
let at = 0;        // which note of the part we are on
let slow = false;

function makePlayer() {
  const flow = viewBox.querySelector('.flow'), lane = viewBox.querySelector('.notes'), progress = viewBox.querySelector('.progress i');
  const hear = viewBox.querySelector('[data-do="hear"]'), barList = [...viewBox.querySelectorAll('.bar')];
  const SPOT = Math.round(G.W * 0.35), GAP = song.practice ? 132 : 104;
  let notes = [], marks = [];
  let n = 0, pos = 0, start = 0, t0 = 0, length = 1, frame = 0, quick = false, listening = false, finished = false, lastTap = 0;

  const word = (note) => (song.practice ? BAR.get(note.note).name : note.text + (note.joins ? '-' : ''));
  const colorAt = (k) => BAR.get(notes[clamp(0, k, notes.length - 1)].note).color;

  // The notes' colours lie side by side with a soft blend between them, and the
  // screen glides over them. In fast songs the bands are narrower, so several
  // colours flow past together instead of the whole screen switching.
  const draw = () => {
    const solid = quick ? 190 : G.W + 60, soft = quick ? 300 : 460, step = solid + soft;
    const left = pos * step + solid / 2 - (quick ? SPOT : G.W / 2), stops = [];
    for (let k = Math.floor(pos) - 3; k <= pos + 5; k += 1) stops.push(`${colorAt(k)} ${(k * step - left).toFixed(1)}px`, `${colorAt(k)} ${(k * step + solid - left).toFixed(1)}px`);
    flow.style.background = `linear-gradient(90deg, ${stops.join(',')})`;
    lane.style.transform = `translateX(${SPOT - pos * GAP}px)`;
  };
  const tick = (now) => {
    const t = clamp(0, (now - t0) / length, 1), eased = quick ? t : 1 - (1 - t) ** 3;
    pos = start + (n - start) * eased;
    draw();
    frame = t < 1 ? requestAnimationFrame(tick) : 0;
    if (!frame) paint(colorAt(n));
  };
  const light = () => {
    const now = BAR.get(notes[n].note).index;
    barList.forEach((bar, i) => bar.classList.toggle('lit', i === now));
    marks.forEach((mark, i) => mark.classList.toggle('past', i < n));
    progress.style.width = `${(100 * n) / notes.length}%`;
    stage.dataset.note = notes[n].note;
    if (!listening) at = n;
  };
  const load = (lines, first = 0) => {
    notes = lines.flat();
    n = pos = clamp(0, first, notes.length - 1);
    lane.innerHTML = notes.map((note, i) => `<span class="n ${BAR.get(note.note).paint === 'white' ? 'pale' : ''}" style="left:${i * GAP}px;background:${BAR.get(note.note).color}">${wordsOn ? `<em>${safeText(word(note))}</em>` : ''}</span>`).join('');
    marks = [...lane.children];
    draw();
    light();
    paint(colorAt(n));
  };
  const forward = (gap) => {
    if (n + 1 >= notes.length) return false;
    n += 1;
    quick = gap < 420;
    start = pos;
    t0 = performance.now();
    length = calm.matches ? 1 : quick ? gap * 1.15 : 560;
    if (!frame) frame = requestAnimationFrame(tick);
    light();
    return true;
  };

  const press = (bar) => {
    if (listening || finished) return;
    const want = BAR.get(notes[n].note).index, now = performance.now(), gap = now - lastTap;
    if (bar !== null) strike(bar, 0.9);
    if (bar !== null && bar !== want) {
      // Any bar may be played. The one that comes next just gives a little wave.
      animate(barList[want], [{ translate: '0 0' }, { translate: '0 -7px' }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' });
      return;
    }
    // Several fingers landing together count as one.
    if (gap < 250) return;
    lastTap = now;
    if (bar === null && soundOn) playNote(notes[n].note, { volume: 0.6 });
    if (forward(gap)) return;
    finished = true;
    progress.style.width = '100%';
    timer = setTimeout(finishPart, 650);
  };

  const sing = () => {
    const beat = (60000 / song.bpm) * (slow ? 1.7 : 1), gap = notes[n].beats * beat;
    strike(BAR.get(notes[n].note).index, 0.9);
    timer = setTimeout(() => {
      if (forward(Math.min(gap, (notes[n + 1]?.beats ?? 9) * beat))) sing(); else quiet();
    }, gap);
  };
  const quiet = () => { // back to the start, ready to play
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
    listening = false;
    quick = false;
    hear.innerHTML = `${ICONS.speaker}Ouvir`;
    load(song.parts[part]);
  };
  const hearIt = () => {
    if (listening) { quiet(); return; }
    if (finished) return;
    cancelAnimationFrame(frame);
    frame = 0;
    listening = true;
    quick = false;
    hear.innerHTML = `${ICONS.stop}Parar`;
    load(song.parts.flat());
    timer = setTimeout(sing, 450);
  };

  load(song.parts[part], at);
  return { press, hearIt, stop() { cancelAnimationFrame(frame); clearTimeout(timer); } };
}

function finishPart() {
  stars[song.id] = Math.min(3, starsOf(song.id) + 1);
  store.set('stars', JSON.stringify(stars));
  at = 0;
  show('done');
  playRun(['C', 'E', 'G', "C'"], 0.12, 0.6);
}

// ---------- What each screen looks like ----------

let picked = 0;      // the bar being coloured in "Pais"

const rail = () => `<nav class="rail" aria-label="Menu">${[['learn', 'Aprender', ICONS.path], ['songs', 'Músicas', ICONS.songs], ['free', 'Xilofone', ICONS.xylo], ['settings', 'Pais', ICONS.gear]]
  .map(([id, text, icon]) => `<button data-go="${id}" class="${view === id ? 'on' : ''} ${id === 'settings' ? 'last' : ''}">${icon}${text}</button>`).join('')}</nav>`;
const starIcon = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill="${on ? '#FFC83D' : '#EBDDC6'}"/></svg>`;
const threeStars = (id) => `<span class="stars" role="img" aria-label="${starsOf(id)} de 3 estrelas">${[1, 2, 3].map((n) => starIcon(starsOf(id) >= n)).join('')}</span>`;
const closeButton = (go) => `<button class="round" data-go="${go}" aria-label="Voltar">${ICONS.close}</button>`;
const pictureOf = (s) => {
  if (s.art) return ART[s.art];
  const colours = [...new Set(s.parts.flat(2).map((n) => BAR.get(n.note)))];
  const gap = colours.length > 5 ? 1.5 : 4, w = Math.min(14, (58 - gap * (colours.length - 1)) / colours.length), left = 29 - (colours.length * (w + gap) - gap) / 2;
  return `<svg viewBox="0 0 58 58" aria-hidden="true">${colours.map((b, i) => `<rect x="${left + i * (w + gap)}" y="${3 + i * 1.6}" width="${w}" height="${52 - i * 3.2}" rx="${Math.min(6, w / 2)}" fill="${b.color}" ${b.paint === 'white' ? 'stroke="#D8C8AE"' : ''}/>`).join('')}</svg>`;
};
// The big xylophone. A finger can also slide over the bars.
const instrument = () => `<div class="big" style="left:${sideLeft() + 14}px">${xylophone(G.W - sideLeft() - sideRight() - 28, G.H - 78 - Math.max(27, G.bottom + 6))}</div>`;

const VIEWS = {
  gift: () => `<div class="gift" role="button" tabindex="0" aria-label="Abrir o presente">
      <div class="snow" aria-hidden="true">${Array.from({ length: 24 }, () => { const size = 6 + Math.random() * 12; return `<i style="width:${size}px;height:${size}px;left:${Math.random() * 100}%;--time:${7 + Math.random() * 7}s;--delay:${-Math.random() * 14}s"></i>`; }).join('')}</div>
      <p class="gift-hello">Feliz Natal${name ? `,<br>${safeText(name)}` : ''}!</p>
      <div class="gift-wrap"><div class="gift-bars" aria-hidden="true">${BARS.map((b, i) => `<i style="background:${b.color};height:${100 - i * 5}%;--i:${i}"></i>`).join('')}</div>${GIFT}<div class="gift-tag">${name ? `Para a ${safeText(name)}` : '♥'}</div></div></div>`,

  learn() {
    const next = nextStep();
    const node = (id) => {
      const s = findSong(id), done = starsOf(id);
      const ring = done ? `<circle cx="54" cy="54" r="50" fill="none" stroke="#1FB58F" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(314 * done) / 3} 400"/>` : '';
      const badge = done ? `<span class="badge">${ICONS.check}</span>` : id === next ? `<span class="badge next">${ICONS.play}</span>` : '';
      return `<button class="node" data-step="${id}"><span class="disc"><span class="in">${pictureOf(s)}</span><svg class="ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="50" fill="none" stroke="#EBDDC6" stroke-width="7"/>${ring}</svg>${badge}</span>${s.title}</button>`;
    };
    return `${rail()}<div class="main"><div class="hello"><i>${ART.bird}</i>Olá${name ? `, ${safeText(name)}` : ''}</div>
      <div class="path scroll">${path.map(node).join('')}</div>
      <div class="under"><button class="cta" data-step="${next}">${ICONS.play}${path.some(starsOf) ? 'Continuar' : 'Começar'}</button>
      ${store.get('settings-seen') === 'yes' ? '' : '<button class="tip" data-go="settings">As cores não são iguais às do teu xilofone? <u>Muda-as aqui.</u></button>'}</div></div>`;
  },

  songs() {
    const list = theme === 'fav' ? favourites.map(findSong).filter(Boolean) : [...SONGS, ...mySongs].filter((s) => s.theme === theme);
    const card = (s) => {
      const loved = favourites.includes(s.id), title = safeText(s.title);
      return `<div class="song" data-song="${s.id}"><button class="pic" style="background:${TINTS[s.art]}" data-play="${s.id}" aria-label="Tocar ${title}">${ART[s.art]}</button><b>${title}</b>
        <div class="foot">${s.saved ? `<button class="bin" data-delete="${s.id}" aria-label="Apagar">${ICONS.trash}</button>` : threeStars(s.id)}
        <button data-listen="${s.id}" aria-label="Ouvir ${title}">${ICONS.speaker}</button><button data-heart="${s.id}" class="${loved ? 'on' : ''}" aria-label="Favorita" aria-pressed="${loved}">${ICONS.heart}</button></div></div>`;
    };
    const empty = theme === 'fav' && !list.length ? '<p class="empty">Toca no coração de uma música para a guardares aqui.</p>' : '';
    return `${rail()}<div class="main"><div class="tabs" role="group" aria-label="Temas"><button data-theme="fav" class="heart ${theme === 'fav' ? 'on' : ''}" aria-label="Favoritas">${ICONS.heart}</button>${THEMES.map((t) => `<button data-theme="${t.id}" class="${theme === t.id ? 'on' : ''}">${t.name}</button>`).join('')}</div>
      <div class="cards scroll">${theme === 'mine' ? `<button class="song new" data-go="create"><span>${ICONS.plus}Criar música</span></button>` : ''}${list.map(card).join('')}${empty}</div></div>`;
  },

  play() {
    const deck = Math.round(G.H * 0.505), w = G.W - sideLeft() - sideRight() - 28;
    return `<div class="flow"></div>${closeButton(from)}<div class="progress"><i></i></div>
      <div class="pills"><button class="pill ${slow ? 'on' : ''}" data-do="slow" aria-pressed="${slow}">${ICONS.slow}Lento</button><button class="pill" data-do="hear">${ICONS.speaker}Ouvir</button></div>
      <div class="lane" style="top:${Math.round((G.H - deck + 66) / 2 - 49)}px"><div class="spot" style="left:${Math.round(G.W * 0.35) - 40}px"></div><div class="notes"></div></div>
      <div class="deck" style="height:${deck}px;padding-left:${sideLeft() + 14}px">${xylophone(w, deck - 14 - Math.max(22, G.bottom + 5))}</div>`;
  },

  done() {
    const more = part + 1 < song.parts.length;
    const [act, text, icon] = more ? ['more', 'Continuar', ICONS.play] : from === 'learn' ? ['step', 'Continuar', ICONS.play] : ['songs', 'Mais músicas', ICONS.songs];
    const bits = Array.from({ length: 26 }, (_, i) => `<i style="background:${BARS[i % 8].color};left:${Math.random() * 100}%;--delay:${Math.random() * 0.6}s;--time:${1.9 + Math.random() * 1.2}s;--spin:${(Math.random() - 0.5) * 900}deg;${i % 3 ? '' : 'border-radius:50%'}"></i>`).join('');
    return `<div class="confetti" aria-hidden="true">${bits}</div>${closeButton(from)}<div class="end">${threeStars(song.id)}
      <div class="pic" style="background:${song.art ? TINTS[song.art] : '#fff'}">${pictureOf(song)}</div>
      <div class="row"><button data-do="again">${ICONS.again}Outra vez</button><button class="main-b" data-do="${act}">${icon}${text}</button></div></div>`;
  },

  free: () => `${closeButton('songs')}<div class="pills"><button class="pill" data-go="create">${ICONS.record}Gravar</button></div>${instrument()}`,

  create: () => `${closeButton('songs')}<div class="tape" id="tape"></div><div class="pills"><button class="pill" data-do="undo">${ICONS.undo}Desfazer</button><button class="pill" data-do="replay">${ICONS.play}Ouvir</button><button class="pill good" data-do="keep">${ICONS.check}Guardar</button></div>${instrument()}`,

  save: () => `<div class="save">${closeButton('create')}<h2>Guardar a música</h2>
      <div class="save-row"><input type="text" id="song-name" maxlength="40" autocomplete="off" enterkeyhint="done" aria-label="Nome da música" placeholder="A minha música ${mySongs.length + 1}"><button class="cta" data-do="save">${ICONS.check}Guardar</button></div>
      <div class="pictures">${PICTURES.map((art, i) => `<button data-picture="${art}" style="background:${TINTS[art]}" aria-label="Desenho ${i + 1}" aria-pressed="${art === takePicture}">${ART[art]}</button>`).join('')}</div></div>`,

  settings() {
    const width = G.W - railWidth() - 42 - Math.max(34, G.right) - 14;
    const option = (id, on, icon, text) => `<button data-toggle="${id}" role="switch" aria-checked="${on}" class="${on ? 'on' : ''}">${icon}${text}<u></u></button>`;
    return `${rail()}<div class="main"><div class="set scroll"><h2>As cores do teu xilofone</h2>
      <div class="picker">${xylophone(width, 124, { names: false, lit: picked })}</div>
      <div class="swatches">${Object.entries(PAINTS).map(([id, p]) => `<button data-paint="${id}" style="background:${p.color}" class="${BARS[picked].paint === id ? 'on' : ''} ${id === 'white' ? 'white' : ''}" aria-label="${p.name}"></button>`).join('')}</div>
      <div class="options">${option('sound', soundOn, ICONS.speaker, 'A app também toca a nota')}${option('words', wordsOn, ICONS.text, 'Mostrar as palavras')}<button data-do="gift">${ICONS.gift}Ver o presente outra vez</button><button data-do="reset">${ICONS.undo}Voltar às cores iniciais</button></div>
      <h3>Como tocar em conjunto</h3><p>Bate primeiro tu na lâmina que está marcada e deixa-a imitar. Depois toca no ecrã para passar à nota seguinte. Não há notas erradas.</p>
      <h3>Para não sair da app sem querer</h3><p>No iPhone, abre Definições, Acessibilidade, Acesso guiado e liga-o. Depois, com esta app aberta, carrega três vezes no botão lateral. Para sair, carrega outra vez três vezes.</p>
      <p class="version">Versão ${VERSION} · ${screen.width}×${screen.height} · ${G.W}×${G.H}</p></div></div>`;
  },
};

const AFTER = {
  play() { player = makePlayer(); },
  create: showTake,
  learn(kept) {
    if (kept) return;
    const node = viewBox.querySelector(`.node[data-step="${nextStep()}"]`), box = viewBox.querySelector('.path');
    box.scrollLeft = node.offsetLeft - box.clientWidth / 2 + node.offsetWidth / 2;
  },
};

// ---------- What the buttons do ----------

let deleting = '';   // the song waiting for a second tap

function pickTheme(id) {
  theme = id;
  store.set('theme', id);
  show('songs');
  viewBox.querySelector('.cards').scrollLeft = 0;
}

const ACTIONS = {
  go(id) {
    if (id === 'settings') { picked = 0; store.set('settings-seen', 'yes'); }
    show(id);
  },
  step: (id) => openSong(id, 'learn'),
  play: (id) => openSong(id, 'songs'),
  listen(id) { openSong(id, 'songs'); player.hearIt(); },
  theme: pickTheme,
  heart(id) {
    favourites = favourites.includes(id) ? favourites.filter((x) => x !== id) : [...favourites, id];
    store.set('favourites', JSON.stringify(favourites));
    show('songs');
  },
  delete(id) {
    if (deleting !== id) {
      deleting = id;
      viewBox.querySelector(`[data-delete="${id}"]`).classList.add('sure');
      toast('Toca outra vez para apagar esta música');
      return;
    }
    deleting = '';
    storeMySongs(mySongs.filter((s) => s.id !== id));
    favourites = favourites.filter((x) => x !== id);
    store.set('favourites', JSON.stringify(favourites));
    show('songs');
    toast('Música apagada');
  },
  picture(art) {
    takePicture = art;
    viewBox.querySelectorAll('[data-picture]').forEach((el) => el.setAttribute('aria-pressed', el.dataset.picture === art));
  },
  paint(id) {
    setPaints(BARS.map((bar, i) => (i === picked ? id : bar.paint)));
    store.set('paints', JSON.stringify(BARS.map((bar) => bar.paint)));
    picked = Math.min(picked + 1, BARS.length - 1); // on to the next bar
    show('settings', { again: true });
  },
  toggle(id) {
    if (id === 'sound') soundOn = !soundOn; else wordsOn = !wordsOn;
    store.set(id, (id === 'sound' ? soundOn : wordsOn) ? 'on' : 'off');
    show('settings', { again: true });
  },
};

const DO = {
  slow() { slow = !slow; at = 0; show('play'); },
  hear: () => player.hearIt(),
  again() { if (part + 1 >= song.parts.length) part = 0; show('play'); },
  more() { part += 1; show('play'); },
  step() { openSong(path[path.indexOf(song.id) + 1] ?? path[0], 'learn'); },
  songs: () => show('songs'),
  undo() { stopTake(); take.pop(); showTake(); },
  replay: playTake,
  keep() { stopTake(); takePicture = PICTURES[mySongs.length % PICTURES.length]; show('save'); },
  save: saveTake,
  gift: openGift,
  reset() { setPaints(CONFIG.bars.map((bar) => bar.paint)); store.set('paints', ''); picked = 0; show('settings', { again: true }); },
};

function press(button) {
  // Eager tapping at the end of a song must not skip the party.
  if (performance.now() - shownAt < (view === 'done' ? 1000 : 300)) return;
  if (!button.dataset.delete) deleting = '';
  for (const [key, action] of Object.entries(ACTIONS)) if (key in button.dataset) { action(button.dataset[key]); return; }
  DO[button.dataset.do]?.();
}

// ---------- Touch ----------

const inside = (el, e) => {
  const r = el.getBoundingClientRect();
  return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
};

// Which bar is under a finger, also a little above and below the shorter bars.
function barUnder(e) {
  const svg = viewBox.querySelector('.xylo');
  if (!svg || !inside(svg, e)) return null;
  const r = svg.getBoundingClientRect();
  const along = G.turned ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
  return clamp(0, Math.floor(along * 8), 7);
}

const fingers = new Map(); // finger -> the button or bar it is on

stage.addEventListener('pointerdown', (e) => {
  const button = e.target.closest('button');
  if (button) { fingers.set(e.pointerId, { button }); button.classList.add('pressed'); return; }
  if (e.target.closest('input')) return;
  if (view === 'gift') { tapGift(); return; }
  const bar = barUnder(e);
  if (view === 'play') {
    if (bar !== null || !e.target.closest('.deck')) player.press(bar);
  } else if (bar !== null && (view === 'free' || view === 'create')) {
    fingers.set(e.pointerId, { bar });
    strike(bar);
    if (view === 'create') addToTake(bar);
  } else if (bar !== null && view === 'settings') {
    fingers.set(e.pointerId, { choose: bar });
  }
});

stage.addEventListener('pointermove', (e) => {
  const finger = fingers.get(e.pointerId);
  if (finger?.bar === undefined) return;
  const bar = barUnder(e);
  if (bar === null || bar === finger.bar) return;
  finger.bar = bar;
  strike(bar);
  if (view === 'create') addToTake(bar);
});

// Small hands press long and slide, which a normal "click" often misses. This
// counts as a tap whenever the finger lifts while still on the button.
stage.addEventListener('pointerup', (e) => {
  const finger = fingers.get(e.pointerId);
  fingers.delete(e.pointerId);
  finger?.button?.classList.remove('pressed');
  if (finger?.button?.isConnected && !finger.button.disabled && inside(finger.button, e)) press(finger.button);
  else if (finger?.choose !== undefined && view === 'settings') { picked = finger.choose; show('settings', { again: true }); }
});
stage.addEventListener('pointercancel', (e) => {
  fingers.get(e.pointerId)?.button?.classList.remove('pressed');
  fingers.delete(e.pointerId);
});
stage.addEventListener('click', (e) => { // keyboard, VoiceOver
  const button = e.target.closest('button');
  if (e.detail === 0 && button && !button.disabled) press(button);
});
stage.addEventListener('keydown', (e) => {
  if (e.target.id === 'song-name' && e.key === 'Enter') e.target.blur();
  if (view === 'gift' && (e.key === 'Enter' || e.key === ' ')) tapGift();
});
stage.addEventListener('focusout', (e) => { if (e.target.id === 'song-name') window.scrollTo(0, 0); }); // iOS leaves the page moved

// ---------- The present ----------

let giftTaps = 0;
let giftOpenedAt = 0;
let giftTapAt = 0;

function openGift() {
  giftTaps = 0;
  giftOpenedAt = 0;
  show('gift');
}

function tapGift() {
  const now = performance.now(), box = viewBox.querySelector('.gift');
  if (giftOpenedAt) {
    if (now - giftOpenedAt > 2600) show('learn');
    return;
  }
  if (now - giftTapAt < 250) return;
  giftTapAt = now;
  giftTaps += 1;
  if (giftTaps < 3) {
    playNote(giftTaps === 1 ? 'C' : 'E', { volume: 0.7 });
    const turn = giftTaps * 4;
    animate(viewBox.querySelector('.gift-wrap'), [
      { transform: 'rotate(0)' }, { transform: `rotate(-${turn}deg) scale(1.03)` },
      { transform: `rotate(${turn}deg) scale(1.03)` }, { transform: 'rotate(0)' },
    ], { duration: 520, easing: 'ease-in-out' });
    box.classList.add(`tap-${giftTaps}`);
    return;
  }
  giftOpenedAt = now;
  store.set('gift', 'opened');
  box.classList.add('open');
  playRun(BARS.map((b) => b.note), 0.12, 0.7);
}

// ---------- Start ----------

for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = ICONS[el.dataset.icon];

// iPhones only unlock sound when a finger lifts, so listen to all of these.
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
  document.addEventListener(type, wakeAudio, { capture: true, passive: true });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sleepAudio();
    if (view === 'play') show('play', { again: true }); // stops listening, keeps the place
    if (view === 'create') stopTake();
  } else if (wantAwake) {
    keepAwake();
  }
});

// No zooming, page scrolling, or long-press menus.
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest?.('.scroll')) e.preventDefault();
}, { passive: false });

document.documentElement.classList.toggle('on-home-screen', onHomeScreen);
for (const type of ['resize', 'orientationchange', 'pageshow']) window.addEventListener(type, fit);
setTimeout(fit, 400); // iOS sometimes settles on the final size a moment later
fit();

const start = () => { if (store.get('gift') === 'opened') show('learn'); else openGift(); };
$('#skip-install').addEventListener('click', start);

if (isRealApp || onHomeScreen) {
  start();
} else {
  // Links opened inside other apps use a browser that can't install anything.
  const ua = navigator.userAgent;
  $('#open-in-safari').hidden = !(/iPhone|iPad/.test(ua) && !/Safari\//.test(ua));
  $('#install').hidden = false;
}

if (!isRealApp && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
