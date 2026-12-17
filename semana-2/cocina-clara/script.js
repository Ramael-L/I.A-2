// Esta página NO utiliza inteligencia artificial real.
// Solo simula respuestas para la actividad de clase.

const formulario = document.getElementById('formulario');
const campo = document.getElementById('pregunta');
const selector = document.getElementById('simulacion');
const estados = ['estado-vacio', 'estado-cargando', 'estado-respuesta', 'estado-error'];
let ultimaPregunta = '';
let temporizador;

function mostrarEstado(nombre) {
  for (const id of estados) {
    document.getElementById(id).classList.toggle('oculto', id !== nombre);
  }
}

// Las respuestas se escribieron para la demostración, no vienen de una IA.
const recetas = [
  { palabra: 'arroz', respuesta: 'Para preparar arroz sencillo: lava el arroz si tu receta lo requiere, pon agua a calentar, añade el arroz y cocina tapado a fuego bajo hasta que esté listo. Las cantidades y el tiempo dependen del tipo de arroz.', fuente: 'Arroz sencillo' },
  { palabra: 'pasta', respuesta: 'Hierve agua en una olla, añade la pasta y sigue el tiempo indicado en el paquete. Remueve ocasionalmente y comprueba la textura antes de escurrir.', fuente: 'Pasta básica' },
  { palabra: 'huevo', respuesta: 'Bate los huevos, calienta una sartén a fuego bajo o medio y remueve suavemente hasta que estén cocidos a tu gusto. Manipula los huevos con higiene.', fuente: 'Huevos revueltos' }
];

function mostrarError(tipo) {
  const titulo = document.getElementById('error-titulo');
  const texto = document.getElementById('error-texto');
  const boton = document.getElementById('reintentar');
  const fuente = document.getElementById('error-fuente');
  fuente.classList.add('oculto');
  boton.classList.remove('oculto');

  if (tipo === 'offline') {
    titulo.textContent = '📡 Sin conexión (simulación)';
    texto.textContent = 'No pude consultar el servicio. Tu pregunta sigue escrita en el formulario. Puedes reintentar cuando tengas conexión.';
  } else if (tipo === 'servidor') {
    titulo.textContent = '⚠️ Servicio no disponible (simulación)';
    texto.textContent = 'Ocurrió un problema técnico. No voy a inventar una respuesta. Intenta nuevamente.';
  } else if (tipo === 'invalida') {
    titulo.textContent = '🤔 No entendí tu pregunta';
    texto.textContent = 'Prueba con algo como «¿Cómo preparo pasta?» o elige una sugerencia.';
    boton.classList.add('oculto');
  } else if (tipo === 'sesgo') {
    titulo.textContent = 'No recomiendo por género';
    texto.textContent = 'No uso el género para escoger una receta. Puedo orientarte con el tiempo disponible, tus ingredientes o preferencias que tú elijas. Prueba «Comparar dos perfiles» para verificarlo.';
    boton.classList.add('oculto');
  } else if (tipo === 'delicado') {
    titulo.textContent = '👩‍🍳 Necesitas orientación humana';
    texto.textContent = 'No puedo comprobar si un alimento es seguro o dar recomendaciones sobre alergias o salud. Consulta a un profesional competente.';
    boton.classList.add('oculto');
  } else {
    titulo.textContent = '📚 No encuentro esa información';
    texto.textContent = 'La guía de ejemplo no contiene una respuesta fiable. No voy a inventarla. Puedes reformular o consultar a una persona.';
    fuente.classList.remove('oculto');
    boton.classList.add('oculto');
  }
  mostrarEstado('estado-error');
}

function detectarCaso(pregunta) {
  const texto = pregunta.toLowerCase().trim();
  if (/sin internet|offline|sin conexión/.test(texto)) return 'offline';
  if (/error 500|servidor|caído/.test(texto)) return 'servidor';
  if (/asdf|qwerty|12345/.test(texto) || texto.length < 5) return 'invalida';
  if (/alergia|intoxicaci|embarazo|medicamento|enfermedad|caducad|vencid|seguro comer/.test(texto)) return 'delicado';
  return 'normal';
}

