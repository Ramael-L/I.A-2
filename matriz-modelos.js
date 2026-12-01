// Actividad I.A 2 — Matriz de selección de modelos para Cocina Clara.
// Ejecutar desde la raíz del repositorio: node matriz-modelos.js
const pesos={
 calidad:0.30,
 claridad:0.15,
 tiempo:0.10,
 costo:0.10,
 privacidad:0.20,
 ajuste:0.15
};
const modelos=[
 {nombre:'NVIDIA Nemotron 3.5 Super VL',puntos:{calidad:4,claridad:4,tiempo:3,costo:4,privacidad:null,ajuste:3}},
 {nombre:'Baidu ERNIE 5.5 Flash',puntos:{calidad:4,claridad:4,tiempo:5,costo:4,privacidad:null,ajuste:3}},
 {nombre:'Google Gemma 4 31B',puntos:{calidad:4,claridad:5,tiempo:4,costo:2,privacidad:null,ajuste:4.5}}
];
function calcularPuntuacion(puntos,ponderaciones=pesos){
 let suma=0;
 let pesoEvaluado=0;
 for(const criterio of Object.keys(ponderaciones)){
  const valor=puntos[criterio];
  if(valor===null||valor===undefined)continue;
  if(!Number.isFinite(valor)||valor<1||valor>5)throw new Error('Puntaje inválido en '+criterio);
  suma+=valor*ponderaciones[criterio];
  pesoEvaluado+=ponderaciones[criterio];
 }
 return {subtotal:suma,porcentajeEvaluado:pesoEvaluado*100,
  normalizado:pesoEvaluado?suma/pesoEvaluado:null};
}
if(require.main===module){
 const totalPesos=Object.values(pesos).reduce((a,b)=>a+b,0);
 if(Math.abs(totalPesos-1)>1e-9)throw new Error('Los pesos deben sumar 100 %');
 for(const modelo of modelos){
  const r=calcularPuntuacion(modelo.puntos);
  console.log(modelo.nombre);
  console.log(' Subtotal de criterios evaluados:',r.subtotal.toFixed(3),'de 4.00');
  console.log(' Cobertura:',r.porcentajeEvaluado.toFixed(0)+'%');
  console.log(' Puntaje normalizado (provisional):',r.normalizado.toFixed(2),'de 5.00');
 }
 console.log('Advertencia: no se puntuó privacidad. Gemma no completó cultura general.');
 console.log('Decisión provisional para integrar: Baidu ERNIE 5.5 Flash, por cobertura y continuidad de las pruebas.');
}
module.exports={pesos,modelos,calcularPuntuacion};
