// Checks every song against the bars in config.js.
// Run from the XiloApp folder:  node tests/check-songs.mjs

import { CONFIG, PAINTS } from '../app/config.js';
import { SONGS, THEMES, NOTE_NAMES } from '../app/songs.js';
import { ART } from '../app/art.js';
import { readFileSync } from 'node:fs';

const bars = CONFIG.bars.map((b) => b.note);
const problems = [];
const ids = new Set();

// The app offers an update when news.json has a higher number than its own.
const read = (file) => readFileSync(new URL(`../app/${file}`, import.meta.url), 'utf8');
const news = JSON.parse(read('news.json'));
if (!read('app.js').includes(`VERSION = ${news.version};`)) problems.push('news.json and app.js have different versions');
if (!read('style.css').includes(`--version: ${news.version};`)) problems.push('style.css has a different version');
if (!news.text) problems.push('news.json does not say what changed');

if (bars.length !== 8) problems.push(`config.js has ${bars.length} bars, expected 8`);
for (const bar of CONFIG.bars) {
  if (!PAINTS[bar.paint]) problems.push(`bar ${bar.note}: unknown colour ${bar.paint}`);
}

for (const theme of THEMES) if (!ART[theme.art]) problems.push(`theme ${theme.name}: no drawing`);
for (const bar of CONFIG.bars) if (NOTE_NAMES[bar.note] !== bar.label) problems.push(`bar ${bar.note}: name does not match songs.js`);

for (const song of SONGS) {
  const say = (msg) => problems.push(`${song.title}: ${msg}`);
  if (ids.has(song.id)) say(`id "${song.id}" is used twice`);
  ids.add(song.id);
  if (!ART[song.art]) say(`no drawing called "${song.art}"`);
  if (!THEMES.some((t) => t.id === song.theme)) say(`no theme called "${song.theme}"`);
  if (!(song.bpm > 40 && song.bpm < 200)) say(`odd speed ${song.bpm}`);

  song.parts.forEach((lines, p) => {
    const count = lines.flat().length;
    if (p === 0 && (count < 6 || count > 18)) say(`first part has ${count} notes, aim for 6 to 18`);
    lines.forEach((line, l) => {
      const where = `part ${p + 1}, line ${l + 1}`;
      line.forEach((n) => {
        if (!bars.includes(n.note)) say(`${where}: ${n.note} is not on the xylophone`);
        if (!n.text) say(`${where}: a note has no syllable`);
        if (!(n.beats >= 0.5 && n.beats <= 5)) say(`${where}: odd length ${n.beats}`);
      });
      if (line.at(-1).joins) say(`${where} ends in the middle of a word`);
    });
  });

  const notes = song.parts.flat(2);
  const used = bars.filter((b) => notes.some((n) => n.note === b));
  console.log(`[${song.theme}] ${song.title}: ${song.parts.length} parts, ${notes.length} notes, uses ${used.join(' ')}`);
}

if (problems.length) {
  console.error('\nProblems:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`\nAll ${SONGS.length} songs fit the xylophone.`);
