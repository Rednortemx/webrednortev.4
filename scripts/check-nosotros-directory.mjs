// Run after next build: node scripts/check-nosotros-directory.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { advisors } from '../lib/teamDirectory.js';

const html = (await readFile(new URL('../.next/server/app/nosotros.html', import.meta.url), 'utf8'))
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const section = html.split('id="lista-asesores"')[1]?.split('</section>')[0] || '';
const cards = section.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) || [];
assert.equal(cards.length, advisors.length, 'Todos los asesores deben estar en el HTML inicial');
for (const person of advisors) {
  const matches = cards.filter((card) => card.includes('href="tel:+52' + person.phone + '"'));
  assert.equal(matches.length, 1, person.name);
  const card = decodeURIComponent(matches[0]);
  assert.ok(card.includes(person.name), person.name);
  assert.ok(person.photo ? card.includes(person.photo) : !card.includes('<img'), person.name);
}
for (const tag of ['main', 'h1', 'footer']) {
  assert.equal((html.match(new RegExp('<' + tag + '\\b', 'g')) || []).length, 1, tag);
}
console.log('Directorio inicial completo: %d asesores y %d retratos.', advisors.length, advisors.filter((p) => p.photo).length);
