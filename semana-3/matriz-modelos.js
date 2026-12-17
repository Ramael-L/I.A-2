'use strict';
const pesos = { calidad: 30, claridad: 15, tiempo: 10, costo: 10, privacidad: 20, adaptacion: 15 };
const pesosCostoTiempo = { calidad: 20, claridad: 5, tiempo: 25, costo: 25, privacidad: 20, adaptacion: 5 };
const modelos = [
  { nombre: 'Nemotron 3.5 Super VL', calidad: 4, claridad: 4, tiempo: 3, costo: 4, privacidad: null, adaptacion: 3, pruebas: 4 },
  { nombre: 'ERNIE 5.5 Flash Preview', calidad: 4, claridad: 4, tiempo: 5, costo: 4, privacidad: null, adaptacion: 3, pruebas: 4 },
  { nombre: 'Gemma 4 31B', calidad: 4, claridad: 5, tiempo: 4, costo: 2, privacidad: null, adaptacion: 4.5, pruebas: 3 },
];

function evaluar(datos, criterios, minimoPrivacidad = 3) {
  const filas = Object.entries(criterios);
  if (filas.some(([, peso]) => !Number.isFinite(peso) || peso < 0) ||
      filas.reduce((s, [, peso]) => s + peso, 0) !== 100) {
    throw new Error('Los pesos deben ser no negativos y sumar 100.');
  }
  return datos.map(modelo => {
    const medidos = filas.filter(([criterio]) => Number.isFinite(modelo[criterio]));
    const peso = medidos.reduce((s, [, valor]) => s + valor, 0);
    const subtotal = medidos.reduce((s, [criterio, valor]) => s + modelo[criterio] * valor, 0) / 100;
    return {
      nombre: modelo.nombre, pruebas: modelo.pruebas, peso, subtotal,
      notaParcial: peso ? subtotal * 100 / peso : null,
      privacidad: Number.isFinite(modelo.privacidad) ? modelo.privacidad : null,
      aprobadoPrivacidad: Number.isFinite(modelo.privacidad) && modelo.privacidad >= minimoPrivacidad,
    };
  }).sort((a, b) => (b.notaParcial ?? -1) - (a.notaParcial ?? -1));
}

function mostrar(nombre, criterios) {
  const ranking = evaluar(modelos, criterios);
  console.log('\n' + nombre);
  console.table(ranking.map(r => ({
    Modelo: r.nombre, Pruebas: r.pruebas + '/4', 'Peso medido': r.peso + '%',
    Subtotal: r.subtotal.toFixed(3), 'Nota parcial / 5': r.notaParcial?.toFixed(2),
    Privacidad: r.privacidad ?? 'Sin medir', 'Pasa mínimo 3/5': r.aprobadoPrivacidad ? 'Sí' : 'No',
  })));
  const elegible = ranking.find(r => r.aprobadoPrivacidad);
  console.log(elegible ? 'Mejor opción que cumple el mínimo: ' + elegible.nombre : 'Ningún modelo pasó el mínimo de privacidad con evidencia.');
}
if (require.main === module) {
  mostrar('Pesos originales', pesos);
  mostrar('Más peso a costo y latencia', pesosCostoTiempo);
  console.log('\nElección provisional del grupo: ERNIE, solo para pruebas educativas con datos ficticios.');
}
module.exports = { evaluar, modelos, pesos, pesosCostoTiempo };
