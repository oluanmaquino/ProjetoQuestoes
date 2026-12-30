// Conta do aluno: login com Google e chamadas ao Supabase. A chave abaixo é pública;
// quem protege os dados são as regras do banco, que só liberam a cada aluno o que é dele.
const CONTA_URL='https://bbejifprmlbgplufqfmx.supabase.co';
const CONTA_KEY='sb_publishable_2WQyDTbZRznBkIsZBv5KjQ_Nd3UWYEN';
const CONTA_LOCAL='pq-conta',CONTA_PEDIDO='pq-conta-pedido';
const contaRead=()=>{try{return JSON.parse(localStorage.getItem(CONTA_LOCAL))}catch{return null}};
const contaWrite=s=>{if(s)localStorage.setItem(CONTA_LOCAL,JSON.stringify(s));else localStorage.removeItem(CONTA_LOCAL)};
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');

export const accountUser=()=>contaRead()?.user??null;

function contaKeep(d){
  const m=d.user?.user_metadata??{},old=contaRead();
  contaWrite({access:d.access_token,refresh:d.refresh_token,expires:Date.now()+(d.expires_in??3600)*1000,user:d.user?{id:d.user.id,email:d.user.email??'',name:String(m.full_name??m.name??'').slice(0,80)}:old?.user});
}
async function contaAuth(path,body,headers={}){
  let r;try{r=await fetch(CONTA_URL+'/auth/v1/'+path,{method:'POST',headers:{apikey:CONTA_KEY,'Content-Type':'application/json',...headers},body:JSON.stringify(body??{})})}catch{throw Object.assign(Error('Sem conexão com a sua conta. Tente novamente.'),{offline:true})}
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(Error('Não foi possível entrar. Tente novamente.'),{status:r.status});
  return d;
}

// O Google não permite entrar pelo navegador interno do Instagram, do Facebook e de outros aplicativos.
export const insideApp=(ua=navigator.userAgent)=>/Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|musical_ly|; wv\)/i.test(ua);

// O Google devolve a pessoa direto a este endereço, com um comprovante de identidade (id_token) depois do "#".
// O banco confere o comprovante. O nonce impede que ele seja usado de novo e o state confirma que o pedido saiu daqui.
const GOOGLE_ID='345834183949-107dmmt7iq635plcg1mk1fd0g2nua732.apps.googleusercontent.com';
const contaHome=()=>location.origin+location.pathname.replace(/index\.html$/,'');
export async function startLogin(){
  if(!crypto.subtle)throw Error('Abra o site pelo endereço com https para entrar.');
  const random=()=>b64url(crypto.getRandomValues(new Uint8Array(32))),nonce=random(),state=random();
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nonce)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  localStorage.setItem(CONTA_PEDIDO,JSON.stringify({nonce,state,at:Date.now()}));
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:GOOGLE_ID,redirect_uri:contaHome(),response_type:'id_token',scope:'openid email profile',nonce:hash,state,prompt:'select_account'}));
}
// Volta do Google: troca o comprovante pelo acesso e limpa o endereço. Devolve true se entrou agora.
export async function finishLogin(){
  const p=new URLSearchParams(location.hash.slice(1)),token=p.get('id_token'),error=p.get('error');
  if(!p.has('state')||!token&&!error)return false;
  let asked=null;try{asked=JSON.parse(localStorage.getItem(CONTA_PEDIDO))}catch{}localStorage.removeItem(CONTA_PEDIDO);
  window.history.replaceState(null,'',location.pathname+location.search);
  if(error)throw Error(error==='access_denied'?'Você cancelou a entrada com o Google.':'Não foi possível entrar com o Google. Tente novamente.');
  if(!asked||asked.state!==p.get('state')||Date.now()-asked.at>36e5)throw Error('A entrada demorou ou não saiu deste navegador. Tente novamente.');
  contaKeep(await contaAuth('token?grant_type=id_token',{provider:'google',id_token:token,nonce:asked.nonce}));return true;
}

