import {esc,rich,uid,nf,openDB,get,put,writeMany,validateQuestion,parseTXT,zipFiles,download,shuffle,drawQuestions,scoreSession,matchesBlock,validateContests,daysUntil,formatClock,wrongIds,fingerprint,extractQuestions,normalizeQuestion,buildPrompt,fixPrompt,continuePrompt,matchSubject,supportText,PROMPT_MARK,dropLocalContent,applyReset,parseFeedbackLink,mistakeBook,tally,cleanNotes,dayKey,dayNumber,keyOf,dailySeries} from './core.js?v=31';
import {accountUser,insideApp,startLogin,finishLogin,accountCall,endLogin,dropLogin,openCall,deviceKind,visitSource,registerVisit,visitIsOld} from './conta.js?v=31';
import {AVATARS,avatarSvg,persona,isStaff,statsSlot,pickShare,socialSlot,commentCount,countPicks,bellButton,refreshMe,forgetMe,setPersona,showComment,SOCIAL_ACTIONS,submitComment,startSocial} from './comunidade.js?v=31';
// UI and application journeys. All user content is escaped before rendering.
const icons={cap:'<path d="M3 9l9-4 9 4-9 4zM7 11v5c3 2.500 7 2.500 10 0v-5M21 9v6"/>',bars:'<path d="M4 20h16M7.500 20v-7M12 20V5M16.500 20V10"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6"/>',message:'<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z"/><path d="M8 9h8M8 13h5"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.2 8.2 12.8 12.8M8.2 15.8 21 3M14 14l-3-3"/>',check:'<path d="m5 12 4 4 10-10"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',book:'<path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',cards:'<rect x="6" y="6" width="15" height="15" rx="2"/><path d="M17 3H5a2 2 0 0 0-2 2v12"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',transfer:'<path d="M12 3v12m-4-4 4 4 4-4M3 15v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',edit:'<path d="m16 3 5 5-12 12-6 1 1-6Z"/><path d="m14 5 5 5"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',chevron:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',monitor:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',chart:'<path d="M4 3v18h17M8 16l4-6 4 3 5-8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m21 15-5-5-7 7-3-3-3 3"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]??icons.book}</svg>`;
const root=document.querySelector('#app'),dialog=document.querySelector('#dialog');
const routes={login:['Área do administrador','Acesso'],dashboard:['Início','Início'],contest:['Meu concurso','Meu concurso'],mistakes:['Caderno de erros','Caderno de erros'],performance:['Desempenho','Desempenho'],contests:['Concursos e cargos','Concursos e cargos'],generate:['Cadastrar com IA','Cadastrar com IA'],review:['A revisar','Questões a revisar'],publish:['Publicar no site','Publicar no site'],feedback:['Feedback dos alunos','Feedback dos alunos'],study:['Questões','Questões'],simulation:['Simulados','Simulados por cargo'],flashcards:['Flashcards','Revisão com flashcards'],bank:['Banco de questões','Banco de questões'],editor:['Nova questão','Cadastrar questão'],disciplines:['Disciplinas','Disciplinas e assuntos'],transfer:['Importar / exportar','Importar e exportar']};
let manifest,catalog,cards,history=[],cache=new Map(),route='dashboard',bankDisc='portugues',bankSubject='',bankType='',query='',page=1,editorDraft=null,session=null,flashIndex=0,flashFlipped=false,flashDisc='',pendingImport=null,routeSerial=0,menuOpen=false,offlineReady=false;
const ADMIN_ROUTES=new Set(['bank','editor','disciplines','transfer','contests','generate','review','publish','feedback']);
let isAdmin=false,adminConfig=null,adminNext='contests';
let toastTimer;function toast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3800)}
function total(){return catalog.reduce((n,d)=>n+d.count,0)}
function disc(id){return catalog.find(d=>d.id===id)}
function title(id){return disc(id)?.name??'Disciplina removida'}
const typeLabel=t=>t==='ce'?'Certo/Errado':t==='4'?'A–D':'A–E';
const AI_BADGE='<span class="badge orange ai-badge">Gerada por IA. Pode conter erros.</span>';
const originLabel=q=>[q.board,q.year,q.exam,q.role].filter(Boolean).map(esc).join(' · ')||(q.origin==='ia'?AI_BADGE:'');
const supportBlock=(q,open=true)=>q.support?`<details class="support" ${open?'open':''}><summary>Texto de apoio</summary><div>${rich(q.support)}</div></details>`:'';
// O texto [imagem] marca o lugar da imagem no enunciado. Sem ele, a imagem vem antes.
const IMAGE_SPOT=/\s*\[imagem\]\s*/i,noSpot=text=>(text??'').replace(/\s*\[imagem\]\s*/gi,' ').trim();
function statementBlock(q){
  const image=safeImage(q.image),text=q.statement||'Enunciado não preenchido',part=t=>t.trim()?`<div class="statement">${rich(t.trim())}</div>`:'',[before,...after]=text.split(IMAGE_SPOT);
  if(!image)return part(after.length?[before,...after].join('\n'):text);
  return after.length?part(before)+image+part(after.join('\n')):image+part(text);
}
const answerLabel=q=>q.type==='ce'?q.options[q.answer]:'ABCDE'[q.answer];
function safeImage(value,cls='question-image'){return /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value??'')?`<img class="${cls}" src="${value}" alt="Imagem anexada à questão">`:''}
async function questions(id){if(cache.has(id))return cache.get(id);const local=await get('questions:'+id);let qs=local;if(!qs){if(window.__SEED__)qs=window.__SEED__.data[id]??[];else if(manifest.disciplines.some(d=>d.id===id)){const r=await fetch('data/'+id+'.json');if(!r.ok)throw Error('Não foi possível carregar as questões. Verifique sua conexão e tente novamente.');qs=await r.json()}else qs=[]}cache.set(id,qs);return qs}
async function allQuestions(){const result=await Promise.all(catalog.map(d=>questions(d.id)));return result.flat()}
function navButton(id,label,ic){return `<button data-action="navigate" data-route="${id}" class="${route===id||(id==='bank'&&route==='editor')?'active':''}">${icon(ic)}${label}</button>`}
const PQ='<svg class="pqmark" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><g transform="translate(27.4 23.8) scale(0.9)"><path d="M70 352V160H122a56 56 0 0 1 0 112H70" fill="none" stroke="#1a2214" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><circle cx="338" cy="256" r="119" fill="#1a2214"/><path d="M400 318L441 359" fill="none" stroke="#1a2214" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><path d="M288 260L324 296L390 216" fill="none" stroke="#b9d09c" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
let shownKey='';
const LOADER=document.querySelector('.boot .ld')?.outerHTML??'';
// Na primeira abertura, deixa a logo terminar de se formar antes de mostrar a página.
async function endBoot(){
  const boot=document.querySelector('#app>.boot');if(!boot)return null;
  let seen=false;try{seen=!!sessionStorage.getItem('pq-boot');sessionStorage.setItem('pq-boot','1')}catch{}
  const begun=boot.querySelector('.ld-p')?.getAnimations?.()[0]?.startTime??0;
  if(!seen&&!matchMedia('(prefers-reduced-motion:reduce)').matches)await new Promise(ok=>setTimeout(ok,Math.max(0,1950-(performance.now()-begun))));
  return boot;
}
function showWait(){const main=root.querySelector('.main');if(!main||main.querySelector('.wait'))return;root.querySelector('.app').classList.remove('menu-open');const box=main.getBoundingClientRect(),bar=main.querySelector('.topbar').getBoundingClientRect();main.insertAdjacentHTML('beforeend',`<div class="wait" role="status" style="left:${box.left}px;top:${Math.max(0,bar.bottom)}px">${LOADER}<span>Carregando as questões…</span></div>`)}
function shell(content){const menuTop=root.querySelector('.sidebar')?.scrollTop??0,wasOpen=!!root.querySelector('.app.menu-open'),s=route==='study'||route==='simulation'?active():null,key=[route,page,pickedContest,s?.label,s?.page,s?.finished].join('|'),enter=key!==shownKey;shownKey=key;root.innerHTML=`<div class="app ${menuOpen||wasOpen?'menu-open':''}"><aside class="sidebar"><button class="sidebar-close iconbtn" data-action="menu" aria-label="Fechar menu">${icon('close')}</button><button class="brand" data-action="navigate" data-route="dashboard" aria-label="Projeto Questões, início"><span class="brandmark">${PQ}</span><span class="brandname">Projeto<br>Questões</span><small>Praticar. Revisar. Evoluir.</small></button><div class="nav-label">Seu estudo</div><nav class="nav" aria-label="Área de estudos">${navButton('dashboard','Início','grid')}${navButton('contest','Meu concurso','target')}${navButton('study','Questões','book')}${navButton('simulation','Simulados','clock')}${navButton('mistakes','Caderno de erros','edit')}${navButton('performance','Desempenho','chart')}${isAdmin?navButton('flashcards','Flashcards','cards'):`<button disabled>${icon('cards')}Flashcards<span class="badge soon">Em breve</span></button>`}<button data-action="send-feedback">${icon('message')}Enviar feedback</button></nav>${isAdmin?`<div class="nav-label">Administração</div><nav class="nav" aria-label="Administração">${navButton('contests','Concursos e cargos','target')}${navButton('generate','Cadastrar com IA','plus')}${navButton('review','A revisar'+(drafts.length?` (${drafts.length})`:''),'eye')}${navButton('bank','Banco de questões','folder')}${navButton('disciplines','Disciplinas e assuntos','grid')}${navButton('transfer','Importar e backup','transfer')}${navButton('feedback','Feedback dos alunos','message')}${navButton('publish','Publicar no site'+(sync.dirty?' •':''),'monitor')}<button data-action="change-password">${icon('lock')}Alterar acesso</button><button data-action="logout">${icon('close')}Sair da administração</button>`:`<nav hidden>`}</nav><div class="sidefoot">${accountFoot()}</div></aside><main class="main"><header class="topbar"><div class="crumb"><button class="mobilemenu" data-action="menu" aria-label="Abrir menu">${icon('menu')}</button><span class="crumb-mark" aria-hidden="true">${PQ}</span><span class="crumb-root">Projeto Questões <span aria-hidden="true"> / </span></span><strong>${esc(routes[route]?.[0]??'Início')}</strong></div><div class="topright"><button class="btn small top-feedback" data-action="send-feedback" aria-label="Enviar feedback">${icon('message')}<span>Feedback</span></button>${isAdmin?'<span>Modo administrador</span>':''}${bellButton()}${accountButton()}</div></header><div class="content ${enter?'enter':''}">${content}</div></main>${isAdmin||route==='login'?'':`<nav class="tabbar" aria-label="Atalhos">${[['dashboard','Início','grid'],['study','Questões','book'],['simulation','Simulados','clock'],['mistakes','Erros','edit'],['performance','Desempenho','chart']].map(([k,t,pic])=>`<button data-action="navigate" data-route="${k}" class="${route===k?'on':''}" ${route===k?'aria-current="page"':''}>${icon(pic)}${t}</button>`).join('')}</nav>`}</div>`;if(wasOpen&&!menuOpen)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!menuOpen)root.querySelector('.app')?.classList.remove('menu-open')}));root.querySelector('.sidebar').scrollTop=menuTop}
function header(titleText,sub,buttons=''){return `<div class="pagehead"><div><h1>${titleText}</h1><p>${sub}</p></div><div class="actions">${buttons}</div></div>`}
function button(label,action,ic='',cls='',attrs=''){return `<button class="btn ${cls}" data-action="${action}" ${attrs}>${ic?icon(ic):''}${label}</button>`}
function selectOptions(selected,empty='Todas as disciplinas'){return `<option value="">${empty}</option>`+catalog.map(d=>`<option value="${esc(d.id)}" ${selected===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}
function subjectOptions(id,selected,empty='Todos os assuntos'){return `<option value="">${empty}</option>`+(disc(id)?.subjects??[]).map(s=>`<option ${s===selected?'selected':''} value="${esc(s)}">${esc(s)}</option>`).join('')}
function stats(items){return `<div class="metrics">${items.map(([label,value,caption,ic])=>`<div class="metric"><div class="metriclabel">${label}${icon(ic)}</div><strong>${value}</strong><small>${caption}</small></div>`).join('')}</div>`}
function empty(titleText,sub){return `<div class="empty">${icon('book')}<h3>${titleText}</h3><p>${sub}</p></div>`}
async function navigate(next,keep=false){if(next==='performance')perf.disc='';studyPlayer=!!keep;if(!routes[next])next='dashboard';if(ADMIN_ROUTES.has(next)&&!isAdmin){adminNext=next;next='login'}route=next;menuOpen=false;if(next!=='contest')pickedContest='';location.hash=next;await render();window.scrollTo?.(0,0)}
async function render(){if(route==='flashcards'&&!isAdmin){route='dashboard';location.hash='dashboard'}if(ADMIN_ROUTES.has(route)&&!isAdmin){adminNext=route;route='login';location.hash='login'}const serial=++routeSerial,slow=setTimeout(()=>{if(serial===routeSerial)showWait()},350);try{let html;if(route==='login')html=loginView();else if(route==='bank')html=await bankView();else if(route==='editor')html=editorView();else if(route==='dashboard')html=homeView();else if(route==='contest')html=await contestView();else if(route==='mistakes')html=await mistakesView();else if(route==='performance')html=performanceView();else if(route==='contests')html=contestsView();else if(route==='generate')html=aiView();else if(route==='review')html=reviewView();else if(route==='publish')html=publishView();else if(route==='feedback')html=feedbackAdminView();else if(route==='study')html=await studyView();else if(route==='simulation')html=await simulationView();else if(route==='flashcards')html=flashcardsView();else if(route==='disciplines')html=disciplinesView();else html=transferView();const boot=await endBoot();if(serial!==routeSerial)return;clearTimeout(slow);shell(html);if(boot){boot.classList.add('bye');document.body.append(boot);setTimeout(()=>boot.remove(),300)}if(route==='editor')previewDraft();syncTimer()}catch(e){clearTimeout(slow);if(serial===routeSerial)shell(header('Não foi possível abrir esta página','Seu conteúdo continua salvo.')+`<div class="panel empty"><p>${esc(e.message)}</p>${button('Tentar novamente','retry','', 'primary')}</div>`)}}
async function bankView(){const qs=bankDisc?await questions(bankDisc):await allQuestions();const filtered=qs.filter(q=>(!bankSubject||q.subject===bankSubject)&&(!bankType||q.type===bankType)&&(!query||((q.support??'')+' '+q.statement+' '+q.subject+' '+q.board+' '+q.id).toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))));const pages=Math.max(1,Math.ceil(filtered.length/10));page=Math.min(page,pages);const displayed=filtered.slice((page-1)*10,page*10);return header('Banco de questões','Organize seu conteúdo. Deixe o próximo estudo pronto.',button('Importar arquivo','navigate','transfer','','data-route="transfer"')+button('Cadastrar com IA','navigate','plus','','data-route="generate"')+button('Nova questão','new-question','plus','primary'))+stats([['Questões no banco',nf(total()),'Questões disponíveis para estudar','book'],['Disciplinas',catalog.length,'Organizadas por assunto','grid'],['Com explicação',nf(catalog.reduce((n,d)=>n+d.explanations,0)),'Gabaritos comentados','check'],['Flashcards',nf(cards.length),'Cartões para revisão','cards']])+`<section class="panel"><div class="panelhead"><div><h2>Suas questões</h2><p>${nf(filtered.length)} questões na seleção atual</p></div><span class="badge green">JSON por disciplina</span></div><div class="filters"><div class="search">${icon('search')}<input id="bank-search" aria-label="Buscar questões" placeholder="Buscar no enunciado, assunto ou banca…" value="${esc(query)}"></div><select id="bank-discipline" aria-label="Filtrar disciplina">${selectOptions(bankDisc)}</select><select id="bank-subject" aria-label="Filtrar assunto">${subjectOptions(bankDisc,bankSubject)}</select><select id="bank-type" aria-label="Filtrar formato"><option value="">Todos os formatos</option>${['5','4','ce'].map(t=>`<option value="${t}" ${bankType===t?'selected':''}>${typeLabel(t)}</option>`).join('')}</select></div>${displayed.length?`<div class="tablewrap"><table><thead><tr><th>Questão</th><th>Disciplina / assunto</th><th>Formato</th><th>Explicação</th><th style="text-align:right">Ações</th></tr></thead><tbody>${displayed.map(q=>`<tr><td class="questioncell"><div class="questiontitle">${esc(noSpot(q.statement).replace(/\*\*/g,''))}</div><div class="questionmeta">${esc(q.board||'Banca não informada')}${q.year?' · '+esc(q.year):''}</div></td><td class="subjectcell">${esc(title(q.disciplineId))}<small>${esc(q.subject)}</small></td><td><span class="badge blue">${typeLabel(q.type)}</span></td><td><span class="badge ${q.explanation?'green':'orange'}">${q.explanation?'Cadastrada':'Pendente'}</span></td><td><div class="actions" style="justify-content:flex-end;flex-wrap:nowrap"><button class="iconbtn" data-action="preview-question" data-id="${esc(q.id)}" title="Visualizar questão" aria-label="Visualizar questão">${icon('eye')}</button><button class="iconbtn" data-action="edit-question" data-id="${esc(q.id)}" title="Editar questão" aria-label="Editar questão">${icon('edit')}</button><button class="iconbtn" data-action="delete-question" data-id="${esc(q.id)}" title="Excluir questão" aria-label="Excluir questão">${icon('trash')}</button></div></td></tr>`).join('')}</tbody></table></div>`:empty('Nenhuma questão encontrada','Ajuste os filtros ou cadastre a primeira questão.')}<div class="tablefoot"><span>${filtered.length?`${(page-1)*10+1}–${Math.min(page*10,filtered.length)} de ${nf(filtered.length)} questões`:'0 questões'}</span><div class="pagination">${button('Anterior','bank-prev','back','small',page===1?'disabled':'')}<span>${page} / ${pages}</span>${button('Próxima','bank-next','chevron','small',page===pages?'disabled':'')}</div></div></section><div class="hint">${icon('info')}<p><strong>Um banco, diferentes formatos.</strong> Cadastre questões com 5 alternativas, 4 alternativas ou Certo/Errado. Cada questão pode ter sua própria explicação e informações da prova.</p></div>`}
function blankQuestion(){return {id:uid(),disciplineId:bankDisc||catalog[0]?.id||'',subject:'',type:'5',statement:'',options:['','','','',''],answer:0,explanation:'',board:'',year:'',exam:'',role:'',level:'',image:'',explanationImage:''}}
function field(label,name,value='',placeholder='',kind='input',extra=''){return `<div class="field"><label for="${name}">${label}</label><${kind} id="${name}" name="${name}" ${kind==='input'?`value="${esc(value)}"`:''} placeholder="${esc(placeholder)}" ${extra}>${kind==='textarea'?esc(value):''}${kind==='textarea'?'</textarea>':''}</div>`}
function editorView(){editorDraft??=blankQuestion();const q=editorDraft;return header(q.originalId?'Editar questão':'Nova questão','Do enunciado à explicação, tudo em um só lugar.',button(q.draftId?'Voltar à revisão':'Voltar ao banco','navigate','back','','data-route="'+(q.draftId?'review':'bank')+'"'))+`<form id="question-form" novalidate><div id="form-error" role="alert"></div><div class="formlayout"><div><section class="panel formpanel"><div class="sectiontitle"><span class="number">1</span><h2>Informações da questão</h2></div><div class="field"><label>Quantas alternativas?</label><div class="format-grid">${[['5','5 alternativas','A, B, C, D e E'],['4','4 alternativas','A, B, C e D'],['ce','Certo ou Errado','Duas opções']].map(([v,l,s])=>`<label class="format"><input type="radio" name="type" value="${v}" ${q.type===v?'checked':''}><strong>${l}</strong><small>${s}</small></label>`).join('')}</div></div><div class="fieldrow"><div class="field"><label for="disciplineId">Disciplina *</label><select id="disciplineId" name="disciplineId" required>${selectOptions(q.disciplineId,'Selecione uma disciplina')}</select></div><div class="field"><label for="subject">Assunto *</label><input id="subject" name="subject" list="subject-list" value="${esc(q.subject)}" placeholder="Selecione ou digite um assunto" required><datalist id="subject-list">${(disc(q.disciplineId)?.subjects??[]).map(s=>`<option value="${esc(s)}">`).join('')}</datalist></div></div><div class="fieldrow">${field('Banca organizadora','board',q.board,'Ex.: FGV, Cebraspe')}${field('Ano','year',q.year,'Ex.: 2026','input','inputmode="numeric" maxlength="4"')}</div><div class="fieldrow">${field('Concurso / instituição','exam',q.exam,'Ex.: Prefeitura de Mirabela')}${field('Cargo','role',q.role,'Ex.: Assistente administrativo')}</div><div class="field"><label for="level">Escolaridade</label><select id="level" name="level"><option value="">Não informada</option>${['Fundamental','Médio','Técnico','Superior'].map(l=>`<option ${q.level===l?'selected':''}>${l}</option>`).join('')}</select></div></section><section class="panel formpanel"><div class="sectiontitle"><span class="number">2</span><h2>Enunciado e alternativas</h2></div>${field('Texto de apoio','support',q.support??'','Opcional: texto que a questão usa','textarea','rows="5"')}${field('Enunciado *','statement',q.statement,'Digite o enunciado completo…','textarea','rows="6" required')}<div class="field"><label for="image-upload">Imagem do enunciado</label><input id="image-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image="image"><small>PNG, JPG, WebP ou GIF. Até 3 MB. A imagem aparece antes do enunciado. Para colocar em outro ponto, escreva <strong>[imagem]</strong> no lugar desejado do texto.</small><div id="image-preview">${safeImage(q.image,'filethumb')}${q.image?button('Remover imagem','remove-image','','small','data-field="image"'):''}</div></div>${q.type==='ce'?'<p class="muted" style="font-size:.875rem;margin-bottom:17px">As alternativas são definidas automaticamente: Certo e Errado.</p>':q.options.map((o,i)=>`<div class="alternative-field"><span>${'ABCDE'[i]}</span><textarea name="option-${i}" aria-label="Alternativa ${'ABCDE'[i]}" placeholder="Texto da alternativa ${'ABCDE'[i]}" required>${esc(o)}</textarea></div>`).join('')}<div class="field"><label for="answer">Gabarito *</label><select name="answer" id="answer">${q.options.map((o,i)=>`<option value="${i}" ${q.answer===i?'selected':''}>${q.type==='ce'?esc(o):'Alternativa '+'ABCDE'[i]}</option>`).join('')}</select></div></section><section class="panel formpanel"><div class="sectiontitle"><span class="number">3</span><h2>Explicação comentada</h2></div>${field('Explicação','explanation',q.explanation,'Explique a resposta correta e comente as demais alternativas…','textarea','rows="6"')}<div class="field"><label for="explanation-image-upload">Imagem da explicação</label><input id="explanation-image-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image="explanationImage"><div id="explanationImage-preview">${safeImage(q.explanationImage,'filethumb')}${q.explanationImage?button('Remover imagem','remove-image','','small','data-field="explanationImage"'):''}</div></div></section></div><aside class="editoraside"><section class="panel"><span class="badge green">${q.originalId?'Edição':'Cadastro'}</span><h2 style="margin-top:15px">Pronta para estudar</h2><p>A explicação aparece depois que o estudante responde.</p><button type="submit" class="btn primary">${icon('check')}${q.draftId?'Salvar e aprovar':'Salvar questão'}</button>${button('Visualizar questão','preview-draft','eye')}<p class="inline-status">Ao salvar, a questão fica disponível neste navegador.</p></section><section class="panel"><h3>Prévia do enunciado</h3><div id="draft-preview" class="preview-mini"></div></section><section class="panel"><h3>Antes de salvar</h3><ul><li>Confira a disciplina e o assunto.</li><li>Preencha todas as alternativas.</li><li>Marque o gabarito correto.</li><li>Acrescente uma explicação quando possível.</li></ul></section></aside></div></form>`}
function collectDraft(){const f=document.querySelector('#question-form');if(!f)return editorDraft;const fd=new FormData(f),q={...editorDraft};for(const k of ['disciplineId','subject','support','statement','explanation','board','year','exam','role','level'])q[k]=String(fd.get(k)??'').trim();q.type=String(fd.get('type'));q.answer=Number(fd.get('answer'));q.options=q.type==='ce'?['Certo','Errado']:Array.from({length:Number(q.type)},(_,i)=>String(fd.get('option-'+i)??'').trim());return q}
function previewDraft(){const el=document.querySelector('#draft-preview');if(el)el.innerHTML=rich(document.querySelector('#statement')?.value||'Seu enunciado aparecerá aqui.');}
async function saveQuestion(q){requireAdmin();validateQuestion(q,catalog.map(d=>d.id));const oldId=q.originalId,oldDisc=q.originalDisciplineId;const clean={...q,updatedAt:new Date().toISOString()};delete clean.originalId;delete clean.originalDisciplineId;delete clean.draftId;delete clean.needsSubject;delete clean.needsImage;const nextCatalog=structuredClone(catalog),entries=[],changed=new Map();const target=[...await questions(q.disciplineId)];let index=target.findIndex(x=>x.id===oldId);if(index>=0)target[index]=clean;else target.unshift(clean);changed.set(q.disciplineId,target);if(oldDisc&&oldDisc!==q.disciplineId)changed.set(oldDisc,(await questions(oldDisc)).filter(x=>x.id!==oldId));for(const [id,qs] of changed){entries.push(['questions:'+id,qs]);const d=nextCatalog.find(x=>x.id===id);d.count=qs.length;d.explanations=qs.filter(x=>x.explanation).length;if(!d.subjects.includes(q.subject)&&id===q.disciplineId)d.subjects.push(q.subject)}entries.push(['catalog',nextCatalog]);const nextDrafts=q.draftId?drafts.filter(x=>x.id!==q.draftId):drafts;if(q.draftId)entries.push(['drafts',nextDrafts]);await saveContent(entries);drafts=nextDrafts;catalog=nextCatalog;for(const [id,qs] of changed)cache.set(id,qs);return clean}
async function findQuestion(id){for(const qs of cache.values()){const q=qs.find(x=>x.id===id);if(q)return q}return (await allQuestions()).find(x=>x.id===id)}
function modal(titleText,body,footer=''){dialog.classList.remove('account');dialog.innerHTML=`<div class="modalhead"><h2>${titleText}</h2><button class="iconbtn" data-action="close-dialog" aria-label="Fechar">${icon('close')}</button></div><div class="modalbody">${body}</div>${footer?`<div class="modalfooter">${footer}</div>`:''}`;if(!dialog.open)dialog.showModal()}
function previewQuestion(q){modal('Visualização da questão',`<div class="actions"><span class="badge green">${esc(title(q.disciplineId))}</span><span class="badge">${esc(q.subject||'Assunto')}</span><span class="badge blue">${typeLabel(q.type)}</span></div>${supportBlock(q)}${statementBlock(q)}<div class="options">${q.options.map((o,i)=>`<div class="option ${q.answer===i?'correct':''}"><span class="option-letter">${q.type==='ce'?i===0?'C':'E':'ABCDE'[i]}</span><div>${rich(o||'Alternativa não preenchida')}</div></div>`).join('')}</div><div class="explanation"><h3>Gabarito: ${esc(answerLabel(q)||'Não informado')}</h3>${rich(q.explanation||'Sem explicação cadastrada.')}${safeImage(q.explanationImage)}</div>`)}


async function simulationView(){if(guest())return lockedPage('Simulados','Faça simulados de graça com a sua conta','São provas no formato do edital do seu cargo, com as matérias, os pesos e o tempo certos. O resultado fica salvo.');return session?.mode==='simulation'?playerView():roleSimulationsView()}
function playerView(){const s=session;if(s.finished)return resultView();const pages=Math.ceil(s.questions.length/10);s.page=Math.max(1,Math.min(s.page??1,pages));const start=(s.page-1)*10,visible=s.questions.slice(start,start+10),count=Object.values(s.answers).filter(a=>a.selected!=null&&(s.mode==='simulation'||a.confirmed)).length;return header(esc(s.label??(s.mode==='practice'?'Praticar questões':'Simulado')),`${plural(s.questions.length,'questão','questões')} · 10 por página`,button('Pausar e sair','pause-session','clock')+button('Encerrar','end-session','close'))+`<div class="study-container"><div class="study-toolbar sticky">${s.mode==='simulation'?`<span class="clock ${s.limit&&s.limit-s.elapsed<300?'low':''}" title="${s.limit?'Tempo restante':'Tempo decorrido'}">${icon('clock')}<strong id="clock" role="timer">${clockText()}</strong></span>`:''}<span><strong>${start+1}–${Math.min(start+10,s.questions.length)}</strong> de ${nf(s.questions.length)} questões</span>${s.mode==='practice'?freeTag():''}<span>${count} ${s.mode==='practice'?'respondidas':'marcadas'}</span></div><div class="question-list">${visible.map((q,i)=>questionStudyCard(q,start+i)).join('')}</div>${studyPagination(s.page,pages)}${s.mode==='simulation'?`<div class="simulation-finish">${button('Finalizar simulado','finish-session','check','primary')}<small>${count} respostas marcadas de ${s.questions.length}</small></div>`:s.page===pages?`<div class="simulation-finish">${button('Finalizar rodada','finish-session','check','primary')}</div>`:''}</div>`}

// Ten questions share one page; each answer and elimination is stored independently.
function questionStudyCard(q,index){const s=active(),state=s.answers[q.id],answered=s.mode==='practice'&&state?.confirmed,picked=state?.selected,cuts=state?.cuts??[];return `<section class="panel question-card" id="question-${esc(q.id)}">${s.mode==='practice'?beforeTag(answered?state.before:lastTime(q.id)):''}<div class="question-top"><span class="q-number" aria-label="Questão ${index+1} de ${s.questions.length}">${index+1}</span><div class="q-place"><strong>${esc(shortTitle(q.disciplineId))}</strong><span>${esc(q.subject)}</span></div>${q.type==='ce'?'<span class="badge">Certo ou errado</span>':''}</div>${originLabel(q)?`<div class="questionmeta">${originLabel(q)}</div>`:''}${supportBlock(q,index%10===0||s.questions[index-1]?.support!==q.support)}${statementBlock(q)}<div class="options">${q.options.map((o,i)=>`<div class="option-row ${picked===i?'selected':''} ${answered&&q.answer===i?'correct':''} ${answered&&picked===i&&i!==q.answer?'wrong':''} ${cuts.includes(i)?'eliminated':''}"><button class="option-answer" data-action="select-answer" data-id="${esc(q.id)}" data-index="${i}" ${answered||state?.pending||cuts.includes(i)?'disabled':''} aria-pressed="${picked===i}"><span class="option-letter">${q.type==='ce'?i===0?'C':'E':'ABCDE'[i]}</span><span class="option-text">${rich(o)}</span>${answered?pickShare(q,i):''}</button><button class="cut-option" data-action="toggle-cut" data-id="${esc(q.id)}" data-index="${i}" ${answered||state?.pending?'disabled':''} aria-pressed="${cuts.includes(i)}" aria-label="${cuts.includes(i)?'Restaurar':'Riscar'} alternativa ${q.type==='ce'?esc(o):'ABCDE'[i]}" title="${cuts.includes(i)?'Restaurar':'Riscar'} alternativa">${icon('scissors')}</button></div>`).join('')}</div>${s.mode==='practice'?answered?`${resultLine(q,picked)}`:freeLocked(q.id)?freeWall():`<button class="btn primary confirm-question" data-action="confirm-answer" data-id="${esc(q.id)}" ${picked==null||state?.pending?'disabled':''}>${state?.pending?'Salvando…':'Conferir resposta'}</button>`:`<div class="questionmeta simulation-saved">${picked==null?'Marque uma alternativa.':'Resposta marcada. A correção aparece ao finalizar.'}</div>`}${questionTabs(q,{done:!!answered,exam:s.mode!=='practice'})}</section>`}
function refreshFree(){for(const el of document.querySelectorAll('[data-free]'))el.outerHTML=freeTag();if(freeLeft())return;const s=active();for(const card of document.querySelectorAll('.question-card')){const id=card.id.slice(9);if(!s?.answers[id]?.confirmed&&!s?.answers[id]?.pending)updateQuestionCard(id)}}
function studyPagination(current,pages){const indexes=[...new Set([1,pages,current-1,current,current+1].filter(p=>p>0&&p<=pages))].sort((a,b)=>a-b);let previous=0;return `<nav class="study-pagination" aria-label="Páginas de questões">${button('Página anterior','session-prev-page','back','',current===1?'disabled':'')}<div class="page-numbers">${indexes.map(p=>{const dots=p-previous>1?'<span aria-hidden="true">…</span>':'';previous=p;return dots+`<button class="page-number ${p===current?'active':''}" data-action="session-page" data-page="${p}" ${p===current?'aria-current="page"':''}>${p}</button>`}).join('')}</div>${button('Próxima página','session-next-page','chevron','',current===pages?'disabled':'')}</nav>`}
function updateQuestionCard(id){const q=active()?.questions.find(x=>x.id===id),element=document.getElementById('question-'+id);if(q&&element){const opened=element.querySelector('.support')?.open;element.outerHTML=questionStudyCard(q,active().questions.indexOf(q));const support=document.getElementById('question-'+id).querySelector('.support');if(support)support.open=opened;const info=document.querySelector('.study-toolbar');if(info){const s=active(),count=Object.values(s.answers).filter(a=>a.selected!=null&&(s.mode==='simulation'||a.confirmed)).length;info.lastElementChild.textContent=count+' '+(s.mode==='practice'?'respondidas':'marcadas')}}}

function resultView(){const s=session,score=scoreSession(s),blank=s.questions.length-score.answered,shown=s.mode==='simulation'?s.questions:s.questions.filter(q=>s.answers[q.id]?.selected!=null),wrong=shown.length-score.correct;return header(s.mode==='simulation'?'Resultado do simulado':'Resultado da rodada',s.mode==='simulation'?'Confira suas respostas e revise as explicações.':'Seu histórico foi atualizado.',(wrong?button('Abrir caderno de erros','navigate','edit','','data-route="mistakes"'):'')+button('Ver desempenho','navigate','chart','','data-route="performance"')+button('Nova rodada','clear-session','plus','primary'))+`<div class="study-container"><section class="panel formpanel" style="text-align:center"><span class="badge green">${esc(s.label??'Rodada concluída')}</span><div class="result-score">${score.max!=null?nf(score.points):score.percent+'%'}</div>${score.max!=null?`<p><strong>de ${nf(score.max)} pontos</strong></p>`:''}${score.passed!=null?`<p><span class="badge ${score.passed?'green':'orange'}">${score.passed?'Atingiu':'Não atingiu'} o mínimo de ${s.minPercent}% dos pontos</span></p>`:''}<p>${plural(score.correct,'acerto','acertos')} em ${plural(score.base,'questão','questões')}${s.mode==='simulation'&&blank?` · ${nf(blank)} em branco`:''}${s.mode==='simulation'?' · tempo '+formatClock(s.elapsed??0):''}</p></section>${shown.map((q,i)=>{const a=s.answers[q.id];return `<details class="panel formpanel"><summary style="cursor:pointer;line-height:1.6"><span class="badge ${a?.selected===q.answer?'green':'orange'}">${a?.selected==null?'Sem resposta':a.selected===q.answer?'Acerto':'Erro'}</span> <strong>Questão ${i+1}</strong> · ${esc(q.subject)}</summary>${supportBlock(q,false)}${statementBlock(q)}${originLabel(q)?`<div class="questionmeta">${originLabel(q)}</div>`:''}<p>Sua resposta: ${a?.selected==null?'Não respondida':esc(q.type==='ce'?q.options[a.selected]:'ABCDE'[a.selected])} · <strong>Gabarito: ${esc(answerLabel(q))}</strong></p>${questionTabs(q,{done:true})}</details>`}).join('')}</div>`}
async function recordAnswer(q,selected){return addAnswers([{id:uid(),questionId:q.id,disciplineId:q.disciplineId,subject:q.subject,selected,correct:selected===q.answer,date:answerDate()}])}
async function addAnswers(rows){const before=new Set(history.map(h=>h.questionId)),ids=new Set(rows.map(h=>h.id));history=[...history,...rows];try{await put('history',history)}catch(e){history=history.filter(h=>!ids.has(h.id));throw e}countPicks(rows.filter(r=>!before.has(r.questionId)&&r.selected!=null));queueSync()}
async function finishSession(){const s=session;if(s.finished)return;if(s.mode==='simulation'){const rows=s.questions.filter(q=>s.answers[q.id]?.selected!=null).map(q=>({id:uid(),questionId:q.id,disciplineId:q.disciplineId,subject:q.subject,selected:s.answers[q.id].selected,correct:s.answers[q.id].selected===q.answer,date:answerDate()}));await addAnswers(rows)}else{for(const [id,a] of Object.entries(s.answers))if(!a.confirmed)delete s.answers[id]}s.finished=true;await persistSession();await render();window.scrollTo?.(0,0)}
function filteredCards(){return cards.filter(c=>!flashDisc||c.disciplineId===flashDisc)}
function flashcardsView(){const cs=filteredCards();flashIndex=Math.min(flashIndex,Math.max(0,cs.length-1));const c=cs[flashIndex];return header('Flashcards','Uma pergunta de cada vez. Toque no cartão para revelar a resposta.',isAdmin?button('Novo flashcard','new-card','plus','primary'):'')+`<div class="filters panel" style="margin-bottom:25px"><select id="flash-discipline" aria-label="Disciplina dos flashcards"><option value="">Todas as disciplinas</option>${catalog.filter(d=>isAdmin||cards.some(c=>c.disciplineId===d.id)).map(d=>`<option value="${esc(d.id)}" ${flashDisc===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}</select><span class="badge green">${plural(cs.length,'cartão','cartões')}</span></div><div class="study-container">${c?`<div style="display:flex;justify-content:space-between;margin-bottom:17px;font-size:.875rem"><span class="muted">${esc(title(c.disciplineId))} · ${esc(c.subject)}</span><span class="muted">${flashIndex+1} / ${cs.length}</span></div><button class="flashcard ${flashFlipped?'flipped':''}" data-action="flip-card"><span class="badge ${flashFlipped?'green':''}">${flashFlipped?'Resposta':'Pergunta'}</span><div class="flashtext">${rich(flashFlipped?c.answer:c.question)}</div>${flashFlipped&&c.explanation?`<p style="font-size:.9rem">${rich(c.explanation)}</p>`:''}<small>${flashFlipped?'Toque para voltar à pergunta':'Toque para revelar a resposta'}</small></button><div class="progress"><span style="width:${(flashIndex+1)/cs.length*100}%"></span></div><div class="qbuttons">${button('Anterior','card-prev','back','',flashIndex===0?'disabled':'')}<div class="actions">${isAdmin?button('Editar','edit-card','edit','','data-id="'+esc(c.id)+'"')+button('Excluir','delete-card','trash','danger','data-id="'+esc(c.id)+'"'):''}${button('Próximo','card-next','chevron','primary',flashIndex===cs.length-1?'disabled':'')}</div></div>`:`<section class="panel">${empty('Sem flashcards nesta disciplina','Cadastre um cartão ou escolha outra disciplina.')}</section>`}</div>`}
function cardModal(c){c??={id:uid(),disciplineId:catalog[0]?.id,subject:'',question:'',answer:'',explanation:''};modal(cards.some(x=>x.id===c.id)?'Editar flashcard':'Novo flashcard',`<form id="card-form" data-id="${esc(c.id)}"><div class="field"><label for="card-disc">Disciplina *</label><select id="card-disc" name="disciplineId">${selectOptions(c.disciplineId,'Selecione')}</select></div>${field('Assunto *','card-subject',c.subject,'Ex.: Uso dos porquês')}${field('Pergunta *','card-question',c.question,'Digite a pergunta','textarea')}${field('Resposta *','card-answer',c.answer,'Digite a resposta','textarea')}${field('Explicação','card-explanation',c.explanation,'Comentário opcional','textarea')}<button type="submit" class="btn primary">${icon('check')}Salvar flashcard</button></form>`)}
function disciplinesView(){return header('Disciplinas e assuntos','Dê uma organização clara ao seu banco de questões.',button('Nova disciplina','new-discipline','plus','primary'))+`<div class="grid3">${catalog.map(d=>`<section class="panel discipline-card"><div style="display:flex;justify-content:space-between"><div class="discipline-icon">${icon('folder')}</div><div class="actions"><button class="iconbtn" data-action="edit-discipline" data-id="${esc(d.id)}" aria-label="Editar disciplina">${icon('edit')}</button><button class="iconbtn" data-action="delete-discipline" data-id="${esc(d.id)}" aria-label="Excluir disciplina">${icon('trash')}</button></div></div><h3>${esc(d.name)}</h3><p>${nf(d.count)} questões · ${cards.filter(c=>c.disciplineId===d.id).length} flashcards</p><div class="sectiongap">${d.subjects.length?d.subjects.map(s=>`<div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--line);padding:9px 0;gap:8px"><span style="font-size:.875rem">${esc(s)}</span><div class="actions" style="gap:0;flex-wrap:nowrap"><button class="iconbtn" data-action="edit-subject" data-id="${esc(d.id)}" data-subject="${esc(s)}" aria-label="Editar assunto">${icon('edit')}</button><button class="iconbtn" data-action="delete-subject" data-id="${esc(d.id)}" data-subject="${esc(s)}" aria-label="Excluir assunto">${icon('trash')}</button></div></div>`).join(''):'<p>Nenhum assunto cadastrado.</p>'}</div>${button('Adicionar assunto','new-subject','plus','small','data-id="'+esc(d.id)+'"')}</section>`).join('')}</div>`}
function disciplineModal(d){modal(d?'Editar disciplina':'Nova disciplina',`<form id="discipline-form" data-id="${esc(d?.id??'')}">${field('Nome da disciplina *','discipline-name',d?.name??'','Ex.: Direito Constitucional')}<button type="submit" class="btn primary">Salvar disciplina</button></form>`)}
function subjectModal(id,subject=''){modal(subject?'Editar assunto':'Novo assunto',`<form id="subject-form" data-id="${esc(id)}" data-old="${esc(subject)}"><p class="muted">${esc(title(id))}</p>${field('Nome do assunto *','subject-name',subject,'Ex.: Atos administrativos')}<button type="submit" class="btn primary">Salvar assunto</button></form>`)}
function transferView(){return header('Importar e exportar','Traga suas questões, guarde um backup ou prepare seu site.')+`<div class="grid2"><section class="panel transfer-card"><div class="discipline-icon">${icon('transfer')}</div><h2>Importar questões em lote</h2><p>Importe TXT no formato da sua base ou JSON. Confira a seleção antes de gravar.</p><form id="import-form"><div class="field"><label for="import-disc">Disciplina para importar</label><select id="import-disc" name="disciplineId">${selectOptions(catalog[0]?.id,'Selecione')}</select></div>${field('Assunto para TXT ou JSON sem assunto','import-subject','','Ex.: Crase')}<div class="uploadzone">${icon('folder')}<p>Selecione um arquivo TXT ou JSON</p><input id="import-file" name="file" type="file" accept=".txt,.json,application/json,text/plain" required></div><button class="btn primary sectiongap" type="submit">Conferir importação</button></form></section><div><section class="panel transfer-card"><div class="discipline-icon">${icon('folder')}</div><h2>Backup completo</h2><p>Guarde disciplinas, assuntos, questões, imagens, flashcards e seu histórico em um único JSON.</p>${button('Baixar backup','export-backup','transfer','primary')}<div class="field sectiongap"><label for="restore-file">Restaurar um backup</label><input id="restore-file" type="file" accept=".json,application/json"><small>A restauração substitui o conteúdo deste navegador após sua confirmação.</small></div></section><section class="panel transfer-card sectiongap"><div class="discipline-icon">${icon('monitor')}</div><h2>Publicação e uso offline</h2><p>Exporte JSON por disciplina ou baixe o site completo para o GitHub Pages. Para cadastrar sem internet, baixe o gerenciador em um único arquivo.</p>${button('JSON por disciplina','export-json','transfer')}${button('Site completo (.zip)','export-site','folder')}${button('Gerenciador offline (.html)','export-offline','monitor')}<p class="inline-status">${offlineReady?'Esta versão já está disponível offline neste navegador.':'O gerenciador baixado inclui todo o banco atual e abre sem servidor.'}</p></section></div></div>`}
async function bundle(){const qs=await allQuestions();return {format:'questoes-estudio',version:1,exportedAt:new Date().toISOString(),disciplines:structuredClone(catalog),questions:qs,flashcards:cards,contests,drafts,history,notes}}
function validateBundle(b){if(b.format!=='questoes-estudio'||b.version!==1||!Array.isArray(b.disciplines)||!Array.isArray(b.questions)||!Array.isArray(b.flashcards)||!Array.isArray(b.history))throw Error('Este arquivo não é um backup do Projeto Questões.');const ids=b.disciplines.map(d=>d.id);if(!ids.length||new Set(ids).size!==ids.length)throw Error('Disciplinas inválidas ou duplicadas.');for(const d of b.disciplines)if(typeof d.id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(d.id)||typeof d.name!=='string'||!d.name.trim()||!Array.isArray(d.subjects)||d.subjects.some(s=>typeof s!=='string'))throw Error('Dados de disciplina inválidos.');const qids=new Set();for(const q of b.questions){validateQuestion(q,ids);if(typeof q.id!=='string'||!q.id||qids.has(q.id))throw Error('Questão sem identificador ou identificador duplicado.');qids.add(q.id)}const cids=new Set();for(const c of b.flashcards){if(typeof c.id!=='string'||cids.has(c.id)||!ids.includes(c.disciplineId)||typeof c.question!=='string'||!c.question.trim()||typeof c.answer!=='string'||!c.answer.trim()||typeof c.subject!=='string')throw Error('Flashcard inválido.');cids.add(c.id)}for(const h of b.history)if(typeof h.correct!=='boolean'||typeof h.disciplineId!=='string'||!Number.isFinite(Date.parse(h.date)))throw Error('Histórico inválido.');if(b.notes)cleanNotes(b.notes);if(b.contests)validateContests(b.contests,ids);if(b.drafts){if(!Array.isArray(b.drafts))throw Error('Lista de revisão inválida.');for(const q of b.drafts)validateQuestion(q,ids)}return b}
async function restore(b){requireAdmin();validateBundle(b);const next=structuredClone(b.disciplines),entries=[],changed=new Map();for(const d of next){const qs=b.questions.filter(q=>q.disciplineId===d.id);d.count=qs.length;d.explanations=qs.filter(q=>q.explanation).length;d.subjects=[...new Set([...d.subjects,...qs.map(q=>q.subject)])];entries.push(['questions:'+d.id,qs]);changed.set(d.id,qs)}let nextContests=b.contests;if(!nextContests)try{nextContests=validateContests(contests,next.map(d=>d.id))}catch{nextContests=[]}const nextDrafts=b.drafts??[];const nextNotes=cleanNotes(b.notes??{});entries.push(['notes',nextNotes],['catalog',next],['cards',b.flashcards],['history',b.history],['contests',nextContests],['drafts',nextDrafts],['session',null]);await saveContent(entries);contests=nextContests;drafts=nextDrafts;catalog=next;cards=b.flashcards;history=b.history;notes=nextNotes;cache=changed;bankDisc=catalog[0]?.id??'';session=null;dialog.close();toast('Backup restaurado com sucesso.');await render()}
async function normalizeImport(data,did,subject){const rows=Array.isArray(data)?data:data.questions;if(!Array.isArray(rows)||!rows.length)throw Error('O JSON deve conter uma lista de questões ou um objeto com questions.');return rows.map((x,i)=>{const q=normalizeQuestion(x,did,subject);try{validateQuestion(q,[did])}catch(e){throw Error('Questão '+(i+1)+': '+e.message)}return q})}
async function stageImport(f){requireAdmin();const fd=new FormData(f),did=String(fd.get('disciplineId')),subject=String(fd.get('import-subject')??'').trim(),file=fd.get('file');if(!disc(did))throw Error('Selecione uma disciplina.');if(!file?.size)throw Error('Selecione um arquivo.');if(file.size>25*1024*1024)throw Error('O arquivo deve ter até 25 MB.');const text=await file.text();let qs;if(file.name.toLowerCase().endsWith('.txt')){if(!subject)throw Error('Informe o assunto do arquivo TXT.');qs=parseTXT(text,did,subject)}else{qs=await normalizeImport(JSON.parse(text),did,subject)}if(!qs.length)throw Error('Nenhuma questão foi encontrada.');const existing=await questions(did),finger=q=>q.statement.trim()+'|'+q.options.join('|'),seen=new Set(existing.map(finger));const unique=qs.filter(q=>{const key=finger(q);if(seen.has(key))return false;seen.add(key);return true});pendingImport={questions:unique,disciplineId:did};modal('Conferir importação',`<p><strong>${qs.length} questões válidas</strong> em ${esc(title(did))}.</p><p>${unique.length} novas questões · ${qs.length-unique.length} duplicadas serão ignoradas.</p><div class="pendinglist">${unique.slice(0,20).map(q=>`<div><span class="badge blue">${typeLabel(q.type)}</span> ${esc(noSpot(q.statement).slice(0,160))}<div class="questionmeta">${esc(q.subject)} · Gabarito ${esc(answerLabel(q))}</div></div>`).join('')}${unique.length>20?'<div>Mais '+(unique.length-20)+' questões no arquivo.</div>':''}</div>`,button('Cancelar','close-dialog')+button('Importar '+unique.length+' questões','commit-import','check','primary',!unique.length?'disabled':''))}
async function commitImport(){requireAdmin();const p=pendingImport;if(!p?.questions.length)return;const qs=[...await questions(p.disciplineId),...p.questions],next=structuredClone(catalog),d=next.find(x=>x.id===p.disciplineId);d.count=qs.length;d.explanations=qs.filter(q=>q.explanation).length;d.subjects=[...new Set([...d.subjects,...p.questions.map(q=>q.subject)])];await saveContent([['questions:'+d.id,qs],['catalog',next]]);cache.set(d.id,qs);catalog=next;pendingImport=null;dialog.close();bankDisc=d.id;bankSubject='';query='';page=1;await navigate('bank');toast('Questões importadas com sucesso.')}
async function exportResources(){if(window.__RESOURCES__)return window.__RESOURCES__;const names=['index.html','privacidade.html','styles.css','google.svg','core.js','conta.js','editor.js','comunidade.js','app.js','sw.js','README.md','admin-config.json','.nojekyll'];const result={};await Promise.all(names.map(async n=>{const r=await fetch(n);if(!r.ok&&n==='.nojekyll'){result[n]='';return}if(!r.ok)throw Error('Não foi possível preparar a exportação. Tente novamente com conexão.');result[n]=await r.text()}));return result}
async function siteFiles(){const b=await bundle(),files={...await exportResources()},m={...manifest,revision:new Date().toISOString(),disciplines:b.disciplines,cards:b.flashcards,contests:b.contests,feedback:feedbackForm};files['admin-config.json']=JSON.stringify(adminConfig,null,2);files['data/manifest.json']=JSON.stringify(m,null,2);for(const d of b.disciplines)files['data/'+d.id+'.json']=JSON.stringify(b.questions.filter(q=>q.disciplineId===d.id));return {files,b,revision:m.revision}}
async function exportOffline(){const {files,b}=await siteFiles(),seed={auth:adminConfig,manifest:{...manifest,disciplines:b.disciplines,cards:b.flashcards,contests:b.contests,feedback:feedbackForm},data:Object.fromEntries(b.disciplines.map(d=>[d.id,b.questions.filter(q=>q.disciplineId===d.id)]))};const js=files['core.js'].replace(/^export /gm,'')+'\n'+files['conta.js'].replace(/^export /gm,'')+'\n'+files['editor.js'].replace(/^export /gm,'')+'\n'+files['comunidade.js'].replace(/^import .*?;\n/gm,'').replace(/^export /gm,'')+'\n'+files['app.js'].replace(/^import .*?;\n/gm,'');const serialize=o=>JSON.stringify(o).replace(/</g,'\\u003c');let html=files['index.html'].replace(/<link rel="stylesheet" href="styles\.css[^"]*">/,()=>`<style>${files['styles.css']}</style>`).replace(/<script type="module" src="app\.js[^"]*"><\/script>/,()=>`<script>window.__SEED__=${serialize(seed)};window.__RESOURCES__=${serialize(files)};</script><script type="module">${js.replace(/<\/script/gi,'<\\/script')}</script>`);download('Projeto-Questoes-Gerenciador-offline.html',html,'text/html');toast('Gerenciador offline preparado. Abra o arquivo baixado.')}
async function exportJSON(){const b=await bundle(),files={'manifest.json':JSON.stringify({version:1,disciplines:b.disciplines,flashcards:b.flashcards},null,2)};for(const d of b.disciplines)files[d.id+'.json']=JSON.stringify(b.questions.filter(q=>q.disciplineId===d.id),null,2);download('Questoes-JSON-por-disciplina.zip',zipFiles(files));toast('JSON por disciplina exportado.')}
let pendingConfirm=null;
function confirmModal(titleText,body,run,label='Confirmar'){pendingConfirm=run;modal(titleText,`<p>${body}</p>`,button('Cancelar','close-dialog')+button(label,'confirm-modal','check','primary'))}
async function action(el){const a=el.dataset.action;
if(FEATURES[a])return FEATURES[a](el);
if(ADMIN_FEATURES[a]){if(!isAdmin)return navigate('login');return ADMIN_FEATURES[a](el)}
if(ADMIN_ACTIONS.has(a)&&a!=='confirm-modal'&&!isAdmin){await navigate('login');return}

if(a==='logout'){isAdmin=false;pendingConfirm=null;pendingImport=null;if(dialog.open)dialog.close();await navigate('dashboard');return toast('Você saiu da administração.')}
if(a==='change-password')return passwordModal();
if(a==='navigate'){await navigate(el.dataset.route);if(el.dataset.anchor)document.getElementById(el.dataset.anchor)?.scrollIntoView({block:'center'});return}if(a==='retry')return render();if(a==='menu'){menuOpen=!menuOpen;root.querySelector('.app').classList.toggle('menu-open',menuOpen);return}if(a==='close-dialog'){dialog.close();pendingImport=null;return}if(a==='confirm-modal'){if(pendingConfirm){const run=pendingConfirm;await run();if(pendingConfirm===run){pendingConfirm=null;dialog.close()}await render()}return}if(a==='new-question'){editorDraft=blankQuestion();return navigate('editor')}if(a==='bank-prev'){page=Math.max(1,page-1);return render()}if(a==='bank-next'){page++;return render()}if(a==='preview-draft'){editorDraft=collectDraft();return previewQuestion(editorDraft)}if(a==='preview-question'){return previewQuestion(await findQuestion(el.dataset.id))}if(a==='edit-question'){const q=await findQuestion(el.dataset.id);editorDraft={...structuredClone(q),originalId:q.id,originalDisciplineId:q.disciplineId};return navigate('editor')}if(a==='delete-question'){const q=await findQuestion(el.dataset.id);return confirmModal('Excluir questão?',`A questão “${esc(noSpot(q.statement).slice(0,100))}” será removida do banco deste navegador.`,async()=>{const qs=(await questions(q.disciplineId)).filter(x=>x.id!==q.id),next=structuredClone(catalog),d=next.find(x=>x.id===q.disciplineId);d.count=qs.length;d.explanations=qs.filter(x=>x.explanation).length;await saveContent([['questions:'+d.id,qs],['catalog',next]]);cache.set(d.id,qs);catalog=next;toast('Questão excluída.')},'Excluir questão')}if(a==='remove-image'){editorDraft=collectDraft();editorDraft[el.dataset.field]='';return render()}if(a==='start-practice'){const id=el.dataset.id,s=document.querySelector('#study-subject-'+CSS.escape(id)).value,qs=(await questions(id)).filter(q=>!s||q.subject===s);if(!qs.length)throw Error('Este assunto ainda não tem questões.');return startSession({mode:'practice',label:title(id)+(s?', '+s:''),questions:shuffle(qs)})}if(a==='select-answer'){const q=active()?.questions.find(x=>x.id===el.dataset.id),i=Number(el.dataset.index);if(!q||!Number.isInteger(i)||i<0||i>=q.options.length)return;const st=active().answers[q.id]??{selected:null,confirmed:false,cuts:[]};if(st.confirmed||st.pending||st.cuts?.includes(i))return;active().answers[q.id]={...st,selected:i};updateQuestionCard(q.id);await persistSession();return}
if(a==='toggle-cut'){const q=active()?.questions.find(x=>x.id===el.dataset.id),i=Number(el.dataset.index);if(!q||!Number.isInteger(i)||i<0||i>=q.options.length)return;const st=active().answers[q.id]??{selected:null,confirmed:false,cuts:[]};if(st.confirmed||st.pending)return;const cuts=[...(st.cuts??[])];if(cuts.includes(i))cuts.splice(cuts.indexOf(i),1);else cuts.push(i);active().answers[q.id]={...st,cuts,selected:cuts.includes(st.selected)?null:st.selected};updateQuestionCard(q.id);await persistSession();return}
if(a==='confirm-answer'){const q=active()?.questions.find(x=>x.id===el.dataset.id),st=q&&active().answers[q.id];if(!q||st?.selected==null||st.confirmed||st.pending)return;if(freeLocked(q.id))return freeModal();const before=lastTime(q.id);st.pending=true;updateQuestionCard(q.id);try{await recordAnswer(q,st.selected);st.confirmed=true;if(before)st.before=before;if(guest()){useFree(q.id);refreshFree()}openTab.delete(q.id)}finally{st.pending=false;updateQuestionCard(q.id)}const card=document.getElementById('question-'+q.id);card?.classList.add('just');setTimeout(()=>card?.classList.remove('just'),900);await persistSession();return}
if(a==='session-prev-page'||a==='session-next-page'||a==='session-page'){const pages=Math.ceil(active().questions.length/10),next=a==='session-page'?Number(el.dataset.page):(active().page??1)+(a==='session-prev-page'?-1:1);active().page=Math.max(1,Math.min(pages,next));await persistSession();await render();window.scrollTo?.({top:0,behavior:'smooth'});return}
if(a==='finish-session')return finishSession();if(a==='end-session'){const simulation=session.mode==='simulation';return confirmModal('Encerrar esta rodada?',simulation?'As respostas marcadas serão corrigidas e adicionadas ao histórico.':'As respostas já confirmadas estão salvas no histórico.',async()=>finishSession(),'Finalizar rodada')}if(a==='clear-session'){session=null;studyPlayer=false;return render()}if(a==='flip-card'){flashFlipped=!flashFlipped;return render()}if(a==='card-prev'||a==='card-next'){flashIndex+=a==='card-prev'?-1:1;flashFlipped=false;return render()}if(a==='new-card')return cardModal();if(a==='edit-card')return cardModal(cards.find(c=>c.id===el.dataset.id));if(a==='delete-card'){return confirmModal('Excluir flashcard?','O cartão será removido deste navegador.',async()=>{const next=cards.filter(c=>c.id!==el.dataset.id);await saveContent([['cards',next]]);cards=next;flashFlipped=false;toast('Flashcard excluído.')},'Excluir flashcard')}if(a==='new-discipline')return disciplineModal();if(a==='edit-discipline')return disciplineModal(disc(el.dataset.id));if(a==='delete-discipline'){const d=disc(el.dataset.id);if(d.count||cards.some(c=>c.disciplineId===d.id))throw Error('A disciplina contém questões ou flashcards. Mova ou exclua esse conteúdo antes de remover a disciplina.');if(contests.some(c=>c.roles.some(x=>x.blocks.some(b=>b.disciplineId===d.id))))throw Error('A disciplina faz parte de um cargo. Retire-a em Concursos e cargos antes de excluir.');if(drafts.some(q=>q.disciplineId===d.id))throw Error('Há questões desta disciplina aguardando revisão.');if(catalog.length===1)throw Error('Mantenha pelo menos uma disciplina.');return confirmModal('Excluir disciplina?',`${esc(d.name)} e seus assuntos vazios serão removidos.`,async()=>{const next=catalog.filter(x=>x.id!==d.id);await saveContent([['catalog',next]]);catalog=next;if(bankDisc===d.id)bankDisc=catalog[0].id;toast('Disciplina excluída.')},'Excluir disciplina')}if(a==='new-subject')return subjectModal(el.dataset.id);if(a==='edit-subject')return subjectModal(el.dataset.id,el.dataset.subject);if(a==='delete-subject'){const id=el.dataset.id,subject=el.dataset.subject;if((await questions(id)).some(q=>q.subject===subject)||cards.some(c=>c.disciplineId===id&&c.subject===subject))throw Error('O assunto contém questões ou flashcards. Edite o conteúdo antes de excluir este assunto.');if(contests.some(c=>c.roles.some(x=>x.blocks.some(b=>b.disciplineId===id&&b.subjects.includes(subject)))))throw Error('O assunto faz parte de um cargo. Retire-o em Concursos e cargos antes de excluir.');return confirmModal('Excluir assunto?',`O assunto ${esc(subject)} será removido da disciplina.`,async()=>{const next=structuredClone(catalog);next.find(d=>d.id===id).subjects=next.find(d=>d.id===id).subjects.filter(s=>s!==subject);await saveContent([['catalog',next]]);catalog=next;toast('Assunto excluído.')},'Excluir assunto')}if(a==='commit-import')return commitImport();if(a==='export-backup'){download('Backup-Questoes-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(await bundle(),null,2));return toast('Backup completo exportado.')}if(a==='export-json')return exportJSON();if(a==='export-site'){const {files,revision}=await siteFiles();download('Projeto-Questoes-GitHub.zip',zipFiles(files));sync={...sync,base:revision};await put('sync',sync);return toast('Site completo exportado para publicação.')}if(a==='export-offline')return exportOffline();}
// One event boundary for the site and its accessible native dialogs.
document.addEventListener('click',async e=>{const el=e.target.closest('[data-action]');if(!el||el.disabled)return;e.preventDefault();el.disabled=true;try{await action(el)}catch(error){toast(error.message||'Não foi possível concluir. Tente novamente.')}finally{el.disabled=false}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.id)return;e.preventDefault();const submit=f.querySelector('[type="submit"]');if(submit?.disabled)return;if(submit)submit.disabled=true;try{if(f.id==='login-form'){await submitLogin(f);return}else if(f.id==='password-form'){await submitPassword(f);return}if(!PUBLIC_FORMS.has(f.id))requireAdmin();if(FORMS[f.id]){await FORMS[f.id](f);if(submit&&f.isConnected)submit.disabled=false;return}if(f.id==='question-form'){const q=collectDraft();editorDraft=q;await saveQuestion(q);if(q.draftId){editorDraft=null;await navigate('review');toast('Questão aprovada.');return}bankDisc=q.disciplineId;bankSubject='';query='';bankType='';page=1;editorDraft=null;await navigate('bank');toast('Questão salva com sucesso.')}else if(f.id==='card-form'){const fd=new FormData(f),c={id:f.dataset.id,disciplineId:String(fd.get('disciplineId')),subject:String(fd.get('card-subject')).trim(),question:String(fd.get('card-question')).trim(),answer:String(fd.get('card-answer')).trim(),explanation:String(fd.get('card-explanation')).trim()};if(!disc(c.disciplineId)||!c.subject||!c.question||!c.answer)throw Error('Preencha disciplina, assunto, pergunta e resposta.');const next=cards.filter(x=>x.id!==c.id);next.push(c);const nc=structuredClone(catalog),d=nc.find(x=>x.id===c.disciplineId);if(!d.subjects.includes(c.subject))d.subjects.push(c.subject);await saveContent([['cards',next],['catalog',nc]]);cards=next;catalog=nc;dialog.close();await render();toast('Flashcard salvo.')}else if(f.id==='discipline-form'){const name=f.querySelector('#discipline-name').value.trim();if(!name)throw Error('Informe o nome da disciplina.');if(catalog.some(d=>d.id!==f.dataset.id&&d.name.toLowerCase()===name.toLowerCase()))throw Error('Já existe uma disciplina com esse nome.');const next=structuredClone(catalog);if(f.dataset.id)next.find(d=>d.id===f.dataset.id).name=name;else next.push({id:'disc-'+uid(),name,subjects:[],count:0,explanations:0});await saveContent([['catalog',next]]);catalog=next;dialog.close();await render();toast('Disciplina salva.')}else if(f.id==='subject-form'){const name=f.querySelector('#subject-name').value.trim(),id=f.dataset.id,old=f.dataset.old;if(!name)throw Error('Informe o nome do assunto.');const next=structuredClone(catalog),d=next.find(x=>x.id===id);if(d.subjects.some(s=>s!==old&&s.toLowerCase()===name.toLowerCase()))throw Error('Esse assunto já está cadastrado.');const qs=(await questions(id)).map(q=>old&&q.subject===old?{...q,subject:name}:q),cs=cards.map(c=>old&&c.disciplineId===id&&c.subject===old?{...c,subject:name}:c);if(old)d.subjects=d.subjects.map(s=>s===old?name:s);else d.subjects.push(name);const cts=structuredClone(contests),dfs=drafts.map(q=>old&&q.disciplineId===id&&q.subject===old?{...q,subject:name}:q);if(old)for(const c of cts)for(const x of c.roles)for(const b of x.blocks)if(b.disciplineId===id)b.subjects=b.subjects.map(s=>s===old?name:s);await saveContent([['catalog',next],['questions:'+id,qs],['cards',cs],['contests',cts],['drafts',dfs]]);contests=cts;drafts=dfs;catalog=next;cache.set(id,qs);cards=cs;dialog.close();await render();toast('Assunto salvo.')}else if(f.id==='import-form')await stageImport(f)}catch(error){if(f.id==='login-form')document.querySelector('#login-error').textContent=error.message;if(f.id==='feedback-form'&&f.isConnected){document.querySelector('#feedback-error').innerHTML=`<div class="formerror">${esc(error.message)}</div>`;return}if(f.id==='question-form')document.querySelector('#form-error').innerHTML=`<div class="formerror">${esc(error.message)}</div>`;toast(error.message||'Não foi possível salvar.')}finally{if(submit)submit.disabled=false}});
let searchTimer;document.addEventListener('input',e=>{if(e.target.id==='bank-search'){query=e.target.value;page=1;const position=e.target.selectionStart;clearTimeout(searchTimer);searchTimer=setTimeout(async()=>{await render();const input=document.querySelector('#bank-search');if(input){input.focus();input.setSelectionRange(position,position)}},180)}if(e.target.id==='statement')previewDraft()});
document.addEventListener('change',async e=>{const el=e.target;try{if(el.id==='bank-discipline'){bankDisc=el.value;bankSubject='';page=1;await render()}else if(el.id==='bank-subject'){bankSubject=el.value;page=1;await render()}else if(el.id==='bank-type'){bankType=el.value;page=1;await render()}else if(el.name==='type'&&el.closest('#question-form')){const previous=editorDraft;editorDraft=collectDraft();editorDraft.options=el.value==='ce'?['Certo','Errado']:Array.from({length:Number(el.value)},(_,i)=>previous.type==='ce'?'':document.querySelector(`[name="option-${i}"]`)?.value??previous.options[i]??'');editorDraft.answer=Math.min(editorDraft.answer,editorDraft.options.length-1);await render()}else if(el.id==='disciplineId'){const list=document.querySelector('#subject-list');list.innerHTML=(disc(el.value)?.subjects??[]).map(s=>`<option value="${esc(s)}">`).join('');document.querySelector('#subject').value=''}else if(el.dataset.image){const file=el.files[0];if(!file)return;if(file.size>3*1024*1024)throw Error('Escolha uma imagem de até 3 MB.');if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type))throw Error('Formato de imagem não suportado.');const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file)});editorDraft=collectDraft();editorDraft[el.dataset.image]=data;document.querySelector('#'+el.dataset.image+'-preview').innerHTML=safeImage(data,'filethumb')+button('Remover imagem','remove-image','','small','data-field="'+el.dataset.image+'"')}else if(el.id==='flash-discipline'){flashDisc=el.value;flashIndex=0;flashFlipped=false;await render()}else if(el.id==='restore-file'){const file=el.files[0];if(!file)return;if(file.size>75*1024*1024)throw Error('O backup deve ter até 75 MB.');const b=validateBundle(JSON.parse(await file.text()));confirmModal('Restaurar backup?',`O backup contém <strong>${nf(b.questions.length)} questões, ${b.flashcards.length} flashcards e ${b.disciplines.length} disciplinas</strong>. O conteúdo e o histórico atuais deste navegador serão substituídos. Exporte um backup antes se quiser guardá-los.`,async()=>restore(b),'Restaurar backup')}}catch(error){toast(error.message||'Não foi possível ler o arquivo.')}});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1)||'dashboard';if(next!==route)navigate(next)});
window.addEventListener('online',()=>toast('Conexão restabelecida.'));
// Optional browser agent tools use exactly the same flows as the UI.
function registerTools(){const context=document.modelContext;if(!context?.registerTool)return;const life=new AbortController();window.addEventListener('pagehide',()=>life.abort(),{once:true});for(const tool of [{name:'list_question_disciplines',description:'List disciplines and question counts in the current local question bank.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:true},execute:async()=>catalog.map(d=>({id:d.id,name:d.name,count:d.count,subjects:d.subjects}))},{name:'start_question_creation',description:'Open the new-question editor in the visible page. Does not save a question.',inputSchema:{type:'object',properties:{disciplineId:{type:'string'}},additionalProperties:false},annotations:{readOnlyHint:false},execute:async input=>{if(input?.disciplineId&&!disc(input.disciplineId))throw Error('Unknown discipline');requireAdmin();editorDraft=blankQuestion();if(input?.disciplineId)editorDraft.disciplineId=input.disciplineId;await navigate('editor');return{status:'editor_open',disciplineId:editorDraft.disciplineId}}}])try{Promise.resolve(context.registerTool(tool,{signal:life.signal})).catch(()=>{})}catch{}}
async function init(){try{const source=window.__SEED__?'':visitSource();if(!window.__SEED__&&new URLSearchParams(location.search).has('de'))window.history.replaceState(null,'',location.pathname+location.hash);await openDB();if(window.__SEED__)manifest=window.__SEED__.manifest;else{const r=await fetch('data/manifest.json');if(!r.ok)throw Error('Não foi possível abrir o banco de questões.');manifest=await r.json()}await loadFeatures();let justIn=false,loginError='';if(!window.__SEED__){try{justIn=await finishLogin()}catch(e){loginError=e.message}account=accountUser()}catalog=await get('catalog')??structuredClone(manifest.disciplines);cards=await get('cards')??structuredClone(manifest.cards);history=await get('history')??[];let arrived=null;if(!window.__SEED__)arrived=await receiveMove().catch(()=>null);await loadAdminConfig();await loadSession().catch(()=>{});studyPlayer=session?.mode==='practice'&&location.hash==='#study';if(!catalog.some(d=>d.id===bankDisc))bankDisc=catalog[0]?.id??'';route=routes[location.hash.slice(1)]?location.hash.slice(1):'dashboard';if(!window.__SEED__&&await oldAddress(route,source))return;await render();registerTools();if(loginError)toast(loginError);if(!window.__SEED__){countVisits(source);openAccount(justIn);if(arrived)arrivedModal(arrived);}if('serviceWorker'in navigator&&!window.__SEED__&&location.protocol==='https:'){navigator.serviceWorker.register('./sw.js').then(async()=>{await navigator.serviceWorker.ready;offlineReady=true}).catch(()=>{})}}catch(e){root.innerHTML=`<div class="errorpage"><h1>Não foi possível abrir o Projeto Questões</h1><p>${esc(e.message)}</p><p>Verifique a conexão e se o navegador permite armazenamento local.</p><button class="btn primary" onclick="location.reload()">Tentar novamente</button></div>`}}
// This is a local interface gate, not server authorization. See README.md.
const ADMIN_ACTIONS=new Set(['new-question','preview-draft','edit-question','delete-question','remove-image','new-card','edit-card','delete-card','new-discipline','edit-discipline','delete-discipline','new-subject','edit-subject','delete-subject','commit-import','export-backup','export-json','export-site','export-offline','change-password','confirm-modal']);
function requireAdmin(){if(!isAdmin)throw Error('Entre com usuário e senha para gerenciar o conteúdo.')}
function validAdminConfig(c){return !!c&&c.version===1&&typeof c.username==='string'&&c.username.length>0&&/^[a-f0-9]{32}$/.test(c.salt)&&/^[a-f0-9]{64}$/.test(c.hash)&&Number.isInteger(c.iterations)&&c.iterations>=100000&&c.iterations<=1000000}
async function loadAdminConfig(){let c=await get('adminConfig');if(!c){if(window.__SEED__?.auth)c=window.__SEED__.auth;else{const r=await fetch('admin-config.json');if(!r.ok)throw Error('Configuração de acesso indisponível.');c=await r.json()}}if(!validAdminConfig(c))throw Error('Configuração de acesso inválida.');adminConfig=c}
async function passwordHash(password,salt,iterations){if(!crypto.subtle)throw Error('Abra o site por HTTPS ou use o arquivo offline em um navegador atualizado.');const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt.match(/../g),x=>parseInt(x,16)),iterations,hash:'SHA-256'},key,256);return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function checkLogin(username,password){if(!validAdminConfig(adminConfig))return false;const digest=await passwordHash(password,adminConfig.salt,adminConfig.iterations);let diff=0;for(let i=0;i<64;i++)diff|=digest.charCodeAt(i)^adminConfig.hash.charCodeAt(i);return username.trim()===adminConfig.username&&diff===0}
function loginView(){return `<section class="login-panel panel"><div class="login-mark">${icon('lock')}</div><span class="eyebrow">ÁREA ADMINISTRATIVA</span><h1>Área do administrador</h1><p>Entre para cadastrar questões, montar concursos e publicar.</p><form id="login-form"><div class="field"><label for="login-user">Usuário</label><input id="login-user" name="username" autocomplete="username" required placeholder="Seu usuário"></div><div class="field"><label for="login-password">Senha</label><input id="login-password" name="password" type="password" autocomplete="current-password" required placeholder="Sua senha"></div><div id="login-error" role="alert" class="login-error"></div><button class="btn primary" type="submit">${icon('lock')}Entrar</button></form><small>A sessão termina ao recarregar a página ou sair.</small>${button('Voltar aos estudos','navigate','back','','data-route="dashboard"')}</section>`}
async function submitLogin(form){const fd=new FormData(form),username=String(fd.get('username')??''),password=String(fd.get('password')??'');if(!username||!password)throw Error('Preencha usuário e senha.');if(!await checkLogin(username,password))throw Error('Usuário ou senha incorretos.');isAdmin=true;await navigate(ADMIN_ROUTES.has(adminNext)?adminNext:'contests');toast('Área do administrador aberta.')}
function passwordModal(){requireAdmin();modal('Alterar acesso do administrador',`<form id="password-form">${field('Usuário','new-username',adminConfig.username,'Usuário de acesso')}${field('Senha atual','current-password','','Senha atual','input','type="password" autocomplete="current-password"')}${field('Nova senha','new-password','','Pelo menos 8 caracteres','input','type="password" autocomplete="new-password" minlength="8"')}${field('Repita a nova senha','repeat-password','','Confirme a nova senha','input','type="password" autocomplete="new-password" minlength="8"')}<p class="muted">A alteração vale neste navegador. Para usá-la no site, publique depois de salvar.</p><button class="btn primary" type="submit">Salvar acesso</button></form>`)}
async function submitPassword(form){requireAdmin();const fd=new FormData(form),username=String(fd.get('new-username')??'').trim(),current=String(fd.get('current-password')??''),password=String(fd.get('new-password')??''),repeat=String(fd.get('repeat-password')??'');if(!username||username.length>80)throw Error('Informe um usuário com até 80 caracteres.');if(!await checkLogin(adminConfig.username,current))throw Error('A senha atual está incorreta.');if(password.length<8)throw Error('Use uma senha com pelo menos 8 caracteres.');if(password!==repeat)throw Error('A confirmação da senha não confere.');const salt=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''),iterations=210000,hash=await passwordHash(password,salt,iterations),next={version:1,username,salt,iterations,hash};await saveContent([['adminConfig',next]]);adminConfig=next;dialog.close();toast('Acesso atualizado. Publique o site para aplicar a alteração.')}

// ====================================================================
// Concursos, simulados com tempo, cadastro com IA e publicação
// ====================================================================
let contests=[],target=null,drafts=[],sync={base:'',dirty:false},ai=null,github={repo:'',branch:'main'},githubToken='',timerId=null,timerLast=0,pickedContest='';

const plural=(n,one,many)=>nf(n)+' '+(n===1?one:many);
const duration=m=>[Math.floor(m/60)&&Math.floor(m/60)+' h',m%60&&m%60+' min'].filter(Boolean).join(' ');
const visibleContests=()=>contests.filter(c=>(c.visible||isAdmin)&&c.roles.length);
function currentTarget(){const c=visibleContests().find(x=>x.id===target?.contestId),r=c?.roles.find(x=>x.id===target.roleId);return r?{contest:c,role:r}:null}
const formatDate=d=>d?d.split('-').reverse().join('/'):'';
function countdown(date){const n=daysUntil(date);return n===null?'':n>1?'Faltam '+n+' dias':n===1?'A prova é amanhã':n===0?'A prova é hoje':'Prova realizada em '+formatDate(date)}

// Grava conteúdo e marca que há algo a publicar.
async function saveContent(entries){const next={...sync,dirty:true};await writeMany([...entries,['sync',next]]);sync=next}

// ---------- Rodada: salvar, retomar e cronometrar ----------
const answeredCount=s=>Object.values(s.answers).filter(a=>a.selected!=null&&(s.mode==='simulation'||a.confirmed)).length;
const playerVisible=()=>!!session&&!session.finished&&((session.mode==='practice'&&route==='study')||(session.mode==='simulation'&&route==='simulation'));
async function persistSession(){
  stamp('session');
  if(!session||session.finished)return put('session',null);
  const answers=Object.fromEntries(Object.entries(session.answers).map(([id,a])=>[id,{selected:a.selected,confirmed:!!a.confirmed,cuts:a.cuts??[]}]));
  return writeMany([['elapsed',session.elapsed??0],['session',{mode:session.mode,label:session.label,refs:session.questions.map(q=>[q.disciplineId,q.id]),answers,page:session.page??1,limit:session.limit??0,weights:session.weights,minPercent:session.minPercent}]]);
}
async function loadSession(){
  const saved=await get('session');if(!saved?.refs?.length)return;
  const ids=[...new Set(saved.refs.map(r=>r[0]))].filter(id=>disc(id)),byId=new Map();
  for(const id of ids)for(const q of await questions(id))byId.set(q.id,q);
  const qs=saved.refs.map(r=>byId.get(r[1])).filter(Boolean);
  if(qs.length)session={mode:saved.mode,label:saved.label,questions:qs,answers:saved.answers??{},page:saved.page,elapsed:await get('elapsed')??0,limit:saved.limit,weights:saved.weights,minPercent:saved.minPercent,finished:false};
}
async function startSession(next){
  if(next.mode==='simulation'&&guest())return loginModal('Simulado é para quem tem conta','Entre com o Google para começar. É grátis.');
  const begin=async()=>{session={index:0,answers:{},finished:false,page:1,elapsed:0,limit:0,...next};await persistSession();await navigate(next.mode==='simulation'?'simulation':'study',true)};
  if(session&&!session.finished&&answeredCount(session)>0)return confirmModal('Começar outra rodada?',`Você tem uma rodada em andamento: <strong>${esc(session.label)}</strong>, com ${plural(answeredCount(session),'questão respondida','questões respondidas')}. Se começar outra, ela será descartada.`,begin,'Começar outra');
  return begin();
}
function clockText(){return session.limit?formatClock(session.limit-session.elapsed):formatClock(session.elapsed??0)}
function syncTimer(){
  const run=playerVisible()&&session.mode==='simulation';
  if(!run){clearInterval(timerId);timerId=null;return}
  if(timerId)return;
  timerLast=Date.now();
  timerId=setInterval(async()=>{
    if(!playerVisible())return syncTimer();
    const now=Date.now(),gap=(now-timerLast)/1000;timerLast=now;
    // Um intervalo longo significa que o aparelho dormiu: conta como pausa.
    if(gap<120)session.elapsed=(session.elapsed??0)+gap;
    const el=document.querySelector('#clock');
    if(el){el.textContent=clockText();el.parentElement.classList.toggle('low',!!session.limit&&session.limit-session.elapsed<300)}
    if(session.limit&&session.elapsed>=session.limit){clearInterval(timerId);timerId=null;session.elapsed=session.limit;try{if(dialog.open)dialog.close();pendingConfirm=null;await finishSession();window.scrollTo?.(0,0);toast('O tempo acabou. Seu simulado foi corrigido.')}catch(e){toast(e.message)}return}
    put('elapsed',session.elapsed).catch(()=>{});
  },1000);
}
window.addEventListener('pagehide',()=>{if(session&&!session.finished)persistSession().catch(()=>{})});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session&&!session.finished)persistSession().catch(()=>{})});

