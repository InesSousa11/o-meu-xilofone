// Puts the child's name into the app while it is being built, so that the name
// never has to be stored in the public code. The name comes from CHILD_NAME,
// a hidden setting of the GitHub repository.

import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../app/config.js', import.meta.url);
const name = (process.env.CHILD_NAME ?? '').trim();
const empty = "name: '',";

if (!name) {
  console.error('CHILD_NAME is not set.');
  process.exit(1);
}
const code = readFileSync(file, 'utf8');
if (code.split(empty).length !== 2) {
  console.error(`Expected to find  ${empty}  exactly once in app/config.js.`);
  process.exit(1);
}
writeFileSync(file, code.replace(empty, () => `name: ${JSON.stringify(name)},`));
console.log('Name added.');
