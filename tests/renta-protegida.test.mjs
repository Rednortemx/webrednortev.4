import test from 'node:test';
import assert from 'node:assert/strict';
import { monthlyCents, illustration } from '../app/servicios/renta-protegida/calculo.mjs';

test('El ejemplo conserva centavos, no acepta signos ni puntos ambiguos', () => {
  for (const value of [
    '',
    '0',
    '-12000',
    '1.2.3',
    '25,00',
    '2e5',
    '1,234.567',
    'abc',
    '999999999999999',
  ]) {
    assert.equal(monthlyCents(value), null);
  }
  assert.equal(monthlyCents(' $25,000.50 '), 2500050);
  assert.equal(monthlyCents('12500.5'), 1250050);
});
test('No se muestra el beneficio antes de validar el importe', () => {
  for (const n of [null, 0, 999999, -1, NaN, Infinity]) assert.equal(illustration(n), null);
  assert.deepEqual(illustration(1000000), { maximum: 4000000, difference: 110000 });
});
test('Cálculo público de la diferencia completa, sin límite comercial', () => {
  assert.deepEqual(illustration(2500000), { maximum: 10000000, difference: 275000 });
  assert.deepEqual(illustration(3500000), { maximum: 14000000, difference: 385000 });
  assert.deepEqual(illustration(11500000), { maximum: 46000000, difference: 1265000 });
});
