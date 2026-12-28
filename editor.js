// Campo de comentário com formatação: negrito, itálico, sublinhado, marca-texto e listas.
// O texto formatado usa só estas marcas, sem atributos. O banco recusa qualquer outra.
const ED_TAGS=/(<\/?(?:b|i|u|mark|ol|ul|li)>)/,ED_COLOR='#4d6137',ED_RGB='rgb(77, 97, 55)';
export const EDITOR_MAX=1000;
const edEsc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const edText=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
const edPlain=r=>edText(r.replace(/<\/?(?:b|i|u|mark)>/g,'').replace(/(?:<\/?(?:ol|ul|li)>)+/g,'\n')).trim();
// Monta o texto na tela: o que não é marca permitida vira texto, e o molde fecha marcas que ficaram abertas.
export function richHtml(rich,plain=''){
  if(!rich)return edEsc(plain);
  const box=document.createElement('template');box.innerHTML=String(rich).split(ED_TAGS).map((x,i)=>i%2?x:edEsc(edText(x))).join('');return box.innerHTML;
}
const edIcons={
  mark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14l8-9 3 3-9 8-3 .5zM8 16.500L6 19"/><path d="M4 21.500h16" stroke="#a8bc91" stroke-width="3"/></svg>',
  ol:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h10M10 12h10M10 18h10M3.500 4.500L5 4v5M3.500 14.500c.3-1 2-1 2 0S3.500 17 3.500 17.500H5.500"/></svg>',
  ul:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h10M10 12h10M10 18h10"/><path d="M5 6h.01M5 12h.01M5 18h.01" stroke-width="3.500"/></svg>',
};
const edTools=[['bold','Negrito','<b>B</b>'],['italic','Itálico','<i>I</i>'],['underline','Sublinhado','<u>U</u>'],['mark','Marca-texto',edIcons.mark],['insertOrderedList','Lista numerada',edIcons.ol],['insertUnorderedList','Lista com marcadores',edIcons.ul]];
const edInside=rich=>richHtml(rich).replace(/<mark>/g,`<span style="background-color:${ED_COLOR}">`).replace(/<\/mark>/g,'</span>');
export const editorHtml=(key,label,rich='')=>`<div class="ed"><div class="ed-tools" role="toolbar" aria-label="Formatação">${edTools.map(([f,t,h])=>`<button type="button" data-fmt="${f}" title="${t}" aria-label="${t}" aria-pressed="false" tabindex="-1">${h}</button>`).join('')}</div><div class="ed-area" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${label}" data-placeholder="${label}" data-draft-key="${edEsc(key)}">${edInside(rich)}</div></div>`;

