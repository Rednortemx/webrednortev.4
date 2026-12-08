import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('contacto comparte todas las redes declaradas para el sitio', async () => {
  const [contacto, footer, socialLinks] = await Promise.all([
    readFile(new URL('../app/contacto/page.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../components/Footer.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../lib/socialLinks.js', import.meta.url), 'utf8'),
  ]);

  for (const key of ['facebook', 'instagram', 'linkedin', 'x', 'tiktok', 'youtube', 'google']) {
    assert.match(socialLinks, new RegExp(`${key}:`));
    assert.match(footer, new RegExp(`SOCIAL_URLS\\.${key}`));
  }
  assert.match(contacto, /SOCIAL_LINKS\.map/);
});

test('Inicio conserva la marca, JSON-LD seguro y separa el conteo dinámico del catálogo', async () => {
  const [home, hero, siteConfig] = await Promise.all([
    readFile(new URL('../app/page.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../components/HomeHero.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../lib/siteConfig.js', import.meta.url), 'utf8'),
  ]);

  assert.match(home, /title: \{ absolute: 'Inmobiliaria en Monterrey \| Compra, venta y renta \| Rednorte' \}/);
  assert.match(home, /serializeJsonLd\(faqSchema\(\)\)/);
  assert.match(hero, /href="\/propiedades"/);
  assert.match(hero, /Explorar todas las propiedades/);
  assert.match(home, /fetchLuxuryProperties\(\)/);
  assert.doesNotMatch(home, /fetchAllProperties\(\)/);
  assert.match(home, /<HomeHero metrics=\{SITE_METRICS\} \/>/);
  assert.match(hero, /Actualizado continuamente/);
  assert.doesNotMatch(hero, /Propiedades activas/);
  assert.doesNotMatch(siteConfig, /activeProperties:/);
});

test('Inicio alinea servicios y evita datos visuales desactualizados', async () => {
  const [home, reviews, trustindex, styles] = await Promise.all([
    readFile(new URL('../app/page.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../components/GoogleReviews.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../components/TrustindexWidget.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../app/globals.css', import.meta.url), 'utf8'),
  ]);

  assert.doesNotMatch(home, /equipo\.jpg/);
  assert.match(home, /nosotros-brand-panel/);
  assert.doesNotMatch(reviews, /\d[.,]\d|\d+\s+(opiniones|reseñas)|★/);
  assert.match(reviews, /href=\{GOOGLE_REVIEWS_URL\}[^>]*>Ver reseñas en Google</);
  assert.match(reviews, /<TrustindexWidget variant="home"\s*\/>/);
  const { GOOGLE_REVIEWS_URL } = await import('../lib/socialLinks.js');
  const profile = new URL(GOOGLE_REVIEWS_URL);
  assert.equal(profile.hostname, 'www.google.com');
  assert.equal(profile.searchParams.get('query_place_id'), 'ChIJ64qgau29YoYRiyRsFbcAcSs');
  assert.match(trustindex, /if \(!optional\) return;/);
  assert.match(trustindex, /new IntersectionObserver/);
  assert.match(trustindex, /rootMargin: '320px 0px'/);
  assert.match(styles, /grid-template-columns: minmax\(0,\.72fr\) minmax\(0,1\.2fr\) minmax\(250px,\.62fr\)/);
});
