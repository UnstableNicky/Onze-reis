// Public anon/publishable key only. Authorization is enforced by database RLS.
import {createClient} from './supabase-v2.js';
export const PROFILE_IDS=['together','nicky','linda'];
export const LABELS={together:'Samen',nicky:'Nicky',linda:'Linda'};
export const empty=()=>({version:1,lesson:{},sessions:[],dashboardResume:{},last:null});
const clone=x=>JSON.parse(JSON.stringify(x));
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
export const equal=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
export const progress=s=>({version:1,lesson:s.lesson||{},sessions:s.sessions||[],dashboardResume:s.dashboardResume||{},last:s.last??null});
const KEY='onze-dansreis-v2-profiles-v1';
const OLD='onze-dansreis-v2-preview';
const local=globalThis.localStorage;
export function openStore(defaults){
 let data;
 try{data=JSON.parse(local.getItem(KEY)||'null')}catch{}
 if(!data||data.version!==1||!data.profiles){
  let old;try{old=JSON.parse(local.getItem(OLD)||'null')}catch{}
  const initial=old?.version===1?{...defaults,...old}:defaults;
  const settings={...initial};for(const k of ['lesson','sessions','dashboardResume','last'])delete settings[k];
  data={version:1,active:'together',settings,profiles:{together:progress(initial),nicky:empty(),linda:empty()},meta:{},archives:[]};
 }
 const persist=next=>{local.setItem(KEY,JSON.stringify(next));data=next};
 const replace=fn=>{const next=clone(data);fn(next);persist(next)};
 return {
  active:()=>PROFILE_IDS.includes(data.active)?data.active:'together',
  view:id=>({...defaults,...data.settings,...clone(data.profiles[id]||empty())}),
  get:id=>clone(data.profiles[id]||empty()),
  meta:id=>clone(data.meta[id]||{revision:0,base:empty()}),
  switch:id=>{if(!PROFILE_IDS.includes(id))throw Error('Onbekend profiel');replace(d=>{d.active=id})},
  write:(id,s)=>replace(d=>{d.profiles[id]=progress(s);const p={...s};for(const k of ['lesson','sessions','dashboardResume','last'])delete p[k];d.settings=p}),
  sync:(id,next,meta)=>replace(d=>{if(next)d.profiles[id]=clone(next);d.meta[id]=clone(meta)}),
  archive:(id,payload)=>replace(d=>{d.archives.push({id,date:new Date().toISOString(),...clone(payload)})}),
  backup:()=>clone(data)
 };
}
export function decide(localProgress,meta,remote){
 const revision=remote?.revision||0,cloud=remote?.progress||empty(),base=meta.base||empty();
 if(equal(localProgress,cloud))return {type:'same',revision,cloud};
 if(revision===meta.revision&&equal(cloud,base))return {type:'push',revision,cloud};
 if(equal(localProgress,base))return {type:'pull',revision,cloud};
 return {type:'conflict',revision,cloud};
}
// Verify an unclicked recovery link directly with Supabase; never navigate to it
// or transmit it to any other service. Also support an emailed OTP when present.
export function recoveryProof(value,email){
 const raw=String(value||'').trim();
 if(/^\d{6,8}$/.test(raw))return {email,token:raw,type:'recovery'};
 let url;try{url=new URL(raw)}catch{throw Error('Plak de volledige, ongeopende herstellink of de cijfercode uit de e-mail.')}
 if(url.origin!=='https://ycjpkvtjqwvexleauieh.supabase.co'||url.pathname!=='/auth/v1/verify'||url.searchParams.get('type')!=='recovery'||url.username||url.password||url.hash)throw Error('Dit is geen geldige herstel-link van Onze Dansreis. Kopieer de oorspronkelijke link uit de mail.')
 const token=url.searchParams.get('token');
 if(!token||!/^[A-Za-z0-9._~-]{16,512}$/.test(token)||url.searchParams.getAll('token').length!==1)throw Error('De herstel-link is onvolledig. Vraag zo nodig een nieuwe mail aan.');
 return {token_hash:token,type:'recovery'};
}
export function recoveryPassword(password,confirm){
 if(typeof password!=='string'||password.length<12)throw Error('Kies een nieuw wachtwoord van minimaal 12 tekens.');
 if(password!==confirm)throw Error('De twee wachtwoorden komen niet overeen.');
 return password;
}
const client=createClient('https://ycjpkvtjqwvexleauieh.supabase.co',"sb_publishable_Wc0JZe6RT2ZbMDP8lkqvKg_wgwAoZGx",{auth:{storageKey:'onze-dansreis-v2-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
export function connect(store,validate,onChange,service=client){
 let member=null,session=null,running=false,timer=null,message='Niet aangemeld; lokaal oefenen is mogelijk.',conflicts={},epoch=0,recovery=null,recoveryBusy=false;
 const changed=()=>onChange();
 const setMessage=x=>{message=x;changed()};
 async function identify(s){
  if(recovery)return;
  const n=++epoch;session=s;member=null;
  if(!s){setMessage('Niet aangemeld; lokaal oefenen is mogelijk.');return}
  if(!navigator.onLine){setMessage('Offline · lokale voortgang wordt bewaard.');return}
  const {data,error}=await service.from('dance_v2_members').select('profile').maybeSingle();
  if(n!==epoch)return;
  if(error||!data){setMessage('Account heeft geen toegang tot synchronisatie. Lokale gegevens blijven bewaard.');return}
  member=data.profile;changed();await sync();
 }
 async function sync(){
  if(running||recovery||!session||!member)return;
  if(!navigator.onLine){setMessage('Offline · lokale voortgang wordt bewaard.');return}
  running=true;const n=epoch,who=member;
  try{
   for(const id of ['together',who]){
    if(n!==epoch)return;
    const {data,error}=await service.from('dance_v2_snapshots').select('revision,progress').eq('profile',id).order('revision',{ascending:false}).limit(1).maybeSingle();
    if(error)throw error;if(n!==epoch)return;
    const remote=data?{revision:data.revision,progress:{version:1,...validate(data.progress)}}:null;
    const current=store.get(id),meta=store.meta(id),d=decide(current,meta,remote);
    if(d.type==='conflict'){conflicts[id]={revision:d.revision,cloud:d.cloud};continue}
    delete conflicts[id];
    if(d.type==='pull'){store.sync(id,d.cloud,{revision:d.revision,base:d.cloud});changed();continue}
    if(d.type==='same'){store.sync(id,null,{revision:d.revision,base:d.cloud});continue}
    const {error:writeError}=await service.from('dance_v2_snapshots').insert({profile:id,revision:d.revision+1,progress:current});
    if(writeError){if(writeError.code==='23505'){queue();continue}throw writeError}
    if(n!==epoch)return;
    store.sync(id,null,{revision:d.revision+1,base:current});
   }
   setMessage(Object.keys(conflicts).length?'Verschillende versies · kies welke je wilt behouden.':'Gesynchroniseerd · '+new Date().toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'}));
  }catch{setMessage('Sync tijdelijk niet beschikbaar. Lokale wijzigingen blijven bewaard.')}
  finally{running=false;changed()}
 }
 function queue(){clearTimeout(timer);timer=setTimeout(sync,1000)}
 service.auth.onAuthStateChange((_event,s)=>{setTimeout(()=>{if(recovery){session=s;return}if(s?.user?.id===session?.user?.id&&member){session=s;return}identify(s)},0)});
 window.addEventListener('online',()=>{if(session&&!member)identify(session);else sync()});
 window.addEventListener('offline',()=>setMessage('Offline · lokale voortgang wordt bewaard.'));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(session&&!member)identify(session);else sync()}});
 setInterval(()=>{if(!document.hidden)sync()},30000);
 return {
  info:()=>({member,signedIn:!!session,message,conflicts:Object.keys(conflicts),recovery:recovery?{stage:recovery.stage,email:recovery.email}:null}),
  queue,sync,
  resumeRecovery:(email)=>{
   if(recoveryBusy||session&&!recovery)throw Error('Log eerst uit voordat je wachtwoordherstel start.');
   email=String(email||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Vul het bestaande Dansreis-e-mailadres in.');
   recovery={stage:'waiting',email};setMessage('Gebruik de herstelmail die je al hebt ontvangen.');
  },
  requestRecovery:async(email)=>{
   if(recoveryBusy||session&&!recovery)throw Error('Log eerst uit voordat je wachtwoordherstel start.');
   email=String(email||'').trim().toLowerCase();
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Vul het bestaande Dansreis-e-mailadres in.');
   if(recovery?.stage==='password')throw Error('Rond eerst het nieuwe wachtwoord af.');
   recoveryBusy=true;
   try{const {error}=await service.auth.resetPasswordForEmail(email);if(error)throw Error(error.status===429?'Te veel aanvragen. Wacht even voordat je opnieuw probeert.':'Herstelmail kon niet worden aangevraagd. Controleer je verbinding en probeer later opnieuw.');
    recovery={stage:'waiting',email};setMessage('Als dit account bestaat, is een herstelmail aangevraagd. Controleer je inbox en spam.');
   }finally{recoveryBusy=false}
  },
  verifyRecovery:async(value)=>{
   if(recoveryBusy||recovery?.stage!=='waiting')return;
   const proof=recoveryProof(value,recovery.email);
   recoveryBusy=true;
   try{const {data,error}=await service.auth.verifyOtp(proof);
    if(error||!data?.session)throw Error('De herstelcode of -link is ongeldig, verlopen of al gebruikt. Vraag een nieuwe mail aan.');
    if(String(data.user?.email||data.session.user?.email||'').toLowerCase()!==recovery.email){
     await service.auth.signOut({scope:'local'});session=null;throw Error('Deze link hoort bij een ander e-mailadres. Vraag een nieuwe mail aan voor dit account.');
    }
    session=data.session;recovery={...recovery,stage:'password',userId:data.session.user.id};setMessage('E-mailadres bevestigd. Kies nu zelf een nieuw wachtwoord.');
   }finally{recoveryBusy=false}
  },
  completeRecovery:async(password,confirm)=>{
   if(recoveryBusy||recovery?.stage!=='password'||!session||session.user.id!==recovery.userId)throw Error('Start het wachtwoordherstel opnieuw.');
   recoveryPassword(password,confirm);recoveryBusy=true;
   try{const {data,error}=await service.auth.updateUser({password});if(error||!data?.user)throw Error('Het nieuwe wachtwoord kon niet worden opgeslagen. Kies een sterker wachtwoord of vraag een nieuwe herstelmail aan.');
    const {data:sessionData}=await service.auth.getSession();recovery=null;
    await identify(sessionData?.session||session);
   }finally{recoveryBusy=false}
  },
  cancelRecovery:async()=>{
   if(recoveryBusy)return;
   if(recovery?.stage==='password'&&session){const {error}=await service.auth.signOut({scope:'local'});if(error)throw Error('Annuleren is tijdelijk niet mogelijk. Probeer opnieuw.');session=null;}
   recovery=null;setMessage('Wachtwoordherstel geannuleerd. Lokale gegevens blijven bewaard.');
  },
  login:async(email,password)=>{const {error}=await service.auth.signInWithPassword({email,password});if(error)throw Error('Inloggen mislukt. Controleer je bestaande e-mailadres en wachtwoord.');},
  logout:async()=>{const {error}=await service.auth.signOut({scope:'local'});if(error)throw error;++epoch;member=null;session=null;conflicts={};setMessage('Uitgelogd. Lokale voortgang blijft bewaard.')},
  resolve:(id,choice)=>{const c=conflicts[id];if(!c||!['local','cloud'].includes(choice))return;const localProgress=store.get(id);store.archive(id,{local:localProgress,cloud:c.cloud,revision:c.revision});store.sync(id,choice==='cloud'?c.cloud:null,{revision:c.revision,base:c.cloud});delete conflicts[id];changed();queue()}
 };
}
