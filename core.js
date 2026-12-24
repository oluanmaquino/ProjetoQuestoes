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
export function validateQuestion(q,disciplineIds){if(!q||typeof q!=='object')throw Error('Questão inválida.');if(!disciplineIds.includes(q.disciplineId))throw Error('Selecione uma disciplina válida.');if(typeof q.subject!=='string'||!q.subject.trim())throw Error('Informe o assunto.');if(typeof q.statement!=='string'||!q.statement.trim())throw Error('Informe o enunciado.');if(!['4','5','ce'].includes(q.type))throw Error('Formato deve ser A–D, A–E ou Certo/Errado.');for(const k of ['explanation','board','exam','role','level','support'])if(q[k]!=null&&typeof q[k]!=='string')throw Error('Campo '+k+' deve ser texto.');const n=q.type==='ce'?2:Number(q.type);if(!Array.isArray(q.options)||q.options.length!==n||q.options.some(x=>typeof x!=='string'||!x.trim()))throw Error('Preencha todas as alternativas do formato selecionado.');if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=n)throw Error('Selecione um gabarito válido.');for(const k of ['image','explanationImage'])if(q[k]&&!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(q[k]))throw Error('Use uma imagem PNG, JPG, GIF ou WebP.');if(q.year&&(!/^\d{4}$/.test(String(q.year))||Number(q.year)<1900||Number(q.year)>2100))throw Error('Informe um ano entre 1900 e 2100.');return q;}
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
  if(session.weights){
    // Prova com pesos: cada acerto vale o peso da disciplina.
    const weight=q=>session.weights[q.disciplineId]??1,sum=list=>list.reduce((n,q)=>n+weight(q),0);
    const max=sum(session.questions),points=sum(answered.filter(q=>session.answers[q.id].selected===q.answer));
    return {answered:answered.length,correct,base,points,max,percent:max?Math.round(points/max*100):0,passed:session.minPercent?points*100>=max*session.minPercent:null};
  }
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
    if(c.image&&!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(c.image))throw Error('Imagem do concurso inválida.');
    ids.add(c.id);
    for(const r of c.roles){
      if(typeof r?.id!=='string'||!r.id||ids.has(r.id)||typeof r.name!=='string'||!r.name.trim()||!Array.isArray(r.blocks))throw Error('Cargo inválido em '+c.name+'.');
      ids.add(r.id);
      for(const b of r.blocks)if(!disciplineIds.includes(b.disciplineId)||!Number.isInteger(b.count)||b.count<1||!Array.isArray(b.subjects)||(b.weight!=null&&!(b.weight>0&&b.weight<=100)))throw Error('Disciplina inválida no cargo '+r.name+'.');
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

// Última resposta de cada questão: se foi errada, ela está "a superar" no caderno de erros.
export function wrongIds(history){
  const last=new Map();
  for(const h of history)if(h.questionId)last.set(h.questionId,h.correct);
  return new Set([...last].filter(([,ok])=>!ok).map(([id])=>id));
}

// ---------- Caderno de erros, desempenho e progresso ----------
// Toda questão errada alguma vez fica no caderno. Está superada quando a última resposta foi certa.
export function mistakeBook(history){
  const book=new Map();
  for(const h of history){
    if(!h.questionId)continue;
    const e=book.get(h.questionId)??{wrong:0,right:0,selected:null,date:'',mastered:false};
    if(h.correct){e.right++;e.mastered=true}else{e.wrong++;e.mastered=false;e.selected=Number.isInteger(h.selected)?h.selected:null;e.date=h.date}
    book.set(h.questionId,e);
  }
  return new Map([...book].filter(([,e])=>e.wrong));
}

// Soma acertos e erros por chave. As porcentagens sempre fecham em 100.
export function tally(rows,key){
  const map=new Map();
  for(const h of rows){const k=key(h),t=map.get(k)??{key:k,right:0,wrong:0};h.correct?t.right++:t.wrong++;map.set(k,t)}
  return [...map.values()].map(t=>({...t,total:t.right+t.wrong,rate:Math.round(t.right/(t.right+t.wrong)*100)}));
}

// Dias pelo calendário local, sem erro de fuso ou horário de verão.
export function dayKey(date){const d=new Date(date),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
export const dayNumber=key=>Date.parse(key+'T00:00:00Z')/864e5;
export const keyOf=n=>new Date(n*864e5).toISOString().slice(0,10);
export function dailySeries(rows,from,to){
  const start=dayNumber(from),end=dayNumber(to),span=end-start+1,step=span<=45?1:span<=370?7:30,bars=[],studied=new Set();
  for(let n=start;n<=end;n+=step)bars.push({from:keyOf(n),to:keyOf(Math.min(end,n+step-1)),right:0,wrong:0});
  let total=0;
  for(const h of rows){const n=dayNumber(dayKey(h.date));if(n<start||n>end)continue;studied.add(n);total++;const b=bars[Math.floor((n-start)/step)];h.correct?b.right++:b.wrong++}
  let streak=0,run=0,last=null;
  for(const n of [...studied].sort((a,b)=>a-b)){run=n-1===last?run+1:1;last=n;streak=Math.max(streak,run)}
  return {bars,step,total,studied:studied.size,streak};
}

export function cleanNotes(value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Anotações inválidas no arquivo.');
  const notes={};
  for(const [id,n] of Object.entries(value))if(id!=='__proto__'&&typeof n?.text==='string'&&Number.isFinite(Date.parse(n.date)))notes[id]={text:n.text.slice(0,2000),date:new Date(n.date).toISOString()};
  return notes;
}

export const buildProgress=({history,notes,target,studentName})=>({format:'questoes-progresso',version:1,exportedAt:new Date().toISOString(),history,notes,target,studentName});

// Junta o arquivo com o que já existe: nada é apagado e a mesma resposta não conta duas vezes.
export function mergeProgress(current,file){
  if(file?.format!=='questoes-progresso'||file.version!==1||!Array.isArray(file.history))throw Error('Este arquivo não é um progresso do Projeto Questões.');
  const known=new Set(current.history.map(h=>h.id)),added=[];
  for(const h of file.history){
    if(typeof h?.id!=='string'||!h.id||typeof h.correct!=='boolean'||typeof h.disciplineId!=='string'||!Number.isFinite(Date.parse(h.date)))throw Error('O arquivo de progresso está danificado.');
    if(known.has(h.id))continue;
    known.add(h.id);
    added.push({id:h.id,questionId:String(h.questionId??''),disciplineId:h.disciplineId,subject:String(h.subject??''),...(Number.isInteger(h.selected)?{selected:h.selected}:{}),correct:h.correct,date:new Date(h.date).toISOString()});
  }
  const history=[...current.history,...added].sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)),notes={...current.notes};
  let changedNotes=0;
  for(const [id,n] of Object.entries(cleanNotes(file.notes??{})))if(!notes[id]||n.date>notes[id].date){notes[id]=n;changedNotes++}
  const t=file.target,target=current.target??(typeof t?.contestId==='string'&&typeof t?.roleId==='string'?{contestId:t.contestId,roleId:t.roleId}:null);
  return {history,notes,target,studentName:current.studentName||(typeof file.studentName==='string'?file.studentName.slice(0,80):''),added:added.length,changedNotes};
}

