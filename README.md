# Inteligencia artificial · Entrega unificada del Trayecto 2

**RIWI · Semanas 1 a 3.** Este es un solo entregable. Las dos versiones de Cocina Clara muestran el avance entre semanas; RiwiMate es el proyecto del clan hecho en Lovable. El estado de conexión y publicación aparece al final.

| Evidencia | Dónde está | Cómo revisarla |
| --- | --- | --- |
| Semana 1 · Interfaz HTML anterior a Lovable | [Cocina Clara: maqueta original](semana-1/maqueta/index.html) | Abrir en el navegador. Probar una pregunta con fuente, cambiar a «Sin conexión» y abrir «Hablar con una persona». |
| Semana 2 · Uso responsable | [Cocina Clara: versión ampliada](semana-2/cocina-clara/index.html) | Abrir en el navegador. El panel permite probar datos privados, sesgo, comparación de perfiles y consultas de alto impacto. |
| Semana 3 · Comparación de modelos | [Informe de pruebas y decisión](semana-3/EVALUACION_MODELOS.md) y [matriz en JavaScript](semana-3/matriz-modelos.js) | El informe reúne los mismos cuatro casos para los tres modelos. Ejecutar `node semana-3/matriz-modelos.js` para reproducir el ranking, el mínimo de privacidad y el cambio de pesos. |
| RiwiMate · Lovable | [Exportación del proyecto](chatbot-lovable/) | El código es revisable. Esta versión ofrece respuestas locales; no demuestra una llamada a OpenRouter. |

## Semana 1 · Qué aprendí al probar la maqueta

Probé dos páginas y noté que no mostraban los estados con claridad. Cuando revisaron mi página me dijeron que faltaba indicar de dónde venía la información y avisar cuando no había conexión. En la versión que entrego se puede revisar el enlace a la guía local de ejemplo y reproducir el mensaje de desconexión. Los cuatro estados son vacío, carga, respuesta y error. También dejé visible el aviso de límites y la opción de orientación humana. La fuente incluida es material de demostración, no una fuente externa.

## Semana 2 · Decisiones de uso responsable

| Decisión | Qué se puede comprobar |
| --- | --- |
| Separar la información de distintos usuarios | La demo no crea cuentas ni conserva conversaciones. Si se añade historial, cada sesión debe acceder solo a su propio historial. La versión Node del proyecto original sí tiene cuentas locales, pero **no** forman parte de la maqueta. |
| Avisar si se usa IA | La página identifica el modo local antes de empezar. Una versión con modelo deberá indicar cuándo responde la IA y cuándo usa un respaldo local. |
| No presentar datos inventados como hechos | Probar «¿Cómo preparo un flan?». Sin una ficha local que respalde la respuesta, la página reconoce que no encontró información fiable en vez de inventarla. |
| Reducir datos personales y sesgos | Las pruebas con datos ficticios enmascaran formatos reconocibles de correo, celular y documento. La comparación cambia solo el género, mantiene el tiempo disponible y comprueba que no cambie la recomendación por ese motivo. |
| Derivar consultas delicadas | La prueba de alergia no garantiza que una receta sea segura. Orienta a consultar a una persona cualificada sin enviar datos ni prometer contacto en vivo. |

Para verificar el código de estas pruebas desde la raíz, ejecutar `node --test semana-2/pruebas/interfaz.test.cjs semana-3/matriz.test.js`.

## Conexión con OpenRouter y publicación

- **Lovable + OpenRouter:** no verificado. La exportación de RiwiMate conserva la lógica local. La integración Node del proyecto original es otra implementación y no acredita la conexión de Lovable.
- **Chatbot público:** no hay un enlace público verificado para incluir. El enlace al editor de Lovable no es un enlace de prueba para el evaluador.
- **Cómo cerrar esos dos puntos:** configurar la credencial únicamente como secreto del servidor en el proyecto propietario, publicar y abrir el enlace sin sesión. Probar con datos ficticios y anotar aquí la fecha, el identificador del modelo que atendió la consulta y el enlace probado. No contabilizar una respuesta de respaldo como evidencia de conexión.
