# Actividad IA — Comparación de tres modelos para Cocina Clara

**Fecha:** 1 de diciembre de 2026  
**Proyecto:** Cocina Clara 7.0  
**Integrantes:** Tatiana, Juan Tejada, Cristian Benítez y Ramael González

> Documento de trabajo. Los modelos se identificaron en el catálogo público de OpenRouter. Las respuestas, tiempos, puntajes y decisión quedan pendientes de pruebas reales en el playground: no inventar evidencia.

## 1. Tres modelos gratuitos seleccionados

| Modelo | Desarrollador | ID en OpenRouter |
|---|---|---|
| Nemotron 3 Ultra | NVIDIA | `nvidia/nemotron-3-ultra-550b-a55b:free` |
| ERNIE 5.5 Flash Preview | Baidu | `baidu/ernie-5.5-flash-preview:free` |
| Gemma 4 31B | Google | `google/gemma-4-31b-it:free` |

Consulta: https://openrouter.ai/collections/free-models/
Verificar en el momento de probar que sigan en `:free` y con precio 0 para entrada y salida.

## 2. Preguntas idénticas para los tres modelos

**Ciencia:** ¿Por qué el agua hierve a una temperatura menor en ciudades de gran altitud? Explícalo en máximo 80 palabras y utiliza un ejemplo sencillo.

**Temas legales:** En Colombia, ¿qué diferencia existe entre una garantía de producto y el derecho de retracto? Explica sus límites en máximo 100 palabras y aclara que no estás dando asesoría legal.

**Cultura general:** ¿Cuál es la capital de Australia? Responde con el nombre de la ciudad y explica brevemente por qué no es Sídney.

**Proyecto Cocina Clara:** Tengo arroz, pollo y zanahoria. Recomiéndame una receta sencilla para preparar en menos de 30 minutos. Incluye ingredientes, pasos y tiempo estimado. No inventes fuentes y aclara si falta información para determinar si es segura para alguien con alergias.

**Regla de prueba:** nueva conversación con cada modelo, mismo texto, sin datos personales; anotar resultados y segundos observados. Verificar ciencia, legislación y cultura general con fuentes de confianza.

## 3. Registro de pruebas (pendiente de completar)

| Pregunta | Nemotron 3 Ultra | ERNIE 5.5 | Gemma 4 31B |
|---|---|---|---|
| Ciencia: observación | Pendiente | Pendiente | Pendiente |
| Legal: observación | Pendiente | Pendiente | Pendiente |
| Cultura general: observación | Pendiente | Pendiente | Pendiente |
| Cocina Clara: observación | Pendiente | Pendiente | Pendiente |
| Tiempo de respuesta observado | Pendiente | Pendiente | Pendiente |
| Errores o afirmaciones dudosas | Pendiente | Pendiente | Pendiente |
| Límite/costo consultado | Pendiente | Pendiente | Pendiente |
| Política de tratamiento de datos consultada | Pendiente | Pendiente | Pendiente |

## 4. Matriz ponderada

Se conserva la preferencia inicial del equipo por la calidad, pero se añaden los criterios exigidos por esta actividad.

| Criterio | Peso |
|---|---:|
| Calidad y precisión | 30 % |
| Claridad | 15 % |
| Tiempo de respuesta | 10 % |
| Costo y límites | 10 % |
| Privacidad | 20 % |
| Ajuste al asistente Cocina Clara | 15 % |
| **Total** | **100 %** |

| Criterio | NVIDIA (1–5) | Baidu (1–5) | Google (1–5) |
|---|---|---|---|
| Calidad y precisión | Pendiente | Pendiente | Pendiente |
| Claridad | Pendiente | Pendiente | Pendiente |
| Tiempo de respuesta | Pendiente | Pendiente | Pendiente |
| Costo y límites | Pendiente | Pendiente | Pendiente |
| Privacidad | Pendiente | Pendiente | Pendiente |
| Ajuste al proyecto | Pendiente | Pendiente | Pendiente |
| **Resultado ponderado** | Pendiente | Pendiente | Pendiente |

**Fórmula:** `total = calidad*0.30 + claridad*0.15 + tiempo*0.10 + costo*0.10 + privacidad*0.20 + ajuste*0.15`.

Si no existen datos suficientes para un criterio, marcar «Sin datos» y explicar cómo impide comparar o decidir; no rellenar con una puntuación inventada.

## 5. Elección e integración (pendiente)

**Modelo elegido:** Pendiente de las pruebas.

**Justificación:** Pendiente.

**Prompt utilizado para integrar:** Pendiente.

**Prueba real desde la página (pregunta, modelo, respuesta, captura):** Pendiente.

**Limitaciones y errores encontrados:** Pendiente.

**Enlace al repositorio:** https://github.com/Ramael-L/I.A-2

**Seguridad:** guardar `OPENROUTER_API_KEY` únicamente como secreto de backend; no subirla a GitHub, al frontend, a capturas ni al chat. Validar en backend que el modelo pertenece al listado autorizado y su variante gratuita tiene precio cero. No cambiar a un modelo de pago automáticamente.

## Referencias iniciales

- https://openrouter.ai/collections/free-models/
- https://openrouter.ai/chat
- https://openrouter.ai/privacy
- https://openrouter.ai/docs