// ---------- Leitura da resposta da IA ----------
export const fingerprint=q=>((q.support??'')+'|'+q.statement+'|'+q.options.join('|')).toLowerCase().replace(/\s+/g,' ').trim();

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

// Aproveita cada item completo, mesmo com texto em volta, vários blocos ou resposta cortada no fim.
export function extractQuestions(text){
  const items=[],texts=[],skipped=[],broken=[],stack=[];let inString=false,lastStart=-1;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(inString){if(c==='\\')i++;else if(c==='"')inString=false;continue}
    if(c==='"'&&stack.length)inString=true;
    else if(c==='{')stack.push(i);
    else if(c==='}'&&stack.length){
      const start=stack.pop(),piece=text.slice(start,i+1);
      // O objeto de fora só envolve itens que já foram lidos.
      if(lastStart>start||!/"(?:enunciado|statement|conteudo|motivo)"\s*:/i.test(piece))continue;
      lastStart=start;
      let value;try{value=JSON.parse(piece)}catch{try{value=JSON.parse(repairJSON(piece))}catch{broken.push(piece);continue}}
      if(typeof (value.enunciado??value.statement)==='string')items.push(value);
      else if(typeof value.conteudo==='string')texts.push(value);
      else if(value.motivo)skipped.push(value);
    }
  }
  return {items,texts,skipped,broken,truncated:stack.length>0||inString,more:/"faltam"\s*:\s*true/i.test(text)};
}