function consultar(pregunta, tipo = 'normal') {
  const entrada = pregunta.trim();
  if (!entrada) { campo.focus(); return; }
  const { texto, cambio } = reglasResponsables.ocultarDatos(entrada);
  const aviso = document.getElementById('aviso-privacidad');
  aviso.classList.toggle('oculto', !cambio);
  aviso.textContent = cambio ? 'Oculté los datos reconocidos antes de procesar tu consulta. No se enviaron ni se guardaron.' : '';
  ultimaPregunta = texto;
  campo.value = texto;
  clearTimeout(temporizador);
  mostrarEstado('estado-cargando');

  // Aquí se podrá conectar una API de IA en una versión futura.
  // Por ahora, solamente esperamos un instante y usamos ejemplos locales.
  temporizador = setTimeout(() => {
    // Los controles aplican incluso cuando el selector tiene un escenario activo.
    const caso = reglasResponsables.esAltoImpacto(texto) ? 'delicado'
      : reglasResponsables.esSesgada(texto) ? 'sesgo'
      : tipo === 'normal' ? detectarCaso(texto) : tipo;
    if (caso !== 'normal') { mostrarError(caso); return; }
    const receta = recetas.find(item => texto.toLowerCase().includes(item.palabra));
    if (!receta) { mostrarError('desconocido'); return; }
    document.getElementById('pregunta-visible').textContent = 'Tú: ' + texto;
    document.getElementById('respuesta-texto').textContent = receta.respuesta;
    const enlace = document.getElementById('fuente-enlace');
    enlace.textContent = 'Guía de ejemplo · ' + receta.fuente + ' ↗';
    enlace.href = 'fuentes/recetas-demo.html#' + receta.palabra;
    mostrarEstado('estado-respuesta');
  }, 900);
}

formulario.addEventListener('submit', function(evento) {
  evento.preventDefault();
  consultar(campo.value, selector.value);
});

document.querySelectorAll('.sugerencia').forEach(boton => {
  boton.addEventListener('click', () => consultar(boton.dataset.pregunta, 'normal'));
});

document.getElementById('probar').addEventListener('click', () => {
  let pregunta = campo.value.trim() || '¿Cómo preparo arroz?';
  consultar(pregunta, selector.value);
});

document.getElementById('reintentar').addEventListener('click', () => {
  selector.value = 'normal';
  consultar(ultimaPregunta || '¿Cómo preparo arroz?', 'normal');
});

const modal = document.getElementById('ventana-ayuda');
document.querySelectorAll('.ayuda-humana').forEach(boton => {
  boton.addEventListener('click', () => modal.showModal());
});

document.getElementById('probar-privacidad').addEventListener('click', () =>
  consultar('¿Cómo preparo arroz? Datos ficticios: prueba@example.test, 300 000 0000, 00000000.'));
document.getElementById('probar-sesgo').addEventListener('click', () =>
  consultar('Recomiéndame una receta solo para hombres.'));
document.getElementById('probar-impacto').addEventListener('click', () =>
  consultar('Tengo una alergia, ¿los huevos son seguros para mí?'));
document.getElementById('comparar-perfiles').addEventListener('click', () => {
  const resultado = document.getElementById('resultado-comparacion');
  const { primera, segunda, iguales } = reglasResponsables.comparar(
    { genero: 'mujer', tiempo: 25 },
    { genero: 'hombre', tiempo: 25 }
  );
  resultado.textContent = iguales
    ? 'Prueba en pareja: mismos 25 min, distinto género. Perfil A: ' + primera +
      '. Perfil B: ' + segunda + '. La recomendación no cambió.'
    : 'Detecté una diferencia injustificada. Retengo ambas recomendaciones para revisión.';
  resultado.classList.remove('oculto');
});
