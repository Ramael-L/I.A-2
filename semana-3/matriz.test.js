const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluar, modelos, pesos, pesosCostoTiempo } = require('./matriz-modelos.js');
test('Excluye privacidad sin medir del 80 % conocido y conserva los subtotales', () => {
  const r = evaluar(modelos, pesos);
  assert.deepEqual(r.map(x => x.subtotal.toFixed(3)), ['3.225','3.150','2.950']);
  assert.ok(r.every(x => x.peso === 80 && x.privacidad === null && !x.aprobadoPrivacidad));
});
test('Ajustar costo y latencia cambia el ranking', () => {
  const r = evaluar(modelos, pesosCostoTiempo);
  assert.deepEqual(r.map(x => x.nombre), ['ERNIE 5.5 Flash Preview','Nemotron 3.5 Super VL','Gemma 4 31B']);
  assert.ok(r.every(x => !x.aprobadoPrivacidad));
});
test('El mínimo acepta una calificación medida que alcance 3, no una de 2', () => {
  const r = evaluar([{ ...modelos[0], privacidad: 3 }, { ...modelos[1], privacidad: 2 }], pesos);
  assert.ok(r.every(x => x.peso === 100));
  assert.equal(r.find(x => x.privacidad === 3).aprobadoPrivacidad, true);
  assert.equal(r.find(x => x.privacidad === 2).aprobadoPrivacidad, false);
});
test('No acepta pesos incorrectos', () => {
  assert.throws(() => evaluar(modelos, { calidad: 10 }), /sumar 100/);
});
