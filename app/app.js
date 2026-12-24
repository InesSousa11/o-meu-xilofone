import { CONFIG, PAINTS } from './config.js';
import { SONGS, THEMES, NOTE_NAMES } from './songs.js';
import { ART, ICONS, GIFT } from './art.js';
import { AVATARS } from './avatars.js';
import { CHOICES, FIRST_PERSON, LIGHT, READY_PERSON, drawPerson, savedPerson } from './person.js';
import { wakeAudio, sleepAudio, playNote, playRun } from './audio.js';

const VERSION = 10; // the same in news.json, which says what changed, and in style.css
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

// Who plays. The present is only for the person the app was made for.
const giftName = CONFIG.name.trim();
let name = store.get('name') ?? giftName;
// The character they made. When the app was made for someone, theirs is ready.
let person = savedPerson(store.read('person', (v) => typeof v === 'object', null)) ?? (giftName ? READY_PERSON : null);
const isAvatar = (id) => (id === 'person' ? person !== null : Object.hasOwn(AVATARS, id ?? ''));
let avatar = isAvatar(store.get('avatar')) ? store.get('avatar') : person ? 'person' : Object.keys(AVATARS)[0];

const BARS = CONFIG.bars.map((bar, index) => ({ ...bar, index, ...PAINTS[bar.paint] }));
const BAR = new Map(BARS.map((bar) => [bar.note, bar]));

const isPaints = (v) => Array.isArray(v) && v.length === BARS.length && v.every((p) => Object.hasOwn(PAINTS, p));
const setPaints = (paints) => paints.forEach((paint, i) => Object.assign(BARS[i], { paint, ...PAINTS[paint] }));
setPaints(store.read('bar-paints', isPaints, CONFIG.bars.map((bar) => bar.paint)));

let favourites = store.read('favourites', (v) => Array.isArray(v) && v.every((x) => typeof x === 'string'), []);
let theme = 'kids'; // the app always opens on the children's songs

// ---------- The screen ----------
//
// The app works upright and sideways. Everything is drawn 393 units wide when
// upright, or 393 units high when sideways, and scaled to the phone.

const G = { W: 393, H: 852, tall: true, top: 0, left: 0, right: 0, bottom: 0 };
let view = '';
let shownAt = 0; // when the screen appeared, to ignore leftover taps
let gap = 0;     // height of the strip at the bottom that iOS doesn't let the app draw on

// `below` colours that strip, so that it looks like part of the screen.
function paint(color, below = color) {
  document.documentElement.style.backgroundColor = gap ? below : color;
  document.body.style.backgroundColor = color;
  $('meta[name="theme-color"]').content = color;
}

function fit() {
  const { width, height } = document.body.getBoundingClientRect();
  const tall = height > width;
  const scale = tall ? Math.min(width / 393, height / 690) : Math.min(height / 393, width / 740);

  // iOS 26 can give a home screen app less height than the screen really has
  // (WebKit bug 301108). What it hides already covers part of the safe area.
  const missing = onHomeScreen && tall ? screen.height - height : 0;
  gap = missing > 0 && missing < 130 ? missing : 0;

  const edge = getComputedStyle($('#edges'));
  const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat(edge[`padding${side}`]) || 0);
  const next = {
    W: Math.round(width / scale),
    H: Math.round(height / scale),
    tall,
    top: Math.round(top / scale),
    left: Math.round(left / scale),
    right: Math.round(right / scale),
    bottom: Math.round(Math.max(0, bottom - gap) / scale),
  };
  const changed = Object.keys(next).some((k) => next[k] !== G[k]);
  Object.assign(G, next);
  stage.style.width = `${G.W}px`;
  stage.style.height = `${G.H}px`;
  stage.style.transform = `scale(${scale})`;
  stage.classList.toggle('tall', tall);
  for (const [k, v] of Object.entries({ w: G.W, h: G.H, t: G.top, l: G.left, r: G.right, b: G.bottom })) stage.style.setProperty(`--${k}`, `${v}px`);
  // Not while typing a name: the keyboard also changes the size of the screen.
  if (!changed || !view || document.activeElement?.matches('input')) return;
  if (player) player.redraw(); else show(view, { again: true }); // a song goes on when the phone is turned
}

const sideLeft = () => Math.max(22, G.left);
const sideRight = () => Math.max(22, G.right);
const topBar = () => (G.tall ? Math.max(18, G.top + 6) : 18);

