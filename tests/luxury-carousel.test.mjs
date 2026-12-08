import assert from 'node:assert/strict';
import test from 'node:test';
import { carouselTarget } from '../lib/luxuryCarousel.mjs';

test('avanza o retrocede una ficha desde la posición desplazada', () => {
  assert.deepEqual(carouselTarget(95, 600, 100, 1), { left: 200, wrap: false });
  assert.deepEqual(carouselTarget(105, 600, 100, -1), { left: 0, wrap: false });
});

test('al llegar al extremo vuelve al otro, incluso con píxeles fraccionarios', () => {
  assert.deepEqual(carouselTarget(599.6, 600, 100, 1), { left: 0, wrap: true });
  assert.deepEqual(carouselTarget(0.3, 600, 100, -1), { left: 600, wrap: true });
});
