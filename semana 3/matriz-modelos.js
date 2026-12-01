// MATRIZ DE EVALUACIÓN DE MODELOS DE IA

const pesos = {
    calidad: 0.30,
    claridad: 0.15,
    tiempo: 0.10,
    costo: 0.10,
    privacidad: 0.20,
    adaptacion: 0.15
};

const modelos = [
    {
        nombre: "NVIDIA Nemotron",
        calidad: 4,
        claridad: 4,
        tiempo: 3,
        costo: 4,
        privacidad: 3,
        adaptacion: 3
    },
    {
        nombre: "Baidu ERNIE",
        calidad: 4,
        claridad: 4,
        tiempo: 5,
        costo: 4,
        privacidad: 3,
        adaptacion: 3
    },
    {
        nombre: "Google Gemma",
        calidad: 4,
        claridad: 5,
        tiempo: 4,
        costo: 2,
        privacidad: 3,
        adaptacion: 4.5
    }
];

// Calcular puntuación de cada modelo
function calcularPuntaje(modelo) {
    let total = 0;

    for (let criterio in pesos) {
        total += modelo[criterio] * pesos[criterio];
    }

    return Number(total.toFixed(2));
}

// Crear la matriz de resultados
const resultados = modelos.map(modelo => {
    return {
        Modelo: modelo.nombre,
        Calidad: modelo.calidad,
        Claridad: modelo.claridad,
        Tiempo: modelo.tiempo,
        Costo: modelo.costo,
        Privacidad: modelo.privacidad,
        Adaptacion: modelo.adaptacion,
        Total: calcularPuntaje(modelo)
    };
});

// Mostrar la matriz
console.log("MATRIZ DE EVALUACIÓN - COCINA CLARA");
console.table(resultados);

// Encontrar el modelo con mayor puntuación
let mejorModelo = resultados[0];

for (let modelo of resultados) {
    if (modelo.Total > mejorModelo.Total) {
        mejorModelo = modelo;
    }
}

console.log("Modelo con mayor puntuación:", mejorModelo.Modelo);
console.log("Puntuación:", mejorModelo.Total + "/5");

// Modelo seleccionado para el proyecto
console.log("Modelo seleccionado para Cocina Clara: Baidu ERNIE");
console.log("Motivo: rapidez y disponibilidad durante las pruebas.");