function show(next, { again = false } = {}) {
  const box = viewBox.querySelector('.scroll');
  const keep = view === next && box ? [box.scrollLeft, box.scrollTop] : null;
  const typed = again ? $('#song-name, #who')?.value : undefined;
  player?.stop();
  player = null;
  if (!again || next !== 'create') { clearTimeout(timer); timer = 0; }
  $('#install').hidden = true;
  stage.hidden = false;
  if (!again) { $('#toast').hidden = true; shownAt = performance.now(); }
  view = next;
  stage.dataset.view = next;
  stage.style.setProperty('--bar', `${topBar()}px`);
  viewBox.innerHTML = VIEWS[next]();
  const now = viewBox.querySelector('.scroll');
  if (keep && now) [now.scrollLeft, now.scrollTop] = keep;
  if (typed !== undefined && $('#song-name, #who')) $('#song-name, #who').value = typed;
  if (next === 'gift') paint(PINE);
  else paint(CREAM, viewBox.querySelector('.menu') ? '#FFFFFF' : CREAM);
  AFTER[next]?.();
  showNews();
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
const barGap = (w) => w * 0.013;
const barWidth = (w) => (w - barGap(w) * 7) / 8;
const barMiddle = (w, i) => i * (barWidth(w) + barGap(w)) + barWidth(w) / 2;
function xylophone(w, h, { names = true, lit = -1 } = {}) {
  drawings += 1;
  const id = `x${drawings}`, gap = barGap(w), bw = barWidth(w), radius = Math.min(16, bw * 0.2), wood = Math.min(24, h * 0.085);
  const rail = (a, b) => `<path d="M-14 ${h * a}L${w + 14} ${h * b}" stroke="url(#${id}w)" stroke-width="${wood}" stroke-linecap="round"/><path d="M-14 ${h * a - wood * 0.2}L${w + 14} ${h * b - wood * 0.2}" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>`;
  const bar = (b, i) => {
    const bh = h * (1 - i * 0.05), x = i * (bw + gap), y = (h - bh) / 2, cx = x + bw / 2;
    const box = `x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${radius}"`;
    const screw = (cy) => `<circle cx="${cx}" cy="${cy + 1.5}" r="7.5" fill="#000" opacity=".2"/><circle cx="${cx}" cy="${cy}" r="7" fill="#E4E9ED"/><path d="M${cx - 3.5} ${cy}h7" stroke="#8E9AA5" stroke-width="2" stroke-linecap="round"/>`;
    return `<g class="bar ${i === lit ? 'lit' : ''}" data-bar="${i}"><rect x="${x}" y="${y + 5}" width="${bw}" height="${bh}" rx="${radius}" fill="#000" opacity=".2"/><rect class="metal" ${box} fill="${b.color}"/><rect ${box} fill="url(#${id}s)"/>
      ${screw(y + Math.min(32, h * 0.1))}${screw(y + bh - Math.min(32, h * 0.1))}
      ${names ? `<text x="${cx}" y="${h / 2 + 8}" text-anchor="middle" font-size="${clamp(16, bw * 0.29, 23)}" font-weight="700" fill="${b.ink}">${b.label}</text>` : ''}</g>`;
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

// ---------- Songs, and the ones made here ----------

const TINTS = {
  duck: '#BFE5F5', balloon: '#FFDDB0', star: '#3D4F8F', cow: '#C6E6B8', guitar: '#F9CFC1', bell: '#D5CBF0', bread: '#FBDFB8',
  bus: '#C6E2F4', sun: '#C4E7F6', boat: '#CDEAD5', santa: '#C5E6CF', sheep: '#C6E6B8', angel: '#F8D5E1', tree: '#F6D2CB',
  rainbow: '#C6E6F8', trumpet: '#DDD0F2', moon: '#3D4F8F', heart: '#FCD5E3', shark: '#C6E8F5', hat: '#F7D6DE', flower: '#CEECCA',
  banjo: '#FBDCBE', bird: '#CBE7F7', blocks: '#F2E2C6', mountain: '#D5E1F4', train: '#D3EBC8', car: '#CDE9F5', rocket: '#3D4F8F',
  plane: '#FFE7A6', butterfly: '#D3EBC8', ladybug: '#CFEBD3', fish: '#C6E8F5', dino: '#FFE1C2', strawberry: '#FCE0E6', icecream: '#D4ECF7',
  cake: '#E6DAF6', bridge: '#CDE9F5', house: '#C9E9F6', umbrella: '#D6E4F5', crown: '#F6D2E0', ball: '#FFE7A6', drum: '#FBDDC4',
};
// Songs made here can use any drawing, the animals of the profile included.
for (const [id, a] of Object.entries(AVATARS)) { ART[id] ??= a.art; TINTS[id] ??= a.back; }
const PICTURES = ['heart', ...Object.keys(ART).filter((id) => id !== 'heart')];

// Songs made in the app become normal songs: lines of 8 notes, parts of 2 lines.
function fromSaved(saved) {
  const all = saved.notes.map(([note, seconds]) => ({ note, beats: seconds, text: NOTE_NAMES[note], joins: false }));
  const lines = [], parts = [];
  for (let i = 0; i < all.length; i += 8) lines.push(all.slice(i, i + 8));
  for (let i = 0; i < lines.length; i += 2) parts.push(lines.slice(i, i + 2));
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

const findSong = (id) => [...SONGS, ...mySongs].find((s) => s.id === id);

let song = SONGS[0];
let part = 0;

function openSong(id) {
  song = findSong(id) ?? SONGS[0];
  part = 0;
  at = 0;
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

// ---------- Playing ----------
//
// The whole screen takes the colour of the bar to hit, and the notes fall onto
// their bars in the rhythm of the song, in lanes above the xylophone.
//
// When the phone is turned, only the drawing is made again (`attach`). The song
// itself, its timers and its place stay as they are.

let player = null;
let timer = 0;
let at = 0;        // which note of the part we are on
let slow = false;

function makePlayer() {
  // What is on the screen now
  let flow, words, scene, hear, hero, mallet, arm, barList, sky, drops, lanes, room, perBeat;
  // The song
  let notes = [], starts = [], shownLine = null;
  let n = 0, listening = false, finished = false, lastTap = 0;

  const barOf = (k) => BAR.get(notes[k].note).index;
  const colorAt = (k) => BAR.get(notes[clamp(0, k, notes.length - 1)].note).back;
  const beat = () => (60000 / song.bpm) * (slow ? 1.7 : 1);

  // ----- The falling notes. The song has its own clock, counted in beats, and a
  // note touches its bar when the clock reaches it. While listening the clock runs
  // on. While playing it runs to the next note, and waits there for the child.
  const clock = { from: 0, to: 0, t0: 0, ms: 1 };
  let struck = -1; // the last note that was hit
  const clockAt = (now) => clock.from + (clock.to - clock.from) * clamp(0, (now - clock.t0) / clock.ms, 1);
  const run = (from, to, t0, ms) => { Object.assign(clock, { from, to, t0, ms }); wake(); };
  const drawDrops = (now) => {
    const beatNow = clockAt(now);
    for (let k = struck + 1; k < notes.length; k += 1) {
      const up = Math.max(0, (starts[k] - beatNow) * perBeat), { x, y } = lanes[barOf(k)];
      if (up > room + 60) { drops[k].hidden = true; break; }
      drops[k].hidden = false;
      drops[k].style.translate = `${x}px ${(y - up).toFixed(1)}px`;
    }
  };
  const burst = (k) => {
    struck = k;
    const { x, y } = lanes[barOf(k)], drop = drops[k];
    drop.style.translate = `${x}px ${y}px`;
    const end = animate(drop, [{ scale: 1, opacity: 1 }, { scale: 1.9, opacity: 0 }], { duration: 260, easing: 'ease-out' });
    if (end) end.onfinish = () => { drop.hidden = true; }; else drop.hidden = true;
  };

  // ----- The colours: they lie on top of each other with a soft blend between
  // them, and come down with the notes. In fast songs the bands get narrower, so that
  // several colours flow past together instead of the whole screen switching.
  let pos = 0, goal = 0, start = 0, t0 = 0, length = 1, frame = 0, last = 0, fast = 0, wantFast = 0, painted = true;
  const drawFlow = () => {
    const high = parseFloat(flow.style.height), solid = high * (1.08 - 0.84 * fast), soft = high * (0.55 - 0.19 * fast), step = solid + soft;
    const left = pos * step + solid / 2 - high / 2, stops = [];
    for (let k = Math.floor(pos) - 3; k <= pos + 5; k += 1) stops.push(`${colorAt(k)} ${(k * step - left).toFixed(1)}px`, `${colorAt(k)} ${(k * step + solid - left).toFixed(1)}px`);
    flow.style.background = `linear-gradient(0deg, ${stops.join(',')})`;
  };
  const tick = (now) => {
    const t = clamp(0, (now - t0) / length, 1), eased = wantFast ? t : 1 - (1 - t) ** 3;
    pos = start + (goal - start) * eased;
    if (t >= 1) wantFast = 0;
    fast += (wantFast - fast) * Math.min(1, Math.max(0, now - last) / 160);
    if (Math.abs(wantFast - fast) < 0.01) fast = wantFast;
    last = now;
    drawFlow();
    drawDrops(now);
    if (t >= 1 && !painted) { painted = true; paint(colorAt(goal), CREAM); }
    frame = t < 1 || fast !== wantFast || now < clock.t0 + clock.ms ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  const glide = (k, pace) => {
    start = pos;
    goal = k;
    painted = false;
    wantFast = pace < 420 ? 1 : 0;
    t0 = performance.now();
    length = calm.matches ? 1 : Math.min(560, pace);
    wake();
  };

  // ----- The mallet: it leaves one bar on its note and lands on the next bar
  // exactly when that note is due. If the child isn't ready, it keeps knocking
  // there on the beat of the song, and waits.
  const DOWN = 'none', UP = 'translate(-10px, -34px) rotate(5deg) scale(1.07)';
  const knock = [{ transform: DOWN, easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: UP, offset: 0.45, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: DOWN }];
  let placeOf, travel = null, swing = null;
  let trip = { from: 0, to: 0, t0: 0, ms: 0 }; // the way it is making now
  const waitThere = () => {
    swing?.cancel();
    swing = animate(arm, knock, { duration: beat() * Math.ceil(620 / beat()), iterations: Infinity });
  };
  const fly = (from) => {
    const gone = Math.max(0, performance.now() - trip.t0);
    if (gone >= trip.ms) { if (!listening && !finished) waitThere(); return; }
    travel = animate(mallet, [{ transform: from }, { transform: placeOf(trip.to) }], { duration: trip.ms, easing: 'ease-in-out' });
    swing = animate(arm, knock, { duration: trip.ms });
    if (travel) travel.currentTime = swing.currentTime = gone;
    if (swing && !listening) swing.onfinish = waitThere;
  };
  const land = (i, ms) => {
    const here = getComputedStyle(mallet).transform;
    travel?.cancel();
    swing?.cancel();
    mallet.style.transform = placeOf(i);
    // One frame early, so that it is already on the bar when the note sounds.
    trip = { from: trip.to, to: i, t0: performance.now(), ms: ms && Math.max(90, ms - 28) };
    fly(here);
  };
  const putDown = () => { travel?.cancel(); swing?.cancel(); };

  // ----- What is being played
  // Long lines become two lines of about the same length. Safari's own way of
  // doing this (text-wrap: balance) sometimes made three.
  const balance = () => {
    const parts = [...words.children], last = parts.at(-1);
    words.style.width = '';
    const low = last.offsetTop;
    if (low === parts[0].offsetTop) return;
    let wide = words.clientWidth, narrow = wide / 3;
    while (wide - narrow > 3) {
      const middle = (wide + narrow) / 2;
      words.style.width = `${middle}px`;
      if (last.offsetTop === low && words.scrollWidth <= words.clientWidth) wide = middle; else narrow = middle;
    }
    words.style.width = `${wide}px`;
  };
  let resting = false; // between two parts
  const sayRest = () => {
    shownLine = null;
    words.innerHTML = '<span>Boa!</span> <span>A música</span> <span>continua</span>';
    if (G.tall) balance();
  };
  const sayWords = (note) => {
    if (resting) { sayRest(); return; }
    if (note.line !== shownLine) {
      shownLine = note.line;
      let open = false;
      words.innerHTML = note.line.map((x, i) => {
        const text = `${open ? '' : `${i ? ' ' : ''}<span>`}<i>${safeText(x.text)}</i>${x.joins ? '' : '</span>'}`;
        open = x.joins;
        return text;
      }).join('');
      if (G.tall) balance();
    }
    words.querySelectorAll('i').forEach((el, i) => el.classList.toggle('now', i === note.i));
  };
  const light = () => {
    const bar = BAR.get(notes[n].note);
    barList.forEach((el, i) => el.classList.toggle('lit', i === bar.index));
    scene.style.setProperty('--on', bar.ink);
    scene.style.setProperty('--glow', bar.ink === '#FFFFFF' ? 'rgba(40, 24, 12, .38)' : 'rgba(255, 255, 255, .5)');
    scene.classList.toggle('pale', bar.paint === 'white');
    sayWords(notes[n]);
    stage.dataset.note = notes[n].note;
    stage.dataset.at = n;
    if (!listening) at = n;
  };
  // The faster the notes, the smaller the hop.
  const hop = (pace) => {
    const size = clamp(0.2, (pace - 200) / 500, 1);
    animate(hero, [{ transform: 'none' }, { transform: `translateY(${-6 * size}%) rotate(${-3 * size}deg)` }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
  };

  // ----- Drawing. This runs again whenever the screen changes its size.
  const drawNotes = () => {
    const box = viewBox.querySelector('.xylo'), wide = Number(box.getAttribute('width')), high = Number(box.getAttribute('height'));
    const size = Math.round(clamp(28, (wide / 8) * 0.82, 42)), left = sideLeft() + 12, second = 60 / song.bpm;
    room = parseFloat(sky.style.height) - high;
    // A note stops when it sits on the top edge of its bar.
    lanes = BARS.map((_, i) => ({ x: Math.round(left + barMiddle(wide, i) - size / 2), y: room + high * i * 0.025 - size + 6 }));
    placeOf = (i) => `translate(${(left + barMiddle(wide, i)).toFixed(1)}px, ${(18 + high * 0.42).toFixed(1)}px)`;
    // They fall calmly, but fast enough for two notes on the same bar not to touch.
    const before = {};
    let closest = Infinity;
    notes.forEach((x, k) => { closest = Math.min(closest, starts[k] - (before[x.note] ?? -Infinity)); before[x.note] = starts[k]; });
    perBeat = clamp(G.tall ? 150 : 100, (size + 5) / (closest * second), 330) * second;
    sky.style.setProperty('--size', `${size}px`);
    sky.innerHTML = notes.map((x) => `<b hidden style="background:${BAR.get(x.note).color}"></b>`).join('');
    drops = [...sky.children];
    shownLine = null;
    drawFlow();
    drawDrops(performance.now());
    light();
  };
  const attach = () => {
    [flow, words, scene, hero, mallet, arm, sky, hear] = ['.flow', '.words', '.scene', '.hero', '.mallet', '.arm', '.sky', '[data-do="hear"]'].map((x) => viewBox.querySelector(x));
    barList = [...viewBox.querySelectorAll('.bar')];
    showHear();
  };
  const showHear = () => {
    stage.classList.toggle('listening', listening);
    hear.innerHTML = listening ? ICONS.stop : ICONS.speaker;
    hear.setAttribute('aria-label', listening ? 'Parar' : 'Ouvir');
  };
  const redraw = () => {
    putDown();
    stage.style.setProperty('--bar', `${topBar()}px`);
    viewBox.innerHTML = VIEWS.play();
    attach();
    drawNotes();
    mallet.style.transform = placeOf(trip.to);
    fly(placeOf(trip.from));
  };

  // From the first note of these lines, or from the place where we were.
  const load = (lines, first, lead) => {
    notes = lines.flatMap((line) => line.map((note, i) => ({ ...note, line, i })));
    let sum = 0;
    starts = notes.map((x) => { const from = sum; sum += x.beats; return from; });
    n = pos = goal = start = clamp(0, first, notes.length - 1);
    fast = wantFast = 0;
    struck = n - 1;
    run(starts[n] - lead / beat(), starts[n], performance.now(), lead);
    drawNotes();
    animate(sky, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    paint(colorAt(n), CREAM);
    land(barOf(n), listening ? lead : 0);
  };

  // ----- Playing together: the app waits for every note
  const press = (bar) => {
    if (listening || finished) return;
    const want = barOf(n), now = performance.now(), pace = now - lastTap;
    if (bar !== null) strike(bar, 0.9);
    if (bar !== null && bar !== want) {
      // Any bar may be played. The one that comes next just gives a little wave.
      animate(barList[want], [{ translate: '0 0' }, { translate: '0 -7px' }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' });
      return;
    }
    // Several fingers landing together count as one.
    if (pace < 250) return;
    lastTap = now;
    if (bar === null) playNote(notes[n].note, { volume: 0.6 });
    travel?.cancel(); // the mallet is on this bar now, even if it was still on its way
    burst(n);
    if (n + 1 >= notes.length) {
      finished = true;
      putDown();
      timer = setTimeout(part + 1 < song.parts.length ? nextPart : finishSong, 650);
      return;
    }
    const time = clamp(260, notes[n].beats * beat(), 1800);
    n += 1;
    run(clockAt(now), starts[n], now, time);
    land(barOf(n), time);
    glide(n, pace);
    light();
    hop(pace);
  };

  // ----- Listening: every sound, colour, falling note and knock on the beat
  let due = 0; // when the current note should sound, so small delays never add up
  const sing = () => {
    const pace = notes[n].beats * beat(), more = n + 1 < notes.length;
    strike(barOf(n), 0.9);
    burst(n);
    hop(pace);
    run(starts[n], starts[n] + notes[n].beats, due, pace);
    due += pace;
    if (more) {
      land(barOf(n + 1), pace);
      const move = Math.min(560, pace), k = n + 1;
      if (move < pace) setTimeout(() => { if (listening && goal === k - 1) glide(k, move); }, pace - move); else glide(k, pace);
    } else putDown();
    timer = setTimeout(() => {
      if (!more) { quiet(); return; }
      n += 1;
      light();
      sing();
    }, Math.max(0, due - performance.now()));
  };
  const LEAD = 900; // the first notes fall in before the song starts
  const restart = (lines, isListening) => {
    clearTimeout(timer);
    listening = isListening;
    showHear();
    load(lines, 0, LEAD);
  };
  // The song simply goes on with its next part. Confetti is only for the real end.
  const nextPart = () => {
    part += 1;
    resting = true;
    sayRest();
    hop(700);
    timer = setTimeout(() => { resting = finished = false; load(song.parts[part], 0, LEAD); }, 1700);
  };
  const quiet = () => restart(song.parts[part], false); // back to the start, ready to play
  const hearIt = () => {
    if (listening) { quiet(); return; }
    if (finished && !resting) return;
    resting = finished = false;
    restart(song.parts.flat(), true);
    due = performance.now() + LEAD;
    timer = setTimeout(sing, LEAD);
  };

  attach();
  load(song.parts[part], at, LEAD);
  return { press, hearIt, redraw, stop() { listening = false; cancelAnimationFrame(frame); clearTimeout(timer); putDown(); stage.classList.remove('listening'); } };
}

function finishSong() {
  part = at = 0;
  show('done');
  playRun(['C', 'E', 'G', "C'"], 0.12, 0.6);
}

// ---------- New versions ----------
//
// news.json says which version is the newest, and what changed. When this phone has
// an older one, the new files are saved first, and then a card offers to change to
// them with one tap. Nobody has to go back to Safari or add the app again.

let news = null; // what the card says; `waiting` means the new files are saved but not in use yet
let askedAt = 0;

const card = document.createElement('section');
card.id = card.className = 'news';
card.setAttribute('role', 'status');
card.hidden = true;
stage.append(card);

function showNews() {
  card.hidden = !news || !['songs', 'settings'].includes(view); // never during a song
  if (card.hidden) return;
  card.innerHTML = `<div class="news-bars" aria-hidden="true">${BARS.map((b, i) => `<i style="background:${b.color};height:${46 - i * 3}px"></i>`).join('')}</div>
    <div><strong>${news.waiting ? 'Há uma versão nova!' : 'A app foi atualizada!'}</strong><p>${safeText(news.text)}</p></div>
    <button class="cta" data-do="${news.waiting ? 'update' : 'seen'}">${news.waiting ? `${ICONS.again}Atualizar` : `${ICONS.check}Boa!`}</button>`;
}

// Asks the service worker to save the new files. Gives back the version it saved.
const saveNewFiles = async () => {
  const { active } = await navigator.serviceWorker.ready, line = new MessageChannel();
  return new Promise((done, failed) => {
    setTimeout(failed, 60000);
    line.port1.onmessage = (e) => (e.data > 0 ? done(e.data) : failed());
    active.postMessage('refresh', [line.port2]);
  });
};

async function askForNews() {
  if (news || Date.now() - askedAt < 60000) return;
  askedAt = Date.now();
  try {
    const newest = await (await fetch('news.json?fresh', { cache: 'no-store' })).json();
    if (!(newest.version > VERSION) || await saveNewFiles() < newest.version) return;
    news = { ...newest, waiting: true };
    showNews();
  } catch { askedAt = 0; /* no internet: try again next time */ }
}

// After an update that happened by itself, say once what changed.
async function sayWhatChanged() {
  if (store.get('updated')) { store.set('updated', ''); toast('App atualizada!'); }
  if (Number(store.get('seen')) >= VERSION) return;
  const isNew = store.get('gift') !== 'opened' && !store.get('ready');
  if (isNew) { store.set('seen', VERSION); return; }
  try {
    news = await (await fetch('news.json')).json();
    showNews();
  } catch { /* not important */ }
}

// ---------- What each screen looks like ----------

let picked = 0;      // the bar being coloured in the settings

const personFace = (p) => `<span class="face whole" style="background:${CHOICES.back.colors[p.back]}">${drawPerson(p)}</span>`;
const portrait = (id) => (id === 'person' ? personFace(person) : `<span class="face" style="background:${AVATARS[id].back}">${AVATARS[id].art}</span>`);
const MALLET = `<div class="mallet" aria-hidden="true"><i></i><svg class="arm" viewBox="0 0 120 300"><path d="M30 30 108 330" stroke="#B9773F" stroke-width="13" stroke-linecap="round"/><path d="M34 60 104 330" stroke="#E0AA70" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="30" r="25" fill="#5E3823"/><path d="M14 27C15 18 21 13 29 12" fill="none" stroke="#A9744F" stroke-width="5.500" stroke-linecap="round"/></svg></div>`;
const menu = () => `<nav class="menu" aria-label="Menu">${G.tall ? '' : `<button class="who" data-go="profile" aria-label="Mudar o nome e o desenho">${portrait(avatar)}<span>${safeText(name)}</span></button>`}${[['songs', 'Músicas', ICONS.songs], ['free', 'Xilofone', ICONS.xylo], ['settings', 'Definições', ICONS.gear]]
  .map(([id, text, icon]) => `<button data-go="${id}" class="${view === id ? 'on' : ''} ${id === 'settings' ? 'last' : ''}">${icon}${text}</button>`).join('')}</nav>`;
const closeButton = (go) => `<button class="round" data-go="${go}" aria-label="Voltar">${ICONS.close}</button>`;

// The big xylophone. A finger can also slide over the bars.
const instrument = (from) => `<div class="big" style="left:${sideLeft() + 12}px;top:${from}px">${xylophone(G.W - sideLeft() - sideRight() - 24, G.H - from - Math.max(27, G.bottom + 8))}</div>`;

const VIEWS = {
  gift: () => `<div class="gift ${giftOpenedAt ? 'tap-1 tap-2 open' : ''}" role="button" tabindex="0" aria-label="Abrir o presente">
      <div class="snow" aria-hidden="true">${Array.from({ length: 24 }, () => { const size = 6 + Math.random() * 12; return `<i style="width:${size}px;height:${size}px;left:${Math.random() * 100}%;--time:${(7 + Math.random() * 7) * (G.tall ? 1.6 : 1)}s;--delay:${-Math.random() * 14}s"></i>`; }).join('')}</div>
      <p class="gift-hello">Feliz Natal${name ? `,<br>${safeText(name)}` : ''}!</p>
      <div class="gift-wrap"><div class="gift-bars" aria-hidden="true">${BARS.map((b, i) => `<i style="background:${b.color};height:${100 - i * 5}%;--i:${i}"></i>`).join('')}</div>${GIFT}<div class="gift-tag">${name ? `Para ${name === giftName ? 'a ' : ''}${safeText(name)}` : '♥'}</div></div></div>`,

  // Who plays: a name, and a character of their own or one of the animals.
  profile() {
    const first = !store.get('ready') && !giftName;
    const mine = draftPerson
      ? `<button data-avatar="person" aria-label="Mudar o boneco" aria-pressed="${draft === 'person'}">${personFace(draftPerson)}<span class="edit">${ICONS.pencil}</span></button>`
      : `<button class="add" data-do="maker" aria-label="Criar um boneco">${ICONS.plus}<span>Criar</span></button>`;
    return `<div class="sheet scroll">${first ? '' : closeButton('songs')}<h2>Quem vai tocar?</h2>
      <div class="ask"><input type="text" id="who" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nome" placeholder="Nome" value="${safeText(draftName)}"><button class="cta" data-do="ready">${ICONS.check}${first ? 'Começar' : 'Guardar'}</button></div>
      <div class="faces">${mine}${Object.entries(AVATARS).map(([id, a]) => `<button data-avatar="${id}" aria-label="${a.name}" aria-pressed="${id === draft}">${portrait(id)}</button>`).join('')}</div></div>`;
  },

  // Making a character: every choice is shown on the character itself.
  maker: () => `<div class="maker"><button class="round" data-do="unmade" aria-label="Voltar">${ICONS.close}</button><div class="pills"><button class="pill good" data-do="made">${ICONS.check}Pronto</button></div>
      <div class="model">${personFace(making)}</div>
      <div class="choices scroll">${Object.entries(CHOICES).map(([key, c]) => `<h3>${c.title}</h3><div class="picks">${(c.items ?? c.colors).map((x, i) => `<button data-pick="${key}:${i}" class="${c.items ? '' : 'dot'}" ${c.items ? '' : `style="background:${x}"`} aria-label="${c.items ? x : `${c.title} ${i + 1}`}" aria-pressed="${making[key] === i}">${c.items ? personFace({ ...making, [key]: i }) : ''}</button>`).join('')}</div>`).join('')}</div></div>`,

  songs() {
    const list = theme === 'fav' ? favourites.map(findSong).filter(Boolean) : [...SONGS, ...mySongs].filter((s) => s.theme === theme);
    const card = (s) => {
      const loved = favourites.includes(s.id), title = safeText(s.title);
      return `<div class="song" data-song="${s.id}"><button class="pic" style="background:${TINTS[s.art]}" data-play="${s.id}" aria-label="Tocar ${title}">${ART[s.art]}</button><b>${title}</b>
        <div class="foot"><button data-listen="${s.id}" aria-label="Ouvir ${title}">${ICONS.speaker}</button>${s.saved ? `<button class="bin" data-delete="${s.id}" aria-label="Apagar">${ICONS.trash}</button>` : ''}<button data-heart="${s.id}" class="love ${loved ? 'on' : ''}" aria-label="Favorita" aria-pressed="${loved}">${ICONS.heart}</button></div></div>`;
    };
    const empty = theme === 'fav' && !list.length ? '<p class="empty">Toca no coração de uma música para a guardares aqui.</p>' : '';
    const tip = store.get('settings-seen') === 'yes' ? '' : '<button class="tip" data-go="settings">As cores não são iguais às do teu xilofone? <u>Muda-as aqui.</u></button>';
    return `${menu()}<div class="main">${G.tall ? `<button class="hello" data-go="profile" aria-label="Mudar o nome e o desenho">${portrait(avatar)}Olá${name ? `, ${safeText(name)}` : ''}</button>` : ''}
      <div class="tabs" role="group" aria-label="Temas"><button data-theme="fav" class="heart ${theme === 'fav' ? 'on' : ''}" aria-label="Favoritas">${ICONS.heart}</button>${THEMES.map((t) => `<button data-theme="${t.id}" class="${theme === t.id ? 'on' : ''}">${t.name}</button>`).join('')}</div>
      <div class="cards scroll">${theme === 'mine' ? `<button class="song new" data-go="create"><span>${ICONS.plus}Criar música</span></button>` : ''}${list.map(card).join('')}${empty}${tip}</div></div>`;
  },

  play() {
    // Sideways, the xylophone takes most of the height.
    const deck = G.tall ? Math.round(clamp(190, G.H * 0.27, 250)) + G.bottom : G.H - 158;
    const width = G.W - sideLeft() - sideRight() - 24, high = deck - 18 - Math.max(20, G.bottom + 8);
    // Upright: a big picture, the words, and the notes that appear just below them.
    const hero = Math.round(clamp(130, G.H - deck - topBar() - 266, 210));
    const from = topBar() + (G.tall ? 24 + hero + 90 : 52);
    return `<div class="flow" style="height:${G.H - deck + 34}px"></div>${closeButton('songs')}
      <div class="pills"><button class="round-b slower ${slow ? 'on' : ''}" data-do="slow" aria-label="Mais devagar" aria-pressed="${slow}">${ICONS.slow}</button><button class="round-b" data-do="hear" aria-label="Ouvir">${ICONS.speaker}</button></div>
      <div class="scene" style="bottom:${deck}px">${G.tall ? `<div class="hero" style="width:${hero}px;height:${hero}px">${ART[song.art]}</div>` : ''}<p class="words"></p></div>
      <div class="deck" style="height:${deck}px;padding-left:${sideLeft() + 12}px">${xylophone(width, high, { names: false })}<div class="sky" style="top:${from - (G.H - deck)}px;height:${G.H - deck + 18 - from + high}px" aria-hidden="true"></div>${MALLET}</div>`;
  },

  done() {
    const bits = Array.from({ length: 22 }, (_, i) => `<i style="background:${BARS[i % 8].color};left:${Math.random() * 100}%;--delay:${Math.random() * 0.6}s;--time:${(1.9 + Math.random() * 1.2) * (G.tall ? 1.4 : 1)}s;--spin:${(Math.random() - 0.5) * 900}deg;${i % 3 ? '' : 'border-radius:50%'}"></i>`).join('');
    return `<div class="confetti" aria-hidden="true">${bits}</div>${closeButton('songs')}<div class="end">
      <div class="pic" style="background:${TINTS[song.art]}">${ART[song.art]}</div>
      <div class="row"><button data-do="again">${ICONS.again}Outra vez</button><button class="main-b" data-do="songs">${ICONS.songs}Mais músicas</button></div></div>`;
  },

  free: () => `${closeButton('songs')}<div class="pills"><button class="pill" data-go="create">${ICONS.record}Gravar</button></div>${instrument(topBar() + 62)}`,

  create: () => `${closeButton('songs')}<div class="tape" id="tape"></div><div class="pills tools"><button class="pill" data-do="undo">${ICONS.undo}Desfazer</button><button class="pill" data-do="replay">${timer ? `${ICONS.stop}Parar` : `${ICONS.play}Ouvir`}</button><button class="pill good" data-do="keep">${ICONS.check}Guardar</button></div>${instrument(topBar() + (G.tall ? 124 : 62))}`,

  save: () => `<div class="sheet scroll">${closeButton('create')}<h2>Guardar a música</h2>
      <div class="ask"><input type="text" id="song-name" maxlength="40" autocomplete="off" enterkeyhint="done" aria-label="Nome da música" placeholder="A minha música ${mySongs.length + 1}"><button class="cta" data-do="save">${ICONS.check}Guardar</button></div>
      <div class="pictures">${PICTURES.map((art, i) => `<button data-picture="${art}" style="background:${TINTS[art]}" aria-label="Desenho ${i + 1}" aria-pressed="${art === takePicture}">${ART[art]}</button>`).join('')}</div></div>`,

  // Only the xylophone: tap a bar, then tap its colour. A ball rests on the bar that
  // is being changed, like the notes in the songs.
  settings() {
    const inside = G.W - (G.tall ? 44 : menuWidth() + 28 + Math.max(34, G.right)) - 28;
    const width = G.tall ? inside : inside - 284, high = G.tall ? clamp(120, G.H - G.bottom - topBar() - 502, 260) : G.H - 184 - Math.max(0, G.bottom - 21);
    const bar = BARS[picked], ball = `left:${barMiddle(width, picked) - 18}px;top:${high * picked * 0.025 - 38}px;background:${bar.color}`;
    return `${menu()}<div class="main"><div class="set scroll"><h2>O teu xilofone</h2><p>Toca numa lâmina e escolhe a cor.</p>
      <div class="looks"><div class="picker" style="width:${width}px;height:${high}px">${xylophone(width, high, { lit: picked })}<i style="${ball}"></i></div>
      <div class="palette">${Object.entries(PAINTS).map(([id, p]) => `<button data-paint="${id}" style="background:${p.color}" aria-label="${p.name}" aria-pressed="${bar.paint === id}"></button>`).join('')}<button class="reset" data-do="reset" aria-label="Voltar às cores iniciais">${ICONS.undo}</button></div></div></div></div>`;
  },
};

const menuWidth = () => Math.max(14, G.left - 8) + 88;
const AFTER = {
  play() { player = makePlayer(); },
  create: showTake,
};

// ---------- What the buttons do ----------

let deleting = '';   // the song waiting for a second tap
// What was chosen in the profile but not saved yet.
let draft = avatar;
let draftName = name;
let draftPerson = person;
let making = { ...FIRST_PERSON };

function pickTheme(id) {
  theme = id;
  show('songs');
  viewBox.querySelector('.cards').scrollLeft = 0;
}

const ACTIONS = {
  go(id) {
    if (id === 'settings') { picked = 0; store.set('settings-seen', 'yes'); }
    if (id === 'profile') { draft = avatar; draftName = name; draftPerson = person; }
    show(id);
  },
  play: openSong,
  listen(id) { openSong(id); player.hearIt(); },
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
  avatar(id) {
    if (id === 'person') { DO.maker(); return; } // the character opens where it can be changed
    draft = id;
    viewBox.querySelectorAll('[data-avatar]').forEach((el) => el.setAttribute('aria-pressed', el.dataset.avatar === id));
  },
  pick(choice) {
    const [key, i] = choice.split(':');
    making = { ...making, [key]: Number(i) };
    viewBox.querySelector('.model').innerHTML = personFace(making);
    viewBox.querySelectorAll('[data-pick]').forEach((el) => {
      const [k, x] = el.dataset.pick.split(':');
      el.setAttribute('aria-pressed', making[k] === Number(x));
      if (CHOICES[k].items) el.innerHTML = personFace({ ...making, [k]: Number(x) });
    });
  },
  paint(id) {
    setPaints(BARS.map((bar, i) => (i === picked ? id : bar.paint)));
    store.set('bar-paints', JSON.stringify(BARS.map((bar) => bar.paint)));
    picked = Math.min(picked + 1, BARS.length - 1); // on to the next bar
    show('settings', { again: true });
  },
};

const DO = {
  slow() {
    slow = !slow;
    const button = viewBox.querySelector('[data-do="slow"]');
    button.classList.toggle('on', slow);
    button.setAttribute('aria-pressed', slow);
  },
  maker() {
    draftName = $('#who').value;
    $('#who').blur();
    making = { ...(draftPerson ?? FIRST_PERSON) };
    show('maker');
  },
  made() { draftPerson = making; draft = 'person'; show('profile'); },
  unmade: () => show('profile'),
  ready() {
    name = $('#who').value.trim();
    avatar = draft;
    person = draftPerson;
    $('#who').blur();
    store.set('name', name);
    store.set('person', JSON.stringify(person));
    store.set('avatar', avatar);
    store.set('ready', 'yes');
    show('songs');
  },
  hear: () => player.hearIt(),
  again: () => show('play'),
  songs: () => show('songs'),
  undo() { stopTake(); take.pop(); showTake(); },
  replay: playTake,
  keep() { stopTake(); takePicture = PICTURES[(mySongs.length * 5) % PICTURES.length]; show('save'); },
  save: saveTake,
  update() { store.set('seen', news.version); store.set('updated', 'yes'); location.reload(); },
  seen() { store.set('seen', VERSION); news = null; showNews(); },
  reset() { setPaints(CONFIG.bars.map((bar) => bar.paint)); store.set('bar-paints', ''); picked = 0; show('settings', { again: true }); toast('Voltaste às cores iniciais'); },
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
  return clamp(0, Math.floor(((e.clientX - r.left) / r.width) * 8), 7);
}

const fingers = new Map(); // finger -> the button or bar it is on

stage.addEventListener('pointerdown', (e) => {
  const button = e.target.closest('button');
  if (button) { fingers.set(e.pointerId, { button }); button.classList.add('pressed'); return; }
  if (e.target.closest('input')) return;
  if (view === 'gift') { tapGift(); return; }
  const bar = barUnder(e);
  if (view === 'play') {
    const above = e.clientY < viewBox.querySelector('.xylo').getBoundingClientRect().top; // also a note resting on its bar
    if (bar !== null || above || !e.target.closest('.deck')) player.press(bar);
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
  else if (finger?.choose !== undefined && view === 'settings') { picked = finger.choose; playNote(BARS[picked].note); show('settings', { again: true }); }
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
  if (e.target.matches('input') && e.key === 'Enter') e.target.blur();
  if (view === 'gift' && (e.key === 'Enter' || e.key === ' ')) tapGift();
});
stage.addEventListener('focusout', () => { window.scrollTo(0, 0); setTimeout(fit, 350); }); // iOS leaves the page moved after typing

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
    if (now - giftOpenedAt > 2600) show('songs');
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

document.body.insertAdjacentHTML('beforeend', LIGHT);
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = ICONS[el.dataset.icon];

// iPhones only unlock sound when a finger lifts, so listen to all of these.
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
  document.addEventListener(type, wakeAudio, { capture: true, passive: true });
}

const hasWorker = !isRealApp && 'serviceWorker' in navigator;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sleepAudio();
    if (view === 'play') show('play', { again: true }); // stops listening, keeps the place
    if (view === 'create') stopTake();
  } else {
    if (wantAwake) keepAwake();
    if (hasWorker) askForNews();
  }
});

// No zooming, page scrolling, or long-press menus.
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest?.('.scroll')) e.preventDefault();
}, { passive: false });

document.documentElement.classList.toggle('on-home-screen', onHomeScreen);
document.documentElement.dataset.version = VERSION;
for (const type of ['resize', 'orientationchange', 'pageshow']) window.addEventListener(type, fit);
setTimeout(fit, 400); // iOS sometimes settles on the final size a moment later
fit();

// Made for someone: the present comes first. Otherwise, ask who will play.
const start = () => {
  if (giftName && store.get('gift') !== 'opened') openGift();
  else show(giftName || store.get('ready') ? 'songs' : 'profile');
};
$('#skip-install').addEventListener('click', start);

if (isRealApp || onHomeScreen) {
  start();
} else {
  // Links opened inside other apps use a browser that can't install anything.
  const ua = navigator.userAgent;
  $('#open-in-safari').hidden = !(/iPhone|iPad/.test(ua) && !/Safari\//.test(ua));
  $('#install').hidden = false;
}

// While the saved files are being replaced, the phone can open some old and some new
// ones. Then the app starts again, a moment later, with all of them new.
const isWhole = getComputedStyle(document.documentElement).getPropertyValue('--version').trim() === String(VERSION);
if (hasWorker && !isWhole && store.get('restarted') !== String(VERSION)) {
  store.set('restarted', VERSION);
  setTimeout(() => location.reload(), 1200);
} else if (hasWorker) {
  // The service worker asks if this page can show news. Versions before 10 don't
  // answer, and it reloads those by itself.
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data === 'hello') e.ports[0].postMessage('hello'); });
  navigator.serviceWorker.startMessages();
  navigator.serviceWorker.register('sw.js').catch(() => {});
  sayWhatChanged();
  setTimeout(askForNews, 2500);
}