// ---------- Início ----------
function resumeCard(){
  if(!session||session.finished)return '';
  const n=answeredCount(session);
  return `<section class="panel resume"><div class="discipline-icon">${icon('clock')}</div><div class="details"><small>Continue de onde parou</small><h2>${esc(session.label)}</h2><p>${nf(n)} de ${nf(session.questions.length)} respondidas${session.limit?' · restam '+formatClock(session.limit-session.elapsed):''}</p></div>${button('Continuar','resume-session','chevron','primary')}</section>`;
}
const contestLogo=(c,cls='')=>/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(c.image??'')?`<img class="contest-logo ${cls}" src="${c.image}" alt="">`:'';
const examSize=r=>r.blocks.reduce((n,b)=>n+b.count,0);
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function roleButton(c,r){return `<button class="role-option ${target?.roleId===r.id?'active':''}" data-action="choose-role" data-contest="${esc(c.id)}" data-role="${esc(r.id)}" data-name="${esc(plain(r.name))}"><span>${esc(r.name)}<small>${plural(examSize(r),'questão na prova','questões na prova')}</small></span>${icon('chevron')}</button>`}
function contestPicker(item=roleButton){
  return visibleContests().map(c=>{
    const levels=[...new Set(c.roles.map(r=>r.level))],many=c.roles.length>8;
    return `<section class="panel contest-card"><div class="contest-top">${contestLogo(c)}<div class="details"><h2>${esc(c.name)}</h2><p>${[c.board&&'Banca '+esc(c.board),c.examDate&&'Prova em '+formatDate(c.examDate)].filter(Boolean).join(' · ')||'Data da prova não informada'}</p>${c.examDate?`<strong class="countdown">${countdown(c.examDate)}</strong>`:''}</div>${c.visible?'':'<span class="badge orange">Oculto</span>'}</div>${many?`<div class="search role-search">${icon('search')}<input type="search" data-role-search aria-label="Buscar cargo em ${esc(c.name)}" placeholder="Digite o seu cargo…"></div>`:''}${levels.map(l=>{const list=c.roles.filter(r=>r.level===l);return `<div class="role-group"><h3>${l?'Nível '+esc(l.toLowerCase()):'Cargos'} <small>${list.length}</small></h3><div class="role-list">${list.map(r=>item(c,r)).join('')}</div></div>`}).join('')}<p class="no-role" hidden>Nenhum cargo com esse nome.</p></section>`;
  }).join('');
}
document.addEventListener('input',e=>{
  if(!e.target.matches?.('[data-role-search]'))return;
  const card=e.target.closest('.contest-card'),words=plain(e.target.value).split(/\s+/).filter(Boolean);let shown=0;
  for(const g of card.querySelectorAll('.role-group')){let n=0;for(const b of g.querySelectorAll('.role-option')){b.hidden=!words.every(w=>b.dataset.name.includes(w));if(!b.hidden)n++}g.hidden=!n;shown+=n}
  card.querySelector('.no-role').hidden=shown>0;
});
const GOALS=[10,20,30,50];
let goal=20;
const aiLine=()=>total()?`<p class="ai-line">Parte das questões foi gerada por inteligência artificial e pode conter erros. <button class="sidelink" data-action="send-feedback">Avisar um erro</button> · <a href="privacidade.html">Política de privacidade</a></p>`:'';
const contestShort=c=>c.name.replace(/\s*[-–]\s*Edital.*$/i,'');
const homeRoles=()=>visibleContests().flatMap(c=>c.roles.map(r=>({c,r,find:plain(r.name)})));
function welcomeView(){
  const list=visibleContests(),one=list.length===1?list[0]:null,count=homeRoles().length;
  return `<section class="panel welcome">${one?contestLogo(one):''}${one?.examDate?`<span class="pill">${countdown(one.examDate)}${daysUntil(one.examDate)>1?' para a prova':''}</span>`:''}<h1>${one?`Estude para a ${esc(contestShort(one))} com questões do seu cargo`:'Estude para o seu concurso com questões do seu cargo'}</h1><p>Escolha o cargo e veja só o que cai na sua prova.</p><div class="search">${icon('search')}<input id="home-search" type="search" autocomplete="off" aria-label="Qual é o seu cargo?" aria-controls="home-results" placeholder="Qual é o seu cargo?"></div><div id="home-results" class="role-list" aria-live="polite"></div><button class="sidelink" data-action="all-roles" aria-expanded="false">Ver ${count===1?'o cargo':'todos os '+nf(count)+' cargos'}</button></section><div id="home-all" hidden>${contestPicker()}</div><div class="trust"><div class="panel"><strong>${nf(total())}</strong><span>questões</span></div><div class="panel"><strong>${nf(count)}</strong><span>${count===1?'cargo':'cargos'}</span></div><div class="panel"><strong>Grátis</strong><span>para Patis</span></div></div><div class="steps">${[['Escolha o cargo','A plataforma separa as matérias da sua prova.'],['Responda e confira','Veja na hora se acertou.'],['Treine o que erra','Seus erros ficam no caderno para refazer.']].map(([h,p],i)=>`<div class="panel"><b>${i+1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;
}
// Respostas de cada dia, para a meta, a semana e os dias seguidos.
function studyDays(){
  const days=new Map();for(const h of history){const n=dayNumber(dayKey(h.date));days.set(n,(days.get(n)??0)+1)}
  const today=dayNumber(dayKey(new Date()));let streak=0;for(let n=days.has(today)?today:today-1;days.has(n);n--)streak++;
  return {days,today,streak,done:days.get(today)??0};
}
function goalCard(){
  const {days,today,streak,done}=studyDays(),left=Math.max(0,goal-done),arc=2*Math.PI*52,part=Math.min(1,done/goal),monday=today-(today+3)%7;
  const week=['seg','ter','qua','qui','sex','sáb','dom'].map((name,i)=>{const n=monday+i,c=days.get(n)??0,met=c>=goal,say=n>today?'ainda não chegou':met?'meta cumprida, '+plural(c,'questão','questões'):c?plural(c,'questão','questões'):n===today?'nenhuma questão ainda':'sem estudo';return `<div class="${met?'ok':c?'some':''} ${n===today?'now':''}" role="img" aria-label="${n===today?'hoje':name}: ${say}" title="${say}">${n===today?'hoje':name}<b>${met?icon('check'):c||(n>today?'':'–')}</b></div>`}).join('');
  return `<section class="panel home-card"><div class="card-title"><h2>Meta de hoje</h2><button class="sidelink" data-action="change-goal">Mudar meta</button></div><div class="goal"><div class="ring" role="img" aria-label="${nf(done)} de ${nf(goal)} questões hoje"><svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52"/>${part?`<circle class="ring-on" cx="60" cy="60" r="52" stroke-dasharray="${(arc*part).toFixed(1)} ${arc.toFixed(1)}"/>`:''}</svg><b>${nf(done)}<small>de ${nf(goal)}</small></b></div><div><p>${left?`<strong>${left===1?'Falta 1 questão':'Faltam '+nf(left)+' questões'}</strong> para fechar o dia.`:'<strong>Meta de hoje cumprida!</strong>'}</p>${streak?`<span class="streak">${icon('check')}${plural(streak,'dia seguido','dias seguidos')} estudando</span>`:'<span class="streak none">Responda hoje para começar uma sequência.</span>'}</div></div><div class="week">${week}</div>${button(left?done?'Continuar estudando':'Começar a estudar':'Estudar mais','navigate','book','primary','data-route="study"')}</section>`;
}
function tipCard(t){
  const blocks=t.role.blocks.map((b,i)=>({b,i,weight:b.weight||1})),inRole=h=>t.role.blocks.some(b=>b.disciplineId===h.disciplineId&&(!b.subjects.length||b.subjects.includes(h.subject))),rows=history.filter(inRole);
  const weak=[...new Set(rows.map(h=>h.disciplineId))].flatMap(id=>tally(rows.filter(h=>h.disciplineId===id),h=>h.subject).map(x=>({...x,disc:id}))).filter(x=>x.total>=FEW&&x.wrong&&x.rate<80&&canPractice(x.disc,x.key)).sort(worst)[0];
  if(weak)return `<section class="panel home-card tip"><span class="eyebrow">SUGESTÃO DE HOJE</span><h2>${esc(weak.key)}</h2><p>É o conteúdo da sua prova em que você mais erra.</p><div class="tip-foot"><div class="bar"><span style="width:${weak.rate}%"></span></div><small>${esc(shortTitle(weak.disc))} · você acertou ${nf(weak.right)} de ${nf(weak.total)}</small>${button('Treinar este conteúdo','practice-subject','target','primary',`data-disc="${esc(weak.disc)}" data-subject="${esc(weak.key)}"`)}</div></section>`;
  // Sem ponto fraco conhecido: a matéria que mais pesa e que foi menos treinada.
  const top=Math.max(...blocks.map(x=>x.weight)),next=blocks.filter(x=>disc(x.b.disciplineId)?.count).map(x=>({...x,seen:rows.filter(h=>h.disciplineId===x.b.disciplineId).length})).sort((a,b)=>a.seen/a.weight-b.seen/b.weight||b.weight-a.weight)[0];
  if(!next)return '';
  return `<section class="panel home-card tip"><span class="eyebrow">SUGESTÃO DE HOJE</span><h2>${esc(shortTitle(next.b.disciplineId))}</h2><p>${next.weight===top&&!blocks.every(x=>x.weight===top)?'É a matéria que mais vale na sua prova.':'É a matéria da sua prova que você menos treinou.'}</p><div class="tip-foot"><small>${plural(next.b.count,'questão','questões')} na prova${next.b.weight?' · peso '+next.b.weight:''} · ${next.seen?plural(next.seen,'resposta sua','respostas suas'):'você ainda não começou'}</small>${button('Praticar esta matéria','contest-practice','target','primary','data-index="'+next.i+'"')}</div></section>`;
}
function homeView(){
  const t=currentTarget();
  if(!t&&visibleContests().length)return resumeCard()+welcomeView()+aiLine();
  if(!t)return resumeCard()+`<section class="panel hero"><div><h1>O que você quer estudar hoje?</h1><p>${total()?plural(total(),'questão','questões')+' para praticar no seu ritmo.':'As questões ainda estão sendo preparadas.'}</p></div><div class="actions">${button('Praticar questões','navigate','book','primary','data-route="study"')}</div></section>`+(total()?goalCard():'')+aiLine();
  const errors=wrongIds(history).size,right=history.filter(h=>h.correct).length,n=daysUntil(t.contest.examDate);
  const quick=(action,ic,h,p)=>`<button class="panel" ${action}><span class="discipline-icon">${icon(ic)}</span><span><strong>${h}</strong><small>${p}</small></span></button>`;
  return resumeCard()+`<button class="panel home-strip" data-action="navigate" data-route="contest" aria-label="Abrir meu concurso">${contestLogo(t.contest)}<span class="details"><strong>${esc(t.role.name)}</strong><small>${esc(contestShort(t.contest))}${n>1?' · prova em '+formatDate(t.contest.examDate):''}</small></span>${n===null?'':n>1?`<span class="home-days"><strong>${nf(n)}</strong><small>dias para a prova</small></span>`:`<span class="home-days text">${countdown(t.contest.examDate)}</span>`}</button><div class="home-grid">${goalCard()}${tipCard(t)}</div><div class="quick">${quick('data-action="navigate" data-route="simulation"','clock','Simulado',examSummary(t.role))}${quick('data-action="navigate" data-route="mistakes"','edit','Caderno de erros',errors?nf(errors)+' para superar':'Nenhum erro pendente')}${quick('data-action="navigate" data-route="performance"','chart','Desempenho',history.length?Math.round(right/history.length*100)+'% de acertos':'Aparece quando você responder')}</div>`+aiLine();
}
document.addEventListener('input',e=>{
  if(e.target.id!=='home-search')return;
  const words=plain(e.target.value).split(/\s+/).filter(Boolean),box=document.querySelector('#home-results'),many=visibleContests().length>1;
  const found=words.length?homeRoles().filter(x=>words.every(w=>x.find.includes(w))):[];
  box.innerHTML=!words.length?'':found.length?found.slice(0,6).map(({c,r})=>roleButton(c,r).replace('</small></span>',(many?' · '+esc(contestShort(c)):'')+'</small></span>')).join('')+(found.length>6?`<p class="more-roles">Mais ${nf(found.length-6)}. Continue digitando para achar o seu.</p>`:''):'<p class="more-roles">Nenhum cargo com esse nome. Tente outra palavra ou veja a lista completa.</p>';
});

// ---------- Meu concurso ----------
const blockPool=async(block,format)=>disc(block.disciplineId)?(await questions(block.disciplineId)).filter(q=>matchesBlock(q,block,format)):[];
async function contestView(){
  const t=currentTarget();
  if(!t||pickedContest==='choose')return header('Escolha seu concurso','Selecione o cargo para ver só as questões da sua prova.')+(visibleContests().length?contestPicker():`<section class="panel">${empty('Nenhum concurso disponível ainda','Enquanto isso, pratique por disciplina em Questões.')}</section>`);
  const done=new Map();for(const h of history)if(h.questionId)done.set(h.questionId,h.correct);
  const rows=await Promise.all(t.role.blocks.map(async b=>{const pool=await blockPool(b,t.contest.format),seen=pool.filter(q=>done.has(q.id));return {b,pool,seen:seen.length,right:seen.filter(q=>done.get(q.id)).length}}));
  const need=rows.reduce((n,r)=>n+r.b.count,0),have=rows.reduce((n,r)=>n+Math.min(r.b.count,r.pool.length),0);
  return `<section class="panel hero">${contestLogo(t.contest)}<div class="details"><span class="eyebrow">${esc(t.contest.name)}</span><h1>${esc(t.role.name)}</h1><p>${[t.contest.board&&'Banca '+esc(t.contest.board),t.contest.examDate&&countdown(t.contest.examDate)].filter(Boolean).join(' · ')}</p></div><div class="actions">${button('Fazer simulado da prova','contest-sim','clock','primary',have?'':'disabled')}${button('Trocar','change-contest','edit')}</div></section>
  <div class="hint">${icon('info')}<p>${!have?`A prova tem <strong>${need} questões</strong>. As questões deste cargo serão publicadas em breve.`:have<need?`A prova tem <strong>${need} questões</strong>. Hoje há ${have} disponíveis para o simulado deste cargo.`:`O simulado segue a prova: <strong>${need} questões</strong>${t.role.minutes?', com '+duration(t.role.minutes)+' de duração':''}.`}</p></div>
  <section class="panel sectiongap"><div class="panelhead"><div><h2>O que cai na sua prova</h2><p>Pratique uma disciplina de cada vez</p></div></div>${rows.map(({b,pool,seen,right},i)=>`<div class="activityrow subject-row"><div class="details"><h3>${esc(title(b.disciplineId))}</h3><small>${plural(b.count,'questão na prova','questões na prova')}${b.weight?' · peso '+b.weight:''} · ${plural(pool.length,'disponível','disponíveis')}</small><details class="topics"><summary>Ver assuntos</summary><ul>${(b.subjects.length?b.subjects:disc(b.disciplineId)?.subjects??[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details></div><div class="row-progress"><small>${seen?`${seen} de ${pool.length} feitas · ${Math.round(right/seen*100)}% de acerto`:pool.length?'Ainda não iniciada':'Em breve'}</small><div class="bar"><span style="width:${pool.length?seen/pool.length*100:0}%"></span></div></div>${button('Praticar','contest-practice','','small',`data-index="${i}" ${pool.length?'':'disabled'}`)}</div>`).join('')}</section>`;
}
async function startContestSimulation(t=currentTarget()){
  if(!t)return navigate('contest');
  const parts=await Promise.all(t.role.blocks.map(async b=>({count:b.count,questions:await blockPool(b,t.contest.format)})));
  const qs=drawQuestions(parts);if(!qs.length)throw Error('Este cargo ainda não tem questões disponíveis.');
  return startSession({mode:'simulation',label:'Simulado: '+t.role.name+', '+t.contest.name,questions:qs,limit:(t.role.minutes||0)*60,...(t.role.blocks.some(b=>b.weight)?{weights:Object.fromEntries(t.role.blocks.map(b=>[b.disciplineId,b.weight||1])),minPercent:t.contest.minPercent||0}:{})});
}

// ---------- Limite de quem não entrou na conta ----------
// Conta questões diferentes por dia, neste navegador. Refazer uma questão do dia não gasta outra.
const FREE_DAY=10,FREE_KEY='pq-limite';
const guest=()=>!account&&!isAdmin&&!window.__SEED__;
function freeUsed(){try{const x=JSON.parse(localStorage.getItem(FREE_KEY));return x?.day===dayKey(new Date())&&Array.isArray(x.ids)?x.ids:[]}catch{return []}}
const freeLeft=()=>Math.max(0,FREE_DAY-freeUsed().length);
const freeLocked=id=>guest()&&!freeLeft()&&!freeUsed().includes(id);
function useFree(id){const ids=freeUsed();if(!ids.includes(id))localStorage.setItem(FREE_KEY,JSON.stringify({day:dayKey(new Date()),ids:[...ids,id]}))}
const freeText=()=>{const n=freeLeft();return n?`${n===1?'Resta 1 questão':`Restam ${n} questões`} hoje`:'Limite de hoje atingido'};
const freeTag=()=>guest()?`<span class="free-left ${freeLeft()?'':'none'}" data-free>${freeText()}</span>`:'';
const freeModal=()=>loginModal(`Você fez as ${FREE_DAY} questões de hoje`,'Entre com o Google para continuar agora. É grátis e o que você já respondeu vai junto.');
const freeWall=()=>`<div class="free-wall">${icon('lock')}<div><strong>Você fez as ${FREE_DAY} questões de hoje</strong><p>Entre para continuar sem limite. É grátis.</p></div>${button('Entrar grátis','login-free','user','primary')}</div>`;
// Tela no lugar do simulado e do caderno de erros para quem não entrou.
const lockedPage=(name,heading,text)=>header(name,'Disponível para quem tem conta.')+`<section class="panel locked-page"><div class="account-mark">${PQ}</div><h2>${heading}</h2><p>${text}</p>${button('Entrar grátis com o Google','login-page','user','primary')}${button('Responder questões','navigate','','ghost','data-route="study"')}</section>`;
// Sem conta, a ordem do dia é a mesma para todos. Assim mais gente responde as mesmas questões e a porcentagem aparece.
function dailyOrder(list){
  const day=dayKey(new Date()),rank=q=>{let h=2166136261;for(const x of day+q.id)h=Math.imul(h^x.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0};
  // Sem cargo escolhido, as matérias comuns vêm antes das específicas de cada cargo.
  const late=q=>!roleOn()&&q.disciplineId.startsWith('esp-')?1:0;
  return list.map(q=>[late(q),rank(q),q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
}
const mix=list=>guest()?dailyOrder(list):shuffle(list);
// Como a pessoa foi na última vez que respondeu esta questão.
function lastTime(id){for(let i=history.length-1;i>=0;i--)if(history[i].questionId===id)return {ok:history[i].correct,date:history[i].date};return null}
function beforeTag(b){
  if(!b)return '';const d=new Date(b.date),when=dayKey(d)===dayKey(new Date())?'hoje':'em '+d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',...(d.getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})});
  return `<div class="before ${b.ok?'ok':'no'}">${icon(b.ok?'check':'close')}<span>Você <strong>${b.ok?'acertou':'errou'}</strong> esta questão ${when}</span></div>`;
}

// ---------- Questões com filtros ----------
const NO_FILTERS={text:'',disc:[],subject:[],status:[],origin:[],exam:[],year:[],board:[],type:[],explained:false,role:true,order:'random'};
let filters={...NO_FILTERS},explore=null,exploreKey='',studyPlayer=false,filtersOpen=false,studyTimer;
const STATUS={new:'Não respondidas',right:'Que acertei',wrong:'Que errei',noted:'Com anotação'},ORIGIN={prova:'Questões de prova',ia:'Geradas por IA'};
// A mesma prova pode ter o nome escrito de formas diferentes: vale o nome antes do edital.
const examName=q=>(q.exam??'').replace(/\s*[–(-].*$/,'').replace(/\/[A-Z]{2}$/,'').trim();
const boardName=q=>(q.board??'').split('/')[0].trim();
const searchCache=new WeakMap();
const searchText=q=>{let t=searchCache.get(q);if(t==null){t=plain([q.support,noSpot(q.statement),...q.options].filter(Boolean).join(' ').replace(/\*\*/g,''));searchCache.set(q,t)}return t};
const active=()=>route==='study'&&!studyPlayer&&explore?explore:session;
const roleOn=()=>filters.role&&currentTarget();
async function studyPool(){
  const t=roleOn();if(!t)return allQuestions();
  const seen=new Set();return (await Promise.all(t.role.blocks.map(b=>blockPool(b,t.contest.format)))).flat().filter(q=>!seen.has(q.id)&&seen.add(q.id));
}
function filterTests(){
  const last=new Map();for(const h of history)if(h.questionId)last.set(h.questionId,h.correct);
  const words=plain(filters.text).split(/\s+/).filter(Boolean),any=(k,f)=>q=>!filters[k].length||filters[k].includes(f(q));
  const status={new:q=>!last.has(q.id),right:q=>last.get(q.id)===true,wrong:q=>last.get(q.id)===false,noted:q=>!!notes[q.id]?.text};
  return {status,tests:{text:q=>words.every(w=>searchText(q).includes(w)),disc:any('disc',q=>q.disciplineId),subject:any('subject',q=>q.disciplineId+'|'+q.subject),origin:any('origin',q=>q.origin==='ia'?'ia':'prova'),exam:any('exam',examName),year:any('year',q=>String(q.year??'')),board:any('board',boardName),type:any('type',q=>q.type),explained:q=>!filters.explained||!!q.explanation,status:q=>!filters.status.length||filters.status.some(s=>status[s](q))}};
}
const passes=(tests,q,skip='')=>Object.entries(tests).every(([k,f])=>k===skip||f(q));
function countBy(list,f){const m=new Map();for(const q of list){const k=f(q);if(k)m.set(k,(m.get(k)??0)+1)}return m}
function pick(key,label,options,hint=''){
  const chosen=filters[key],all=['subject','year','type'].includes(key)?'Todos':'Todas';
  return `<details class="pick" data-pick="${key}"><summary><span>${label}</span><strong>${chosen.length?chosen.length===1?esc(options.find(o=>o[0]===chosen[0])?.[1]??'1 escolhida'):nf(chosen.length)+(all==='Todos'?' escolhidos':' escolhidas'):all}</strong></summary><div class="pick-list">${hint?`<p class="muted">${hint}</p>`:options.map(([v,l,n,group])=>`${group?`<h4>${esc(group)}</h4>`:''}<label class="mini-check ${n?'':'none'}"><input type="checkbox" data-filter="${key}" value="${esc(v)}" ${chosen.includes(v)?'checked':''}><span>${esc(l)}</span><small>${nf(n)}</small></label>`).join('')}</div></details>`;
}
const activeFilters=()=>['disc','subject','status','origin','exam','year','board','type'].reduce((n,k)=>n+filters[k].length,0)+(filters.text?1:0)+(filters.explained?1:0);
async function studyView(){
  if(studyPlayer&&session?.mode==='practice')return playerView();
  if(!total())return header('Questões','Filtre e responda no seu ritmo.')+resumeCard()+`<section class="panel">${empty('Questões em breve','As questões ainda estão sendo preparadas.')}</section>`;
  const t=currentTarget(),pool=await studyPool(),{tests,status}=filterTests(),key=JSON.stringify([filters,filters.role?target:null]);
  const found=pool.filter(q=>passes(tests,q));
  // A lista só muda quando o filtro muda: responder não faz a questão sumir da tela.
  if(key!==exploreKey||!explore){explore={mode:'practice',questions:filters.order==='recent'?[...mix(found)].sort((a,b)=>(Number(b.year)||0)-(Number(a.year)||0)):mix(found),answers:{},page:1};exploreKey=key}
  const only=k=>pool.filter(q=>passes(tests,q,k)),opts=(k,f,label,sort)=>{const n=countBy(only(k),f),all=[...countBy(pool,f).keys()];return all.map(v=>[v,label(v),n.get(v)??0]).sort(sort??((a,b)=>a[1].localeCompare(b[1],'pt-BR')))};
  const discs=opts('disc',q=>q.disciplineId,title),shownDiscs=filters.disc.length?discs.filter(d=>filters.disc.includes(d[0])):discs,subs=countBy(only('subject'),q=>q.disciplineId+'|'+q.subject);
  const subjectOpts=shownDiscs.flatMap(([id,name])=>[...countBy(pool.filter(q=>q.disciplineId===id),q=>q.subject).keys()].sort((a,b)=>a.localeCompare(b,'pt-BR')).map((s,i)=>[id+'|'+s,s,subs.get(id+'|'+s)??0,i===0&&shownDiscs.length>1?name:'']));
  const st=only('status'),boards=opts('board',boardName,x=>x),types=opts('type',q=>q.type,typeLabel);
  const picks=pick('disc','Matéria',discs)+pick('subject','Conteúdo',subjectOpts,shownDiscs.length>5?'Escolha primeiro a matéria.':'')+pick('status','Minha situação',Object.entries(STATUS).map(([v,l])=>[v,l,st.filter(status[v]).length]))+pick('origin','Origem',opts('origin',q=>q.origin==='ia'?'ia':'prova',v=>ORIGIN[v]))+pick('exam','Prova',opts('exam',examName,x=>x))+pick('year','Ano',opts('year',q=>String(q.year??''),x=>x,(a,b)=>b[0].localeCompare(a[0])))+(boards.length>1?pick('board','Banca',boards):'')+(types.length>1?pick('type','Formato',types):'');
  const chip=(label,k,v='')=>`<button class="chip" data-action="drop-filter" data-key="${k}" data-value="${esc(v)}" aria-label="Tirar filtro ${esc(label)}">${esc(label)}${icon('close')}</button>`;
  const chips=(filters.text?chip('“'+filters.text+'”','text'):'')+filters.disc.map(v=>chip(title(v),'disc',v)).join('')+filters.subject.map(v=>chip(v.split('|').slice(1).join('|'),'subject',v)).join('')+filters.status.map(v=>chip(STATUS[v],'status',v)).join('')+filters.origin.map(v=>chip(ORIGIN[v],'origin',v)).join('')+['exam','year','board'].flatMap(k=>filters[k].map(v=>chip(v,k,v))).join('')+filters.type.map(v=>chip(typeLabel(v),'type',v)).join('')+(filters.explained?chip('Com explicação','explained'):'');
  const s=explore,pages=Math.max(1,Math.ceil(s.questions.length/10));s.page=Math.min(s.page,pages);
  const start=(s.page-1)*10,visible=s.questions.slice(start,start+10),done=Object.values(s.answers).filter(a=>a.confirmed).length,n=activeFilters();
  return header('Questões','Filtre e responda no seu ritmo.')+resumeCard()+`<section class="panel study-filters ${filtersOpen?'open':''}"><div class="filter-top"><div class="search">${icon('search')}<input id="study-search" type="search" aria-label="Buscar questões por palavra" placeholder="Buscar por palavra" value="${esc(filters.text)}"></div><button class="btn filter-toggle" data-action="toggle-filters" aria-expanded="${filtersOpen}">${icon('list')}Filtrar${n?` (${n})`:''}</button></div><div class="filter-body"><div class="pick-grid">${picks}</div><div class="filter-checks">${t?`<label class="mini-check"><input type="checkbox" data-flag="role" ${filters.role?'checked':''}><span>Só o que cai no meu cargo: <strong>${esc(t.role.name)}</strong></span></label>`:''}<label class="mini-check"><input type="checkbox" data-flag="explained" ${filters.explained?'checked':''}><span>Só com explicação</span></label></div><button class="btn primary filter-done" data-action="toggle-filters">${s.questions.length?'Ver '+plural(s.questions.length,'questão','questões'):'Fechar filtros'}</button></div>${chips?`<div class="chips">${chips}${button('Limpar filtros','clear-filters','','small ghost')}</div>`:''}</section>
  <div class="study-container"><div class="found"><p aria-live="polite"><strong>${plural(s.questions.length,'questão encontrada','questões encontradas')}</strong></p><label>Ordem<select id="study-order"><option value="random">Aleatória</option><option value="recent" ${filters.order==='recent'?'selected':''}>Provas mais recentes</option></select></label></div>${s.questions.length?`<div class="study-toolbar sticky"><span><strong>${start+1}–${Math.min(start+10,s.questions.length)}</strong> de ${nf(s.questions.length)}</span>${freeTag()}<span>${done} respondidas</span></div><div class="question-list">${visible.map((q,i)=>questionStudyCard(q,start+i)).join('')}</div>${pages>1?studyPagination(s.page,pages):''}`:`<section class="panel">${empty('Nenhuma questão com esses filtros','Tire um filtro ou busque outra palavra.')}</section>`}</div>`;
}
async function applyFilters(next){
  filters={...filters,...next};
  // Conteúdo só vale para as matérias escolhidas.
  if(filters.disc.length)filters.subject=filters.subject.filter(v=>filters.disc.includes(v.split('|')[0]));
  await put('studyFilters',filters).catch(()=>{});
  const open=document.querySelector('.pick[open]'),name=open?.dataset.pick,top=open?.querySelector('.pick-list').scrollTop??0;
  await render();
  const again=name&&document.querySelector(`.pick[data-pick="${name}"]`);if(again){again.open=true;again.querySelector('.pick-list').scrollTop=top}
}
document.addEventListener('change',async e=>{const el=e.target;try{
  if(el.dataset?.filter){const k=el.dataset.filter,v=el.value;await applyFilters({[k]:el.checked?[...filters[k],v]:filters[k].filter(x=>x!==v)})}
  else if(el.dataset?.flag)await applyFilters({[el.dataset.flag]:el.checked,...(el.dataset.flag==='role'?{disc:[],subject:[]}:{})});
  else if(el.id==='study-order')await applyFilters({order:el.value});
}catch(error){toast(error.message)}});
document.addEventListener('input',e=>{if(e.target.id!=='study-search')return;const text=e.target.value;clearTimeout(studyTimer);studyTimer=setTimeout(async()=>{if(route!=='study')return;await applyFilters({text:text.trim()});const el=document.querySelector('#study-search');if(el){el.value=text;el.focus();el.setSelectionRange(text.length,text.length)}},350)});
document.addEventListener('click',e=>{for(const d of document.querySelectorAll('.pick[open]'))if(!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of document.querySelectorAll('.pick[open]')){d.open=false;d.querySelector('summary').focus()}});

// ---------- Simulados por cargo ----------
const shortTitle=id=>title(id).replace(/^(Conhecimentos Específicos): .*/,'$1');
const examSummary=r=>plural(examSize(r),'questão','questões')+(r.minutes?' · '+(r.minutes%60?duration(r.minutes):plural(r.minutes/60,'hora','horas')):'');
const examBlocks=r=>r.blocks.map(b=>esc(shortTitle(b.disciplineId))+' '+b.count).join(' · ');
const simButton=(c,r)=>`<button class="role-option" data-action="role-sim" data-contest="${esc(c.id)}" data-role="${esc(r.id)}" data-name="${esc(plain(r.name))}"><span>${esc(r.name)}<small class="exam-size">${examSummary(r)}</small><small>${examBlocks(r)}</small></span>${icon('chevron')}</button>`;
function roleSimulationsView(){
  const t=currentTarget();
  return header('Simulados','Escolha o cargo e faça a prova dele: as matérias, os pesos e o tempo do edital.')+resumeCard()+(!total()||!visibleContests().length?`<section class="panel">${empty('Simulados em breve','Os simulados abrem assim que os cargos e as questões forem publicados.')}</section>`:(t?`<section class="panel hero compact"><div><span class="eyebrow">SEU CARGO</span><h2>${esc(t.role.name)}</h2><p>${examSummary(t.role)}</p><p>${examBlocks(t.role)}</p></div>${button('Começar simulado','contest-sim','clock','primary')}</section>`:'')+`<div class="hint sim-hint">${icon('info')}<p>O tempo começa ao abrir a prova. Use <strong>Pausar e sair</strong> para continuar depois. O tempo da prova inclui o preenchimento da folha de respostas.</p></div>`+(t?`<details class="panel other-roles"><summary>Fazer simulado de outro cargo</summary>${contestPicker(simButton)}</details>`:contestPicker(simButton)));
}

// ---------- Caderno de erros ----------
const BOOK_STEP=15;
let notes={},noteTimer,book={tab:'open',disc:'',subject:'',shown:BOOK_STEP};
const noteField=(q,label)=>`<div class="field book-note"><label for="note-${esc(q.id)}">${label}</label><textarea id="note-${esc(q.id)}" data-note="${esc(q.id)}" rows="3" maxlength="2000" placeholder="Ex.: revisar a regra da crase antes de palavra masculina">${esc(notes[q.id]?.text??'')}</textarea><small>Salva sozinha. Fica no caderno de erros, na aba Anotadas.</small></div>`;
// ---------- Abas da questão ----------
// Explicação, comentários e estatísticas só abrem depois de responder. No simulado em andamento ficam só anotação e aviso de erro.
const QUESTION_TABS=[['explain','Explicação','cap'],['talk','Comentários','message'],['stats','Estatísticas','bars'],['note','Minha anotação','edit','Anotar'],['report','Avisar erro','flag']],AFTER_ANSWER=['explain','talk','stats'];
const openTab=new Map(),tabInfo=new Map();
const resultLine=(q,picked)=>`<div class="result-line ${picked===q.answer?'':'wrong'}" role="status"><strong>${picked===q.answer?'Resposta correta!':'Resposta incorreta.'}</strong><span>Gabarito: ${esc(answerLabel(q))}</span></div>`;
function tabPanel(q,tab){
  if(tab==='explain')return `<div class="explanation"><h3>Explicação</h3>${rich(q.explanation||'Esta questão ainda não tem explicação cadastrada.')}${safeImage(q.explanationImage)}</div>`;
  if(tab==='talk')return socialSlot(q);if(tab==='stats')return statsSlot(q);
  return tab==='note'?noteField(q,'Minha anotação'):'';
}
function questionTabs(q,{done=false,exam=false,start}={}){
  const id=esc(q.id),list=QUESTION_TABS.filter(([k])=>!(exam&&AFTER_ANSWER.includes(k))&&!(window.__SEED__&&['talk','stats'].includes(k)));
  let tab=openTab.has(q.id)?openTab.get(q.id):start??(done?'explain':'');if(!list.some(([k])=>k===tab)||!done&&AFTER_ANSWER.includes(tab))tab='';
  tabInfo.set(q.id,{q,options:{done,exam,start},tab});
  return `<div class="q-tabs" data-tabs="${id}" ${done&&!window.__SEED__?`data-watch="${id}"`:''}><div class="q-tabbar">${list.map(([k,label,pic,short])=>{const locked=!done&&AFTER_ANSWER.includes(k),has=k==='note'&&notes[q.id]?.text;return `<button data-action="question-tab" data-id="${id}" data-tab="${k}" class="${k===tab?'on':''} ${locked?'locked':''}" ${k==='report'?'':`aria-expanded="${k===tab}"`}>${icon(pic)}<span>${short?`<span class="wide">${has?'Ver anotação':label}</span><span class="narrow">${has?'Anotação':short}</span>`:label}</span>${k==='talk'&&done?commentCount(q):''}${has?'<i class="has" title="Tem anotação"></i>':''}</button>`}).join('')}</div>${tab?`<div class="q-panel">${tabPanel(q,tab)}</div>`:''}</div>`;
}
async function questionTab(el){
  const {id,tab}=el.dataset,info=tabInfo.get(id);if(!info)return;
  if(tab==='report')return FEATURES['report-question'](el);
  if(!info.options.done&&AFTER_ANSWER.includes(tab))return toast('Responda a questão para ver.');
  await flushNotes();openTab.set(id,info.tab===tab?'':tab);
  const box=el.closest('.q-tabs'),shell=document.createElement('template');shell.innerHTML=questionTabs(info.q,info.options);const next=shell.content.firstElementChild;box.replaceWith(next);
  next.querySelector(`[data-tab="${tab}"]`)?.focus({preventScroll:true});if(tab==='note')next.querySelector('[data-note]')?.focus();
}
// Durante um simulado, o caderno não mostra o gabarito das questões dele.
const inRunningExam=id=>session?.mode==='simulation'&&!session.finished&&session.questions.some(q=>q.id===id);
async function bookEntries(){
  const wrong=mistakeBook(history),answers=new Map();
  for(const h of history)if(h.questionId)answers.set(h.questionId,h.correct);
  const noted=id=>!!notes[id]?.text;
  if(!wrong.size&&!Object.keys(notes).some(noted))return [];
  return (await allQuestions()).filter(q=>wrong.has(q.id)||noted(q.id)).map(q=>({q,wrong:0,selected:null,mastered:false,date:'',...wrong.get(q.id),noted:noted(q.id),answered:answers.has(q.id),locked:!answers.has(q.id)||inRunningExam(q.id)}));
}
const BOOK_TABS={open:e=>e.wrong>0&&!e.mastered,done:e=>e.wrong>0&&e.mastered,noted:e=>e.noted};
const inBook=e=>BOOK_TABS[book.tab](e)&&(!book.disc||e.q.disciplineId===book.disc)&&(!book.subject||e.q.subject===book.subject);
const bookDate=e=>Date.parse(book.tab==='noted'?notes[e.q.id].date:e.date)||0;
const optionLetter=(q,i)=>q.type==='ce'?q.options[i]:'ABCDE'[i];
function bookCard({q,wrong,selected,mastered,noted,answered,locked}){
  const id=esc(q.id),exam=inRunningExam(q.id),state=mastered?['green','Superada']:wrong?['orange','Errou '+plural(wrong,'vez','vezes')]:answered?['green','Você acertou']:['','Ainda não respondida'];
  const mark=i=>locked?'':i===q.answer?'correct':i===selected?'wrong':'';
  return `<details class="panel book-card"><summary><span class="book-tags"><span class="badge ${state[0]}">${state[1]}</span>${noted?'<span class="badge blue">Com anotação</span>':''}</span><strong>${esc(noSpot(q.statement).replace(/\*\*/g,'').replace(/\s+/g,' '))}</strong><small>${esc(shortTitle(q.disciplineId))} · ${esc(q.subject)}</small>${noted&&book.tab==='noted'?`<span class="note-preview">${esc(notes[q.id].text)}</span>`:''}</summary><div class="book-body">${originLabel(q)?`<div class="questionmeta">${originLabel(q)}</div>`:''}${supportBlock(q,false)}${statementBlock(q)}<div class="options">${q.options.map((o,i)=>`<div class="option-row ${mark(i)}"><div class="option-answer"><span class="option-letter">${q.type==='ce'?i===0?'C':'E':'ABCDE'[i]}</span><span class="option-text">${rich(o)}${mark(i)?`<small class="option-tag">${mark(i)==='correct'?'Resposta certa':'Você marcou'}</small>`:''}</span>${locked?'':pickShare(q,i)}</div></div>`).join('')}</div>${locked?`<div class="hint">${icon('lock')}<p>${exam?'Esta questão está no seu simulado em andamento. O gabarito aparece aqui quando você finalizar.':'Responda a questão para ver o gabarito e a explicação.'}</p></div>`:`${wrong&&selected==null?`<p class="inline-status">A alternativa que você marcou não foi guardada nesta resposta antiga. Certa: ${esc(optionLetter(q,q.answer))}.</p>`:''}`}<div class="actions">${exam?button('Voltar ao simulado','resume-session','clock','small'):button(answered?'Refazer esta questão':'Responder esta questão','book-one','edit','small','data-id="'+id+'"')}</div>${questionTabs(q,{done:!locked,exam,start:book.tab==='noted'?'note':undefined})}</div></details>`;
}
async function mistakesView(){
  if(guest()){const n=[...mistakeBook(history).values()].filter(e=>!e.mastered).length;return lockedPage('Caderno de erros',n?`${n===1?'Você já tem 1 questão':`Você já tem ${n} questões`} para revisar`:'Guarde o que você errou','Entre para ver as questões que errou, as suas anotações e refazer cada uma até acertar.')}
  const all=await bookEntries(),count=t=>all.filter(BOOK_TABS[t]).length,discs=[...new Set(all.map(e=>e.q.disciplineId))];
  if(!discs.includes(book.disc))book.disc=book.subject='';
  const subjects=[...new Set(all.filter(e=>e.q.disciplineId===book.disc).map(e=>e.q.subject))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  if(!subjects.includes(book.subject))book.subject='';
  const list=all.filter(inBook).sort((a,b)=>bookDate(b)-bookDate(a)),shown=list.slice(0,book.shown);
  const tab=(label,t)=>`<button class="tab ${book.tab===t?'active':''}" data-action="book-tab" data-tab="${t}" aria-pressed="${book.tab===t}">${label} <span>${nf(count(t))}</span></button>`,none={open:['Nenhum erro para superar aqui','Você já acertou todas as questões desta seleção.'],done:['Nada superado ainda','Refaça uma questão errada. Quando acertar, ela aparece aqui.'],noted:['Nenhuma anotação aqui','Toque em Anotar em qualquer questão para guardar um lembrete.']}[book.tab];
  return header('Caderno de erros','Reveja o que errou ou anotou e refaça. Ao acertar, o erro vai para Superadas.',list.length?button('Refazer '+(list.length===1?'esta':'estas '+nf(list.length)),'mistakes-practice','edit','primary'):'')+(all.length?`<div class="tabs">${tab('A superar','open')}${tab('Superadas','done')}${tab('Anotadas','noted')}</div><div class="panel filters book-filters"><label class="inline-field">Matéria<select id="book-disc"><option value="">Todas as matérias</option>${discs.map(d=>`<option value="${esc(d)}" ${d===book.disc?'selected':''}>${esc(title(d))}</option>`).join('')}</select></label><label class="inline-field">Conteúdo<select id="book-subject" ${book.disc?'':'disabled'}><option value="">${book.disc?'Todos os conteúdos':'Escolha a matéria'}</option>${subjects.map(x=>`<option value="${esc(x)}" ${x===book.subject?'selected':''}>${esc(x)}</option>`).join('')}</select></label></div>${list.length?`<div class="book-list">${shown.map(bookCard).join('')}</div>${list.length>shown.length?`<div class="simulation-finish">${button('Mostrar mais','book-more','plus')}<small>${nf(shown.length)} de ${nf(list.length)}</small></div>`:''}`:`<section class="panel">${empty(...none)}</section>`}`:`<section class="panel">${empty('Seu caderno está vazio','As questões que você errar ou anotar, na prática e nos simulados, aparecem aqui.')}</section>`);
}
const NOTE_COPY='pq-anotacoes-pendentes';
async function loadNotes(){
  notes=await get('notes')??{};let pending;
  try{pending=cleanNotes(JSON.parse(localStorage.getItem(NOTE_COPY)??'{}'))}catch{return}
  const newer=Object.entries(pending).filter(([id,n])=>!notes[id]||n.date>notes[id].date);
  if(newer.length){notes={...notes,...Object.fromEntries(newer)};await put('notes',notes)}
  try{localStorage.removeItem(NOTE_COPY)}catch{}
}
// A anotação vale na hora e é gravada logo depois, mesmo se a tela mudar.
function setNote(el){
  const id=el.dataset.note,text=el.value.trim();if(text===(notes[id]?.text??''))return;
  notes={...notes,[id]:{text,date:new Date().toISOString()}};
  // Cópia imediata: cobre quem fecha ou recarrega a página no instante em que digita.
  try{localStorage.setItem(NOTE_COPY,JSON.stringify({...JSON.parse(localStorage.getItem(NOTE_COPY)??'{}'),[id]:notes[id]}))}catch{}
  clearTimeout(noteTimer);noteTimer=setTimeout(flushNotes,400);
}
async function flushNotes(){if(!noteTimer)return;clearTimeout(noteTimer);noteTimer=null;const saved=notes;try{await put('notes',saved);queueSync();if(saved===notes)try{localStorage.removeItem(NOTE_COPY)}catch{}}catch{toast('Não foi possível salvar a anotação.')}}
document.addEventListener('input',e=>{if(e.target.dataset?.note)setNote(e.target)});
window.addEventListener('pagehide',flushNotes);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushNotes()});

// ---------- Desempenho ----------
const FEW=5;
let perf={range:'all',from:'',to:'',role:false,disc:''};
const RANGES=[['7','7 dias'],['15','15 dias'],['30','30 dias'],['90','90 dias'],['all','Tudo'],['custom','Escolher datas']];
const shiftDay=(key,n)=>keyOf(dayNumber(key)+n);
function perfRange(){
  const today=dayKey(new Date());
  if(perf.range==='custom')return [perf.from,perf.to];
  return perf.range==='all'?['','']:[shiftDay(today,1-Number(perf.range)),today];
}
const pieNote='Cada resposta conta: errar e depois acertar a mesma questão soma 1 erro e 1 acerto.';
function perfRows(){
  const t=currentTarget(),[from,to]=perfRange();
  return history.filter(h=>{const day=dayKey(h.date);return (!from||day>=from)&&(!to||day<=to)&&(!perf.role||!t||t.role.blocks.some(b=>b.disciplineId===h.disciplineId&&(!b.subjects.length||b.subjects.includes(h.subject))))});
}
function pieChart(right,wrong){
  const all=right+wrong,rate=Math.round(right/all*100),angle=right/all*2*Math.PI,x=100+92*Math.sin(angle),y=100-92*Math.cos(angle);
  const slice=(cls,d,label)=>`<path class="${cls}" d="${d}"><title>${label}</title></path>`,r=`Acertos: ${nf(right)} (${rate}%)`,w=`Erros: ${nf(wrong)} (${100-rate}%)`;
  const shape=!wrong?`<circle class="pie-right" cx="100" cy="100" r="92"><title>${r}</title></circle>`:!right?`<circle class="pie-wrong" cx="100" cy="100" r="92"><title>${w}</title></circle>`:slice('pie-right',`M100 100V8A92 92 0 ${angle>Math.PI?1:0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`,r)+slice('pie-wrong',`M100 100L${x.toFixed(2)} ${y.toFixed(2)}A92 92 0 ${angle>Math.PI?0:1} 1 100 8Z`,w);
  return `<div class="pie-box"><svg class="pie" viewBox="0 0 200 200" role="img" aria-label="${r}. ${w}.">${shape}</svg><ul class="pie-legend"><li><span class="key right"></span><div><strong>${rate}%</strong><span>${plural(right,'acerto','acertos')}</span></div></li><li><span class="key wrong"></span><div><strong>${100-rate}%</strong><span>${plural(wrong,'erro','erros')}</span></div></li><li class="pie-total">${plural(all,'resposta','respostas')} no total</li></ul></div>`;
}
// Uma barra por dia. Em intervalos longos, cada barra junta 7 ou 30 dias.
const dm=k=>k.slice(8)+'/'+k.slice(5,7);
function daysChart(rows){
  const today=dayKey(new Date()),keys=rows.map(h=>dayKey(h.date)).sort();let [from,to]=perfRange();
  if(!from)from=perf.range==='all'?[keys[0],shiftDay(today,-6)].sort()[0]:keys[0];
  if(!to)to=today;if(to>today)to=today;if(from<shiftDay(keys[0],-366))from=keys[0];
  if(keys.at(-1)>to)to=keys.at(-1);
  const x=dailySeries(rows,from,to),peak=Math.max(...x.bars.map(b=>b.right+b.wrong)),unit=[1,2,5,10,20,25,50,100,200,250,500,1000].find(n=>n*4>=peak)??Math.ceil(peak/4),top=Math.max(1,Math.ceil(peak/unit))*unit;
  const ticks=Array.from({length:top/unit+1},(_,i)=>i*unit),every=Math.max(1,Math.ceil(x.bars.length/6)),far=from.slice(0,4)!==to.slice(0,4)&&x.step>1;
  const label=b=>`${b.from===b.to?formatDate(b.from):dm(b.from)+' a '+formatDate(b.to)}: ${b.right+b.wrong?`${plural(b.right+b.wrong,'questão','questões')}, ${plural(b.right,'acerto','acertos')} e ${plural(b.wrong,'erro','erros')}`:'nenhuma questão'}`;
  return `<div class="chart-head"><h2>${x.step===1?'Questões por dia':x.step===7?'Questões por semana':'Questões a cada 30 dias'}</h2><div class="mini-legend"><span><i class="key right"></i>Acertos</span><span><i class="key wrong"></i>Erros</span></div></div><dl class="day-stats"><div><dt>${x.studied===1?'Dia estudado':'Dias estudados'}</dt><dd>${nf(x.studied)}</dd></div><div><dt>Média por dia</dt><dd>${nf(Math.round(x.total/x.studied))}</dd></div><div><dt>Maior sequência</dt><dd>${plural(x.streak,'dia','dias')}</dd></div></dl><div class="days-chart"><div class="days-plot">${ticks.map(n=>`<span class="tick" style="bottom:${n/top*100}%"><i>${nf(n)}</i></span>`).join('')}<div class="day-bars">${x.bars.map(b=>`<button class="day" data-action="perf-day" data-label="${esc(label(b))}" aria-label="${esc(label(b))}"><span class="stack" style="height:${(b.right+b.wrong)/top*100}%">${b.wrong?`<span class="wrong" style="flex:${b.wrong}"></span>`:''}${b.right?`<span class="right" style="flex:${b.right}"></span>`:''}</span></button>`).join('')}</div></div><div class="day-labels" aria-hidden="true">${x.bars.map((b,i)=>`<span>${i%every===0?`<i>${far?b.from.slice(5,7)+'/'+b.from.slice(2,4):dm(b.from)}</i>`:''}</span>`).join('')}</div></div><p class="day-detail" aria-live="polite">${x.step===1?'Toque em uma barra para ver o dia.':`Cada barra vale ${x.step} dias. Toque para ver o detalhe.`}</p>`;
}
document.addEventListener('mouseover',e=>{const el=e.target.closest?.('.day');if(el)document.querySelector('.day-detail').textContent=el.dataset.label});
const chartsRow=(rows,sum)=>`<div class="perf-top sectiongap"><section class="panel pie-panel"><h2>Acertos e erros</h2>${pieChart(sum.right,sum.wrong)}<p class="inline-status">${pieNote}</p></section><section class="panel pie-panel">${daysChart(rows)}</section></div>`;
const splitBar=t=>`<div class="split" aria-hidden="true">${t.right?`<span class="right" style="flex:${t.right}"></span>`:''}${t.wrong?`<span class="wrong" style="flex:${t.wrong}"></span>`:''}</div>`;
const score=t=>`${plural(t.right,'acerto','acertos')} · ${plural(t.wrong,'erro','erros')}`;
const practiceButton=(d,s)=>button('Praticar','practice-subject','book','small',`data-disc="${esc(d)}" data-subject="${esc(s)}"`);
const worst=(a,b)=>a.right/a.total-b.right/b.total||b.wrong-a.wrong;
const canPractice=(d,s)=>!!disc(d)?.subjects.includes(s);
function subjectRow(t,d,few=false){return `<div class="activityrow perf-row"><div class="details"><h3>${esc(t.key)}</h3><small>${score(t)}</small></div>${splitBar(t)}<strong class="perf-rate">${few?'<span class="badge">Poucas respostas</span>':t.rate+'%'}</strong>${canPractice(d,t.key)?practiceButton(d,t.key):''}</div>`}
function performanceView(){
  const t=currentTarget(),rows=perfRows(),d=perf.disc,here=d?rows.filter(h=>h.disciplineId===d):rows,sum=tally(here,()=>'')[0];
  const today=dayKey(new Date()),dateInput=(id,label,value)=>`<label class="inline-field">${label}<input type="date" id="${id}" value="${value}" max="${today}"></label>`;
  const filters=`<div class="panel perf-filters"><div class="ranges" role="group" aria-label="Intervalo">${RANGES.map(([v,l])=>`<button class="tab ${perf.range===v?'active':''}" data-action="perf-range" data-range="${v}" aria-pressed="${perf.range===v}">${l}</button>`).join('')}</div>${perf.range==='custom'?`<div class="custom-range">${dateInput('perf-from','De',perf.from)}${dateInput('perf-to','Até',perf.to)}${button('Aplicar','perf-apply','check','primary')}</div>`:''}${t?`<label class="choice-check role-check"><input type="checkbox" id="perf-role" ${perf.role?'checked':''}><span>Só o que cai no meu cargo</span></label>`:''}</div>`;
  const nothing=`<section class="panel sectiongap">${empty('Nenhuma resposta nesta seleção','Escolha outro intervalo ou responda algumas questões.')}</section>`;
  if(!history.length)return header('Desempenho','Veja em qual conteúdo você acerta e em qual precisa estudar mais.')+`<section class="panel">${empty('Seu desempenho aparece aqui','Responda questões ou faça um simulado para ver seus acertos e erros.')}</section>`+accountCard()+resetCard();
  if(d){
    const list=tally(here,h=>h.subject).sort(worst),solid=list.filter(x=>x.total>=FEW),few=list.filter(x=>x.total<FEW);
    return header(esc(title(d)),'Acertos e erros em cada conteúdo desta matéria.',button('Todas as matérias','perf-disc','back','','data-id=""')+(sum?.wrong?button('Ver erros desta matéria','perf-book','edit','','data-id="'+esc(d)+'"'):''))+filters+(sum?`${chartsRow(here,sum)}<section class="panel sectiongap"><div class="panelhead"><div><h2>Por conteúdo</h2><p>Do pior para o melhor. Com menos de ${FEW} respostas ainda não dá para avaliar.</p></div></div>${solid.map(x=>subjectRow(x,d)).join('')}${few.map(x=>subjectRow(x,d,true)).join('')}</section>`:nothing);
  }
  const weak=[...new Set(rows.map(h=>h.disciplineId))].flatMap(id=>tally(rows.filter(h=>h.disciplineId===id),h=>h.subject).map(x=>({...x,disc:id}))).filter(x=>x.total>=FEW&&x.wrong).sort(worst).slice(0,5);
  return header('Desempenho','Veja em qual conteúdo você acerta e em qual precisa estudar mais.')+filters+(sum?`${chartsRow(rows,sum)}<section class="panel sectiongap"><div class="panelhead"><div><h2>Onde você mais erra</h2><p>Conteúdos com pelo menos ${FEW} respostas</p></div></div>${weak.length?weak.map(x=>`<div class="activityrow weak-row"><div class="details"><h3>${esc(x.key)}</h3><small>${esc(shortTitle(x.disc))} · acertou ${nf(x.right)} de ${nf(x.total)}</small></div><strong class="perf-rate">${x.rate}%</strong>${canPractice(x.disc,x.key)?practiceButton(x.disc,x.key):''}</div>`).join(''):`<p class="weak-empty">Nenhum ponto fraco por enquanto. Um conteúdo entra aqui a partir de ${FEW} respostas, se houver erro.</p>`}</section><section class="panel sectiongap"><div class="panelhead"><div><h2>Por matéria</h2><p>Toque em uma matéria para ver os conteúdos dela</p></div><div class="mini-legend"><span><i class="key right"></i>Acertos</span><span><i class="key wrong"></i>Erros</span></div></div>${tally(rows,h=>h.disciplineId).sort(worst).map(x=>`<button class="activityrow perf-row perf-disc" data-action="perf-disc" data-id="${esc(x.key)}"><span class="details"><strong>${esc(title(x.key))}</strong><small>${score(x)}</small></span>${splitBar(x)}<strong class="perf-rate">${x.rate}%</strong>${icon('chevron')}</button>`).join('')}</section>`:nothing)+accountCard()+resetCard();
}
document.addEventListener('change',async e=>{
  const el=e.target;
  try{
    if(el.id==='book-disc'){book={...book,disc:el.value,subject:'',shown:BOOK_STEP};await render()}
    else if(el.id==='book-subject'){book={...book,subject:el.value,shown:BOOK_STEP};await render()}
    else if(el.id==='perf-role'){perf.role=el.checked;await render()}
    else if(el.dataset?.note){setNote(el);await flushNotes()}
  }catch(error){toast(error.message||'Não foi possível concluir. Tente novamente.')}
});

// ---------- Administração: concursos e cargos ----------
function contestsView(){
  return header('Concursos e cargos','Monte cada cargo conforme o edital. O aluno escolhe o cargo e vê só o que cai na prova.',button('Novo concurso','new-contest','plus','primary'))+(contests.length?contests.map(c=>`<section class="panel contest-admin"><div class="panelhead">${contestLogo(c,'small')}<div class="details"><h2>${esc(c.name)}</h2><p>${[c.board&&'Banca '+esc(c.board),c.examDate&&'Prova em '+formatDate(c.examDate),c.format&&typeLabel(c.format),plural(c.roles.length,'cargo','cargos')].filter(Boolean).join(' · ')}</p></div><div class="actions"><span class="badge ${c.visible?'green':'orange'}">${c.visible?'Visível para os alunos':'Oculto dos alunos'}</span>${button('Adicionar cargo','new-role','plus','small','data-id="'+esc(c.id)+'"')}${button(c.visible?'Ocultar':'Mostrar','toggle-contest','eye','small','data-id="'+esc(c.id)+'"')}<button class="iconbtn" data-action="edit-contest" data-id="${esc(c.id)}" aria-label="Editar concurso">${icon('edit')}</button><button class="iconbtn" data-action="delete-contest" data-id="${esc(c.id)}" aria-label="Excluir concurso">${icon('trash')}</button></div></div>${c.roles.map(r=>`<div class="activityrow"><div class="details"><h3>${esc(r.name)}</h3><small>${r.blocks.map(b=>esc(title(b.disciplineId))+' ('+b.count+(b.weight?', peso '+b.weight:'')+')').join(' · ')}</small></div><div class="actions">${button('Copiar','copy-role','cards','small',`data-id="${esc(c.id)}" data-role="${esc(r.id)}"`)}<button class="iconbtn" data-action="edit-role" data-id="${esc(c.id)}" data-role="${esc(r.id)}" aria-label="Editar cargo">${icon('edit')}</button><button class="iconbtn" data-action="delete-role" data-id="${esc(c.id)}" data-role="${esc(r.id)}" aria-label="Excluir cargo">${icon('trash')}</button></div></div>`).join('')}${c.roles.length?'':'<div class="activityrow"><small>O concurso só aparece para os alunos depois do primeiro cargo.</small></div>'}</section>`).join(''):`<section class="panel">${empty('Nenhum concurso cadastrado','Crie o concurso e depois adicione os cargos do edital.')}</section>`);
}
function contestModal(c){
  modal(c?'Editar concurso':'Novo concurso',`<form id="contest-form" data-id="${esc(c?.id??'')}">${field('Nome *','contest-name',c?.name??'','Ex.: Prefeitura de Mirabela 2027')}<div class="fieldrow">${field('Banca','contest-board',c?.board??'','Ex.: Cotec')}${field('Data da prova','contest-date',c?.examDate??'','','input','type="date"')}</div>${field('Mínimo para aprovação (% dos pontos)','contest-min',c?.minPercent||'','Sem mínimo','input','type="number" min="1" max="100"')}<div class="field"><label for="contest-format">Formato das questões</label><select id="contest-format" name="contest-format">${[['','Qualquer formato'],['5','Só A a E'],['4','Só A a D'],['ce','Só Certo/Errado']].map(([v,l])=>`<option value="${v}" ${(c?.format??'')===v?'selected':''}>${l}</option>`).join('')}</select></div><label class="choice-check"><input type="checkbox" name="contest-visible" ${c?.visible??true?'checked':''}><span>Mostrar para os alunos</span></label><button type="submit" class="btn primary">Salvar concurso</button></form>`);
}
function roleModal(contestId,r){
  modal(r?'Editar cargo':'Novo cargo',`<form id="role-form" data-contest="${esc(contestId)}" data-id="${esc(r?.id??'')}">${field('Cargo *','role-name',r?.name??'','Ex.: Assistente administrativo')}<div class="fieldrow"><div class="field"><label for="role-level">Escolaridade</label><select id="role-level" name="role-level"><option value="">Não informada</option>${[...new Set(['Fundamental incompleto','Fundamental completo','Médio','Médio/Técnico','Médio/Superior','Superior',r?.level].filter(Boolean))].map(l=>`<option ${r?.level===l?'selected':''}>${l}</option>`).join('')}</select></div>${field('Duração da prova (minutos)','role-minutes',r?.minutes||'','Sem limite','input','type="number" min="1" max="600"')}</div><h3>Questões por disciplina</h3><p class="muted">Deixe 0 no que não cai. Sem assunto marcado, a disciplina inteira conta. O peso é o valor de cada acerto.</p>${[...catalog].sort((x,y)=>!!r?.blocks.some(b=>b.disciplineId===y.id)-!!r?.blocks.some(b=>b.disciplineId===x.id)).map(d=>{const b=r?.blocks.find(x=>x.disciplineId===d.id);return `<div class="role-block"><div class="role-line"><label for="qty-${esc(d.id)}">${esc(d.name)}</label><input class="qty" id="qty-${esc(d.id)}" name="qty-${esc(d.id)}" type="number" min="0" max="200" value="${b?.count??0}" inputmode="numeric" aria-label="Quantidade de questões de ${esc(d.name)}"><input class="qty" name="weight-${esc(d.id)}" type="number" min="0.1" max="100" step="any" value="${b?.weight??''}" placeholder="Peso" aria-label="Peso de ${esc(d.name)}"></div>${d.subjects.length?`<details ${b?.subjects.length?'open':''}><summary>${b?.subjects.length?plural(b.subjects.length,'assunto escolhido','assuntos escolhidos'):'Escolher assuntos'}</summary>${d.subjects.map(s=>`<label class="mini-check"><input type="checkbox" name="subjects-${esc(d.id)}" value="${esc(s)}" ${b?.subjects.includes(s)?'checked':''}>${esc(s)}</label>`).join('')}</details>`:''}</div>`}).join('')}<button type="submit" class="btn primary sectiongap">Salvar cargo</button></form>`);
}
async function saveContests(next){validateContests(next,catalog.map(d=>d.id));await saveContent([['contests',next]]);contests=next}
async function submitContest(f){
  const fd=new FormData(f),name=String(fd.get('contest-name')).trim();if(!name)throw Error('Informe o nome do concurso.');
  const next=structuredClone(contests),data={name,board:String(fd.get('contest-board')).trim(),examDate:String(fd.get('contest-date')),format:String(fd.get('contest-format')),minPercent:Number(fd.get('contest-min'))||0,visible:fd.has('contest-visible')};
  const old=next.find(c=>c.id===f.dataset.id);if(old)Object.assign(old,data);else next.unshift({id:'conc-'+uid(),...data,roles:[]});
  await saveContests(next);dialog.close();await render();toast('Concurso salvo.');
}
async function submitRole(f){
  const fd=new FormData(f),name=String(fd.get('role-name')).trim();if(!name)throw Error('Informe o nome do cargo.');
  const blocks=catalog.map(d=>({disciplineId:d.id,count:Number(fd.get('qty-'+d.id))||0,subjects:fd.getAll('subjects-'+d.id).map(String),...(Number(fd.get('weight-'+d.id))>0?{weight:Number(fd.get('weight-'+d.id))}:{})})).filter(b=>b.count>0);
  if(!blocks.length)throw Error('Informe a quantidade de questões de pelo menos uma disciplina.');
  const next=structuredClone(contests),c=next.find(x=>x.id===f.dataset.contest),data={name,level:String(fd.get('role-level')),minutes:Number(fd.get('role-minutes'))||0,blocks},old=c.roles.find(r=>r.id===f.dataset.id);
  // Mantém a ordem das provas; disciplinas novas entram no fim.
  const order=id=>{const i=old?.blocks.findIndex(b=>b.disciplineId===id)??-1;return i<0?999:i};
  for(const b of blocks){const key=old?.blocks.find(x=>x.disciplineId===b.disciplineId)?.syllabusKey;if(key)b.syllabusKey=key}
  blocks.sort((x,y)=>order(x.disciplineId)-order(y.disciplineId));
  if(old)Object.assign(old,data);else c.roles.push({id:'cargo-'+uid(),...data});
  await saveContests(next);dialog.close();await render();toast('Cargo salvo.');
}

// ---------- Administração: cadastro com IA ----------
function aiDefaults(){const r=contests[0]?.roles[0];return {mode:'extract',roleId:r?.id??'',disciplineId:r?.blocks[0]?.disciplineId??catalog[0]?.id??'',subject:'',range:'',examBoard:'',examYear:'',examName:'',examRole:'',count:10,type:contests[0]?.format||'5',difficulty:'média',source:'',pasted:'',result:null}}
function aiRole(){for(const c of contests){const r=c.roles.find(x=>x.id===ai.roleId);if(r)return {c,r}}return null}
function aiContext(){
  const x=aiRole(),b=x?.r.blocks.find(y=>y.disciplineId===ai.disciplineId),name=title(ai.disciplineId);
  const subjects=b?.subjects.length?b.subjects:disc(ai.disciplineId)?.subjects??[];
  const common={mode:ai.mode,subject:ai.subject,subjects,discipline:name};
  if(ai.mode==='extract')return {...common,exactDiscipline:name.startsWith('Conhecimentos Específicos')?'Conhecimentos Específicos ('+name.split(': ')[1]+')':name,range:ai.range,board:ai.examBoard,year:ai.examYear,exam:ai.examName,examRole:ai.examRole};
  return {...common,count:ai.count,type:ai.type,difficulty:ai.difficulty,source:ai.source,contest:x?.c.name,role:x?.r.name,level:x?.r.level,board:x?.c.board,lawDate:x?.c.lawDate,syllabus:x?.c.syllabus?.[b?.syllabusKey]};
}
const aiPrompt=()=>buildPrompt(aiContext());
const aiInput=(label,name,value,placeholder='',extra='')=>field(label,name,value,placeholder,'input',extra);
function aiView(){
  ai??=aiDefaults();
  const x=aiRole(),blocks=x?x.r.blocks.filter(b=>disc(b.disciplineId)).map(b=>disc(b.disciplineId)):catalog;
  if(!blocks.some(d=>d.id===ai.disciplineId))ai.disciplineId=blocks[0]?.id??'';
  const {subjects}=aiContext(),extract=ai.mode==='extract',levels=c=>[...new Set(c.roles.map(r=>r.level))];
  if(ai.subject&&!subjects.includes(ai.subject))ai.subject='';
  return header('Cadastrar com IA','Copie o pedido, envie na sua IA e cole a resposta aqui.',drafts.length?button('A revisar ('+drafts.length+')','navigate','eye','','data-route="review"'):'')+`<div class="grid2 ai-grid"><section class="panel formpanel"><div class="sectiontitle"><span class="number">1</span><h2>Monte o pedido</h2></div><form id="ai-form">
  <div class="field"><div class="format-grid two">${[['extract','Extrair de prova','Copia questões de uma prova em PDF'],['create','Criar inéditas','A IA elabora pelo edital']].map(([v,l,h])=>`<label class="format"><input type="radio" name="mode" value="${v}" ${ai.mode===v?'checked':''}><strong>${l}</strong><small>${h}</small></label>`).join('')}</div></div>
  <div class="field"><label for="ai-role">Cargo</label><select id="ai-role" name="roleId"><option value="">Nenhum: usar todas as disciplinas</option>${contests.map(c=>levels(c).map(l=>`<optgroup label="${esc(c.name)}${l?' · '+esc(l):''}">${c.roles.filter(r=>r.level===l).map(r=>`<option value="${esc(r.id)}" ${ai.roleId===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}</optgroup>`).join('')).join('')}</select></div>
  <div class="field"><label for="ai-disc">Prova</label><select id="ai-disc" name="disciplineId">${blocks.map(d=>`<option value="${esc(d.id)}" ${d.id===ai.disciplineId?'selected':''}>${esc(d.name)}</option>`).join('')}</select></div>
  <div class="field"><label for="ai-subject">Assunto</label><select id="ai-subject" name="subject"><option value="">Todos os assuntos do cargo</option>${subjects.map(s=>`<option ${ai.subject===s?'selected':''}>${esc(s)}</option>`).join('')}</select></div>
  ${extract?`${aiInput('Questões da prova','range',ai.range,'Vazio: todas dessa disciplina. Ex.: 1 a 10')}<details class="more" ${ai.examBoard||ai.examYear||ai.examName||ai.examRole?'open':''}><summary>Informar dados da prova</summary><p class="inline-status">Opcional. Sem isso, a IA copia da capa.</p><div class="fieldrow">${aiInput('Banca','examBoard',ai.examBoard,'Ex.: COTEC')}${aiInput('Ano','examYear',ai.examYear,'Ex.: 2025','inputmode="numeric" maxlength="4"')}</div><div class="fieldrow">${aiInput('Concurso','examName',ai.examName,'Ex.: Prefeitura de Mirabela')}${aiInput('Cargo da prova','examRole',ai.examRole,'Ex.: Técnico em Informática')}</div></details>`
  :`<div class="fieldrow three">${aiInput('Quantidade','count',ai.count,'','type="number" min="1" max="30"')}<div class="field"><label for="ai-type">Formato</label><select id="ai-type" name="type">${[['5','A a E'],['4','A a D'],['ce','Certo/Errado']].map(([v,l])=>`<option value="${v}" ${ai.type===v?'selected':''}>${l}</option>`).join('')}</select></div><div class="field"><label for="ai-diff">Dificuldade</label><select id="ai-diff" name="difficulty">${['fácil','média','difícil','variada'].map(v=>`<option ${ai.difficulty===v?'selected':''}>${v}</option>`).join('')}</select></div></div>
  <div class="field"><label for="ai-source">Material de referência</label><textarea id="ai-source" name="source" rows="4" placeholder="Opcional: cole a lei ou a apostila">${esc(ai.source)}</textarea><small>Recomendado para leis: a IA se baseia no texto em vez de inventar artigos.</small></div>`}</form>
  ${button('Copiar pedido','copy-prompt','cards','primary')}<p class="inline-status">${extract?'Na IA, anexe a prova e o gabarito em PDF junto com o pedido.':'Cole o pedido em uma conversa nova da IA.'}</p><details class="prompt-view"><summary>Ver o pedido</summary><textarea id="ai-prompt" readonly rows="14" aria-label="Pedido para a IA">${esc(aiPrompt())}</textarea></details></section>
  <section class="panel formpanel"><div class="sectiontitle"><span class="number">2</span><h2>Cole a resposta</h2></div><div class="field"><textarea id="ai-pasted" rows="12" aria-label="Resposta da IA" placeholder="Cole a resposta inteira da IA. Não precisa limpar nada.">${esc(ai.pasted)}</textarea></div>${button('Conferir e enviar para revisão','check-ai','check','primary')}${aiResultView()}</section></div>`;
}
function aiResultView(){
  const r=ai.result;if(!r)return '';
  const line=(show,text,cls='')=>show?`<p class="${cls}">${text}</p>`:'';
  return `<div class="ai-result" role="status"><h3>${r.saved?plural(r.saved,'questão enviada','questões enviadas')+' para revisão':'Nenhuma questão nova'}</h3>${line(r.renamed,plural(r.renamed,'assunto foi ajustado','assuntos foram ajustados')+' para o nome da lista.')}${line(r.needsSubject,plural(r.needsSubject,'questão precisa','questões precisam')+' que você escolha o assunto na revisão.','warn')}${line(r.needsImage,plural(r.needsImage,'questão precisa','questões precisam')+' de imagem. Anexe na revisão.','warn')}${line(r.duplicates,plural(r.duplicates,'repetida foi ignorada','repetidas foram ignoradas')+'.')}${line(r.noBoard,'A prova veio sem banca ou ano. Você pode completar em Editar, na revisão.','warn')}${r.skipped.length?`<p>${plural(r.skipped.length,'questão foi pulada','questões foram puladas')} pela IA:</p><ul>${r.skipped.map(x=>`<li>${x.numero?'Questão '+esc(x.numero)+': ':''}${esc(x.motivo)}</li>`).join('')}</ul>`:''}${r.errors.length?`<p class="warn">${plural(r.errors.length,'questão ficou','questões ficaram')} de fora por erro:</p><ul>${r.errors.map(e=>`<li>${esc(e.message)}</li>`).join('')}</ul>`:''}${line(r.incomplete,'A resposta não trouxe todas as questões.','warn')}<div class="actions">${r.saved?button('Revisar agora','navigate','chevron','primary','data-route="review"'):''}${r.errors.length?button('Copiar pedido de correção','copy-fix','edit'):''}${r.incomplete?button('Copiar pedido para continuar','copy-continue','chevron'):''}</div>${r.errors.length||r.incomplete?'<p class="inline-status">Envie na mesma conversa da IA e cole a nova resposta acima.</p>':''}</div>`;
}
function readAIForm(){
  const f=document.querySelector('#ai-form');if(!f)return;const fd=new FormData(f);
  for(const k of ['mode','roleId','disciplineId','subject','range','examBoard','examYear','examName','examRole','type','difficulty','source'])if(fd.has(k))ai[k]=String(fd.get(k)).trim();
  if(fd.has('count'))ai.count=Math.max(1,Math.min(30,Math.round(Number(fd.get('count')))||10));
  ai.pasted=document.querySelector('#ai-pasted').value;
}
function refreshPrompt(){readAIForm();const el=document.querySelector('#ai-prompt');if(el)el.value=aiPrompt()}
function requireSubject(){if(!disc(ai.disciplineId)?.subjects.length)throw Error('Esta disciplina não tem assuntos. Cadastre em Disciplinas e assuntos.')}
async function copyText(text,message){
  try{await navigator.clipboard.writeText(text)}catch{
    const el=document.querySelector('#ai-prompt');el.closest('details').open=true;el.value=text;el.focus();el.select();
    if(!document.execCommand('copy'))return toast('Não foi possível copiar. O texto está selecionado em Ver o pedido.');
  }
  toast(message);
}
async function copyPrompt(){readAIForm();requireSubject();await copyText(aiPrompt(),ai.mode==='extract'?'Pedido copiado. Cole na IA e anexe a prova e o gabarito.':'Pedido copiado. Cole em uma conversa nova da IA.')}
async function checkAI(){
  readAIForm();requireSubject();const pasted=ai.pasted.trim();
  if(!pasted)throw Error('Cole a resposta da IA primeiro.');
  if(pasted.includes(PROMPT_MARK))throw Error('Isto é o pedido, não a resposta. Cole o que a IA respondeu.');
  const {items,texts,skipped,broken,truncated,more}=extractQuestions(pasted);
  if(!items.length&&!broken.length&&!skipped.length)throw Error('Não encontrei questões nesse texto. Copie a resposta inteira, incluindo as chaves { }.');
  const g=aiContext(),id=ai.disciplineId,extract=ai.mode==='extract',byId=new Map(texts.map(t=>[String(t.id??'').trim().toUpperCase(),supportText(t)]));
  const r={saved:0,renamed:0,needsSubject:0,needsImage:0,duplicates:0,noBoard:false,errors:[],skipped,incomplete:truncated||more};
  const seen=new Set([...await questions(id),...drafts.filter(q=>q.disciplineId===id)].map(fingerprint)),ready=[];
  items.forEach((x,i)=>{
    const label='Questão '+(x.numero??i+1),q=normalizeQuestion(x,id),ref=String(x.texto??'').trim().toUpperCase(),fail=message=>r.errors.push({message:label+': '+message,raw:JSON.stringify(x,null,2)});
    if(ref&&!/^(NENHUM|NULL|-)$/.test(ref)){if(!byId.get(ref))return fail('o texto de apoio '+x.texto+' não veio na resposta.');q.support=byId.get(ref)}
    const asked=q.subject,found=g.subject||matchSubject(asked,g.subjects);
    if(found){if(!g.subject&&asked!==found)r.renamed++;q.subject=found}else{q.subject=asked||'A definir';q.needsSubject=true}
    if(extract){
      Object.assign(q,{origin:'prova',board:ai.examBoard||q.board,year:ai.examYear||q.year,exam:ai.examName||q.exam,role:ai.examRole||q.role});
      q.year=/\b(19|20)\d{2}\b/.exec(q.year)?.[0]??'';
      if(x.precisa_imagem===true)q.needsImage=true;
    }else{
      // Questão criada pela IA não tem banca nem ano.
      Object.assign(q,{origin:'ia',board:'',year:'',exam:'',role:'',level:''});
      if(q.type!==ai.type&&['4','5','ce'].includes(q.type))return fail('veio no formato '+typeLabel(q.type)+', e o pedido era '+typeLabel(ai.type)+'.');
    }
    q.image='';q.explanationImage='';
    if(!q.explanation)return fail('está sem explicação.');
    if(new Set(q.options.map(o=>o.toLowerCase())).size!==q.options.length)return fail('tem alternativas repetidas.');
    try{validateQuestion(q,[id])}catch(e){return fail(e.message)}
    const key=fingerprint(q);if(seen.has(key)){r.duplicates++;return}seen.add(key);ready.push(q);
  });
  for(const raw of broken)r.errors.push({message:'Uma questão veio com o texto quebrado e não pôde ser lida.',raw});
  if(!extract&&items.length+broken.length<ai.count&&truncated)r.incomplete=true;
  r.saved=ready.length;r.needsSubject=ready.filter(q=>q.needsSubject).length;r.needsImage=ready.filter(q=>q.needsImage).length;r.noBoard=extract&&ready.some(q=>!q.board||!q.year);
  const last=items.at(-1);r.last=last?{numero:last.numero,enunciado:String(last.enunciado??last.statement)}:null;r.remaining=Math.max(0,ai.count-items.length);
  if(ready.length)await saveDrafts([...drafts,...ready]);
  ai.pasted='';ai.result=r;await render();document.querySelector('.ai-result')?.scrollIntoView({block:'center',behavior:'smooth'});
}
async function saveDrafts(next){await put('drafts',next);drafts=next}
function reviewView(){
  const shown=drafts.slice(0,20);
  return header('Questões a revisar','Confira o gabarito e a explicação. Só vai para o banco o que você aprovar.',button('Cadastrar mais','navigate','plus','','data-route="generate"'))+(shown.length?`<div class="study-container"><div class="study-toolbar"><strong>${plural(drafts.length,'questão aguardando','questões aguardando')}</strong>${drafts.length>20?'<span>Mostrando as 20 primeiras</span>':''}</div><div class="question-list">${shown.map((q,i)=>`<section class="panel question-card" data-draft="${esc(q.id)}"><div class="question-top"><div class="question-breadcrumb">${esc(title(q.disciplineId))} // ${q.needsSubject?'Assunto a definir':esc(q.subject)}</div><span class="badge">${typeLabel(q.type)}</span></div><div class="questionmeta">${originLabel(q)}</div>${/^CONFERIR/i.test(q.explanation)?'<p class="warn review-alert">A IA discordou do gabarito oficial. Leia a explicação com atenção.</p>':''}${supportBlock(q,shown[i-1]?.support!==q.support)}${statementBlock(q)}<div class="options">${q.options.map((o,n)=>`<div class="option ${q.answer===n?'correct':''}"><span class="option-letter">${q.type==='ce'?'CE'[n]:'ABCDE'[n]}</span><div>${rich(o)}</div></div>`).join('')}</div><div class="explanation"><h3>Gabarito: ${esc(answerLabel(q))}</h3>${rich(q.explanation||'Sem explicação.')}</div>${q.needsSubject?`<div class="field draft-fix"><label for="ds-${esc(q.id)}">Escolha o assunto *</label><select id="ds-${esc(q.id)}" data-draft-subject="${esc(q.id)}">${subjectOptions(q.disciplineId,'','Selecione')}</select>${q.subject!=='A definir'?`<small>A IA sugeriu: ${esc(q.subject)}</small>`:''}</div>`:''}${q.needsImage?`<div class="field draft-fix"><label for="di-${esc(q.id)}">Anexe a imagem do enunciado *</label><input id="di-${esc(q.id)}" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-draft-image="${esc(q.id)}"><small>Recorte a figura da prova. Até 3 MB.</small></div>`:''}<div class="qbuttons">${button('Excluir','delete-draft','trash','danger','data-id="'+esc(q.id)+'"')}<div class="actions">${button('Editar','edit-draft','edit','','data-id="'+esc(q.id)+'"')}${button('Aprovar','approve-draft','check','primary','data-id="'+esc(q.id)+'"'+(q.needsSubject||q.needsImage?' disabled':''))}</div></div></section>`).join('')}</div></div>`:`<section class="panel">${empty('Nada para revisar','As questões trazidas pela IA aparecem aqui antes de entrar no banco.')}</section>`);
}
async function readImage(file){
  if(file.size>3*1024*1024)throw Error('Escolha uma imagem de até 3 MB.');
  if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type))throw Error('Formato de imagem não suportado.');
  return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file)});
}
document.addEventListener('change',async e=>{
  const {draftSubject,draftImage}=e.target.dataset??{};if(!draftSubject&&!draftImage)return;
  try{
    if(draftSubject&&e.target.value)await saveDrafts(drafts.map(q=>q.id===draftSubject?{...q,subject:e.target.value,needsSubject:false}:q));
    else if(draftImage&&e.target.files[0]){const image=await readImage(e.target.files[0]);await saveDrafts(drafts.map(q=>q.id===draftImage?{...q,image,needsImage:false}:q))}
    else return;
    await render();
  }catch(error){toast(error.message)}
});

// ---------- Administração: publicar ----------
function guessRepo(){const m=/^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname),p=location.pathname.split('/')[1];return m?m[1]+'/'+(p||m[0]):''}
function publishView(){
  return header('Publicar no site','Envia questões, concursos e flashcards deste navegador para o GitHub.')+`<div class="formlayout"><section class="panel formpanel"><span class="badge ${sync.dirty?'orange':'green'}">${sync.dirty?'Há alterações não publicadas':'Nada novo para publicar'}</span>${drafts.length?`<p class="inline-status">${plural(drafts.length,'questão a revisar não será publicada','questões a revisar não serão publicadas')}.</p>`:''}<form id="publish-form" class="sectiongap">${field('Repositório no GitHub *','repo',github.repo||guessRepo(),'usuario/repositorio','input','autocapitalize="none" spellcheck="false" required')}${field('Branch','branch',github.branch||'main','main','input','autocapitalize="none" spellcheck="false"')}<div class="field"><label for="token">Chave de acesso do GitHub *</label><input id="token" name="token" type="password" autocomplete="off" value="${esc(githubToken)}" placeholder="github_pat_…" required><small>É enviada somente ao GitHub e não entra no site nem no backup.</small></div><label class="choice-check"><input type="checkbox" name="remember" ${github.token?'checked':''}><span>Lembrar a chave neste navegador<br><small>Marque só em um aparelho seu.</small></span></label><button type="submit" class="btn primary">${icon('transfer')}Publicar agora</button>${github.token?button('Esquecer a chave','forget-token'):''}</form></section><aside class="editoraside"><section class="panel"><h2>Como criar a chave</h2><ol><li>No GitHub, abra Settings, Developer settings, Personal access tokens, Fine-grained tokens.</li><li>Clique em Generate new token e escolha uma validade.</li><li>Em Repository access, marque Only select repositories e escolha só este repositório.</li><li>Em Permissions, adicione Contents com Read and write.</li><li>Gere, copie e cole aqui.</li></ol><p>Quem tiver essa chave consegue alterar o site. Não a envie para ninguém.</p></section></aside></div>`;
}
async function gh(path,{raw=false,...options}={}){
  let r;try{r=await fetch('https://api.github.com/repos/'+github.repo+path,{cache:'no-store',...options,headers:{Authorization:'Bearer '+githubToken,Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json'}})}catch{throw Error('Não foi possível falar com o GitHub. Verifique sua conexão.')}
  if(r.ok)return r.json();
  if(r.status===401)throw Error('Chave inválida ou vencida. Crie outra no GitHub.');
  if(r.status===403||r.status===404)throw Error('O GitHub não liberou o acesso. Confira o repositório, a branch e se a chave tem Contents: Read and write.');
  if(r.status===409||r.status===422)throw Error('O repositório mudou durante o envio. Tente publicar de novo.');
  throw Error('O GitHub respondeu com o erro '+r.status+'. Tente mais tarde.');
}
async function publishSite(force=false){
  requireAdmin();
  const branch=encodeURIComponent(github.branch),ref=await gh('/git/ref/heads/'+branch),head=ref.object.sha;
  const live=await gh('/contents/data/manifest.json?ref='+head,{raw:true});
  if(!Array.isArray(live.disciplines))throw Error('Este repositório não parece ser o do Projeto Questões.');
  if(!force&&(live.revision??'')>(sync.base??''))return confirmModal('O site tem uma versão mais nova','Outro navegador publicou depois da versão que está aqui. Se continuar, o conteúdo deste navegador <strong>substitui</strong> o que está no site.',()=>publishSite(true),'Substituir mesmo assim');
  const {tree:{sha:baseTree}}=await gh('/git/commits/'+head),revision=new Date().toISOString();
  const files=[['data/manifest.json',JSON.stringify({...manifest,revision,disciplines:catalog,cards,contests,feedback:feedbackForm},null,2)]];
  for(const d of catalog)if(await get('questions:'+d.id)||!live.disciplines.some(x=>x.id===d.id))files.push(['data/'+d.id+'.json',JSON.stringify(await questions(d.id))]);
  if(await get('adminConfig'))files.push(['admin-config.json',JSON.stringify(adminConfig,null,2)]);
  const tree=await gh('/git/trees',{method:'POST',body:JSON.stringify({base_tree:baseTree,tree:files.map(([path,content])=>({path,mode:'100644',type:'blob',content}))})});
  const commit=await gh('/git/commits',{method:'POST',body:JSON.stringify({message:'Atualiza conteúdo do Projeto Questões',tree:tree.sha,parents:[head]})});
  await gh('/git/refs/heads/'+branch,{method:'PATCH',body:JSON.stringify({sha:commit.sha,force:false})});
  sync={base:revision,dirty:false};await put('sync',sync);await render();toast('Publicado. O site atualiza em alguns minutos.');
}
async function submitPublish(f){
  const fd=new FormData(f),repo=String(fd.get('repo')).trim().replace(/^https?:\/\/github\.com\//i,'').replace(/(\.git)?\/?$/,''),token=String(fd.get('token')).trim(),branch=String(fd.get('branch')).trim()||'main';
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo))throw Error('Informe o repositório no formato usuario/repositorio.');
  if(!token)throw Error('Informe a chave de acesso do GitHub.');
  githubToken=token;github={repo,branch,...(fd.has('remember')?{token}:{})};await put('github',github);await publishSite();
}

// ---------- Aviso de IA e feedback ----------
let feedbackForm=null;
const REPORTS=['Gabarito errado','Erro no enunciado ou nas alternativas','Explicação errada ou confusa','Conteúdo desatualizado','Outro'];
const GENERAL=['Sugestão','Elogio','Problema no site','Outro'];
let feedbackQuestion=null,studentName='';
function feedbackModal(q=null){
  feedbackQuestion=q;
  modal(q?'Avisar erro na questão':'Enviar feedback',`<form id="feedback-form">${q?`<p class="feedback-quote"><strong>${esc(title(q.disciplineId))}</strong><br>${esc(noSpot(q.statement).replace(/\s+/g,' ').slice(0,140))}${q.statement.length>140?'…':''}</p>`:`<fieldset class="field stars"><legend>Que nota você dá para a plataforma?</legend><div>${[5,4,3,2,1].map(n=>`<input type="radio" name="rating" id="star-${n}" value="${n}"><label for="star-${n}" title="${plural(n,'estrela','estrelas')}"><span class="sr-only">${plural(n,'estrela','estrelas')}</span><span aria-hidden="true">★</span></label>`).join('')}</div></fieldset>`}${field('Seu nome *','student-name',studentName,'Ex.: Maria Silva','input','maxlength="80" autocomplete="name"')}<div class="field"><label for="feedback-kind">${q?'O que está errado?':'Sobre o que é?'}</label><select id="feedback-kind" name="kind">${(q?REPORTS:GENERAL).map(k=>`<option>${k}</option>`).join('')}</select></div>${field(q?'Explique o erro':'Sua mensagem','message','',q?'Ex.: a resposta certa é a letra C, conforme o art. 37.':'Escreva o que achou ou o que pode melhorar','textarea','rows="4" maxlength="1500"')}<p class="muted feedback-privacy">Seu nome e sua mensagem vão para quem opera a plataforma. Não informe CPF, telefone ou senha.</p><div id="feedback-error" role="alert"></div><button type="submit" class="btn primary">${window.__SEED__?'Copiar mensagem':'Enviar'}</button></form>`);
}
async function submitFeedback(f){
  const fd=new FormData(f),q=feedbackQuestion,rating=String(fd.get('rating')??''),message=String(fd.get('message')??'').trim(),kind=String(fd.get('kind')),name=String(fd.get('student-name')??'').trim().replace(/\s+/g,' ');
  if(!name)throw Error('Escreva o seu nome.');
  if(q&&kind==='Outro'&&!message)throw Error('Explique o que está errado.');
  if(!q&&!rating&&!message)throw Error('Dê uma nota ou escreva uma mensagem.');
  if(name!==studentName){studentName=name;await put('studentName',name).catch(()=>{})}
  const row={name,type:(q?'Erro em questão: ':'')+kind,rating,message,question:q?.id??'',details:q?[title(q.disciplineId),q.subject,'Gabarito '+answerLabel(q),noSpot(q.statement).replace(/\s+/g,' ').slice(0,300)].join(' | '):''};
  if(window.__SEED__){
    await copyText(['Feedback do Projeto Questões','Nome: '+name,row.type,rating&&'Nota: '+rating+' de 5',message,q&&'Questão '+q.id,row.details].filter(Boolean).join('\n'),'Mensagem copiada.');
    return modal('Mensagem copiada',`<p>Agora cole em uma mensagem para quem compartilhou a plataforma com você.</p>`,button('Fechar','close-dialog','','primary'));
  }
  try{await openCall('send_feedback',{payload:{name,is_error:!!q,kind,rating:rating?Number(rating):null,message,question_id:q?.id??null,details:row.details,device:deviceKind()}})}
  catch(e){
    // Reserva: se o banco não responder, a mensagem vai para o formulário do Google. Ele não devolve confirmação.
    if(!feedbackForm)throw Error('Não foi possível enviar. Verifique sua conexão e tente de novo.');
    try{await fetch(feedbackForm.url,{method:'POST',mode:'no-cors',credentials:'omit',body:new URLSearchParams(Object.entries(feedbackForm.entries).map(([k,e])=>[e,row[k]]))})}
    catch{throw Error('Não foi possível enviar. Verifique sua conexão e tente de novo.')}
  }
  modal('Obrigado!',`<p>${q?'Seu aviso foi enviado. Vamos conferir a questão.':'Seu feedback foi enviado.'}</p>`,button('Fechar','close-dialog','','primary'));
}
function feedbackAdminView(){
  return header('Feedback dos alunos','As mensagens chegam no painel. O Google Forms fica de reserva, para quando o banco não responder.')+`<div class="formlayout"><section class="panel formpanel"><span class="badge ${feedbackForm?'green':'orange'}">${feedbackForm?'Formulário ligado':'Formulário não ligado'}</span><p class="inline-status">${feedbackForm?'Use o teste abaixo e confira se a resposta chegou no Google Forms.':'Sem ele, se o banco não responder, o aluno é avisado para tentar de novo.'}</p><form id="feedback-link-form" class="sectiongap">${field('Link preenchido do Google Forms *','feedback-link','','https://docs.google.com/forms/d/e/…/viewform?usp=pp_url&entry…','textarea','rows="4" required spellcheck="false"')}<button type="submit" class="btn primary">Salvar formulário</button></form>${feedbackForm?`<div class="actions sectiongap">${button('Enviar um teste','send-feedback','message')}${button('Desligar','remove-feedback','trash','danger')}</div>`:''}</section><aside class="editoraside"><section class="panel"><h2>Como criar o formulário</h2><ol><li>Em forms.google.com, crie um formulário em branco.</li><li>Adicione 6 perguntas do tipo <strong>Parágrafo</strong>, nenhuma obrigatória: Nome, Tipo, Nota, Mensagem, Questão e Detalhes.</li><li>Em Configurações, Respostas, deixe <strong>desligado</strong>: coletar e-mail e limitar a 1 resposta.</li><li>Clique em <strong>Publicar</strong> e libere para qualquer pessoa com o link.</li><li>No menu de três pontos, escolha <strong>Preencher formulário automaticamente</strong>.</li><li>Responda cada pergunta com a palavra indicada: <strong>NOME</strong>, <strong>TIPO</strong>, <strong>NOTA</strong>, <strong>MENSAGEM</strong>, <strong>QUESTAO</strong> e <strong>DETALHES</strong>.</li><li>Clique em Gerar link, copie e cole aqui.</li></ol><p>Depois de salvar, publique o site. Na aba Respostas do formulário, você pode abrir a planilha e ligar o aviso por e-mail.</p></section></aside></div>`;
}
async function submitFeedbackLink(f){
  const next=parseFeedbackLink(String(new FormData(f).get('feedback-link')));
  await saveContent([['feedback',next]]);feedbackForm=next;await render();toast('Formulário ligado. Envie um teste e depois publique o site.');
}

const FORMS={'contest-form':submitContest,'role-form':submitRole,'publish-form':submitPublish,'ai-form':async()=>{},'feedback-form':submitFeedback,'feedback-link-form':submitFeedbackLink};
const PUBLIC_FORMS=new Set(['feedback-form']);
const FEATURES={
  'send-feedback':()=>feedbackModal(),
  'report-question':async el=>feedbackModal(session?.questions.find(q=>q.id===el.dataset.id)??await findQuestion(el.dataset.id)),
  'resume-session':()=>navigate(session.mode==='simulation'?'simulation':'study',true),
  'pause-session':async()=>{await persistSession();await navigate('dashboard');toast('Rodada salva. Continue quando quiser.')},
  'choose-role':async el=>{const next={contestId:el.dataset.contest,roleId:el.dataset.role};await put('target',next);target=next;stamp('target');if(!window.__SEED__&&location.origin!==OLD_SITE)registerVisit({role:next?.roleId});pickedContest='';await navigate('contest')},
  'change-contest':()=>{pickedContest='choose';return render()},
  'contest-sim':()=>startContestSimulation(),
  'role-sim':el=>{const c=visibleContests().find(x=>x.id===el.dataset.contest),role=c?.roles.find(x=>x.id===el.dataset.role);if(!role)throw Error('Este cargo não está mais disponível.');return startContestSimulation({contest:c,role})},
  'contest-practice':async el=>{const t=currentTarget(),b=t.role.blocks[Number(el.dataset.index)],qs=await blockPool(b,t.contest.format);return startSession({mode:'practice',label:title(b.disciplineId)+', '+t.role.name,questions:mix(qs)})},
  'mistakes-practice':async()=>{const qs=(await bookEntries()).filter(inBook).map(e=>e.q);if(!qs.length)throw Error('Não há questões para refazer.');return startSession({mode:'practice',label:'Caderno de erros'+(book.disc?', '+(book.subject||title(book.disc)):''),questions:shuffle(qs)})},
  'book-one':async el=>startSession({mode:'practice',label:'Caderno de erros',questions:[await findQuestion(el.dataset.id)]}),
  'book-tab':el=>{book={...book,tab:el.dataset.tab,shown:BOOK_STEP};return render()},
  'book-more':()=>{book.shown+=BOOK_STEP;return render()},
  'question-tab':el=>questionTab(el),
  'toggle-filters':()=>{filtersOpen=!filtersOpen;return render()},
  'clear-filters':()=>applyFilters({...NO_FILTERS,role:filters.role,order:filters.order}),
  'drop-filter':el=>{const {key,value}=el.dataset;return applyFilters({[key]:key==='text'?'':key==='explained'?false:filters[key].filter(v=>v!==value)})},
  'all-roles':el=>{const box=document.querySelector('#home-all');box.hidden=!box.hidden;el.setAttribute('aria-expanded',String(!box.hidden));if(!box.hidden)box.scrollIntoView({behavior:'smooth',block:'start'})},
  'change-goal':()=>modal('Meta por dia',`<p>Quantas questões você quer responder por dia?</p><div class="goal-options">${GOALS.map(n=>`<button class="tab ${n===goal?'active':''}" data-action="set-goal" data-goal="${n}" aria-pressed="${n===goal}">${n} questões</button>`).join('')}</div>`),
  'set-goal':async el=>{goal=Number(el.dataset.goal);await put('goal',goal);stamp('goal');dialog.close();await render();toast('Meta de '+goal+' questões por dia.')},
  'perf-range':el=>{perf.range=el.dataset.range;if(perf.range==='custom'&&!perf.from&&!perf.to){perf.to=dayKey(new Date());perf.from=shiftDay(perf.to,-29)}return render()},
  'perf-apply':()=>{const from=document.querySelector('#perf-from').value,to=document.querySelector('#perf-to').value;if(!from||!to)throw Error('Escolha as duas datas.');if(from>to)throw Error('A data De precisa vir antes da data Até.');Object.assign(perf,{from,to});return render()},
  'perf-day':el=>{document.querySelector('.day-detail').textContent=el.dataset.label},
  'perf-disc':async el=>{perf.disc=el.dataset.id;await render();window.scrollTo?.(0,0)},
  'perf-book':el=>{book={tab:'open',disc:el.dataset.id,subject:'',shown:BOOK_STEP};return navigate('mistakes')},
  'practice-subject':async el=>{const {disc:id,subject}=el.dataset,qs=(await questions(id)).filter(q=>q.subject===subject);if(!qs.length)throw Error('Este conteúdo não tem questões disponíveis.');return startSession({mode:'practice',label:shortTitle(id)+', '+subject,questions:mix(qs)})},
};
const ADMIN_FEATURES={
  'remove-feedback':()=>confirmModal('Desligar o formulário?','Os alunos passam a copiar o texto e enviar por conta própria. As respostas já recebidas continuam no Google.',async()=>{await saveContent([['feedback',null]]);feedbackForm=null;toast('Formulário desligado.')},'Desligar'),
  'new-contest':()=>contestModal(),
  'edit-contest':el=>contestModal(contests.find(c=>c.id===el.dataset.id)),
  'toggle-contest':async el=>{const next=structuredClone(contests),c=next.find(x=>x.id===el.dataset.id);c.visible=!c.visible;await saveContests(next);await render()},
  'delete-contest':el=>{const c=contests.find(x=>x.id===el.dataset.id);return confirmModal('Excluir concurso?',`${esc(c.name)} e seus cargos serão removidos. As questões continuam no banco.`,async()=>{await saveContests(contests.filter(x=>x.id!==c.id));toast('Concurso excluído.')},'Excluir concurso')},
  'new-role':el=>roleModal(el.dataset.id),
  'edit-role':el=>roleModal(el.dataset.id,contests.find(c=>c.id===el.dataset.id).roles.find(r=>r.id===el.dataset.role)),
  'copy-role':async el=>{const next=structuredClone(contests),c=next.find(x=>x.id===el.dataset.id),r=structuredClone(c.roles.find(x=>x.id===el.dataset.role));r.id='cargo-'+uid();r.name+=' (cópia)';c.roles.push(r);await saveContests(next);await render();roleModal(c.id,r)},
  'delete-role':el=>{const r=contests.find(c=>c.id===el.dataset.id).roles.find(x=>x.id===el.dataset.role);return confirmModal('Excluir cargo?',`${esc(r.name)} será removido deste concurso.`,async()=>{const next=structuredClone(contests),c=next.find(x=>x.id===el.dataset.id);c.roles=c.roles.filter(x=>x.id!==r.id);await saveContests(next);toast('Cargo excluído.')},'Excluir cargo')},
  'copy-prompt':copyPrompt,
  'check-ai':checkAI,
  'copy-fix':()=>copyText(fixPrompt(aiContext(),ai.result.errors),'Pedido de correção copiado. Envie na mesma conversa da IA.'),
  'copy-continue':()=>copyText(continuePrompt({...aiContext(),remaining:ai.result.remaining},ai.result.last),'Pedido copiado. Envie na mesma conversa da IA.'),
  'approve-draft':async el=>{const q=drafts.find(x=>x.id===el.dataset.id);if(q.needsSubject||q.needsImage)throw Error('Complete o que falta antes de aprovar.');await saveQuestion({...q,draftId:q.id});await render();toast('Questão aprovada.')},
  'edit-draft':el=>{const q=drafts.find(x=>x.id===el.dataset.id);editorDraft={...structuredClone(q),draftId:q.id,...(q.needsSubject?{subject:''}:{})};return navigate('editor')},
  'delete-draft':el=>confirmModal('Excluir esta questão?','Ela sai da lista de revisão e não entra no banco.',async()=>{await saveDrafts(drafts.filter(x=>x.id!==el.dataset.id));toast('Questão excluída.')},'Excluir questão'),
  'forget-token':async()=>{githubToken='';github={repo:github.repo,branch:github.branch};await put('github',github);await render();toast('Chave removida deste navegador.')},
};
document.addEventListener('input',e=>{if(e.target.closest?.('#ai-form'))refreshPrompt();if(e.target.id==='ai-pasted')ai.pasted=e.target.value});
document.addEventListener('change',e=>{
  if(!e.target.closest?.('#ai-form'))return;
  if(['ai-role','ai-disc'].includes(e.target.id)||e.target.name==='mode'){
    readAIForm();if(e.target.id!=='ai-disc'&&e.target.name!=='mode'){const x=aiRole();ai.disciplineId=x?.r.blocks[0]?.disciplineId??ai.disciplineId;if(x?.c.format)ai.type=x.c.format}
    if(e.target.name!=='mode')ai.subject='';ai.result=null;render();
  }else refreshPrompt();
});
async function loadFeatures(){
  await applyReset(manifest.resetId);
  sync=await get('sync')??{base:'',dirty:!!await get('catalog')};
  // Quem administra em outro aparelho recebe o que já foi publicado, sem perder alterações pendentes.
  if(!window.__SEED__&&!sync.dirty&&(manifest.revision??'')>(sync.base??'')){await dropLocalContent();sync={base:manifest.revision,dirty:false};await put('sync',sync)}
  contests=await get('contests')??structuredClone(manifest.contests??[]);
  feedbackForm=await get('feedback');if(feedbackForm===undefined)feedbackForm=manifest.feedback??null;
  studentName=await get('studentName')??'';cloud={...structuredClone(CLOUD0),...await get('cloud')};
  goal=Number(await get('goal'))||20;await loadNotes();filters={...NO_FILTERS,...await get('studyFilters')};target=await get('target')??null;drafts=await get('drafts')??[];
  github=await get('github')??github;githubToken=github.token??'';
}

// ---------- Conta do aluno ----------
// O estudo funciona sem conta. Com ela, o progresso deste aparelho vai para a nuvem e volta nos outros.
const CLOUD0={user:null,since:0,notesAt:0,notesSent:'',t:{},sent:{},resets:{}};
let account=null,profile=null,cloud=structuredClone(CLOUD0),cloudState='idle',cloudTimer=null,cloudQueue=Promise.resolve(),cloudAt=0,sessionAt=0;
const lastReset=()=>Math.max(0,...Object.values(cloud.resets).map(t=>Date.parse(t)||0));
const answerDate=()=>new Date(Math.max(Date.now(),lastReset()+1)).toISOString();
function stamp(key){cloud.t={...cloud.t,[key]:new Date().toISOString()};put('cloud',cloud).catch(()=>{});queueSync()}
function queueSync(wait=4000){if(!account)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>syncNow().catch(()=>{}),wait)}
const savedSession=async()=>{const s=await get('session');return s?{...s,elapsed:await get('elapsed')??0}:null};
const kept=h=>{const at=Date.parse(h.date);return !(at<=Date.parse(cloud.resets['*']??0)||at<=Date.parse(cloud.resets[h.disciplineId]??0))};
function setCloud(state){cloudState=state;const el=document.querySelector('[data-cloud]');if(el)el.innerHTML=cloudLine()}
const cloudLine=()=>({busy:'Salvando na sua conta…',error:'Sem conexão. O que você responder fica neste aparelho e sobe depois.'})[cloudState]??(cloudAt?'Salvo na sua conta às '+new Date(cloudAt).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'Progresso salvo na sua conta');
function syncNow(options={}){const run=cloudQueue.then(()=>syncOnce(options));cloudQueue=run.catch(()=>{});return run}
async function syncOnce({leaving=false}={}){
  if(!account)return false;clearTimeout(cloudTimer);
  if(!leaving)await flushNotes();setCloud('busy');let changed=false,more=true;
  try{
    while(more){
      const pending=history.filter(h=>!h.up).slice(0,leaving?100:1000),settings={},values={target,goal,session:await savedSession()};
      for(const k of ['target','goal','session'])if(cloud.t[k]&&cloud.t[k]!==cloud.sent[k]&&(k!=='session'||leaving||Date.now()-sessionAt>30000||!values.session))settings[k]={v:values[k]??null,t:cloud.t[k]};
      const newNotes=Object.fromEntries(Object.entries(notes).filter(([,n])=>n.date>cloud.notesSent));
      const body={since:cloud.since,notes_since:cloud.notesAt,have:cloud.t,settings,notes:newNotes,answers:pending.map(h=>({id:h.id,question_id:h.questionId??'',discipline_id:h.disciplineId,subject:h.subject??'',selected:h.selected??null,correct:h.correct,at:h.date}))};
      const d=await accountCall('rpc/sync_progress',{body:{payload:body},keepalive:leaving&&JSON.stringify(body).length<60000});
      if(!account)return false;
      // Daqui até gravar não há espera: nada que o aluno fizer neste meio-tempo se perde.
      cloud={...cloud,since:d.since,notesAt:d.notes_at,resets:d.resets??{},sent:{...cloud.sent}};
      for(const k of Object.keys(settings)){cloud.sent[k]=settings[k].t;if(k==='session')sessionAt=Date.now()}
      const sentDates=Object.values(newNotes).map(n=>n.date).sort();if(sentDates.length)cloud.notesSent=sentDates.at(-1);
      const up=new Set(pending.map(h=>h.id)),known=new Set(history.map(h=>h.id)),added=d.answers.filter(a=>!known.has(a.id)).map(a=>({id:a.id,questionId:a.question_id,disciplineId:a.discipline_id,subject:a.subject,...(a.selected==null?{}:{selected:a.selected}),correct:a.correct,date:new Date(a.at).toISOString(),up:1}));
      const total=history.length,next=[...history.map(h=>up.has(h.id)?{...h,up:1}:h),...added].filter(kept);
      if(added.length||next.length!==total){changed=true;next.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))}
      history=next;
      for(const [id,n] of Object.entries(d.notes))if(!notes[id]||n.date>notes[id].date){notes={...notes,[id]:{text:n.text,date:n.date}};changed=true}
      const entries=[['history',history],['notes',notes]];
      for(const [k,x] of Object.entries(d.settings)){
        if(x.t<=(cloud.t[k]??''))continue;
        if(k==='session'){if(playerVisible())continue;const {elapsed=0,...s}=x.v??{};entries.push(['session',x.v?s:null],['elapsed',elapsed])}
        if(k==='target'){target=x.v;entries.push(['target',x.v])}
        if(k==='goal'&&x.v){goal=Number(x.v)||20;entries.push(['goal',goal])}
        cloud.t={...cloud.t,[k]:x.t};cloud.sent[k]=x.t;changed=true;if(k==='session')entries.reload=true;
      }
      entries.push(['cloud',cloud]);await writeMany(entries);
      if(entries.reload){session=null;studyPlayer=false;await loadSession().catch(()=>{})}
      more=!leaving&&(d.more||history.some(h=>!h.up)&&pending.length===1000);
    }
    cloudAt=Date.now();setCloud('idle');
  }catch(e){
    if(e.expired){account=accountUser();if(!account){forgetMe();setCloud('idle');toast('Sua sessão terminou. Entre novamente para continuar salvando.');if(!playerVisible())await render()}}
    setCloud('error');throw e;
  }
  if(changed&&!leaving&&!playerVisible()&&!dialog.open&&!document.activeElement?.closest?.('input,textarea'))await render();
  return changed;
}
async function clearProgress(){
  history=[];notes={};target=null;goal=20;session=null;studyPlayer=false;studentName='';profile=null;cloud=structuredClone(CLOUD0);
  try{localStorage.removeItem(NOTE_COPY)}catch{}
  await writeMany([['history',history],['notes',notes],['target',null],['goal',goal],['session',null],['elapsed',0],['studentName',''],['cloud',cloud]]);
}
async function openAccount(justIn=false){
  account=accountUser();if(!account)return;
  if(cloud.user&&cloud.user!==account.id)await clearProgress();
  if(cloud.user!==account.id){
    const now=new Date().toISOString();cloud={...structuredClone(CLOUD0),user:account.id,t:{}};
    // No primeiro login deste aparelho, cargo e meta da conta valem mais; a rodada aberta aqui continua.
    if(target)cloud.t.target='1';if(goal!==20)cloud.t.goal='1';if((await savedSession())?.refs?.length)cloud.t.session=now;
    history=history.map(({up,...h})=>h);await writeMany([['cloud',cloud],['history',history]]);
  }
  try{
    refreshMe().catch(()=>{});const changed=await syncNow();
    const rows=await accountCall('profiles?select=name,phone,wants_news&id=eq.'+account.id,{method:'GET'});profile=rows?.[0]??null;
    if(justIn){if(profile){if(!studentName){studentName=profile.name;await put('studentName',studentName)}await render();toast('Olá, '+profile.name.split(' ')[0]+'! Seu progresso está na sua conta.')}else{await render();profileModal()}}
    else if(!changed)refreshAccountButton();
  }catch(e){if(justIn)toast(e.message)}
}
const phoneText=p=>!p?'':p.replace(/^(\d{2})(\d{4,5})(\d{4})$/,'($1) $2-$3');
const accountName=()=>profile?.name||account?.name||account?.email||'Aluno';
const accountFace=()=>persona()?avatarSvg(persona().avatar,null):esc(accountName().trim()[0].toUpperCase());
const accountButton=()=>window.__SEED__?`<div class="avatar" aria-label="Projeto Questões">${PQ}</div>`:account?`<button class="avatar account-avatar" data-action="open-account" aria-label="Minha conta">${accountFace()}</button>`:`<button class="btn small primary" data-action="login-google">${icon('user')}Entrar</button>`;
function refreshAccountButton(){const el=document.querySelector('.topright .account-avatar');if(el)el.outerHTML=accountButton()}
const accountFoot=()=>account?`<div class="local-label">${icon('check')}Conta conectada</div><p data-cloud>${cloudLine()}</p><button class="sidelink" data-action="open-account">Minha conta</button>`:`<div class="local-label">${icon('monitor')}Seu progresso está salvo</div><p>Sem conta: ${FREE_DAY} questões por dia.<br>Com conta: sem limite, de graça.</p>${window.__SEED__?'':`<button class="sidelink" data-action="login-google">Entrar e usar em qualquer aparelho</button>`}`;
function accountModal(body){modal('',body);dialog.classList.add('account')}
const checkItem=t=>`<li>${icon('check')}${t}</li>`;
function loginModal(heading='Salve seu progresso na sua conta',text='É grátis e sem limite de questões.'){
  if(insideApp()){
    const android=/Android/i.test(navigator.userAgent);
    return accountModal(`<div class="account-mark">${PQ}</div><h2>Abra no navegador para entrar</h2><p class="muted">O Google não permite entrar por dentro do Instagram e de outros aplicativos.</p>${android?`<a class="btn primary wide" href="intent://${esc(location.host+location.pathname)}#Intent;scheme=https;package=com.android.chrome;end">Abrir no Chrome</a>`:'<p>Toque nos <strong>três pontinhos</strong> no canto da tela e escolha <strong>Abrir no navegador</strong>.</p>'}<button class="btn wide" data-action="copy-address">Copiar o endereço</button><button class="btn wide plain" data-action="close-dialog">Continuar sem conta</button>${history.length?'<p class="fine">O que você respondeu aqui continua salvo neste aplicativo, mas não passa para o navegador. Entre por lá e siga estudando na sua conta.</p>':''}`);
  }
  accountModal(`<div class="account-mark">${PQ}</div><h2>${heading}</h2><p class="muted">${text}</p><ul>${checkItem('Continue de onde parou em qualquer aparelho')}${checkItem('Não perca o caderno de erros se trocar de celular')}${checkItem('Sem criar senha nova')}</ul><button class="btn wide google" data-action="go-google"><img src="google.svg" width="20" height="20" alt="">Continuar com o Google</button><button class="btn wide plain" data-action="close-dialog">Continuar sem conta</button><p class="fine">Guardamos seu nome, seu e-mail e seu progresso. <a href="privacidade.html" target="_blank" rel="noopener">Política de privacidade</a></p>`);
}
// ---------- Mudança de endereço ----------
// O navegador guarda o progresso por endereço. Quem ainda abre o endereço antigo leva tudo para o novo pelo link:
// os dados vão depois do "#", que não é enviado a nenhum servidor.
const OLD_SITE='https://oluanmaquino.github.io',NEW_SITE='https://questoes.aquinosistemas.dev/',MOVE_MARK='#trazer=';
const newSiteReady=()=>new Promise(done=>{const img=new Image(),t=setTimeout(()=>done(false),8000);img.onload=()=>{clearTimeout(t);done(true)};img.onerror=()=>{clearTimeout(t);done(false)};img.src=NEW_SITE+'icone.png?'+Date.now()});
async function pipe(bytes,stream){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())}
async function packMove(data){
  let bytes=new TextEncoder().encode(JSON.stringify(data)),kind='j';
  if(window.CompressionStream){bytes=await pipe(bytes,new CompressionStream('gzip'));kind='g'}
  let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return kind+btoa(text).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
async function unpackMove(text){
  let bytes=Uint8Array.from(atob(text.slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  if(text[0]==='g')bytes=await pipe(bytes,new DecompressionStream('gzip'));
  return JSON.parse(new TextDecoder().decode(bytes));
}
// Conta o acesso ao abrir e a cada 4 minutos com a página à vista. O endereço antigo não conta: ele só leva ao novo.
function countVisits(source){
  if(location.origin===OLD_SITE)return;
  registerVisit({source,role:target?.roleId,open:true});
  const again=()=>{if(!document.hidden&&visitIsOld())registerVisit({source,role:target?.roleId})};
  setInterval(again,60000);document.addEventListener('visibilitychange',again);
}
let moveSource='Direto';
// No endereço antigo aparece só o aviso, para todos. A exceção é a entrada de quem administra.
async function oldAddress(from,source){
  moveSource=source;
  if(location.origin!==OLD_SITE||isAdmin||ADMIN_ROUTES.has(from)||from==='login'||!await newSiteReady())return false;
  const has=history.length||Object.keys(notes).length,host=new URL(NEW_SITE).host;await endBoot();
  root.innerHTML=`<main class="moved"><section class="panel"><div class="account-mark">${PQ}</div><h1>O Projeto Questões mudou de endereço</h1><p>Agora estamos em</p><strong class="moved-host">${host}</strong>${history.length?`<p>${history.length===1?'A questão que você já respondeu vai':`As <b>${nf(history.length)} questões</b> que você já respondeu vão`} junto, com o caderno de erros e as anotações.</p>`:has?'<p>Suas anotações vão junto.</p>':'<p>Salve o novo endereço nos seus favoritos.</p>'}<button class="btn primary wide" data-action="${has?'go-move':'go-new'}">Ir para o novo endereço</button><p class="fine">Este endereço antigo não é mais atualizado.</p></section></main>`;
  return true;
}
async function goMove(){
  await flushNotes();if(account)await syncNow().catch(()=>{});
  const data={v:1,history:history.map(h=>[h.id,h.questionId,h.disciplineId,h.subject,h.selected??null,h.correct?1:0,Date.parse(h.date)]),notes,target,goal,studentName,session:await savedSession()};
  const packed=await packMove(data);localStorage.setItem('pq-mudou','1');location.assign(NEW_SITE+'?de='+encodeURIComponent(moveSource)+MOVE_MARK+packed);
}
async function receiveMove(){
  if(!location.hash.startsWith(MOVE_MARK))return null;
  const text=location.hash.slice(MOVE_MARK.length);window.history.replaceState(null,'',location.pathname);
  if(document.referrer&&new URL(document.referrer).origin!==OLD_SITE||localStorage.getItem('pq-chegou'))return null;
  const d=await unpackMove(text);if(d?.v!==1||!Array.isArray(d.history))return null;
  const known=new Set(history.map(h=>h.id)),added=[];
  for(const [id,questionId,disciplineId,subject,selected,correct,at] of d.history){
    if(typeof id!=='string'||!id||id.length>64||known.has(id)||typeof disciplineId!=='string'||!Number.isFinite(at))continue;
    known.add(id);added.push({id,questionId:String(questionId??''),disciplineId,subject:String(subject??''),...(Number.isInteger(selected)?{selected}:{}),correct:correct===1,date:new Date(Math.min(at,Date.now())).toISOString()});
  }
  const nextNotes={...notes};for(const [id,n] of Object.entries(cleanNotes(d.notes??{})))if(!nextNotes[id]||n.date>nextNotes[id].date)nextNotes[id]=n;
  history=[...history,...added].sort((x,y)=>Date.parse(x.date)-Date.parse(y.date));notes=nextNotes;
  const entries=[['history',history],['notes',notes]];cloud={...cloud,notesSent:''};
  const now=new Date().toISOString();
  if(!target&&typeof d.target?.contestId==='string'&&typeof d.target.roleId==='string'){target={contestId:d.target.contestId,roleId:d.target.roleId};entries.push(['target',target]);cloud.t={...cloud.t,target:'1'}}
  if(goal===20&&[10,30,50].includes(d.goal)){goal=d.goal;entries.push(['goal',goal]);cloud.t={...cloud.t,goal:'1'}}
  if(!studentName&&typeof d.studentName==='string'){studentName=d.studentName.slice(0,80);entries.push(['studentName',studentName])}
  if(d.session?.refs?.length&&!await get('session')){const {elapsed=0,...s}=d.session;entries.push(['session',s],['elapsed',elapsed]);cloud.t={...cloud.t,session:now}}
  entries.push(['cloud',cloud]);await writeMany(entries);localStorage.setItem('pq-chegou','1');
  return {answers:added.length,notes:Object.keys(notes).length};
}
function arrivedModal(n){
  if(account)return toast('Seu progresso chegou e está na sua conta.');
  if(insideApp())return modal('Seu progresso chegou',`<p>${n.answers?`<strong>${plural(n.answers,'resposta','respostas')}</strong> já estão neste endereço.`:'Suas anotações já estão neste endereço.'} Continue estudando de onde parou.</p>`,`<button class="btn primary" data-action="close-dialog">Continuar</button>`);
  loginModal(`Seu progresso chegou${n.answers?': '+plural(n.answers,'resposta','respostas'):''}`,'Agora entre para salvar na sua conta e não perder mais.');
}
// Sugestão de apelido: primeiro nome e a inicial do sobrenome. O aluno pode trocar antes de salvar.
const nickIdea=name=>{const p=String(name??'').replace(/[^\p{L}0-9 ._-]/gu,'').trim().split(/\s+/);return ((p[0]??'')+(p.length>1?' '+p.at(-1)[0].toUpperCase()+'.':'')).slice(0,20)};
const nickPreview=(avatar,nick)=>`${avatarSvg(avatar,null)}<div><strong>${esc(nick||'Seu apelido')}</strong><small>É assim que os outros alunos veem você.</small></div>`;
function profileModal(why=''){
  const p=profile??{name:account.name,phone:'',wants_news:false},ids=Object.keys(AVATARS).filter(k=>k!=='adm'||isStaff()).sort((a,b)=>(b==='adm')-(a==='adm')),me=persona()??(isStaff()?{nick:'Projeto Questões',avatar:'adm'}:{nick:nickIdea(p.name||account.name),avatar:ids[Math.floor(Math.random()*ids.length)]});
  modal('Meu perfil',`<form id="profile-form">${why?`<p class="muted">${why}</p>`:''}<fieldset class="avatars"><legend>Sua imagem</legend>${ids.map(id=>`<label title="${esc(AVATARS[id][0])}"><input type="radio" name="avatar" value="${id}" ${id===me.avatar?'checked':''}>${avatarSvg(id)}</label>`).join('')}</fieldset>${field('Apelido *','nick',me.nick,'Como quer aparecer','input','maxlength="20" autocomplete="nickname"')}<p class="field-help">É o que aparece nos comentários. De 3 a 20 letras.</p><div class="nick-preview" aria-live="polite">${nickPreview(me.avatar,me.nick)}</div>${field('Seu nome *','profile-name',p.name,'Seu nome','input','maxlength="80" autocomplete="name"')}<p class="field-help">Só você e a equipe veem.</p>${field('Celular com DDD (opcional)','profile-phone',phoneText(p.phone),'(38) 99999-9999','input','type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20"')}<label class="choice-check"><input type="checkbox" name="news" ${p.wants_news?'checked':''}><span>Quero receber avisos de concursos novos e promoções pelo celular</span></label><p class="muted" style="font-size:.85rem">Usamos o celular só para esses avisos. Você pode mudar isso quando quiser, em Minha conta.</p><button type="submit" class="btn primary">${icon('check')}Salvar</button></form>`);
}
document.addEventListener('input',e=>{const f=e.target.form;if(f?.id==='profile-form'&&['nick','avatar'].includes(e.target.name))f.querySelector('.nick-preview').innerHTML=nickPreview(f.elements.avatar.value,f.elements.nick.value.trim())});
async function submitProfile(f){
  const fd=new FormData(f),name=String(fd.get('profile-name')).trim().replace(/\s+/g,' '),phone=String(fd.get('profile-phone')).replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,''),news=fd.get('news')==='on';
  const nick=String(fd.get('nick')).trim().replace(/\s+/g,' '),avatar=String(fd.get('avatar'));
  if(nick.length<3)throw Error('O apelido precisa ter de 3 a 20 letras.');if(!name)throw Error('Escreva o seu nome.');if(phone&&!/^[1-9]\d{9,10}$/.test(phone))throw Error('Confira o celular: DDD e número, como (38) 99999-9999.');if(news&&!phone)throw Error('Para receber os avisos, informe o celular.');
  const row={id:account.id,name,phone:phone||null,wants_news:news,updated_at:new Date().toISOString(),...(news!==!!profile?.wants_news?{news_changed_at:new Date().toISOString()}:{})};
  if(nick!==persona()?.nick||avatar!==persona()?.avatar)setPersona(await accountCall('rpc/save_persona',{body:{nick,avatar}}));
  await accountCall('profiles?on_conflict=id',{body:row,prefer:'resolution=merge-duplicates,return=minimal'});
  profile={name,phone:phone||null,wants_news:news};if(!studentName){studentName=name;await put('studentName',name)}
  dialog.close();await render();toast('Perfil salvo.');
}
function myAccount(){
  accountModal(`<div class="account-who"><div class="avatar">${accountFace()}</div><div><strong>${esc(persona()?.nick??accountName())}</strong><small>${esc(account.email)}</small></div></div><div class="account-ok">${icon('check')}<span data-cloud>${cloudLine()}</span></div><button class="btn wide" data-action="sync-now">Atualizar agora</button><button class="btn wide" data-action="edit-profile">Meu perfil e avisos</button><button class="btn wide" data-action="logout-account">Sair da conta</button><button class="btn wide plain danger" data-action="delete-account">Excluir minha conta e meus dados</button><p class="fine"><a href="privacidade.html" target="_blank" rel="noopener">Política de privacidade</a></p>`);
}
const accountCard=()=>window.__SEED__?'':account?`<section class="panel formpanel sectiongap"><h2>Seu progresso em qualquer aparelho</h2><p class="muted" data-cloud>${cloudLine()}</p><p class="inline-status">Entre com ${esc(account.email)} no outro aparelho e continue de onde parou.</p></section>`:`<section class="panel formpanel sectiongap"><h2>Acompanhe seu desempenho em qualquer aparelho</h2><p class="muted">Entre com o Google e suas respostas, o caderno de erros e as anotações ficam salvos na sua conta.</p><div class="actions"><button class="btn primary" data-action="login-google">${icon('user')}Entrar</button></div></section>`;
function resetCard(){
  if(!history.length)return '';const ids=[...new Set(history.map(h=>h.disciplineId))].sort((a,b)=>title(a).localeCompare(title(b),'pt-BR'));
  return `<section class="panel formpanel sectiongap" id="reset-stats"><h2>Zerar estatísticas</h2><p class="muted">Apaga as respostas, o desempenho e o caderno de erros para você começar de novo. Anotações, cargo e meta continuam.</p><div class="actions"><label class="inline-field">O que zerar<select id="reset-scope"><option value="">Tudo</option>${ids.map(id=>`<option value="${esc(id)}">${esc(title(id))}</option>`).join('')}</select></label><button class="btn danger" data-action="reset-stats">${icon('trash')}Zerar</button></div></section>`;
}
async function resetStats(id){
  if(account){await syncNow();const run=cloudQueue.then(async()=>{const resets=await accountCall('rpc/reset_progress',{body:id?{discipline:id}:{}});cloud={...cloud,resets}});cloudQueue=run.catch(()=>{});await run;history=history.filter(kept)}
  else history=id?history.filter(h=>h.disciplineId!==id):[];
  const entries=[['history',history],['cloud',cloud]];
  if(!id){session=null;studyPlayer=false;entries.push(['session',null],['elapsed',0])}
  await writeMany(entries);if(!id&&account)stamp('session');perf={...perf,range:'all',disc:''};toast(id?'Matéria zerada.':'Estatísticas zeradas. Bom recomeço!');
}
Object.assign(FEATURES,{
  'login-google':()=>loginModal(),
  'login-free':()=>freeModal(),
  'login-page':()=>loginModal('Entre para continuar','É grátis e o que você já respondeu vai junto.'),
  'go-new':()=>location.assign(NEW_SITE+'?de='+encodeURIComponent(moveSource)),
  'go-move':el=>{el.disabled=true;return goMove()},
  'go-google':()=>startLogin(),
  'copy-address':()=>copyText(location.origin+location.pathname,'Endereço copiado. Cole no Chrome ou no Safari.'),
  'open-account':()=>myAccount(),
  'edit-profile':async()=>{if(!profile)profile=(await accountCall('profiles?select=name,phone,wants_news&id=eq.'+account.id,{method:'GET'}))?.[0]??null;profileModal()},
  'sync-now':async()=>{await syncNow();toast('Tudo atualizado.')},
  'logout-account':async()=>{
    const leave=async()=>{await endLogin();account=null;forgetMe();await clearProgress();toast('Você saiu. Seu progresso continua salvo na conta.')};
    try{await syncNow()}catch(e){if(account)return confirmModal('Sair sem salvar?','Não foi possível salvar as últimas respostas na sua conta. Se sair agora, elas serão apagadas deste aparelho.',leave,'Sair mesmo assim')}
    dialog.close();await leave();await navigate('dashboard',true);
  },
  'delete-account':()=>confirmModal('Excluir sua conta?','Seu nome, seu e-mail, seu celular, seus comentários e todo o seu progresso serão apagados para sempre, da conta e deste aparelho.',async()=>{await accountCall('rpc/delete_account',{body:{}});dropLogin();account=null;forgetMe();await clearProgress();toast('Conta excluída.')},'Excluir para sempre'),
  'reset-stats':()=>{const id=document.querySelector('#reset-scope').value,n=history.filter(h=>!id||h.disciplineId===id).length;return confirmModal(id?'Zerar '+title(id)+'?':'Zerar todas as estatísticas?',`${n===1?'Será apagada':'Serão apagadas'} <strong>${plural(n,'resposta','respostas')}</strong>${id?' desta matéria':', junto com a rodada em andamento'}${account?', em todos os seus aparelhos':''}. Não dá para desfazer.`,()=>resetStats(id),'Zerar')},
});
Object.assign(FORMS,{'profile-form':submitProfile,'social-form':submitComment});PUBLIC_FORMS.add('profile-form').add('social-form');
// Abre a questão de um aviso do sino, sem mexer na rodada em andamento.
async function noticeModal(id,item,discipline){
  if(session?.mode==='simulation'&&!session.finished&&session.questions.some(q=>q.id===id))return toast('Esta questão está no seu simulado em andamento. Finalize para ver os comentários.');
  const q=(disc(discipline)?(await questions(discipline)).find(x=>x.id===id):null)??await findQuestion(id);if(!q)return toast('Esta questão não está mais no banco.');
  modal(esc(shortTitle(q.disciplineId)),`<div class="notice-question">${originLabel(q)?`<div class="questionmeta">${originLabel(q)}</div>`:''}${supportBlock(q,false)}${statementBlock(q)}<div class="options">${q.options.map((o,i)=>`<div class="option-row ${i===q.answer?'correct':''}"><div class="option-answer"><span class="option-letter">${q.type==='ce'?'CE'[i]:'ABCDE'[i]}</span><span class="option-text">${rich(o)}</span></div></div>`).join('')}</div>${socialSlot(q)}</div>`);
  dialog.scrollTop=0;showComment(id,item);
}
Object.assign(FEATURES,SOCIAL_ACTIONS);
startSocial({toast,subject:title,open:noticeModal,changed:refreshAccountButton,login:()=>loginModal('Entre para participar','Com a conta você comenta, curte e recebe aviso quando alguém responder.'),profile:async()=>{if(!persona())await refreshMe().catch(()=>{});if(!persona())profileModal('Escolha uma imagem e um apelido para participar dos comentários.');else toast('Tudo certo. Toque de novo para enviar.')}});
document.addEventListener('visibilitychange',()=>{if(!account)return;if(document.hidden){if(history.some(h=>!h.up)||['target','goal','session'].some(k=>cloud.t[k]!==cloud.sent[k]))flushNotes().then(()=>syncNow({leaving:true})).catch(()=>{})}else if(Date.now()-cloudAt>60000)queueSync(300)});
window.addEventListener('online',()=>queueSync(500));

init();