const words=t=>new Set(String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2).map(w=>w.replace(/s$/,'').slice(0,6)));
// Encontra na lista oficial o assunto que a IA escreveu com outro nome. Na dúvida, devolve vazio.
export function matchSubject(name,list){
  const same=t=>[...words(t)].sort().join(' '),exact=list.find(s=>s.trim().toLowerCase()===String(name).trim().toLowerCase())??list.find(s=>same(s)&&same(s)===same(name));
  if(exact)return exact;
  const a=words(name);if(!a.size)return '';
  const scored=list.map(s=>{const b=words(s),both=[...a].filter(w=>b.has(w)).length,dice=2*both/(a.size+b.size),inside=both/Math.min(a.size,b.size);return {s,score:both>=2&&inside===1?1+dice:dice>=.6?dice:0}}).filter(x=>x.score).sort((x,y)=>y.score-x.score);
  return scored.length&&(scored.length===1||scored[0].score>scored[1].score)?scored[0].s:'';
}

// Retira instruções de prova que não fazem sentido com a questão isolada.
const cleanLead=t=>t.replace(/^\s*INSTRU[ÇC][ÃA]O\s*:[^\n]*?quest(?:ões|ão|oes|ao)[^\n.]*\.?\s*/i,'').trim();
export function supportText(t){return [t.titulo&&'**'+String(t.titulo).replace(/\*\*/g,'').trim()+'**',cleanLead(String(t.conteudo??'')),t.fonte&&String(t.fonte).trim()].filter(Boolean).join('\n\n')}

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
  const explanation=text(x.explanation??x.explicacao??x['explicação']).replace(/^gabarito(?:\s+oficial)?\s*:?\s*(?:letra\s*)?[A-E]\b\s*[.:;,-]*\s*/i,'');
  return {id:uid(),disciplineId,subject:text(x.subject??x.assunto)||subject,type,support:text(x.support),statement:cleanLead(text(x.statement??x.enunciado)),options,answer,explanation,board:text(x.board??x.banca),year:text(x.year??x.ano),exam:text(x.exam??x.concurso),role:text(x.role??x.cargo),level:text(x.level??x.escolaridade),image:x.image??'',explanationImage:x.explanationImage??''};
}

// ---------- Pedidos para a IA ----------
export const PROMPT_MARK='Responda somente com um JSON válido';
const PER_REPLY=15;
function answerFormat(g){
  const extract=g.mode==='extract',ce=!extract&&g.type==='ce',letters='ABCDE'.slice(0,extract?5:Number(g.type)||5).split('');
  const question={numero:1,texto:'T1',assunto:'nome exato de um assunto da lista',enunciado:'Pergunta completa.',...(ce?{}:{alternativas:letters.map(l=>'texto da alternativa '+l+', sem a letra')}),correta:ce?'CERTO':'B',explicacao:'Por que a resposta está certa e qual é o erro das outras.',precisa_imagem:false,...(extract?{banca:'nome da banca',ano:'2025',concurso:'órgão ou município',cargo:'cargo da prova'}:{})};
  return ['FORMATO DA RESPOSTA',PROMPT_MARK+', dentro de um único bloco de código, sem nenhum texto antes ou depois:','```json',JSON.stringify({textos:[{id:'T1',titulo:'título do texto',conteudo:'Primeiro parágrafo.\n\nSegundo parágrafo.',fonte:'autor e origem, se houver'}],questoes:[question],...(extract?{puladas:[{numero:5,motivo:'anulada'}]}:{}),faltam:false},null,2),'```',
    '- "textos": cada texto de apoio aparece uma só vez. A questão aponta para ele em "texto". Questão sem texto de apoio usa "texto": "". Sem nenhum texto, use "textos": [].',
    '- Dentro dos valores, use \\n para quebra de linha e \\" para aspas. Marque destaques e sublinhados com **asteriscos duplos**. Não use HTML nem LaTeX; escreva fórmulas com símbolos comuns, como x², √, ≤ e 3/4.',
    '- "correta": '+(ce?'CERTO ou ERRADO.':'somente a letra.'),
    '- Na explicação, cite o conteúdo da alternativa, e não a letra. Não comece com "Gabarito".',
    `- No máximo ${PER_REPLY} questões por resposta. Se houver mais, envie as ${PER_REPLY} primeiras completas e use "faltam": true. Nunca corte uma questão no meio.`];
}
const subjectRules=g=>g.subject
  ?['ASSUNTO','Use em todas as questões exatamente: '+g.subject]
  :['ASSUNTOS PERMITIDOS','Copie o nome exatamente como está. Não crie, junte nem abrevie assuntos.',...g.subjects.map(s=>'- '+s)];

