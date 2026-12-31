import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { advisors, coordinator } from '../lib/teamDirectory.js';

const portraits = new Map([
  ['Diana Avila', '/equipo/diana-avila.jpg'],
  ['Helyana Villagran', '/equipo/helyana-villagran.jpg'],
  ['Humberto Frias', '/equipo/humberto-frias.jpg'],
  ['Jessica Rodriguez', '/equipo/jessica-rodriguez.jpg'],
  ['Judith Rodriguez', '/equipo/judith-rodriguez.jpg'],
  ['Maribel Peralta', '/equipo/maribel-peralta.jpg'],
  ['Yolanda Cantu', '/equipo/yolanda-cantu.jpg'],
]);

function jpegDimensions(data) {
  assert.equal(data.readUInt16BE(0), 0xffd8);
  for (let offset = 2; offset < data.length - 9;) {
    if (data[offset] !== 0xff) throw new Error('Segmento JPEG inválido');
    const marker = data[offset + 1];
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  throw new Error('Faltan dimensiones JPEG');
}

test('Stephanie Lara conserva su tarjeta de coordinación y su retrato de 1200 px', async () => {
  assert.equal(coordinator.name, 'Stephanie Lara');
  assert.equal(coordinator.role, 'Coordinadora de Operaciones');
  assert.equal(coordinator.phone, '8135806173');
  assert.equal(coordinator.photo, '/equipo/stephanie-lara.jpg');
  assert.equal(advisors.some(({ photo }) => photo === coordinator.photo), false);
  const data = await readFile(new URL('../public' + coordinator.photo, import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1200, height: 1200 });
});

test('asocia cada retrato a una sola tarjeta sin crear perfiles', async () => {
  assert.equal(advisors.length, 30);
  assert.equal(advisors.filter((advisor) => portraits.has(advisor.name) && advisor.photo).length, portraits.size);
  for (const [name, photo] of portraits) {
    const matches = advisors.filter((advisor) => advisor.name === name);
    assert.equal(matches.length, 1, `Coincidencia única para ${name}`);
    assert.equal(matches[0].photo, photo);
    assert.equal(matches[0].profileSlug, undefined);
    const data = await readFile(new URL(`../public${photo}`, import.meta.url));
    assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
  }
});

for (const [name, photo] of [
  ['Mireya Rodriguez', '/equipo/mireya-rodriguez.jpg'],
  ['Enereo Cantu', '/equipo/enereo-cantu.jpg'],
  ['Mateo Clouthier', '/equipo/mateo-clouthier.jpg'],
  ['Dayana Delgado', '/equipo/dayana-delgado.jpg'],
  ['Edward Garcia', '/equipo/edward-garcia.jpg'],
]) {
  test(`${name} conserva su tarjeta y el encuadre aprobado de 1200 px`, async () => {
    const matches = advisors.filter((advisor) => advisor.name === name);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].photo, photo);
    const data = await readFile(new URL('../public' + photo, import.meta.url));
    assert.deepEqual(jpegDimensions(data), { width: 1200, height: 1200 });
  });
}

test('asocia el retrato de Chris a su única tarjeta con el nombre público correcto', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Chris de la Fuente');
  assert.equal(matches.length, 1);
  assert.equal(advisors.some((advisor) => advisor.name === 'Christian de la Fuente'), false);
  assert.equal(matches[0].phone, '8661094961');
  assert.equal(matches[0].photo, '/equipo/christian-de-la-fuente.jpg');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/christian-de-la-fuente.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Maru a la única tarjeta de María Eugenia Santoyo', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Maria Eugenia Santoyo');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/maria-eugenia-santoyo.jpg');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/maria-eugenia-santoyo.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Madelin a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Madelin Cantu');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/madelin-cantu.jpg');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/madelin-cantu.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Antonio a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Antonio Abimerhi');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/antonio-abimerhi.jpg');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/antonio-abimerhi.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Alex a la única tarjeta de Alejandro Rodriguez', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Alejandro Rodriguez');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/alejandro-rodriguez.jpg');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/alejandro-rodriguez.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Mariel a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Mariel Vazquez');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/mariel-vazquez.jpg');
  assert.equal(matches[0].phone, '2222777768');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/mariel-vazquez.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Esdras a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Esdras Borgel');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/esdras-borgel.jpg');
  assert.equal(matches[0].phone, '8120120016');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/esdras-borgel.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Nelson a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Nelson Tovar');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/nelson-tovar.jpg');
  assert.equal(matches[0].phone, '8123720981');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/nelson-tovar.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Margil a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Margil Moreno');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/margil-moreno.jpg');
  assert.equal(matches[0].role, 'Asesor inmobiliario');
  assert.equal(matches[0].phone, '8120325822');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/margil-moreno.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Amy a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Amy Garcia');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/amy-garcia.jpg');
  assert.equal(matches[0].phone, '8118003624');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/amy-garcia.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('asocia el retrato de Adriana a su única tarjeta sin crear perfil', async () => {
  const matches = advisors.filter((advisor) => advisor.name === 'Adriana Suarez');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].photo, '/equipo/adriana-suarez.jpg');
  assert.equal(matches[0].phone, '8120271977');
  assert.equal(matches[0].profileSlug, undefined);
  const data = await readFile(new URL('../public/equipo/adriana-suarez.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
});

test('sustituye el retrato de Thadeo en la tarjeta y en su perfil sin recortarlo', async () => {
  const thadeo = advisors.filter((advisor) => advisor.name === 'Thadeo Gómez');
  assert.equal(thadeo.length, 1);
  assert.equal(thadeo[0].photo, '/equipo/thadeo-gomez-chamarra.jpg');
  assert.equal(thadeo[0].profileSlug, 'thadeo-gomez');
  const data = await readFile(new URL('../public/equipo/thadeo-gomez-chamarra.jpg', import.meta.url));
  assert.deepEqual(jpegDimensions(data), { width: 1000, height: 1000 });
  const members = await readFile(new URL('../lib/teamMembers.js', import.meta.url), 'utf8');
  assert.match(members, /slug: 'thadeo-gomez',[\s\S]*?photo: '\/equipo\/thadeo-gomez-chamarra\.jpg'/);
  const page = await readFile(new URL('../app/equipo/[slug]/page.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../app/globals.institutional.css', import.meta.url), 'utf8');
  assert.match(page, /member\.slug === 'thadeo-gomez' \? ' has-square-photo'/);
  assert.match(css, /\.advisor-portrait\.has-square-photo \{ aspect-ratio:1\/1; \}/);
  assert.match(css, /\.advisor-portrait\.has-square-photo img \{ object-fit:contain; object-position:center; \}/);
});

test('preserva el cuadrado completo en escritorio y móvil sin recorte', async () => {
  const page = await readFile(new URL('../app/equipo/page.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../app/globals.institutional.css', import.meta.url), 'utf8');
  assert.match(page, /const photo = person\.photo \|\| profile\?\.photo/);
  assert.match(page, /person\.photo \? ' has-square-photo' : ''/);
  assert.match(css, /\.team-person-portrait\.has-square-photo \{ aspect-ratio: 1 \/ 1; \}/);
  assert.match(css, /\.team-person-portrait\.has-square-photo img \{ object-fit: contain; object-position: center; \}/);
  assert.match(css, /@media \(max-width: 390px\) \{[\s\S]*?\.team-person-portrait\.has-square-photo \{ aspect-ratio: 1 \/ 1; \}/);
});
