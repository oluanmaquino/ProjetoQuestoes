// Comunidade: avatares, porcentagem das alternativas, comentários, curtidas e avisos do sino.
import {esc} from './core.js?v=30';
import {accountUser,accountCall,openCall} from './conta.js?v=30';
import {EDITOR_MAX,editorHtml,readEditor,richHtml,startEditor} from './editor.js?v=30';

export const AVATARS={
  coruja:['Coruja','#5b7a3a','<path d="M24 30l12 8h28l12-8-2 26a24 26 0 0 1-48 0z" fill="#8a6242"/><ellipse cx="50" cy="76" rx="17" ry="13" fill="#d9bd97"/><path d="M42 72l4 4 4-4 4 4 4-4M45 80l5 4 5-4" stroke="#8a6242" stroke-width="2.2" fill="none"/><circle cx="38" cy="48" r="13" fill="#f4e6cd"/><circle cx="62" cy="48" r="13" fill="#f4e6cd"/><circle cx="39" cy="48" r="6.5" fill="#1d1f1c"/><circle cx="40.5" cy="46.4" r="2.08" fill="#fff"/><circle cx="61" cy="48" r="6.5" fill="#1d1f1c"/><circle cx="62.5" cy="46.4" r="2.08" fill="#fff"/><path d="M45.5 56h9L50 65z" fill="#f0a93b"/>'],
  capivara:['Capivara','#e3b968','<circle cx="29" cy="33" r="7" fill="#6f4a2d"/><circle cx="71" cy="33" r="7" fill="#6f4a2d"/><path d="M27 48c0-14 10-19 23-19s23 5 23 19v20c0 12-9 18-23 18s-23-6-23-18z" fill="#9b6a42"/><rect x="33" y="54" width="34" height="29" rx="13" fill="#7d5233"/><circle cx="34" cy="46" r="4" fill="#1d1f1c"/><circle cx="35.5" cy="44.4" r="1.28" fill="#fff"/><circle cx="66" cy="46" r="4" fill="#1d1f1c"/><circle cx="67.5" cy="44.4" r="1.28" fill="#fff"/><ellipse cx="43.5" cy="62" rx="3" ry="2.2" fill="#2b1b10"/><ellipse cx="56.5" cy="62" rx="3" ry="2.2" fill="#2b1b10"/><path d="M50 67v6M43 75q7 4 14 0" stroke="#2b1b10" stroke-width="2.4" stroke-linecap="round" fill="none"/>'],
  onca:['Onça','#3d6b66','<circle cx="28" cy="32" r="9" fill="#eaa63c"/><circle cx="72" cy="32" r="9" fill="#eaa63c"/><circle cx="28" cy="32" r="4.5" fill="#5a3a17"/><circle cx="72" cy="32" r="4.5" fill="#5a3a17"/><circle cx="50" cy="54" r="29" fill="#eaa63c"/><g fill="#5a3a17"><circle cx="50" cy="32" r="3"/><circle cx="40" cy="35" r="2.6"/><circle cx="60" cy="35" r="2.6"/><circle cx="26.5" cy="54" r="2.8"/><circle cx="73.5" cy="54" r="2.8"/><circle cx="30" cy="65" r="2.6"/><circle cx="70" cy="65" r="2.6"/><circle cx="50" cy="40.5" r="2.2"/></g><ellipse cx="50" cy="68" rx="16" ry="12" fill="#fbeccb"/><circle cx="37" cy="50" r="4.6" fill="#1d1f1c"/><circle cx="38.5" cy="48.4" r="1.472" fill="#fff"/><circle cx="63" cy="50" r="4.6" fill="#1d1f1c"/><circle cx="64.5" cy="48.4" r="1.472" fill="#fff"/><path d="M44.5 60h11L50 66z" fill="#5a3a17"/><path d="M50 67q-4 6.4 -8 0M50 67q4 6.4 8 0" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
  lobo:['Lobo-guará','#cfd9c0','<path d="M20 14l19 24-15 10zM80 14L61 38l15 10z" fill="#c4622d"/><path d="M25 23l9 14-7 5zM75 23l-9 14 7 5z" fill="#33231a"/><path d="M24 44c4-10 14-13 26-13s22 3 26 13c-2 16-12 24-19 38-2 5-12 5-14 0-7-14-17-22-19-38z" fill="#d9743a"/><path d="M31 54c9 2 13 9 14 20 1 8 9 8 10 0 1-11 5-18 14-20-3 10-9 18-13 28-2 5-10 5-12 0-4-10-10-18-13-28z" fill="#f7e8d4"/><circle cx="38" cy="49" r="4.2" fill="#1d1f1c"/><circle cx="39.5" cy="47.4" r="1.344" fill="#fff"/><circle cx="62" cy="49" r="4.2" fill="#1d1f1c"/><circle cx="63.5" cy="47.4" r="1.344" fill="#fff"/><ellipse cx="50" cy="77" rx="5.5" ry="4" fill="#33231a"/>'],
  arara:['Arara','#f0c65a','<path d="M26 92V46a24 24 0 0 1 48 0v46z" fill="#2f77b5"/><path d="M38 30c4-10 14-12 20-9-4 1-6 4-6 8z" fill="#2f77b5"/><path d="M50 40c12-4 24 3 24 16S64 74 54 72z" fill="#fdf4dc"/><path d="M60 47h9M59 53h12" stroke="#c9b98d" stroke-width="1.8" stroke-linecap="round"/><path d="M46 42c-14-2-24 6-24 17 0 6 3 10 7 12 0-8 6-10 15-10 6 0 8-16 2-19z" fill="#2a2c2b"/><path d="M36 70c4 3 9 2 11-6" fill="#46494a"/><circle cx="57" cy="45" r="4.6" fill="#1d1f1c"/><circle cx="58.5" cy="43.4" r="1.472" fill="#fff"/><path d="M26 92V78c10 6 14 10 16 14z" fill="#f2a93a"/>'],
  tucano:['Tucano','#c65b4a','<path d="M46 92V50a22 22 0 0 1 44 0v42z" fill="#232625" transform="translate(-6 0)"/><circle cx="60" cy="54" r="15" fill="#fbf5e6"/><path d="M56 41C34 32 10 40 9 60c0 5 2 9 5 11 4-9 18-11 42-9 5-6 5-16 0-21z" fill="#f29c2f"/><path d="M9 60c0 5 2 9 5 11 2-5 6-7 12-8-3-7-3-15 0-21C16 44 9 51 9 60z" fill="#232625"/><path d="M26 58c10-3 20-3 31-2" stroke="#c4701b" stroke-width="2.2" fill="none"/><circle cx="62" cy="46" r="7" fill="#4aa3c7"/><circle cx="62" cy="46" r="4" fill="#1d1f1c"/><circle cx="63.5" cy="44.4" r="1.28" fill="#fff"/>'],
  tatu:['Tatu','#8fb5bd','<path d="M36 26c-5-11-14-10-14-1 0 7 6 12 12 13zM64 26c5-11 14-10 14-1 0 7-6 12-12 13z" fill="#a98568"/><path d="M22 52c0-18 12-27 28-27s28 9 28 27c0 7-3 11-3 11H25s-3-4-3-11z" fill="#7a5c46"/><path d="M50 25v24M36 29l5 21M64 29l-5 21M24 44c8 5 44 5 52 0M29 34c8 4 34 4 42 0" stroke="#a98568" stroke-width="2.2" fill="none"/><path d="M27 53c7-5 39-5 46 0 0 14-13 20-17 32-2 4-10 4-12 0-4-12-17-18-17-32z" fill="#d1ad8b"/><circle cx="37" cy="58" r="4.2" fill="#1d1f1c"/><circle cx="38.5" cy="56.4" r="1.344" fill="#fff"/><circle cx="63" cy="58" r="4.2" fill="#1d1f1c"/><circle cx="64.5" cy="56.4" r="1.344" fill="#fff"/><ellipse cx="50" cy="83" rx="5" ry="3.6" fill="#5a3f2f"/>'],
  mico:['Mico','#7f9f5d','<path d="M22 36C10 30 8 48 16 58c4 5 10 4 12 0zM78 36c12-6 14 12 6 22-4 5-10 4-12 0z" fill="#fbf5e6"/><circle cx="50" cy="52" r="28" fill="#5a4636"/><path d="M50 36c10-9 23 0 21 15-2 15-10 27-21 27S31 66 29 51c-2-15 11-24 21-15z" fill="#e9c9a2"/><path d="M44 27l6-8 6 8 1 10H43z" fill="#fbf5e6"/><circle cx="39.5" cy="51" r="4.6" fill="#1d1f1c"/><circle cx="41" cy="49.4" r="1.472" fill="#fff"/><circle cx="60.5" cy="51" r="4.6" fill="#1d1f1c"/><circle cx="62" cy="49.4" r="1.472" fill="#fff"/><path d="M47 61h6" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M42 68q8 7 16 0" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
  jabuti:['Jabuti','#f1f0df','<path d="M14 66c0-24 15-38 36-38s36 14 36 38z" fill="#6b5130"/><g fill="#e2ab45"><path d="M42 36h16l5 11-13 8-13-8z"/><path d="M22 52l11-1 6 11H18z"/><path d="M78 52l-11-1-6 11h21z"/></g><rect x="10" y="63" width="80" height="8" rx="4" fill="#4d3920"/><path d="M33 72c0-12 8-17 17-17s17 5 17 17-7 18-17 18-17-6-17-18z" fill="#7f9f5d"/><circle cx="41.5" cy="70" r="3.9" fill="#1d1f1c"/><circle cx="43" cy="68.4" r="1.248" fill="#fff"/><circle cx="58.5" cy="70" r="3.9" fill="#1d1f1c"/><circle cx="60" cy="68.4" r="1.248" fill="#fff"/><path d="M43 80q7 5 14 0" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
  sapo:['Sapo','#e58f6a','<circle cx="32" cy="34" r="12" fill="#6fa04a"/><circle cx="68" cy="34" r="12" fill="#6fa04a"/><ellipse cx="50" cy="59" rx="33" ry="26" fill="#6fa04a"/><path d="M22 66c8 12 48 12 56 0-1 13-13 20-28 20S23 79 22 66z" fill="#d7e6b0"/><circle cx="32" cy="33" r="8" fill="#fff"/><circle cx="68" cy="33" r="8" fill="#fff"/><circle cx="33" cy="34" r="4.6" fill="#1d1f1c"/><circle cx="34.5" cy="32.4" r="1.472" fill="#fff"/><circle cx="67" cy="34" r="4.6" fill="#1d1f1c"/><circle cx="68.5" cy="32.4" r="1.472" fill="#fff"/><path d="M28 60q22 16 44 0" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="46" cy="52" r="1.4" fill="#2f4a1c"/><circle cx="54" cy="52" r="1.4" fill="#2f4a1c"/><circle cx="25" cy="58" r="3.5" fill="#ef9a86"/><circle cx="75" cy="58" r="3.5" fill="#ef9a86"/>'],
  caramelo:['Cachorro caramelo','#6d8fb3','<path d="M25 32c-12 0-14 22-8 32 4 5 11 2 12-5l4-22zM75 32c12 0 14 22 8 32-4 5-11 2-12-5l-4-22z" fill="#a8682f"/><path d="M26 50c0-15 10-22 24-22s24 7 24 22c0 19-9 34-24 34S26 69 26 50z" fill="#d6924f"/><ellipse cx="50" cy="68" rx="14" ry="14" fill="#f3dab6"/><circle cx="38" cy="50" r="4.6" fill="#1d1f1c"/><circle cx="39.5" cy="48.4" r="1.472" fill="#fff"/><circle cx="62" cy="50" r="4.6" fill="#1d1f1c"/><circle cx="63.5" cy="48.4" r="1.472" fill="#fff"/><ellipse cx="50" cy="61" rx="6" ry="4.3" fill="#2b1b10"/><path d="M45 72h10v5a5 5 0 0 1-10 0z" fill="#e4736b"/><path d="M50 65v5M41 70q9 5 18 0" stroke="#1d1f1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
  gato:['Gato','#b58fb0','<path d="M23 20l20 13-18 16zM77 20L57 33l18 16z" fill="#3a3d42"/><path d="M27 27l9 7-8 7zM73 27l-9 7 8 7z" fill="#e59b9b"/><ellipse cx="50" cy="56" rx="29" ry="26" fill="#3a3d42"/><ellipse cx="38" cy="52" rx="7.5" ry="8" fill="#d6e07a"/><ellipse cx="62" cy="52" rx="7.5" ry="8" fill="#d6e07a"/><ellipse cx="38" cy="52" rx="2.6" ry="6" fill="#1d1f1c"/><ellipse cx="62" cy="52" rx="2.6" ry="6" fill="#1d1f1c"/><path d="M46 63h8l-4 4z" fill="#e59b9b"/><path d="M50 67q-3 5-7 2M50 67q3 5 7 2M20 60l12 2M20 68l12-1M80 60l-12 2M80 68l-12-1" stroke="#c9ccd1" stroke-width="2" stroke-linecap="round" fill="none"/>'],
  // Só quem administra pode usar. O banco confere.
  adm:['Administrador','#6f8f52','<path d="M20 14l19 24-15 10zM80 14L61 38l15 10z" fill="#c4622d"/><path d="M25 23l9 14-7 5zM75 23l-9 14 7 5z" fill="#33231a"/><path d="M24 44c4-10 14-13 26-13s22 3 26 13c-2 16-12 24-19 38-2 5-12 5-14 0-7-14-17-22-19-38z" fill="#d9743a"/><path d="M31 54c9 2 13 9 14 20 1 8 9 8 10 0 1-11 5-18 14-20-3 10-9 18-13 28-2 5-10 5-12 0-4-10-10-18-13-28z" fill="#f7e8d4"/><circle cx="38" cy="49" r="4.2" fill="#1d1f1c"/><circle cx="39.5" cy="47.4" r="1.34" fill="#fff"/><circle cx="62" cy="49" r="4.2" fill="#1d1f1c"/><circle cx="63.5" cy="47.4" r="1.34" fill="#fff"/><ellipse cx="50" cy="77" rx="5.5" ry="4" fill="#33231a"/><path d="M25.9 40.03h24.19q1.45 13.23 -6.05 17.99q-6.65 3.7 -12.7 0q-7.5 -5.29 -5.44 -17.99z" fill="#0d0f0e" stroke="#0d0f0e" stroke-width="2.4" stroke-linejoin="round"/><path d="M74.1 40.03h-24.19q-1.45 13.23 6.05 17.99q6.65 3.7 12.7 0q7.5 -5.29 5.44 -17.99z" fill="#0d0f0e" stroke="#0d0f0e" stroke-width="2.4" stroke-linejoin="round"/><path d="M47.68 41.94h4.65M25.9 42.15l-5 -2M74.1 42.15l5 -2" stroke="#0d0f0e" stroke-width="3.6" stroke-linecap="round"/><path d="M31.95 47.44l5.08 -4.45M56.92 47.44l5.08 -4.45" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>']
};
let avatarSerial=0;
export function avatarSvg(id,label=''){
  const [name,back,art]=AVATARS[id]??AVATARS.coruja,clip='av'+(++avatarSerial);
  return `<svg class="av" viewBox="0 0 100 100" ${label===null?'aria-hidden="true"':`role="img" aria-label="${esc(label||name)}"`}><clipPath id="${clip}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#${clip})"><rect width="100" height="100" fill="${back}"/>${art}</g></svg>`;
}

// ---------- Estado ----------
const SOC_MIN=5,SOC_SHOWN=3,SOC_REPLIES=2,SOC_REASONS=['Ofensa','Propaganda','Informação errada','Outro motivo'];
let socApp={},socMe=null,socNotices=[],socFresh=0,socMeAt=0;
const socData=new Map(),socQuestions=new Map(),socDrafts=new Map(),socAll=new Set(),socSort=new Map();
let socOpen={menu:'',ask:'',reply:'',mark:''},socQueue=new Set(),socTimer=null;
const socCount=(n,one,many)=>n.toLocaleString('pt-BR')+' '+(n===1?one:many);
export const isStaff=()=>!!socMe?.staff;
export const persona=()=>socMe?.persona??null;
export function socialAgo(t){
  const m=Math.floor((Date.now()-new Date(t))/6e4);
  return m<1?'agora':m<60?`há ${m} min`:m<1440?`há ${Math.floor(m/60)} h`:m<2880?'ontem':m<43200?`há ${Math.floor(m/1440)} dias`:new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'});
}
const socIcon={
  heart:'<path d="M12 20s-7.5-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>',
  dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
};
// Selo de verificado de quem administra a plataforma.
const socSeal='<svg class="cm-seal" viewBox="0 0 24 24" role="img" aria-label="Verificado"><path d="M12 1.500l2.700 2 3.300-.4 1.300 3.100 3.100 1.300-.4 3.300 2 2.700-2 2.700.4 3.300-3.100 1.300-1.300 3.100-3.300-.4-2.700 2-2.700-2-3.300.4-1.300-3.100L1.600 19.500l.4-3.300-2-2.700 2-2.700-.4-3.300 3.100-1.300L6 3.100l3.300.4z" transform="translate(1.200 -.3) scale(.9)"/><path class="ck" d="M7.500 12.200l3 3 6-6.400"/></svg>';
const socSvg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${socIcon[k]}</svg>`;

// ---------- Porcentagem ----------
// Só a primeira resposta em cada questão conta. Sem conexão, ela espera no aparelho e vai depois.
const SOC_PICKS='pq-respostas-fila',SOC_WHO='pq-respostas-id';
const socStored=()=>{try{const x=JSON.parse(localStorage.getItem(SOC_PICKS));return Array.isArray(x)?x:[]}catch{return []}};
let socSending=Promise.resolve();
export function countPicks(rows){
  if(['localhost','127.0.0.1',''].includes(location.hostname)||!rows.length)return;
  try{localStorage.setItem(SOC_PICKS,JSON.stringify([...socStored(),...rows.map(r=>({q:r.questionId,s:r.selected}))].slice(-400)))}catch{return}
  sendPicks();
}
export function sendPicks(){
  socSending=socSending.then(async()=>{
    const items=socStored().slice(0,200);if(!items.length)return;
    let visitor=localStorage.getItem(SOC_WHO);if(!visitor){visitor=crypto.randomUUID();localStorage.setItem(SOC_WHO,visitor)}
    await openCall('send_picks',{payload:{visitor,items}});
    localStorage.setItem(SOC_PICKS,JSON.stringify(socStored().slice(items.length)));
  }).catch(()=>{});
  return socSending;
}
function statsHtml(id){
  const q=socQuestions.get(id),d=socData.get(id);if(!q)return '';
  if(!d)return '<p class="cm-note">Carregando…</p>';if(!d.picks)return socFail(id,d);
  const list=Array.from({length:q.size},(_,i)=>d.picks[i]??0),total=list.reduce((a,b)=>a+b,0),head=`<div class="stats-head"><h3>Como os alunos responderam</h3><small>${socCount(total,'pessoa','pessoas')}</small></div>`;
  if(total<SOC_MIN)return head+`<p class="cm-note">A porcentagem aparece quando ${SOC_MIN} pessoas responderem esta questão. ${SOC_MIN-total===1?'Falta 1.':`Faltam ${SOC_MIN-total}.`}</p>`;
  return head+list.map((n,i)=>{const p=Math.round(100*n/total);return `<div class="stats-row ${i===q.answer?'right':''}"><b>${q.ce?'CE'[i]:'ABCDE'[i]}</b><i><u style="width:${p}%"></u></i><span>${p}%</span></div>`}).join('')+'<p class="cm-note">Conta só a primeira resposta de cada pessoa.</p>';
}
// Porcentagem ao lado de cada alternativa, depois de responder.
function shareText(id,i){const p=socData.get(id)?.picks;if(!p)return '';const total=Object.values(p).reduce((a,b)=>a+b,0);return total<SOC_MIN?'':Math.round(100*(p[i]??0)/total)+'%'}
export function pickShare(q,i){if(socOff())return '';socKnow(q);const t=shareText(q.id,i);return `<span class="option-share" data-share="${esc(q.id)}" data-index="${i}" title="Alunos que marcaram esta alternativa" ${t?'':'hidden'}>${t}</span>`}
const socFail=(id,d)=>`<p class="cm-note">${esc(d.error)} <button class="cm-more" data-action="soc-again" data-id="${esc(id)}">Tentar de novo</button></p>`;

// ---------- Comentários ----------
const socFind=id=>{for(const [q,d] of socData)for(const c of d.comments??[]){if(c.id===id)return {q,c,root:c};const r=c.replies.find(x=>x.id===id);if(r)return {q,c:r,root:c}}return null};
const socMine=()=>persona()?avatarSvg(persona().avatar,null):avatarSvg('coruja',null);
function socBox(key,q,label){
  const rich=socDrafts.get(key)??'';
  return `<form class="cm-form ${rich?'filled':''}" id="social-form" data-question="${esc(q)}" data-key="${esc(key)}">${editorHtml(key,label,rich)}<div class="cm-send"><small><span data-left>0</span>/${EDITOR_MAX.toLocaleString('pt-BR')}</small>${key===q?'':'<button type="button" class="btn small ghost" data-action="soc-cancel">Cancelar</button>'}<button type="submit" class="btn small primary">${key===q?'Comentar':'Responder'}</button></div></form>`;
}
function socCounter(form){const {rich,text}=readEditor(form.querySelector('.ed-area')),n=form.querySelector('[data-left]');form.classList.toggle('filled',!!text);n.textContent=text.length.toLocaleString('pt-BR');n.parentNode.classList.toggle('over',text.length>EDITOR_MAX);return {rich,text}}
function socItem(c,q,root){
  if(c.deleted)return `<p class="cm-gone">Comentário apagado</p>`;
  const ask=socOpen.ask===c.id,signed=!!accountUser();
  return `<div class="cm-one ${socOpen.mark===c.id?'mark':''}" data-comment="${esc(c.id)}">${avatarSvg(c.avatar,null)}<div class="cm-text"><div class="cm-top"><strong>${esc(c.nick)}</strong>${c.staff?socSeal+'<span class="cm-team">Administrador</span>':''}<small>${socialAgo(c.at)}</small><button class="cm-dots" data-action="soc-menu" data-id="${esc(c.id)}" aria-expanded="${socOpen.menu===c.id}" aria-label="Opções do comentário de ${esc(c.nick)}">${socSvg('dots')}</button></div>${ask?`<div class="cm-ask">${c.mine?`<p>Apagar este comentário?</p><button class="btn small danger" data-action="soc-delete" data-id="${esc(c.id)}">Apagar</button>`:`<p>Por que você quer denunciar?</p>${SOC_REASONS.map(r=>`<button class="btn small" data-action="soc-report" data-id="${esc(c.id)}" data-reason="${r}">${r}</button>`).join('')}`}<button class="btn small ghost" data-action="soc-close">Cancelar</button></div>`:socOpen.menu===c.id?`<div class="cm-ask">${c.mine?`<button class="btn small danger" data-action="soc-ask" data-id="${esc(c.id)}">Apagar</button>`:c.reported?'<p>Você já denunciou este comentário.</p>':`<button class="btn small" data-action="soc-ask" data-id="${esc(c.id)}">Denunciar</button>`}<button class="btn small ghost" data-action="soc-close">Fechar</button></div>`:''}<div class="cm-body">${c.to?`<b class="cm-to">@${esc(c.to)}</b> `:''}${richHtml(c.rich,c.body)}</div><div class="cm-acts"><button class="cm-like ${c.liked?'on':''}" data-action="soc-like" data-id="${esc(c.id)}" aria-pressed="${!!c.liked}" aria-label="${c.mine?'Curtidas':c.liked?'Descurtir':'Curtir'}: ${c.likes}" ${c.mine?'disabled':''}>${socSvg('heart')}${c.likes||''}</button><button data-action="soc-reply" data-id="${esc(c.id)}">Responder</button></div>${socOpen.reply===c.id&&signed?socBox('r:'+c.id,q,'Responder a '+esc(c.nick)):''}</div></div>`;
}
function socThread(c,q){
  const all=socAll.has(c.id)||c.replies.length<=SOC_REPLIES,list=all?c.replies:c.replies.slice(0,SOC_REPLIES),rest=c.replies.length-list.length;
  return `<li>${socItem(c,q,c)}${c.replies.length?`<ul class="cm-replies">${list.map(r=>`<li>${socItem(r,q,c)}</li>`).join('')}${rest?`<li><button class="cm-more" data-action="soc-all" data-id="${esc(c.id)}">Ver mais ${socCount(rest,'resposta','respostas')}</button></li>`:''}</ul>`:''}</li>`;
}
const socTotal=d=>(d?.comments??[]).reduce((n,c)=>n+(c.deleted?0:1)+c.replies.length,0);
function socialHtml(id){
  const d=socData.get(id);
  if(!d)return '<h3>Comentários</h3><p class="cm-note">Carregando…</p>';
  if(d.error)return '<h3>Comentários</h3>'+socFail(id,d);
  const total=socTotal(d),recent=socSort.get(id)==='new',list=recent?[...d.comments].sort((a,b)=>b.at.localeCompare(a.at)):d.comments,all=socAll.has(id)||list.length<=SOC_SHOWN,shown=all?list:list.slice(0,SOC_SHOWN);
  const write=!accountUser()?`<button class="btn small" data-action="soc-login">Entrar para comentar</button>`:persona()?.blocked?'<p class="cm-note">Sua conta não pode participar dos comentários.</p>':`<div class="cm-new">${socMine()}${socBox(id,id,'Escreva uma dica ou dúvida')}</div>`;
  return `<div class="cm-head"><h3>Comentários${total?` <span class="badge green">${total}</span>`:''}</h3>${d.comments.length>1?`<button class="cm-more" data-action="soc-sort" data-id="${esc(id)}" aria-label="Ordem: ${recent?'mais recentes':'mais curtidos'}. Trocar.">${recent?'Mais recentes':'Mais curtidos'} ⇅</button>`:''}</div>${write}${list.length?`<ul class="cm-list">${shown.map(c=>socThread(c,id)).join('')}</ul>${all?'':`<button class="cm-more" data-action="soc-all" data-id="${esc(id)}">Ver mais ${socCount(list.length-shown.length,'comentário','comentários')}</button>`}`:'<p class="cm-note">Ninguém comentou ainda.</p>'}`;
}
// Redesenha sem mexer no campo em que a pessoa está escrevendo.
function socPaint(id){
  const n=socTotal(socData.get(id));
  for(const el of document.querySelectorAll('[data-count]'))if(el.dataset.count===id){el.textContent=n||'';el.hidden=!n}
  for(const el of document.querySelectorAll('[data-share]'))if(el.dataset.share===id){const t=shareText(id,el.dataset.index);el.textContent=t;el.hidden=!t}
  for(const el of document.querySelectorAll('[data-stats]'))if(el.dataset.stats===id){const html=statsHtml(id);if(el.innerHTML!==html)el.innerHTML=html}
  for(const el of document.querySelectorAll('[data-social]')){
    if(el.dataset.social!==id)continue;
    const forms=new Map([...el.querySelectorAll('.cm-form')].map(f=>[f.dataset.key,f])),active=document.activeElement?.closest?.('.ed-area'),sel=active&&el.contains(active)?getSelection():null,at=sel?.rangeCount?[sel.anchorNode,sel.anchorOffset,sel.focusNode,sel.focusOffset]:null;
    el.innerHTML=socialHtml(id);
    for(const f of el.querySelectorAll('.cm-form')){const old=forms.get(f.dataset.key);if(old)f.replaceWith(old);else socCounter(f)}
    if(at&&el.contains(active)){active.focus({preventScroll:true});try{getSelection().setBaseAndExtent(...at)}catch{}}
  }
}
const socPaintAll=()=>{for(const id of new Set([...document.querySelectorAll('[data-social]')].map(el=>el.dataset.social)))socPaint(id)};

// Lugares na tela. Só aparecem depois de responder; quem chama decide isso.
const socOff=()=>!!window.__SEED__;
const socKnow=q=>socQuestions.set(q.id,{size:q.options.length,answer:q.answer,ce:q.type==='ce',discipline:q.disciplineId});
export function statsSlot(q){if(socOff())return '';socKnow(q);return `<div class="stats" data-stats="${esc(q.id)}">${statsHtml(q.id)}</div>`}
export function socialSlot(q){if(socOff())return '';socKnow(q);return `<section class="social" data-social="${esc(q.id)}" aria-label="Comentários">${socialHtml(q.id)}</section>`}

// Marca na aba com a quantidade de comentários. Quem leva "data-watch" faz a busca quando aparece na tela.
export function commentCount(q){if(socOff())return '';socKnow(q);const n=socTotal(socData.get(q.id));return `<em data-count="${esc(q.id)}" ${n?'':'hidden'}>${n||''}</em>`}

// Busca só o que aparece na tela, juntando várias questões no mesmo pedido.
async function socLoad(){
  const ids=[...socQueue].slice(0,20);ids.forEach(id=>socQueue.delete(id));if(!ids.length)return;
  const who=accountUser()?.id;
  try{
    await sendPicks();const d=await openCall('question_social',{questions:ids});if(who!==accountUser()?.id)return;
    for(const id of ids)if(d?.[id])socData.set(id,{...d[id],at:Date.now()});
  }catch(e){for(const id of ids)if(!socData.get(id)?.comments)socData.set(id,{error:e.offline?'Sem conexão.':'Não foi possível carregar agora.',at:0})}
  ids.forEach(socPaint);if(socQueue.size)socLoad();
}
function socAskFor(id){
  const d=socData.get(id);if(d&&Date.now()-d.at<60000)return;
  if(d?.error)socData.delete(id);socQueue.add(id);clearTimeout(socTimer);socTimer=setTimeout(socLoad,60);
}
let socSeen=null;
const socWatch=()=>{for(const el of document.querySelectorAll('[data-social]:not([data-on]),[data-watch]:not([data-on])')){el.dataset.on='';socSeen.observe(el)}};

// ---------- Sino ----------
export const bellButton=()=>socOff()||!accountUser()?'':`<button class="bell" data-action="soc-bell" aria-label="Notificações${socFresh?`: ${socCount(socFresh,'nova','novas')}`:''}" aria-expanded="${!!document.querySelector('.notices')}">${socSvg('bell')}${socFresh?`<b>${socFresh>99?'99+':socFresh}</b>`:''}</button>`;
const socBell=()=>{const el=document.querySelector('.bell');if(el)el.outerHTML=bellButton()};
export async function refreshMe(){
  if(socOff()||!accountUser())return null;const who=accountUser().id;socMeAt=Date.now();
  const d=await accountCall('rpc/my_social',{body:{}});if(accountUser()?.id!==who)return null;
  const had=JSON.stringify(persona());socMe=d;socNotices=d.rows??[];socFresh=d.fresh??0;socBell();socApp.changed?.();if(had!==JSON.stringify(persona()))socPaintAll();return d;
}
export function forgetMe(){socMe=null;socNotices=[];socFresh=0;socData.clear();socDrafts.clear();socAll.clear();closeNotices()}
export function setPersona(p){socMe={...(socMe??{}),persona:{...(persona()??{}),...p}};for(const d of socData.values())for(const c of d.comments??[])for(const x of [c,...c.replies])if(x.mine)Object.assign(x,p);socPaintAll()}
export function closeNotices(){const el=document.querySelector('.notices');if(el){el.remove();socBell()}}
function openNotices(){
  if(document.querySelector('.notices'))return closeNotices();
  const box=document.createElement('section');box.className='notices';box.setAttribute('aria-label','Notificações');
  box.innerHTML=`<h2>Notificações</h2>${socNotices.length?`<ul>${socNotices.map(n=>`<li><button class="${n.fresh?'fresh':''}" data-action="soc-go" data-question="${esc(n.question)}" data-discipline="${esc(n.discipline)}" data-id="${esc(n.item)}">${avatarSvg(n.avatar,null)}<span><strong>${esc(n.nick)}</strong>${n.staff?socSeal:''}${n.kind==='reply'?' respondeu: ':n.people>1?` e <strong>mais ${socCount(n.people-1,'pessoa','pessoas')}</strong> curtiram seu comentário: `:' curtiu seu comentário: '}<q>${esc(n.body)}${n.body.length>=90?'…':''}</q><small>${socialAgo(n.at)}${n.discipline?' · '+esc(socApp.subject(n.discipline)):''}</small></span></button></li>`).join('')}</ul>`:'<p class="cm-note">Quando alguém curtir ou responder um comentário seu, aparece aqui.</p>'}`;
  document.body.append(box);const top=document.querySelector('.topbar')?.getBoundingClientRect().bottom??70;box.style.top=Math.max(8,top+8)+'px';
  if(socFresh){socFresh=0;accountCall('rpc/notices_seen',{body:{}}).then(()=>{socNotices=socNotices.map(n=>({...n,fresh:false}))}).catch(()=>{})}
  socBell();
}
export function showComment(question,item){
  const place=()=>{
    const f=socFind(item);if(!f)return false;socAll.add(question);socAll.add(f.root.id);socOpen={...socOpen,mark:item};socPaint(question);
    const el=[...document.querySelectorAll('dialog [data-comment]')].find(x=>x.dataset.comment===item);if(!el)return false;
    el.scrollIntoView({block:'center'});return true};
  socData.delete(question);socAskFor(question);let n=0;const t=setInterval(()=>{if(place()||++n>40)clearInterval(t)},150);
}

// ---------- Ações ----------
const socReady=()=>{
  if(!accountUser()){socApp.login();return false}
  if(!persona()){socApp.profile();return false}
  return true;
};
export const SOCIAL_ACTIONS={
  'soc-bell':()=>openNotices(),
  'soc-go':el=>{closeNotices();return socApp.open(el.dataset.question,el.dataset.id,el.dataset.discipline)},
  'soc-login':()=>socApp.login(),
  'soc-again':el=>{socData.delete(el.dataset.id);socAskFor(el.dataset.id);socPaint(el.dataset.id)},
  'soc-all':el=>{const q=el.closest('[data-social]').dataset.social;socAll.add(el.dataset.id);socPaint(q)},
  'soc-sort':el=>{const id=el.dataset.id;socSort.set(id,socSort.get(id)==='new'?'':'new');socPaint(id)},
  'soc-menu':el=>{const id=el.dataset.id;socOpen={...socOpen,menu:socOpen.menu===id?'':id,ask:''};socPaintAll()},
  'soc-ask':el=>{if(!socFind(el.dataset.id)?.c.mine&&!socReady())return;socOpen={...socOpen,menu:'',ask:el.dataset.id};socPaintAll()},
  'soc-close':()=>{socOpen={...socOpen,menu:'',ask:''};socPaintAll()},
  'soc-reply':el=>{if(!socReady())return;const id=el.dataset.id;socOpen={...socOpen,reply:socOpen.reply===id?'':id,menu:'',ask:''};socPaintAll();[...document.querySelectorAll('[data-draft-key]')].find(x=>x.dataset.draftKey==='r:'+id)?.focus()},
  'soc-cancel':()=>{socDrafts.delete('r:'+socOpen.reply);socOpen={...socOpen,reply:''};socPaintAll()},
  'soc-like':async el=>{
    if(!socReady())return;const f=socFind(el.dataset.id);if(!f)return;const {c,q}=f,was={liked:c.liked,likes:c.likes};
    c.liked=!c.liked;c.likes+=c.liked?1:-1;socPaint(q);
    try{c.likes=await accountCall('rpc/comment_like',{body:{item:c.id,liked:c.liked}});socPaint(q)}catch(e){Object.assign(c,was);socPaint(q);throw e}
  },
  'soc-delete':async el=>{
    const f=socFind(el.dataset.id);if(!f)return;await accountCall('rpc/comment_delete',{body:{item:f.c.id}});
    const d=socData.get(f.q);
    if(f.c===f.root){if(f.c.replies.length)Object.assign(f.c,{deleted:true,body:''});else d.comments=d.comments.filter(x=>x!==f.c)}
    else{f.root.replies=f.root.replies.filter(x=>x!==f.c);if(f.root.deleted&&!f.root.replies.length)d.comments=d.comments.filter(x=>x!==f.root)}
    socOpen={...socOpen,ask:''};socPaint(f.q);socApp.toast('Comentário apagado.');
  },
  'soc-report':async el=>{
    const f=socFind(el.dataset.id);if(!f)return;await accountCall('rpc/comment_report',{body:{item:f.c.id,reason:el.dataset.reason}});
    f.c.reported=true;socOpen={...socOpen,ask:''};socPaint(f.q);socApp.toast('Denúncia enviada. A equipe vai conferir.');
  },
};
export async function submitComment(form){
  const {question,key}=form.dataset,area=form.querySelector('.ed-area'),{rich,text}=readEditor(area);if(text.length<2)throw Error('Escreva o seu comentário.');if(text.length>EDITOR_MAX)throw Error(`O comentário passou do limite em ${socCount(text.length-EDITOR_MAX,'letra','letras')}.`);
  socDrafts.set(key,rich);if(!socReady())return;
  const target=key.startsWith('r:')?key.slice(2):null,c=await accountCall('rpc/comment_add',{body:{question,discipline:socQuestions.get(question)?.discipline??'',message:text,rich,target}}),d=socData.get(question);
  area.innerHTML='';socCounter(form);
  socDrafts.delete(key);
  if(d?.comments){if(c.parent){const root=d.comments.find(x=>x.id===c.parent);root?.replies.push(c);socAll.add(c.parent)}else d.comments=[c,...d.comments]}
  if(target)socOpen={...socOpen,reply:''};document.activeElement?.blur?.();socPaint(question);socApp.toast(target?'Resposta enviada.':'Comentário enviado.');
}
export function startSocial(app){
  socApp=app;if(socOff())return;
  socSeen=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){socSeen.unobserve(x.target);socAskFor(x.target.dataset.social??x.target.dataset.watch)}},{rootMargin:'300px'});
  new MutationObserver(socWatch).observe(document.body,{childList:true,subtree:true});socWatch();sendPicks();
  startEditor();
  // Os botões se recolhem um pouco depois: se sumissem na hora, a página andaria e o toque em outro botão se perderia.
  document.addEventListener('focusin',e=>e.target.closest?.('.cm-form')?.classList.add('open'));
  document.addEventListener('focusout',e=>{const form=e.target.closest?.('.cm-form');if(form)setTimeout(()=>{if(!form.contains(document.activeElement))form.classList.remove('open')},350)});
  document.addEventListener('input',e=>{const area=e.target.closest?.('.ed-area[data-draft-key]'),form=area?.closest('.cm-form');if(!form)return;const {rich,text}=socCounter(form);if(text)socDrafts.set(area.dataset.draftKey,rich);else socDrafts.delete(area.dataset.draftKey)});
  document.addEventListener('click',e=>{if(!e.target.closest('.notices,.bell'))closeNotices()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.notices')){closeNotices();document.querySelector('.bell')?.focus()}});
  const again=()=>{if(!document.hidden&&accountUser()&&Date.now()-socMeAt>150000&&!document.querySelector('.notices'))refreshMe().catch(()=>{})};
  setInterval(again,60000);document.addEventListener('visibilitychange',again);window.addEventListener('online',sendPicks);
}