export function buildPrompt(g){
  return g.mode==='extract'?extractPrompt(g):createPrompt(g);
}
function extractPrompt(g){
  const known=[g.board&&'banca: '+g.board,g.year&&'ano: '+g.year,g.exam&&'concurso: '+g.exam,g.examRole&&'cargo: '+g.examRole].filter(Boolean);
  return [
    'Anexei a prova de um concurso público e o gabarito oficial. Sua tarefa é transcrever questões, sem criar nem alterar conteúdo.','',
    'O QUE EXTRAIR',
    `- Somente as questões de ${g.exactDiscipline??g.discipline}${g.range?', dentro do intervalo de questões '+g.range:''}. Ignore as outras disciplinas.`,
    g.subject?`- Entre elas, somente as que tratam de ${g.subject}.`:'- Todas as questões dessa disciplina, na ordem da prova.','',
    'REGRAS',
    '1. Copie enunciado e alternativas fielmente. Corrija apenas falhas de leitura do PDF: palavras coladas ou separadas, hífens de fim de linha e linhas quebradas.',
    '2. Texto de apoio vai em "textos", com os parágrafos, versos e falas separados como no original. Não repita o texto no enunciado.',
    '3. Retire instruções como "responda às questões de 01 a 04", número da questão, cabeçalho e rodapé. Se o enunciado citar outra questão, inclua o trecho necessário para ela fazer sentido sozinha.',
    '4. Afirmativas I, II, III e colunas de associação ficam no enunciado, uma por linha.',
    '5. Use o gabarito oficial mais recente (definitivo, se houver). Confira a versão ou o tipo da prova. Nunca deduza a resposta.',
    '6. Coloque em "puladas", com o motivo, a questão anulada, sem gabarito ou ilegível. Não a inclua em "questoes".',
    '7. Se a questão depender de figura, charge, gráfico ou tabela que não caiba em texto, transcreva o que for possível e use "precisa_imagem": true.',
    '8. A explicação é sua: 2 a 4 frases que sustentem o gabarito oficial. Se discordar do gabarito, mantenha-o e escreva "CONFERIR:" no início da explicação, com o motivo.',
    known.length?`9. Use estes dados em todas as questões: ${known.join('; ')}. O que não estiver aqui, copie da capa da prova. Não invente.`:'9. Copie banca, ano, concurso e cargo da capa da prova. O que não constar fica vazio (""). Não invente.','',
    ...subjectRules(g),...(g.subject?[]:['Se nenhum assunto servir, deixe "assunto": "".']),'',
    ...answerFormat(g),'',
    'ANTES DE ENVIAR, confira: nenhuma questão da disciplina ficou de fora sem estar em "puladas"; cada letra bate com o gabarito; todo "texto" citado existe em "textos".',
    'Se a prova ou o gabarito não estiver anexado, não responda com questões: peça o arquivo.'
  ].join('\n');
}
function createPrompt(g){
  const format=g.type==='ce'?'itens para julgar como CERTO ou ERRADO':g.type==='4'?'múltipla escolha com 4 alternativas (A a D)':'múltipla escolha com 5 alternativas (A a E)';
  return [
    `Você é elaborador de provas de concursos públicos. Crie ${g.count} questões inéditas.`,'',
    'PROVA',...[g.contest&&'- Concurso: '+g.contest,g.role&&'- Cargo: '+g.role+(g.level?' (nível '+g.level.toLowerCase()+')':''),'- Disciplina: '+g.discipline,'- Formato: '+format,'- Dificuldade: '+g.difficulty+(g.level?', adequada ao nível '+g.level.toLowerCase():'')].filter(Boolean),
    ...(g.board?[`- Estilo: o da banca ${g.board}, com enunciados contextualizados e, em parte das questões, afirmativas para avaliar. Não copie questões existentes.`]:[]),'',
    ...subjectRules(g),...(g.subject?[]:['Distribua as questões entre os assuntos, sem concentrar em um só.']),'',
    ...(g.syllabus?['CONTEÚDO OFICIAL DO EDITAL','Não cobre nada fora deste conteúdo:',g.syllabus,'']:[]),
    'REGRAS',
    '1. Cada questão tem uma única resposta correta, que possa ser justificada. As demais alternativas são plausíveis, mas claramente erradas.',
    g.type==='ce'?'2. Equilibre itens certos e errados.':'2. Distribua as letras corretas de forma equilibrada. Mantenha as alternativas com tamanho parecido, para a correta não se destacar. Não use "todas as anteriores" nem "nenhuma das anteriores".',
    '3. Quando pedir a exceção, escreva INCORRETA ou EXCETO em maiúsculas no enunciado.',
    '4. Se precisar de texto de apoio, escreva um texto próprio e curto em "textos". Não reproduza obras, letras de música ou notícias.',
    '5. Não invente leis, artigos, súmulas, datas, autores ou dados. Se não tiver certeza, troque a questão.',
    ...(g.lawDate?[`6. Considere a legislação e a jurisprudência vigentes até ${g.lawDate.split('-').reverse().join('/')}, data de publicação do edital.`]:[]),
    `${g.lawDate?7:6}. Não repita a mesma ideia. Não crie questão que dependa de imagem.`,
    ...(g.source?[`${g.lawDate?8:7}. Baseie as questões somente no MATERIAL DE REFERÊNCIA, no fim deste pedido.`]:[]),'',
    ...answerFormat(g),'',
    'ANTES DE ENVIAR, resolva cada questão de novo, sem olhar a resposta marcada. Se o resultado for diferente, ou se houver duas respostas possíveis, corrija ou troque a questão.',
    ...(g.source?['','MATERIAL DE REFERÊNCIA','"""',g.source,'"""']:[])
  ].join('\n');
}
export function fixPrompt(g,errors){
  return [
    `As questões abaixo voltaram com problema. Corrija somente elas (${errors.length}) e não reenvie as outras.`,
    g.mode==='extract'?'Consulte de novo a prova e o gabarito anexados. Não deduza respostas: se a informação não existir, coloque a questão em "puladas".':'Mantenha a ideia de cada questão e confira a resposta de novo.','',
    ...errors.flatMap((e,i)=>[`PROBLEMA ${i+1}: ${e.message}`,e.raw,'']),
    ...subjectRules(g),'',...answerFormat(g)
  ].join('\n');
}
export function continuePrompt(g,last){
  return [
    'Continue a tarefa anterior de onde parou, com as mesmas regras.',
    last?`A última questão que recebi completa foi${last.numero?' a de número '+last.numero:''}: "${last.enunciado.replace(/\s+/g,' ').slice(0,140)}". Comece na seguinte e não repita as anteriores.`:'Não recebi nenhuma questão completa. Recomece do início.',
    ...(g.mode==='create'&&g.remaining>0?[`Faltam ${g.remaining} questões.`]:[]),
    'Inclua novamente em "textos" os textos de apoio usados por estas questões.','',
    ...subjectRules(g),'',...answerFormat(g)
  ].join('\n');
}


