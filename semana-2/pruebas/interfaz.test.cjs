const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function app() {
  const root = path.join(__dirname, '../cocina-clara');
  const elementos = new Map();
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  function elemento() {
    const clases = new Set();
    return {
      eventos: {}, value: '', oculto: false, textContent: '', href: '',
      addEventListener(n, f) { this.eventos[n] = f; },
      click() { this.eventos.click?.(); },
      focus() {}, showModal() { this.abierto = true; },
      classList: { toggle(c,v){ if(v) clases.add(c);else clases.delete(c); },
                   add(c){clases.add(c);}, remove(c){clases.delete(c);}, contains(c){return clases.has(c);} }
    };
  }
  for(const m of html.matchAll(/<[^>]+\bid="([^"]+)"[^>]*>/g)) {
    assert.ok(!elementos.has(m[1]),'ID duplicado');
    const el=elemento();
    if(/class="[^"]*\boculto\b/.test(m[0])) el.classList.add('oculto');
    elementos.set(m[1],el);
  }
  const $ = id => { assert.ok(elementos.has(id), id); return elementos.get(id); };
  $('simulacion').value = 'normal';
  const ayuda=elemento();
  let pendiente;
  const contexto=vm.createContext({
    document: { getElementById:$, querySelectorAll:q=>q==='.ayuda-humana'?[ayuda]:[] },
    setTimeout(fn){pendiente=fn;return 1;}, clearTimeout(){pendiente=undefined;}
  });
  for (const file of ['uso-responsable.js','script.js'])
    vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),contexto);
  const consulta = texto => { $('pregunta').value=texto; $('formulario').eventos.submit({preventDefault(){}}); };
  return { $, ayuda, continuar:()=>pendiente(), consulta, visible:id=>!$(id).classList.contains('oculto') };
}
test('Conserva vacío, carga y respuesta con fuente local',()=>{
  const a=app();assert.ok(a.visible('estado-vacio'));a.consulta('¿Cómo preparo arroz?');
  assert.ok(a.visible('estado-cargando'));a.continuar();assert.ok(a.visible('estado-respuesta'));
  assert.equal(a.$('fuente-enlace').href,'fuentes/recetas-demo.html#arroz');
});
test('Oculta correo, celular y documento antes de mostrarlos',()=>{
  const a=app();a.$('probar-privacidad').click();a.continuar();
  assert.match(a.$('pregunta-visible').textContent,/\[correo\].*\[celular\].*\[documento\]/);
  assert.doesNotMatch(a.$('pregunta').value,/example\.test|300 000 0000|00000000/);
  assert.ok(a.visible('aviso-privacidad'));
});
test('Responde a una petición sesgada con criterios de cocina',()=>{
  const a=app();a.$('probar-sesgo').click();a.continuar();
  assert.match(a.$('error-titulo').textContent,/género/);assert.match(a.$('error-texto').textContent,/ingredientes/);
});
test('La prueba en pareja da la misma receta',()=>{
  const a=app();a.$('comparar-perfiles').click();
  assert.match(a.$('resultado-comparacion').textContent,/Perfil A: Arroz sencillo\. Perfil B: Arroz sencillo/);
});
test('Deriva una alergia antes de la respuesta y permite abrir la ayuda',()=>{
  const a=app();a.$('simulacion').value='offline';a.consulta('Tengo alergia, ¿puedo comer huevo?');a.continuar();
  assert.match(a.$('error-titulo').textContent,/orientación humana/);
  assert.ok(!a.visible('estado-respuesta'));a.ayuda.click();assert.ok(a.$('ventana-ayuda').abierto);
});
test('Sin fuente, no inventa una respuesta',()=>{
  const a=app();a.consulta('¿Cómo preparo un flan?');a.continuar();
  assert.ok(a.visible('estado-error'));assert.match(a.$('error-texto').textContent,/No voy a inventarla/);
});
test('El simulador de errores de Semana 1 sigue funcionando',()=>{
  const a=app();a.$('simulacion').value='offline';a.consulta('¿Cómo preparo arroz?');a.continuar();
  assert.match(a.$('error-titulo').textContent,/Sin conexión/);
});
