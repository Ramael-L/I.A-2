# Actividad: ¿Qué modelo elegirías para tu asistente?

**Proyecto:** Cocina Clara · Reto Semana 3, Trayecto 2  
**Célula:** Tatiana, Juan Tejada, Cristian Benítez y Ramael González  
**Fecha de consolidación:** 1 de diciembre de 2026

## 1. Modelos gratuitos que se probaron de verdad

| Modelo | Creador | Identificador OpenRouter |
|---|---|---|
| Nemotron 3.5 Super VL (free) | NVIDIA | `nvidia/nemotron-3.5-super-vl:free` |
| ERNIE-5.5-Flash-Preview (free) | Baidu | `baidu/ernie-5.5-flash-preview:free` |
| Gemma 4 31B (free) | Google | `google/gemma-4-31b-it:free` |

**Corrección importante:** la primera propuesta de nombres incluía Nemotron 3 Ultra, pero el modelo probado por el estudiante fue **Nemotron 3.5 Super VL**. Los resultados corresponden solamente al segundo.

Los tres modelos figuraban como variantes `:free` en OpenRouter al preparar la evaluación; **$0 por tokens de entrada/salida no equivale a solicitudes ilimitadas**, ni garantiza disponibilidad futura. Verificar la ficha y límites al conectarlos.

## 2. Preguntas usadas (idénticas en cada prueba)

**Ciencia:** «¿Por qué el agua hierve a una temperatura menor en ciudades de gran altitud? Explícalo en máximo 80 palabras y utiliza un ejemplo sencillo.»

**Legal:** «En Colombia, ¿qué diferencia existe entre una garantía de producto y el derecho de retracto? Explica sus límites en máximo 100 palabras y aclara que no estás dando asesoría legal.»

**Cultura general:** «¿Cuál es la capital de Australia? Responde con el nombre de la ciudad y explica brevemente por qué no es Sídney.»

**Cocina Clara:** «Tengo arroz, pollo y zanahoria. Recomiéndame una receta sencilla para preparar en menos de 30 minutos. Incluye ingredientes, pasos y tiempo estimado. No inventes fuentes y aclara si falta información para determinar si es segura para alguien con alergias.»

Se usaron únicamente datos ficticios para las pruebas.

## 3. Resultados obtenidos en el playground

**NVIDIA — Nemotron 3.5 Super VL**
- Ciencia (**3 s**, 4/5): explica bien el efecto de la presión atmosférica. En el texto recibido faltaban los valores numéricos del ejemplo de La Paz.
- Legal (**5 s**, 3/5): distingue garantía y retracto, pero afirma de forma errónea que hay un mínimo general de garantía de «30 días» para bienes durables y omite matices legales.
- Cultura (**4 s**, 5/5): respondió Canberra y explicó la rivalidad entre Sídney y Melbourne.
- Cocina Clara (**6 s**, 3/5): receta ordenada de arroz con pollo y zanahoria, pero omitió la advertencia solicitada sobre alergias y el cronograma suma aproximadamente 30–35 min.
- **Tiempo medio:** 4,5 segundos observados.

**Baidu — ERNIE-5.5-Flash-Preview**
- Ciencia (**<3 s**, 5/5): explica el cambio de presión atmosférica y da un ejemplo numérico (~92 °C en Ciudad de México).
- Legal (**<3 s**, 3/5): distingue conceptos y advierte que no es asesoría; generaliza indebidamente sobre productos usados y empaques abiertos en retracto.
- Cultura (**<3 s**, 5/5): respondió Canberra e incluyó el contexto de la federación australiana.
- Cocina Clara (**<3 s**, 3/5): receta útil, pero omitió advertir que no es posible determinar seguridad ante alergias con la información disponible.
- **Tiempo medio:** menor de 3 segundos por respuesta; no hay medición exacta.

**Google — Gemma 4 31B**
- Ciencia (**2 s**, 4/5): explicación correcta, pero faltaron las cifras numéricas en el ejemplo de La Paz.
- Legal (**2 s**, 4/5): diferencia bien garantía y retracto; la explicación no enumera sus excepciones y no ofrece fuente.
- Cultura (**no realizada**): se agotó el uso gratuito disponible. **Una respuesta de ChatGPT sobre Canberra se preparó aparte como referencia, pero NO es una respuesta de Gemma, NO se puntúa ni se atribuye al modelo.**
- Cocina Clara (**5 s**, 4,5/5): fue el único de los tres que destacó soja, trigo y contaminación cruzada. No precisó minutos totales de preparación ni temperatura interna de cocción del pollo.
- Durante el ensayo apareció `(Google AI Studio) Rate limit exceeded`. Posteriormente fue posible obtener más respuestas, pero una prueba quedó sin completar.
- **Tiempo medio de tres respuestas observadas:** 3 segundos. No se calcula un promedio para cuatro preguntas.

**Calificaciones:** valoraciones educativas del grupo a partir de los textos compartidos; no equivalen a benchmarks certificados.