let contaRefresh=null;
async function contaToken(){
  const s=contaRead();if(!s)throw Object.assign(Error('Entre na sua conta para continuar.'),{expired:true});
  if(s.expires-Date.now()>60000)return s.access;
  contaRefresh??=(async()=>{try{contaKeep(await contaAuth('token?grant_type=refresh_token',{refresh_token:s.refresh}))}catch(e){
    const now=contaRead();if(now&&now.refresh!==s.refresh)return;
    if(e.status>=400&&e.status<500&&e.status!==429){contaWrite(null);throw Object.assign(Error('Sua sessão terminou. Entre novamente.'),{expired:true})}throw e}finally{contaRefresh=null}})();
  await contaRefresh;return contaRead().access;
}
// O código 22023 marca os avisos escritos para o aluno, como "Esse apelido já está em uso".
const contaError=(r,d,text)=>Object.assign(Error(r.status===401?'Sua sessão terminou. Entre novamente.':d?.code==='22023'&&d.message?d.message:text),{status:r.status,expired:r.status===401});
export async function accountCall(path,{method='POST',body,prefer,keepalive}={}){
  const token=await contaToken();let r;
  try{r=await fetch(CONTA_URL+'/rest/v1/'+path,{method,keepalive,headers:{apikey:CONTA_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})})}catch{throw Object.assign(Error('Sem conexão com a sua conta. Tente novamente.'),{offline:true})}
  const text=await r.text();let d=null;try{d=text?JSON.parse(text):null}catch{}
  if(!r.ok)throw contaError(r,d,'Não foi possível falar com a sua conta agora.');
  return d;
}
export async function endLogin(){const s=contaRead();contaWrite(null);if(s)await contaAuth('logout?scope=local',{},{Authorization:'Bearer '+s.access}).catch(()=>{})}
export function dropLogin(){contaWrite(null)}
// Chamada que também funciona sem conta. Com conta, o aviso ou feedback fica ligado a ela.
export async function openCall(name,body){
  if(contaRead())try{return await accountCall('rpc/'+name,{body})}catch(e){if(!e.expired)throw e}
  let r;try{r=await fetch(CONTA_URL+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:CONTA_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)})}catch{throw Object.assign(Error('Sem conexão. Tente novamente.'),{offline:true})}
  const d=await r.json().catch(()=>null);
  if(!r.ok)throw contaError(r,d,'Não foi possível enviar agora.');
  return d;
}

// ---------- Contagem de acessos ----------
// Um registro por aparelho e por dia, com um número sorteado. Não leva nome, e-mail nem respostas.
export const deviceKind=(ua=navigator.userAgent)=>/iPad|Tablet/i.test(ua)||(/Android/i.test(ua)&&!/Mobile/i.test(ua))?'Tablet':/Mobi|iPhone|Android/i.test(ua)?'Celular':'Computador';
export function visitSource(){
  const known=['Instagram','WhatsApp','Facebook','Google','Direto','Outros sites'],q=new URLSearchParams(location.search),told=q.get('de')??q.get('utm_source');
  if(told)return known.find(k=>k.toLowerCase()===told.toLowerCase())??'Outros sites';
  if(/Instagram/i.test(navigator.userAgent))return 'Instagram';if(/FBAN|FBAV|FB_IAB/i.test(navigator.userAgent))return 'Facebook';
  let host='';try{host=new URL(document.referrer).hostname}catch{return 'Direto'}
  if(host===location.hostname||/^accounts\.google\.|\.supabase\.co$/.test(host))return 'Direto';
  return /instagram/.test(host)?'Instagram':/whatsapp|^wa\.me$/.test(host)?'WhatsApp':/facebook|^fb\./.test(host)?'Facebook':/(^|\.)google\./.test(host)?'Google':'Outros sites';
}
let visitAt=0;
export function registerVisit({source,role,open=false}={}){
  if(navigator.webdriver||['localhost','127.0.0.1',''].includes(location.hostname))return;
  let visitor;try{visitor=localStorage.getItem('pq-visitante');if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('pq-visitante',visitor)}}catch{return}
  visitAt=Date.now();
  fetch(CONTA_URL+'/rest/v1/rpc/register_visit',{method:'POST',keepalive:true,headers:{apikey:CONTA_KEY,'Content-Type':'application/json'},body:JSON.stringify({payload:{visitor,source,device:deviceKind(),role,open}})}).catch(()=>{});
}
export const visitIsOld=()=>Date.now()-visitAt>240000;
