'use strict';
// Cocina Clara — integración educativa con OpenRouter.
// Solo modelos autorizados + verificación de precios gratuitos; nunca sustituir por variantes pagas.
const MODELS=Object.freeze([
 {id:'baidu/ernie-5.5-flash-preview:free',name:'Baidu · ERNIE 5.5 Flash (free)'},
 {id:'nvidia/nemotron-3.5-super-vl:free',name:'NVIDIA · Nemotron 3.5 Super VL (free)'},
 {id:'google/gemma-4-31b-it:free',name:'Google · Gemma 4 31B (free)'}
]);
const DEFAULT_MODEL=MODELS[0].id;
function priceIsZero(value){
 return value!==null && value!==undefined && String(value).trim()!=='' && Number.isFinite(Number(value)) && Number(value)===0;
}
function isFreeChatModel(model){
 return Boolean(model && typeof model.id==='string' && model.id.endsWith(':free') &&
 model.pricing && priceIsZero(model.pricing.prompt) && priceIsZero(model.pricing.completion) &&
 (!model.architecture?.output_modalities || model.architecture.output_modalities.includes('text')));
}
async function freeModels(fetchImpl=globalThis.fetch){
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),8000);
 try{
  const response=await fetchImpl('https://openrouter.ai/api/v1/models',{signal:controller.signal,headers:{Accept:'application/json'}});
  if(!response.ok)throw Object.assign(new Error('No fue posible consultar el catálogo de modelos'),{status:503});
  const catalog=await response.json();
  const available=new Set((Array.isArray(catalog.data)?catalog.data:[]).filter(isFreeChatModel).map(m=>m.id));
  return MODELS.filter(m=>available.has(m.id));
 }finally{clearTimeout(timeout);}
}
async function askOpenRouter({fetchImpl=globalThis.fetch,apiKey,modelId=DEFAULT_MODEL,question,context}){
 if(!apiKey)throw Object.assign(new Error('OpenRouter no está configurado'),{status:503});
 if(!MODELS.some(x=>x.id===modelId))throw Object.assign(new Error('Modelo no autorizado'),{status:400});
 // Fallar cerrado si el catálogo no se puede verificar: así no pasamos nunca a una variante paga.
 const allowed=await freeModels(fetchImpl);
 if(!allowed.some(x=>x.id===modelId))throw Object.assign(new Error('El modelo dejó de estar disponible gratis. No se harán cargos ni se usará otro de pago.'),{status:503});
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),16000);
 let response;
 try{
  response=await fetchImpl('https://openrouter.ai/api/v1/chat/completions',{
   method:'POST',signal:controller.signal,
   headers:{'Content-Type':'application/json','Authorization':`Bearer ${apiKey}`},
   body:JSON.stringify({
    model:modelId,
    messages:[
     {role:'system',content:'Eres un asistente culinario educativo. Responde en español, con máximo 110 palabras y únicamente con la receta y los ingredientes proporcionados. No inventes fuentes, cantidades ni detalles faltantes. Si hay dudas sobre alergias, contaminación cruzada o seguridad alimentaria, aclara que no puedes certificar que una receta sea segura y recomienda comprobar ingredientes y consultar profesionales. No des consejos médicos personales.'},
     {role:'user',content:`Pregunta: ${question}\nReceta verificable: ${JSON.stringify(context)}`}
    ],
    max_tokens:350,
    provider:{allow_fallbacks:false,data_collection:'deny'}
   })
  });
 }finally{clearTimeout(timeout);}
 if(response.status===429)throw Object.assign(new Error('El modelo gratuito alcanzó el límite de uso. Vuelve a intentarlo más tarde.'),{status:429});
 if(!response.ok)throw Object.assign(new Error('El modelo gratuito no está disponible o el proveedor no cumple los ajustes de privacidad.'),{status:503});
 const body=await response.json();
 const answer=body?.choices?.[0]?.message?.content;
 if(typeof answer!=='string'||!answer.trim())throw Object.assign(new Error('El proveedor no devolvió una respuesta de texto'),{status:503});
 return {answer:answer.trim(),model:modelId};
}
module.exports={MODELS,DEFAULT_MODEL,priceIsZero,isFreeChatModel,freeModels,askOpenRouter};