const edClear=c=>!c||/^(transparent|inherit|initial|unset|rgba\(0, 0, 0, 0\))$/.test(c);
function edFlags(el,f){
  const n=el.tagName,s=el.style??{},r={...f};
  if(n==='B'||n==='STRONG')r.b=1;if(n==='I'||n==='EM')r.i=1;if(n==='U')r.u=1;if(n==='MARK')r.mark=1;
  if(s.fontWeight)r.b=s.fontWeight==='bold'||Number(s.fontWeight)>=600?1:0;if(s.fontStyle)r.i=s.fontStyle==='italic'?1:0;
  if(/underline/.test(s.textDecorationLine||s.textDecoration||''))r.u=1;if(s.backgroundColor)r.mark=edClear(s.backgroundColor)?0:1;
  return r;
}
// Lê o campo e devolve o texto com marcas e o texto simples.
export function readEditor(area){
  let out='';const block=()=>{if(out&&!/(\n|<li>|<\/[ou]l>)$/.test(out))out+='\n'};
  const walk=(node,f,list)=>{for(const c of node.childNodes){
    if(c.nodeType===3){let t=c.data.replace(/\u200b/g,'').replace(/\u00a0/g,' ');if(list)t=t.replace(/\n/g,' ');if(!t)continue;let h=edEsc(t);if(t.trim())for(const k of ['mark','u','i','b'])if(f[k])h=`<${k}>${h}</${k}>`;out+=h}
    else if(c.nodeType===1){const n=c.tagName;
      if(n==='BR'){if(!list&&c.nextSibling)out+='\n'}
      else if((n==='OL'||n==='UL')&&!list){out=out.replace(/\n$/,'');out+=`<${n.toLowerCase()}>`;walk(c,f,true);out+=`</${n.toLowerCase()}>`}
      else if(n==='LI'){if(!list){block();walk(c,edFlags(c,f),false);continue}if(node.closest('li')&&!/<li>$/.test(out))out+='</li>';if(!/<li>$/.test(out))out+='<li>';walk(c,edFlags(c,f),true);if(!/<\/li>$/.test(out))out+='</li>'}
      else if(n==='DIV'||n==='P'){if(list)walk(c,edFlags(c,f),list);else{block();const at=out.length;walk(c,edFlags(c,f),false);if(c.nextSibling&&(out.length>at||c.querySelector('br'))&&!/<\/[ou]l>$/.test(out))out+='\n'}}
      else walk(c,edFlags(c,f),list)}}};
  walk(area,{},false);
  out=out.replace(/<li>\s*<\/li>/g,'').replace(/<(ol|ul)><\/\1>/g,'');for(let was;was!==out;){was=out;out=out.replace(/<\/(b|i|u|mark)><\1>/g,'')}
  out=out.replace(/\n{3,}/g,'\n\n').trim();return {rich:out,text:edPlain(out)};
}
const edArea=()=>document.activeElement?.closest?.('.ed-area');
const edMarked=()=>{const v=document.queryCommandValue('hiliteColor')||document.queryCommandValue('backColor');return v===ED_RGB||v===ED_COLOR};
// Com o cursor parado, desligar o marca-texto significa continuar escrevendo fora dele.
function edLeaveMark(area){
  const sel=getSelection();if(!sel.isCollapsed||!edMarked())return false;
  let el=sel.anchorNode,out=null;for(;el&&el!==area;el=el.parentNode)if(el.nodeType===1&&(el.tagName==='MARK'||!edClear(el.style.backgroundColor)))out=el;
  if(!out)return false;const t=document.createTextNode('\u200b');out.after(t);sel.collapse(t,1);return true;
}
function edState(){
  const area=edArea();if(!area)return;
  for(const b of area.closest('.ed').querySelectorAll('[data-fmt]')){let on=false;try{on=b.dataset.fmt==='mark'?edMarked():document.queryCommandState(b.dataset.fmt)}catch{}b.setAttribute('aria-pressed',on)}
}
export function startEditor(){
  // O botão não pode tirar o cursor do texto.
  document.addEventListener('mousedown',e=>{if(e.target.closest('[data-fmt],.ed-tools'))e.preventDefault()});
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-fmt]');if(!b)return;const area=b.closest('.ed').querySelector('.ed-area');if(edArea()!==area)area.focus();
    document.execCommand('styleWithCSS',false,b.dataset.fmt==='mark');
    if(b.dataset.fmt==='mark'){if(!edLeaveMark(area)){const c=edMarked()?'transparent':ED_COLOR;if(!document.execCommand('hiliteColor',false,c))document.execCommand('backColor',false,c)}}else document.execCommand(b.dataset.fmt,false);
    edState();area.dispatchEvent(new Event('input',{bubbles:true}));
  });
  document.addEventListener('selectionchange',edState);
  document.addEventListener('paste',e=>{if(!e.target.closest?.('.ed-area'))return;e.preventDefault();document.execCommand('insertText',false,(e.clipboardData?.getData('text/plain')??'').replace(/\r/g,'').slice(0,EDITOR_MAX*2))});
  document.addEventListener('drop',e=>{if(e.target.closest?.('.ed-area'))e.preventDefault()});
  document.addEventListener('input',e=>{const area=e.target.closest?.('.ed-area');if(area&&!area.textContent.replace(/\u200b/g,'')&&!area.contains(getSelection().anchorNode?.data==='\u200b'?getSelection().anchorNode:null)&&!area.querySelector('li'))area.innerHTML=''},true);
}