// Limpa do navegador o conteúdo que já foi publicado em uma versão mais nova.
export async function dropLocalContent(){
  const keys=await new Promise((resolve,reject)=>{const r=db.transaction('state').objectStore('state').getAllKeys();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
  const remove=keys.filter(k=>k==='catalog'||k==='cards'||k==='contests'||k==='feedback'||String(k).startsWith('questions:'));
  return new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite');for(const k of remove)t.objectStore('state').delete(k);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)});
}

// Uma limpeza geral publicada (resetId novo) vale uma vez em cada navegador. A chave do GitHub é mantida.
export async function applyReset(id){
  if(!id||await get('resetId')===id)return false;
  await new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite'),store=t.objectStore('state'),r=store.getAllKeys();r.onsuccess=()=>{for(const k of r.result)if(k!=='github')store.delete(k);store.put(id,'resetId')};t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)});
  return true;
}

// ---------- Feedback pelo Google Forms ----------
// Lê o link preenchido e descobre qual campo recebe cada informação.
export function parseFeedbackLink(text){
  let u;try{u=new URL(text.trim())}catch{throw Error('Cole o link completo, começando com https://.')}
  if(u.hostname==='forms.gle')throw Error('Este é o link curto. Use o link gerado em Preencher formulário automaticamente.');
  const id=/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\/viewform$/.exec(u.pathname)?.[1];
  if(u.protocol!=='https:'||u.hostname!=='docs.google.com'||!id)throw Error('Este não é um link preenchido do Google Forms. Siga os passos ao lado.');
  const words={NOME:'name',TIPO:'type',NOTA:'rating',MENSAGEM:'message',QUESTAO:'question',DETALHES:'details'},entries={};
  for(const [k,v] of u.searchParams){const w=words[v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase()];if(w&&/^entry\.\d+$/.test(k))entries[w]=k}
  const missing=Object.entries(words).filter(([,w])=>!entries[w]).map(([k])=>k);
  if(missing.length)throw Error('Faltou responder no formulário: '+missing.join(', ')+'.');
  return {url:`https://docs.google.com/forms/d/e/${id}/formResponse`,entries};
}
