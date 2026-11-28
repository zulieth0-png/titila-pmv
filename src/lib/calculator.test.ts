import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOGOTA_LOCALIDADES,
  calculateKit,
  formatCOP,
} from './calculator';

test('formatCOP formats Colombian pesos with dot separator', () => {
  assert.equal(formatCOP(159000), '$159.000');
  assert.equal(formatCOP(59900), '$59.900');
  assert.equal(formatCOP(1250000), '$1.250.000');
});

test('Árbol calculation: up to 1.5m is $159.000 and +$30.000 per extra 0.5m', () => {
  const small = calculateKit({
    space: 'arbol',
    measure: 1.5,
    color: 'Blanco cálido',
    installation: 'Yo lo cuelgo',
  });
  assert.equal(small.lightsCount, 495);
  assert.equal(small.seriesCount, 5);
  assert.equal(small.basePrice, 159000);
  assert.equal(small.totalPrice, 159000);

  const medium = calculateKit({
    space: 'arbol',
    measure: 2.0,
    color: 'Multicolor',
    installation: 'Con instalación',
  });
  assert.equal(medium.lightsCount, 660);
  assert.equal(medium.seriesCount, 7);
  assert.equal(medium.basePrice, 189000);
  assert.equal(medium.installationPrice, 80000);
  assert.equal(medium.totalPrice, 269000);

  const tall = calculateKit({
    space: 'arbol',
    measure: 3.0,
    color: 'Blanco frío',
    installation: 'Instalación y guardado',
  });
  assert.equal(tall.lightsCount, 990);
  assert.equal(tall.seriesCount, 10);
  assert.equal(tall.basePrice, 249000);
  assert.equal(tall.totalPrice, 379000);
});

test('Balcón calculation applies 15% slack and +$20.000 per meter over 5m', () => {
  const base = calculateKit({
    space: 'balcon',
    measure: 5,
    color: 'Blanco cálido',
    installation: 'Yo lo cuelgo',
  });
  assert.equal(base.metersWithSlack, 5.75);
  assert.equal(base.seriesCount, 1);
  assert.equal(base.basePrice, 119000);

  const large = calculateKit({
    space: 'balcon',
    measure: 9,
    color: 'Blanco cálido',
    installation: 'Yo lo cuelgo',
  });
  assert.equal(large.metersWithSlack, 10.35);
  assert.equal(large.seriesCount, 2);
  assert.equal(large.basePrice, 199000);
});

test('Fachada calculation applies 15% slack and +$12.000 per meter over 20m', () => {
  const res = calculateKit({
    space: 'fachada',
    measure: 25,
    color: 'Blanco cálido',
    installation: 'Con instalación',
  });
  assert.equal(res.metersWithSlack, 28.75);
  assert.equal(res.seriesCount, 3);
  assert.equal(res.basePrice, 299000 + 5 * 12000);
  assert.equal(res.totalPrice, 359000 + 80000);
});

test('Vitrina calculation applies 15% slack and +$25.000 per meter over 5m', () => {
  const res = calculateKit({
    space: 'vitrina',
    measure: 8,
    color: 'Blanco frío',
    installation: 'Instalación y guardado',
  });
  assert.equal(res.metersWithSlack, 9.2);
  assert.equal(res.seriesCount, 1);
  assert.equal(res.basePrice, 189000 + 3 * 25000);
  assert.equal(res.totalPrice, 264000 + 130000);
});

test('BOGOTA_LOCALIDADES includes all 20 localities plus Fuera de Bogotá', () => {
  assert.equal(BOGOTA_LOCALIDADES.length, 21);
  assert.equal(BOGOTA_LOCALIDADES.includes('Chapinero'), true);
  assert.equal(BOGOTA_LOCALIDADES.includes('Sumapaz'), true);
  assert.equal(BOGOTA_LOCALIDADES.includes('Fuera de Bogotá'), true);
});
