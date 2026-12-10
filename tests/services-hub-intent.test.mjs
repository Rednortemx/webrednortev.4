import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import test from 'node:test';

const app = new URL('../app/', import.meta.url);
const source = await readFile(new URL('servicios/page.jsx', app), 'utf8');
const chooser = source.match(/<nav[^>]*aria-labelledby="elige-operacion"[\s\S]*?<\/nav>/)?.[0];

test('la portada separa las rutas de propietarios y buscadores', async () => {
  assert.ok(chooser, 'El selector se entrega como navegación HTML');
  const [owner, seeker] = chooser.split('<h3>Busco una propiedad</h3>');
  assert.match(owner, /Tengo una propiedad/);
  assert.match(owner, /href="\/servicios\/vender-propiedad">Vender mi propiedad/);
  assert.match(owner, /href="\/servicios\/rentar-propiedad">Ponerla en renta/);
  assert.match(seeker, /href="\/servicios\/comprar-propiedad">Comprar una propiedad/);
  assert.match(seeker, /href="\/propiedades\?operacion=Renta">Ver propiedades en renta/);
  for (const [, href] of chooser.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('#')) assert.ok(source.includes('id="' + href.slice(1) + '"'));
    else await access(new URL(href.slice(1).split('?')[0] + '/page.jsx', app));
  }
});
