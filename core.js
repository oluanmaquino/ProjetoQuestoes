// Data layer: original content is fetched by discipline; edits and progress stay in this browser.
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const rich=v=>esc(v).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
export const uid=()=>crypto.randomUUID?.()??'q-'+Date.now()+'-'+Math.random().toString(36).slice(2);
export const nf=n=>Number(n).toLocaleString('pt-BR');
export let db;
export async function openDB(){db=await new Promise((resolve,reject)=>{const r=indexedDB.open('questoes-estudio-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});}
export async function get(key){return new Promise((resolve,reject)=>{const r=db.transaction('state').objectStore('state').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
export async function put(key,value){return writeMany([[key,value]])}
export async function writeMany(entries){return new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite');for(const [k,v] of entries)t.objectStore('state').put(v,k);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error??new Error('Não foi possível salvar.'))})}
export function validateQuestion(q,disciplineIds){if(!q||typeof q!=='object')throw Error('Questão inválida.');if(!disciplineIds.includes(q.disciplineId))throw Error('Selecione uma disciplina válida.');if(typeof q.subject!=='string'||!q.subject.trim())throw Error('Informe o assunto.');if(typeof q.statement!=='string'||!q.statement.trim())throw Error('Informe o enunciado.');if(!['4','5','ce'].includes(q.type))throw Error('Formato deve ser A–D, A–E ou Certo/Errado.');for(const k of ['explanation','board','exam','role','level'])if(q[k]!=null&&typeof q[k]!=='string')throw Error('Campo '+k+' deve ser texto.');const n=q.type==='ce'?2:Number(q.type);if(!Array.isArray(q.options)||q.options.length!==n||q.options.some(x=>typeof x!=='string'||!x.trim()))throw Error('Preencha todas as alternativas do formato selecionado.');if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=n)throw Error('Selecione um gabarito válido.');for(const k of ['image','explanationImage'])if(q[k]&&!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(q[k]))throw Error('Use uma imagem PNG, JPG, GIF ou WebP.');if(q.year&&(!/^\d{4}$/.test(String(q.year))||Number(q.year)<1900||Number(q.year)>2100))throw Error('Informe um ano entre 1900 e 2100.');return q;}
export function parseTXT(text,disciplineId,subject){return text.replace(/^\uFEFF/,'').split(/\r?\n\s*---\s*(?:\r?\n|$)/).filter(b=>b.trim()).map((b,i)=>{const q={id:uid(),disciplineId,subject,type:'5',statement:'',options:[],answer:-1,explanation:'',board:'',year:'',exam:'',role:'',level:'',image:'',explanationImage:''};let active;for(let line of b.split(/\r?\n/)){line=line.trim();let m;if((m=/^ENUNCIADO:\s*(.*)$/i.exec(line))){active='statement';q.statement=m[1]}else if((m=/^[A-E]\)\s*(.*)$/.exec(line))){q.options.push(m[1]);active='option'}else if((m=/^(?:CORRETA|GABARITO):\s*(.*)$/i.exec(line))){const a=m[1].trim().toUpperCase();if(['CERTO','ERRADO','C','E'].includes(a)&&q.options.length===0){q.type='ce';q.options=['Certo','Errado'];q.answer=['CERTO','C'].includes(a)?0:1}else q.answer='ABCDE'.indexOf(a);active=null}else if((m=/^EXPLICA[CÇ][AÃ]O:\s*(.*)$/i.exec(line))){q.explanation=m[1];active='explanation'}else if(line&&active==='option')q.options[q.options.length-1]+='\n'+line;else if(line&&active)q[active]+='\n'+line}if(q.type!=='ce')q.type=String(q.options.length);try{validateQuestion(q,[disciplineId])}catch(e){throw Error('Questão '+(i+1)+': '+e.message)}return q})}
// Uncompressed ZIP writer. No external dependencies; works offline.
export function zipFiles(files){const encoder=new TextEncoder();const locals=[],centrals=[];let offset=0;const crc32=bytes=>{let c=0xffffffff;for(const b of bytes){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0};for(const [name,body] of Object.entries(files)){const n=encoder.encode(name),b=typeof body==='string'?encoder.encode(body):body,c=crc32(b),h=new Uint8Array(30+n.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,c,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);h.set(n,30);locals.push(h,b);const ch=new Uint8Array(46+n.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,c,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);ch.set(n,46);centrals.push(ch);offset+=h.length+b.length}const size=centrals.reduce((n,b)=>n+b.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,centrals.length,true);ev.setUint16(10,centrals.length,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);return new Blob([...locals,...centrals,end],{type:'application/zip'})}
export function download(name,body,type='application/json'){const blob=body instanceof Blob?body:new Blob([body],{type}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

// ---------- Sorteio, nota e concursos ----------
export function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// Cada parte tem suas questões e a quantidade desejada. Uma questão nunca é sorteada duas vezes.
export function drawQuestions(parts){
  const used=new Set(),result=[];
  for(const part of parts){
    const free=part.questions.filter(q=>!used.has(q.id));
    for(const q of shuffle(free).slice(0,part.count)){used.add(q.id);result.push(q)}
  }
  return result;
}

// No simulado, questão em branco conta na nota. Na prática, conta só o que foi respondido.
export function scoreSession(session){
  const answered=session.questions.filter(q=>session.answers[q.id]?.selected!=null);
  const correct=answered.filter(q=>session.answers[q.id].selected===q.answer).length;
  const base=session.mode==='simulation'?session.questions.length:answered.length;
  return {answered:answered.length,correct,base,percent:base?Math.round(correct/base*100):0};
}

export function matchesBlock(q,block,format=''){
  return q.disciplineId===block.disciplineId&&(!block.subjects?.length||block.subjects.includes(q.subject))&&(!format||q.type===format);
}

export function validateContests(list,disciplineIds){
  if(!Array.isArray(list))throw Error('Lista de concursos inválida.');
  const ids=new Set();
  for(const c of list){
    if(typeof c?.id!=='string'||!c.id||ids.has(c.id)||typeof c.name!=='string'||!c.name.trim()||!Array.isArray(c.roles))throw Error('Concurso inválido.');
    if(c.examDate&&!/^\d{4}-\d{2}-\d{2}$/.test(c.examDate))throw Error('Data da prova inválida.');
    ids.add(c.id);
    for(const r of c.roles){
      if(typeof r?.id!=='string'||!r.id||ids.has(r.id)||typeof r.name!=='string'||!r.name.trim()||!Array.isArray(r.blocks))throw Error('Cargo inválido em '+c.name+'.');
      ids.add(r.id);
      for(const b of r.blocks)if(!disciplineIds.includes(b.disciplineId)||!Number.isInteger(b.count)||b.count<1||!Array.isArray(b.subjects))throw Error('Disciplina inválida no cargo '+r.name+'.');
    }
  }
  return list;
}

// Dias até a prova, contados pelo calendário local.
export function daysUntil(date,now=new Date()){
  if(!date)return null;
  const [y,m,d]=date.split('-').map(Number);
  return Math.round((Date.UTC(y,m-1,d)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
}

export function formatClock(seconds){
  const s=Math.max(0,Math.floor(seconds)),h=Math.floor(s/3600),pad=n=>String(n).padStart(2,'0');
  return (h?h+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60);
}

// Última resposta de cada questão: se foi errada, ela está em "Meus erros".
export function wrongIds(history){
  const last=new Map();
  for(const h of history)if(h.questionId)last.set(h.questionId,h.correct);
  return new Set([...last].filter(([,ok])=>!ok).map(([id])=>id));
}

// ---------- Leitura da resposta da IA ----------
export const fingerprint=q=>(q.statement+'|'+q.options.join('|')).toLowerCase().replace(/\s+/g,' ').trim();

function repairJSON(text){
  let out='',inString=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(!inString){if(c==='"')inString=true;out+=c;continue}
    if(c==='\\'){const n=text[i+1]??'';if('"\\/bfnrtu'.includes(n)&&n){out+=c+n}else out+='\\\\'+n;i++;continue}
    if(c==='"'){inString=false;out+=c;continue}
    out+=c==='\n'?'\\n':c==='\r'?'':c==='\t'?'\\t':c;
  }
  // Vírgula sobrando antes de fechar, sempre fora de textos.
  return out.replace(/"(?:\\.|[^"\\])*"|,(?=\s*[}\]])/g,m=>m===','?'':m);
}

// Aproveita cada questão completa, mesmo com texto em volta, vários blocos ou resposta cortada no fim.
export function extractQuestions(text){
  const found=[],stack=[];let inString=false,broken=0;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(inString){if(c==='\\')i++;else if(c==='"')inString=false;continue}
    if(c==='"'&&stack.length)inString=true;
    else if(c==='{')stack.push(i);
    else if(c==='}'&&stack.length){
      const piece=text.slice(stack.pop(),i+1);
      if(!/"(?:enunciado|statement)"\s*:/i.test(piece))continue;
      let value;try{value=JSON.parse(piece)}catch{try{value=JSON.parse(repairJSON(piece))}catch{value=null}}
      if(value===null)broken++;
      else if(typeof (value.enunciado??value.statement)==='string')found.push(value);
    }
  }
  return {items:found,truncated:stack.length>0||inString,broken};
}

export function normalizeQuestion(x,disciplineId,subject=''){
  const text=v=>v==null?'':String(v).trim();
  let options=x.options??x.alternativas??[];
  if(options&&!Array.isArray(options)&&typeof options==='object')options=Object.keys(options).sort().map(k=>options[k]);
  options=(Array.isArray(options)?options:[]).map(o=>text(o&&typeof o==='object'?o.texto??o.text:o));
  if(options.length&&options.every((o,i)=>new RegExp('^\\(?'+'ABCDE'[i]+'\\s*[).:-]\\s*\\S','i').test(o)))options=options.map(o=>o.replace(/^\(?[A-E]\s*[).:-]\s*/i,''));
  let type=text(x.type??x.tipo).toLowerCase(),answer=x.answer??x.correta??x.gabarito;
  const raw=text(answer);
  const isCE=type==='ce'||type==='certo-errado'||type==='certo/errado'||(options.length===2&&/^certo$/i.test(options[0])&&/^errado$/i.test(options[1]))||(!options.length&&/^(certo|errado|c|e)$/i.test(raw));
  if(isCE){
    type='ce';options=['Certo','Errado'];
    if(typeof answer!=='number')answer=/^(certo|c|verdadeiro)$/i.test(raw)?0:/^(errado|e|falso)$/i.test(raw)?1:-1;
  }else{
    type=['4','5'].includes(type)?type:String(options.length);
    if(typeof answer!=='number'){
      const letter=/^\(?([A-E])(?:\s*[).:-].*)?$/is.exec(raw);
      answer=letter?'ABCDE'.indexOf(letter[1].toUpperCase()):options.indexOf(raw);
    }
  }
  return {id:uid(),disciplineId,subject:text(x.subject??x.assunto)||subject,type,statement:text(x.statement??x.enunciado),options,answer,explanation:text(x.explanation??x.explicacao??x['explicação']),board:text(x.board??x.banca),year:text(x.year??x.ano),exam:text(x.exam??x.concurso),role:text(x.role??x.cargo),level:text(x.level??x.escolaridade),image:x.image??'',explanationImage:x.explanationImage??''};
}

export function buildPrompt(g){
  const format=g.type==='ce'?'Certo ou Errado':g.type==='4'?'múltipla escolha com 4 alternativas (A a D)':'múltipla escolha com 5 alternativas (A a E)';
  const example=g.type==='ce'
    ?{assunto:'nome do assunto',enunciado:'Afirmação a ser julgada.',correta:'CERTO',explicacao:'Por que está certo ou errado.'}
    :{assunto:'nome do assunto',enunciado:'Texto da pergunta.',alternativas:Array.from({length:Number(g.type)},(_,i)=>'texto da alternativa '+'ABCDE'[i]),correta:'B',explicacao:'Por que a correta está certa e o erro de cada uma das outras.'};
  const lines=[
    `Você elabora questões inéditas para concursos públicos brasileiros. Crie ${g.count} questões.`,'',
    `Disciplina: ${g.discipline}`,
    g.subject?`Assunto: ${g.subject}`:`Assuntos (distribua as questões entre eles e use exatamente estes nomes): ${g.subjects.join('; ')}`,
    `Formato: ${format}`,`Dificuldade: ${g.difficulty}`];
  if(g.contest)lines.push(`Concurso: ${g.contest}`);
  if(g.role)lines.push(`Cargo: ${g.role}${g.level?' (nível '+g.level.toLowerCase()+')':''}`);
  if(g.board)lines.push(`Siga o estilo de cobrança da banca ${g.board}, sem copiar questões de provas anteriores.`);
  lines.push('','Regras:','- Escreva em português do Brasil, com enunciados claros e completos.',
    '- Cada questão deve ter uma única resposta correta e indiscutível.',
    g.type==='ce'?'- Equilibre a quantidade de itens certos e errados.':'- Varie a letra correta. Não use "todas as anteriores" nem "nenhuma das anteriores".',
    '- Não invente leis, artigos, súmulas, datas ou dados. Se não tiver certeza, troque a questão.',
    '- Não repita a mesma ideia em questões diferentes.',
    '- Não informe banca nem ano: as questões são inéditas.');
  if(g.source)lines.push('- Baseie as questões somente no texto de apoio abaixo.');
  lines.push('','Responda somente com um JSON válido, dentro de um bloco de código, neste formato:','```json',JSON.stringify([example],null,2),'```');
  if(g.source)lines.push('','Texto de apoio:','"""',g.source,'"""');
  return lines.join('\n');
}

// Limpa do navegador o conteúdo que já foi publicado em uma versão mais nova.
export async function dropLocalContent(){
  const keys=await new Promise((resolve,reject)=>{const r=db.transaction('state').objectStore('state').getAllKeys();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
  const remove=keys.filter(k=>k==='catalog'||k==='cards'||k==='contests'||String(k).startsWith('questions:'));
  return new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite');for(const k of remove)t.objectStore('state').delete(k);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)});
}