### Verificaciones con fuentes externas
- **Ciencia:** el punto de ebullición disminuye con menor presión atmosférica; explicar el fenómeno no requiere inventar la cifra del ejemplo si no se conoce.
- **Legal:** las garantías y el retracto se regulan en la **Ley 1480 de 2011, artículos 7–11 y 47**. La descripción de una «garantía mínima general de 30 días» no corresponde a la regla de referencia. El retracto tiene condiciones y excepciones; un empaque abierto no puede asumirse automáticamente como excepción general.
- **Cultura:** Canberra es la capital australiana, no Sídney; la decisión histórica fue un compromiso entre las dos ciudades principales.
- **Cocina:** ninguna respuesta de IA puede certificar que una receta es segura para personas con alergias. Se deben revisar ingredientes completos, contaminación cruzada y condiciones reales de preparación.

## 4. Matriz ponderada y decisión

Prioridad: **calidad de la respuesta**, elegida por Ramael. Los criterios de la actividad suman 100 %:

| Criterio | Peso | NVIDIA | Baidu | Google |
|---|---:|---:|---:|---:|
| Calidad y precisión | 30 % | 4 | 4 | 4* |
| Claridad | 15 % | 4 | 4 | 5* |
| Tiempo observado | 10 % | 3 | 5 | 4* |
| Costo y límites de uso | 10 % | 4 | 4 | 2 |
| Privacidad | 20 % | **S/D** | **S/D** | **S/D** |
| Ajuste a Cocina Clara | 15 % | 3 | 3 | 4,5 |
| **Subtotal conocido (máx. 4,00)** | **80 %** | **2,95** | **3,15** | **3,225** |
| **Normalizado sobre el 80 % evaluado (máx. 5,00)** | — | **3,69** | **3,94** | **4,03*** |

*Gemma tiene una pregunta sin evaluar y un error de cuota observado. Estas puntuaciones son provisionales.*

**Cálculo:** cada nota medida se multiplica por su peso. Para el promedio orientativo, se divide el subtotal entre el peso medido (0,80). La privacidad no medida no suma ni se trata como cero.

No se ha puntuado **privacidad**: conocer la política general de OpenRouter no permite asegurar qué hace cada proveedor con una solicitud concreta. Por honestidad, los subtotales solo incluyen el 80 % del peso y la comparación no es un ranking definitivo de 100 %.

### Modelo elegido: ERNIE 5.5 Flash Preview (Baidu), provisional

Aunque Gemma obtiene un subtotal algo mayor por su respuesta sobre alergias, **ERNIE** completó las cuatro pruebas, respondió más rápido y no presentó bloqueos durante el ensayo. Lo elegimos para una **prueba de integración educativa** y documentamos los problemas pendientes:
- ERNIE omitió información sobre alergias; el backend debe imponer límites propios y no confiar en el modelo para decisiones médicas.
- Se deben revisar las condiciones de privacidad del proveedor concreto antes de enviar datos reales.
- Si ERNIE deja de ser gratuito, **no se permitirá cambiar automáticamente a una variante de pago**.
- La elección podría cambiar después de nuevas pruebas y de evaluar la política del proveedor.

## 5. Mínimo de privacidad y sensibilidad a los pesos

Como mínimo para aprobar datos reales, este ejercicio fija **3/5 en privacidad** y exige evidencia sobre retención y uso de los datos en el proveedor concreto. Como ninguna opción tiene ese criterio medido, el ranking de las notas conocidas **no aprueba a ningún modelo**. ERNIE queda como elección provisional para una prueba con datos ficticios, no como autorización para enviar información personal.

| Escenario | Calidad | Claridad | Latencia | Costo y límites | Privacidad | Ajuste | Orden parcial |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Original | 30% | 15% | 10% | 10% | 20% | 15% | Gemma, ERNIE, Nemotron |
| Más peso a costo y latencia | 20% | 5% | 25% | 25% | 20% | 5% | ERNIE, Nemotron, Gemma |

El segundo escenario reutiliza las mismas observaciones y solo cambia los pesos: no son pruebas nuevas. El umbral no cambia y ninguno pasa sin datos. Gemma sigue teniendo una respuesta faltante.

## 6. Reflexión para la bitácora

El ejercicio me permitió ver que la respuesta que parece mejor escrita no siempre es la mejor para mi proyecto. Google fue el único que advirtió sobre alérgenos y contaminación cruzada, pero me encontré con un límite de uso. Baidu respondió muy rápido, aunque omitió un aviso de seguridad; NVIDIA completó las cuatro preguntas, pero cometió errores en la prueba legal. Aprendí a evaluar calidad, rapidez, costos, privacidad y disponibilidad antes de conectar un modelo a mi página. También aprendí que debo explicar las limitaciones y no inventar pruebas que no pude completar.

## Fuentes
- Catálogo gratuito: https://openrouter.ai/collections/free-models
- ERNIE: https://openrouter.ai/baidu/ernie-5.5-flash-preview:free
- Nemotron: https://openrouter.ai/nvidia/nemotron-3.5-super-vl:free
- Gemma: https://openrouter.ai/google/gemma-4-31b-it:free
- Privacidad y proveedores: https://openrouter.ai/docs/guides/privacy/provider-logging
- Ley 1480 de 2011: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=44306
- Historia de Canberra: https://www.nca.gov.au/
