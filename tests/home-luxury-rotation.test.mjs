import test from 'node:test';
import assert from 'node:assert/strict';
import { selectDailyLuxury } from '../lib/homeLuxurySelection.mjs';

const pool = Array.from({ length: 61 }, (_, id) => ({ id, imgs: ['photo.jpg'] }));
const day = (n) => new Date(Date.UTC(2026, 11, 8 + n, 6));
test('selección estable hasta medianoche en Monterrey; recorre la colección sin modificarla', () => {
  const today = selectDailyLuxury(pool, day(0));
  assert.equal(new Set(today).size, 8);
  assert.deepEqual(today, selectDailyLuxury(pool, new Date(day(1) - 1)));
  assert.ok(selectDailyLuxury(pool, day(1)).every(p => !today.includes(p)));
  assert.equal(new Set(Array.from({ length: 8 }, (_, n) => selectDailyLuxury(pool, day(n))).flat()).size, 61);
  assert.equal(pool[0].id, 0);
});
test('colecciones pequeñas rotan la primera tarjeta; no repite ni incluye fichas sin foto', () => {
  const small = [...pool.slice(0, 3), { id: 99, imgs: [] }];
  const today = selectDailyLuxury(small, day(0));
  assert.equal(new Set(today).size, 3);
  assert.notEqual(today[0], selectDailyLuxury(small, day(1))[0]);
  assert.deepEqual(selectDailyLuxury([], day(0)), []);
});
