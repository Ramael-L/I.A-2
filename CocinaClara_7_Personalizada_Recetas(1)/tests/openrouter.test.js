'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {MODELS,DEFAULT_MODEL,isFreeChatModel,freeModels,askOpenRouter}=require('../openrouter');
const freeMeta=id=>({id,pricing:{prompt:'0',completion:'0'},architecture:{output_modalities:['text']}});
const fakeCatalog={data:[
 freeMeta(DEFAULT_MODEL),
 freeMeta(MODELS[1].id),
 {...freeMeta(MODELS[2].id),pricing:{prompt:'0.001',completion:'0'}}
]};
const response=(data,status=200)=>({ok:status>=200&&status<300,status,json:async()=>data});
function mockedFetch(url){
 if(url.includes('/models'))return Promise.resolve(response(fakeCatalog));
 if(url.includes('/chat/completions'))return Promise.resolve(response({choices:[{message:{content:'Prueba con arroz cocido. Verifica alérgenos y fuentes.'}}]}));
 throw Error('Ruta no simulada: '+url);
}
test('admite solamente modelos con entrada y salida a costo cero',()=>{
 assert.equal(isFreeChatModel(freeMeta(DEFAULT_MODEL)),true);
 assert.equal(isFreeChatModel({...freeMeta(DEFAULT_MODEL),pricing:{prompt:'0.01',completion:'0'}}),false);
 assert.equal(isFreeChatModel({...freeMeta(DEFAULT_MODEL),pricing:{prompt:'0',completion:'0.01'}}),false);
});
test('descarta del selector el modelo que deja de ser gratis',async()=>{
 const list=await freeModels(mockedFetch);
 assert.deepEqual(list.map(m=>m.id),[MODELS[0].id,MODELS[1].id]);
});
test('rechaza IDs arbitrarios antes de consultar el proveedor',async()=>{
 await assert.rejects(askOpenRouter({apiKey:'clave-ficticia',modelId:'proveedor/modelo-de-pago',question:'arroz',context:{}}),e=>e.status===400);
});
test('falla cerrado si el modelo cambia a pago',async()=>{
 await assert.rejects(askOpenRouter({fetchImpl:mockedFetch,apiKey:'clave-ficticia',modelId:MODELS[2].id,question:'arroz',context:{}}),e=>e.status===503);
});
test('con modelo permitido recibe texto de API simulada y devuelve ID real',async()=>{
 const out=await askOpenRouter({fetchImpl:mockedFetch,apiKey:'clave-ficticia',modelId:DEFAULT_MODEL,question:'¿Cómo preparo arroz?',context:{name:'Arroz'}});
 assert.equal(out.model,DEFAULT_MODEL);
 assert.match(out.answer,/alérgenos/);
});
test('el límite de solicitudes se transforma en error 429',async()=>{
 const mock=async url=>url.includes('/models')?response(fakeCatalog):response({},429);
 await assert.rejects(askOpenRouter({fetchImpl:mock,apiKey:'clave-ficticia',question:'¿Cómo preparo arroz?',context:{}}),e=>e.status===429);
});
