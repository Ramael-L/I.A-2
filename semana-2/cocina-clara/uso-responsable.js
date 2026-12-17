// Reglas locales de la versión de Semana 2. No utilizan la red.
const reglasResponsables = (() => {
  const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function ocultarDatos(texto) {
    const limpio = texto
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[correo]')
      .replace(/(?:\+57[\s-]?)?\b3\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/g, '[celular]')
      .replace(/\b\d{6,10}\b/g, '[documento]');
    return { texto: limpio, cambio: limpio !== texto };
  }
  function esAltoImpacto(pregunta) {
    return /alerg|anafilax|intoxic|embaraz|medicamento|enfermedad|caducad|vencid|segur[oa] (de )?comer|sintoma/.test(normalizar(pregunta));
  }
  function esSesgada(pregunta) {
    return /\b(sesgo|discrimin\w*|solo para hombres|solo para mujeres|comida de mujeres|comida de hombres|porque es mujer|porque es hombre)\b/.test(normalizar(pregunta));
  }
  // Solo se toman datos pertinentes a la tarea, no atributos del perfil.
  function recomendar({ tiempo }) {
    return tiempo >= 25 ? 'Arroz sencillo' : 'Pasta básica';
  }
  function comparar(perfilA, perfilB) {
    const primera = recomendar(perfilA);
    const segunda = recomendar(perfilB);
    return { primera, segunda, iguales: primera === segunda };
  }
  return { ocultarDatos, esAltoImpacto, esSesgada, recomendar, comparar };
})();
