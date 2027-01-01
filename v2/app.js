import {phases, lessons} from './curriculum.js';

const KEY='onze-dansreis-v2-preview';
const validStatuses=['new','practicing','mastered'];
const defaults=()=>({version:1,role:'together',last:null,lesson:{},sessions:[],duration:20,style:'all'});
let storageAvailable=true;
function readState(){
  try{
    const raw=JSON.parse(localStorage.getItem(KEY)||'null');
    if(!raw||raw.version!==1) return defaults();
    return {...defaults(),...raw,role:['nicky','linda','together'].includes(raw.role)?raw.role:'together',lesson:raw.lesson&&typeof raw.lesson==='object'?raw.lesson:{},sessions:Array.isArray(raw.sessions)?raw.sessions:[]};
  }catch{storageAvailable=false;return defaults();}
}
let state=readState();
const main=document.querySelector('#main');
const toast=document.querySelector('#toast');
let toastTimer;
function notify(msg){toast.textContent=msg;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3200);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageAvailable=false;notify('Lokale opslag niet beschikbaar. Wijzigingen blijven alleen in deze sessie.');}}
const e=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const byCode=code=>lessons.find(x=>x.code===code);
const phaseFor=l=>phases.find(x=>x.id===l.phase);
const get=l=>({status:'new',favorite:false,note:'',checks:{},quiz:false,updatedAt:null,...state.lesson[l.code]});
const statusText={new:'Nieuw',practicing:'Oefenen',mastered:'Beheerst'};
const button=(label,action,klass='secondary',extra='')=>`<button type="button" class="button ${klass}" data-action="${action}" ${extra}>${e(label)}</button>`;
const link=(label,href,klass='secondary')=>`<a class="button ${klass}" href="${href}">${e(label)}</a>`;
const pill=(label)=>`<span class="pill">${e(label)}</span>`;
const header=(title,desc='')=>`<div class="section-head"><div><h1>${e(title)}</h1>${desc?`<p class="muted">${e(desc)}</p>`:''}</div></div>`;
const card=(title,body)=>`<section class="card"><h2>${e(title)}</h2>${body}</section>`;
function go(path){location.hash=path;}
let currentFilter='all', learnQuery='', theoryQuery='', selectedTab='overview', selectedQuiz=null, quizFeedback='', selectedLesson=null;
let session=null, timerInterval=null, beatInterval=null, beat=0, bpm=90;
const roles=[['together','Samen'],['nicky','Nicky · leiden'],['linda','Linda · volgen']];
const roleSwitch=()=>`<div class="role-switch" role="group" aria-label="Perspectief">${roles.map(([id,label])=>`<button type="button" class="tab" data-action="role" data-value="${id}" aria-pressed="${state.role===id}">${label}</button>`).join('')}</div>`;
function lessonRow(l){
 const s=get(l);return `<a class="lesson-row" href="#lesson/${l.code}"><span class="lesson-meta"><span class="eyebrow">${e(phaseFor(l).style)} · ${e(l.code)}</span><strong>${e(l.title)}</strong><small>${e(l.goal)}</small></span><span class="status ${s.status}">${s.favorite?'♥ ':''}${statusText[s.status]} <span aria-hidden="true">›</span></span></a>`;
}
const mastered=()=>lessons.filter(l=>get(l).status==='mastered').length;
function nextLesson(){return lessons.find(l=>get(l).status==='practicing')||lessons.find(l=>get(l).status==='new')||lessons[0];}
function recentReview(){return lessons.filter(l=>get(l).status==='mastered').sort((a,b)=>String(get(a).updatedAt).localeCompare(String(get(b).updatedAt)))[0];}
function renderHome(){
 const next=nextLesson(), count=mastered(), recent=recentReview();
 main.innerHTML=`<section class="hero"><div class="hero-copy"><span class="eyebrow">Jullie danscoach</span><h1>Vandaag samen dansen.</h1><p>Leer de techniek, voel de connectie en dans op jullie eigen tempo.</p><div class="split">${link('Ga verder', '#lesson/'+next.code,'primary')}${link('Start oefensessie','#practice','secondary')}</div></div><div class="hero-art"><img src="../icon-512.png" alt="Dansend paar" width="220" height="220"></div></section>
 <div class="section-head"><h2>Jullie volgende stap</h2>${link('Alle lessen','#learn','ghost')}</div>
 <section class="card">${pill(phaseFor(next).style)}<h2>${e(next.title)}</h2><p>${e(next.goal)}</p><p class="muted">${next.minutes} minuten · theorie en praktijk</p>${link('Open les','#lesson/'+next.code,'primary')}</section>
 <div class="grid grid-2"><section class="card"><div class="stat">${count}<small> / ${lessons.length}</small></div><h3>Beheerste lessen</h3><div class="progress-track"><div class="progress-fill" style="width:${100*count/lessons.length}%"></div></div>${link('Bekijk voortgang','#progress','ghost')}</section><section class="card"><div class="stat">${state.sessions.length}</div><h3>Oefensessies</h3><p class="muted">${recent?'Herhaal: '+e(recent.title):'Jullie eerste sessie begint hier.'}</p>${link('Oefen samen','#practice','ghost')}</section></div>
 <div class="section-head"><h2>De danssporen</h2></div><div class="grid grid-2">${phases.map(p=>`<a class="card track-card" href="#learn/${p.id}"><span class="eyebrow">${e(p.style)}</span><h3>${e(p.name)}</h3><small>${lessons.filter(l=>l.phase===p.id&&get(l).status==='mastered').length} / ${lessons.filter(l=>l.phase===p.id).length} beheerst</small></a>`).join('')}</div>
 <p class="notice">Deze ontwikkelversie gebruikt aparte lokale opslag. Jullie oorspronkelijke app en cloudgegevens blijven ongewijzigd.</p>`;
}
function renderLearn(filter){
 currentFilter=filter==='all'||phases.some(p=>String(p.id)===filter)?filter:'all';
 const match=l=>(currentFilter==='all'||String(l.phase)===currentFilter)&&(!learnQuery||[l.title,l.goal,l.code,phaseFor(l).style].join(' ').toLowerCase().includes(learnQuery.toLowerCase()));
 main.innerHTML=header('Leren','Eén route van begrip naar uitvoering.')+`<div class="field"><label for="lesson-search">Zoek een les</label><input id="lesson-search" type="search" value="${e(learnQuery)}" placeholder="Bijv. balans, Konpa, timing"></div><div class="tabs" aria-label="Dansspoor"><a class="tab" href="#learn" aria-current="${currentFilter==='all'}">Alles</a>${phases.map(p=>`<a class="tab" href="#learn/${p.id}" aria-current="${String(p.id)===currentFilter}">${e(p.name)}</a>`).join('')}</div><div id="lesson-results">${lessonGroups(match)}</div>`;
}
function lessonGroups(match){
 return phases.map(p=>{const group=lessons.filter(l=>l.phase===p.id&&match(l));return group.length?`<section class="card"><div class="section-head"><h2>${e(p.name)}</h2><span class="muted">${group.length} lessen</span></div><div class="lesson-list">${group.map(lessonRow).join('')}</div></section>`:'';}).join('')||'<p class="empty">Geen passende lessen gevonden.</p>';
}
function setStatus(l,status){const cur=get(l);state.lesson[l.code]={...cur,status,updatedAt:new Date().toISOString()};save();}
function renderLesson(l){
 if(!l){main.innerHTML=header('Les niet gevonden')+link('Terug naar lessen','#learn');return;}
 if(selectedLesson!==l.code){selectedLesson=l.code;selectedTab='overview';selectedQuiz=null;quizFeedback='';state.last=l.code;save();}
 const s=get(l), p=phaseFor(l), idx=lessons.indexOf(l);
 const tabs=[['overview','Begrijpen'],['roles','Jullie rollen'],['practice','Oefenen'],['check','Evalueren']];
 let content='';
 if(selectedTab==='overview'){
   content=card('Leerdoel',`<p>${e(l.goal)}</p>`)+card('Theorie',`<p>${e(l.theory)}</p><div class="notice"><strong>Veelgemaakte fout</strong><p>${e(l.commonMistake)}</p></div>`)+source(l);
 }else if(selectedTab==='roles'){
   content=roleSwitch()+ (state.role!=='linda'?card('Nicky · leiden',`<p>${e(l.leader)}</p>`):'')+(state.role!=='nicky'?card('Linda · volgen',`<p>${e(l.follower)}</p>`):'')+card('Samen',`<p>${e(l.goal)}</p><p class="muted">Bespreek wat jullie voelen; stop of maak de beweging kleiner als deze ongemakkelijk wordt.</p>`);
 }else if(selectedTab==='practice'){
   content=card('Oefenstappen',`<ol class="practice-steps">${l.practice.map(x=>`<li>${e(x)}</li>`).join('')}</ol>${button('Oefen deze les met timer','lesson-session','primary')}`)+card('Oefenritme',`<p>Gebruik een visueel tempo als hulpmiddel, niet als vervanging voor de muziek.</p>${link('Open visuele metronoom','#metronome')}`);
 }else{
   content=card('Beheerscriteria',`<p>Vink pas af als jullie het allebei herkennen in de uitvoering.</p><div class="checklist">${l.mastery.map((x,i)=>`<label class="check-row"><input type="checkbox" data-check="${i}" ${s.checks?.[i]?'checked':''}><span>${e(x)}</span></label>`).join('')}</div>`)+quiz(l,s)+card('Jullie notitie',`<label for="lesson-note">Wat gaat goed en wat vraagt aandacht?</label><textarea id="lesson-note" rows="4" placeholder="Schrijf jullie observatie…">${e(s.note)}</textarea>${button('Bewaar notitie','save-note','secondary')}`)+card('Lesstatus',`<div class="split">${validStatuses.map(x=>`<button type="button" class="tab" data-action="status" data-value="${x}" aria-pressed="${s.status===x}">${statusText[x]}</button>`).join('')}</div><p class="muted">Beheerst wordt pas beschikbaar wanneer alle criteria zijn afgevinkt en de theorievraag klopt.</p>`);
 }
 main.innerHTML=`<a class="back-link" href="#learn/${p.id}">← ${e(p.name)}</a><section class="lesson-header"><span class="eyebrow">${e(p.style)} · Les ${e(l.code)}</span><div class="section-head"><h1>${e(l.title)}</h1><button type="button" class="button ghost" data-action="favorite" aria-pressed="${s.favorite}" aria-label="Favoriet">${s.favorite?'♥':'♡'}</button></div><p>${e(l.goal)}</p><div class="split">${pill(l.minutes+' min')}${pill(statusText[s.status])}</div></section><div class="tabs" role="group" aria-label="Lesonderdelen">${tabs.map(([id,label])=>`<button type="button" class="tab" data-action="lesson-tab" data-value="${id}" aria-pressed="${id===selectedTab}">${label}</button>`).join('')}</div><div class="lesson-content">${content}</div><div class="split">${idx>0?link('← Vorige','#lesson/'+lessons[idx-1].code,'ghost'):''}${idx<lessons.length-1?link('Volgende →','#lesson/'+lessons[idx+1].code,'ghost'):''}</div>`;
}
function source(l){
 if(l.sources?.length){return card('Aanvullende bronnen',l.sources.map(s=>`<div class="notice"><strong>${e(s.label)}</strong><p>${e(s.description)}</p><a class="button secondary" href="${e(s.url)}" target="_blank" rel="noopener noreferrer">Open bron</a></div>`).join('')+'<p class="muted">Deze drie bronnen zijn inhoudelijk gecontroleerd op 1 januari 2027. Engelstalig.</p>');}
 if(!l.sourceUrl||l.sourceUrl==='#')return '';
 return card('Aanvullende bron',`<p>${e(l.sourceLabel||'Lesmateriaal')}</p><a class="button secondary" href="${e(l.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open lesmateriaal ↗</a><p class="muted">Externe bron uit de oorspronkelijke cursus; toegankelijkheid en inhoud nog niet opnieuw geverifieerd.</p>`);
}
function quiz(l,s){
 const q=l.quiz;if(!q)return '';
 return card('Test je begrip',`<p><strong>${e(q.question)}</strong></p><div class="quiz-options">${q.options.map((x,i)=>`<button type="button" class="button secondary ${selectedQuiz===i?'selected':''}" data-action="quiz" data-value="${i}" aria-pressed="${selectedQuiz===i}">${e(x)}</button>`).join('')}</div><p role="status" class="notice" ${!quizFeedback&&!s.quiz?'hidden':''}>${e(quizFeedback||(s.quiz?'Theorievraag eerder goed beantwoord.':''))}</p>`);
}
const terms=[
 ['Gewichtsverplaatsing','De verplaatsing van lichaamsgewicht naar een steunvoet.','Controleer tijdens 1.1 dat je vrije voet zonder herstelstap kan bewegen.','1.1'],
 ['Rotatieas','De denkbeeldige lijn waar je lichaam omheen draait.','Houd kleine pivots gecontroleerd en behoud je eigen balans.','1.5'],
 ['Frame','De organisatie van houding en contact waardoor informatie tussen partners aankomt.','Gebruik geen stijve armen om een richting af te dwingen.','1.2'],
 ['Leading & following','Een wisselwerking: de leider biedt informatie, de volger interpreteert en reageert vanuit eigen balans.','Oefen wisselende richtingen met vooraf afgesproken, eenvoudige bewegingsopties.','1.3'],
 ['Saída','Een Kizomba-bewegingsfamilie waarbij partners van positie veranderen en terugkeren of doorstromen.','Analyseer de gewichtspositie en de overgang, niet alleen het figuur.','1.4'],
 ['Timing','Het moment waarop een actie plaatsvindt ten opzichte van muziek en partner.','Begin op een gemakkelijk hoorbaar of zichtbaar tempo.','5.1'],
 ['Frasering','De indeling van muziek in herkenbare muzikale zinnen.','Luister waar een idee begint, verandert of eindigt.','5.6'],
 ['Syncopatie','Een accent of ritmische gebeurtenis op een onverwachte plaats ten opzichte van de hoofdpuls.','Houd de basis helder voordat je extra ritmische variatie toevoegt.','5.5'],
 ['Isolatie','Een lichaamsdeel gecontroleerd bewegen terwijl andere delen relatief rustig blijven.','Begin klein en zonder spanning.','3.3'],
 ['Groove','Het ervaren en lichamelijk uitdrukken van een terugkerend ritmisch karakter.','Ontdek het Konpa-karakter zonder automatisch Urban Kiz-stappen in te zetten.','4.1'],
 ['Douceur','Een zachte, subtiele benadering binnen de hedendaagse Kiz-dansscene, met nadruk op verbinding en kleine bewegingen.','Verklein beweging en neem ruimte voor pauzes.','3.4'],
 ['Gouyad','Een Konpa-gerelateerde bewegingsvorm met kenmerkende lichaams- en heupactie in partnerdans.','Oefen comfortabel, klein, zonder druk of geforceerde beweging.','4.5']
];
const termBody=(filter='')=>terms.filter(t=>t.join(' ').toLowerCase().includes(filter.toLowerCase())).map(t=>card(t[0],`<p>${e(t[1])}</p><p><strong>Toepassen:</strong> ${e(t[2])}</p>${link('Bekijk gekoppelde les','#lesson/'+t[3],'ghost')}`)).join('')||'<p class="empty">Geen begrippen gevonden.</p>';
function renderTheory(){main.innerHTML=header('Theorie','Begrippen die jullie direct in de praktijk kunnen gebruiken.')+`<div class="field"><label for="theory-search">Zoek een begrip</label><input type="search" id="theory-search" value="${e(theoryQuery)}" placeholder="Bijv. connectie, ritme, frame"></div><div id="theory-results" class="grid grid-2">${termBody(theoryQuery)}</div>`;}
function candidates(style){return lessons.filter(l=>style==='all'||String(l.phase)===style);}
function rehearsalDrill(l){
 const options=l.practice.filter(x=>/oefen|dans|leid|loop|herhaal|wandel/i.test(x)&&!/bekijk|analyseer|observeer|bespreek/i.test(x));
 const drill=options.find(x=>/samen|partner|volger|leider/i.test(x))||options[0]||l.practice[0];
 return drill.replace(/^\d+\s*min:\s*/i,'');
}
function buildSession(duration,style){
 const pool=candidates(style).length?candidates(style):lessons, focus=pool.find(l=>get(l).status==='practicing')||pool.find(l=>get(l).status==='new')||pool[0];
 const review=pool.filter(l=>get(l).status==='mastered'&&l!==focus).sort((a,b)=>String(get(a).updatedAt).localeCompare(String(get(b).updatedAt)))[0];
 const warm=Math.max(2,Math.round(duration*.15)), recap=Math.max(2,Math.round(duration*.25)), free=Math.max(2,Math.round(duration*.25)), core=duration-warm-recap-free;
 return [
  {title:'Warming-up & connectie',minutes:warm,desc:'Wandel rustig, voel je gewicht en stem samen afstand, comfort en contact af.'},
  {title:review?'Herhaal: '+review.title:'Herhaal de basis',minutes:recap,desc:review?rehearsalDrill(review):'Oefen eenvoudige richtingen en stops in comfortabele houding.',code:review?.code},
  {title:focus.title,minutes:core,desc:rehearsalDrill(focus),code:focus.code},
  {title:'Vrij dansen & terugblik',minutes:free,desc:'Dans rustig; bespreek één succes en één verbeterpunt. Gebruik alleen bewegingen die comfortabel zijn.'}
 ];
}
function renderPractice(){
 const plan=buildSession(state.duration,state.style);
 main.innerHTML=header('Samen oefenen','Een trainingssessie op jullie tempo.')+`<section class="card"><h2>Stel jullie sessie samen</h2><div class="field"><label for="duration">Hoeveel tijd hebben jullie?</label><select id="duration">${[10,15,20,30,45].map(n=>`<option value="${n}" ${state.duration===n?'selected':''}>${n} minuten</option>`).join('')}</select></div><div class="field"><label for="practice-style">Dansspoor</label><select id="practice-style"><option value="all">Automatisch kiezen</option>${phases.map(p=>`<option value="${p.id}" ${String(state.style)===String(p.id)?'selected':''}>${e(p.name)}</option>`).join('')}</select></div><div id="session-plan">${planHtml(plan)}</div>${button('Begin oefensessie','start-session','primary')}</section>`+card('Ritme oefenen',`<p>Volg de visuele puls en pas het tempo aan.</p>${link('Visuele metronoom','#metronome')}`);
}
function planHtml(plan){return `<div class="progress-track session-bars">${plan.map((x,i)=>`<div class="progress-fill segment-${i}" style="width:${100*x.minutes/plan.reduce((sum,y)=>sum+y.minutes,0)}%"></div>`).join('')}</div><ol class="practice-steps">${plan.map(x=>`<li><strong>${e(x.title)}</strong><span class="muted"> · ${x.minutes} min</span><p>${e(x.desc)}</p></li>`).join('')}</ol>`;}
function startSession(plan){
 stopTimer();session={plan,index:0,remaining:plan[0].minutes*60,running:false,startedAt:null,finished:false};go('session');
}
function stopTimer(){if(timerInterval!==null){clearInterval(timerInterval);timerInterval=null;}if(session)session.running=false;}
const formatTime=t=>`${String(Math.floor(Math.max(0,t)/60)).padStart(2,'0')}:${String(Math.max(0,t)%60).padStart(2,'0')}`;
function renderSession(){
 if(!session){go('practice');return;}
 if(session.finished){main.innerHTML=header('Goed gedanst!','Neem even de tijd om samen terug te kijken.')+card('Sessie afgerond',`<p>Jullie sessie is lokaal opgeslagen. Beoordeel een les apart wanneer jullie daar klaar voor zijn.</p>${link('Naar voortgang','#progress','primary')}`);return;}
 const x=session.plan[session.index];
 main.innerHTML=header('Oefensessie',`Onderdeel ${session.index+1} van ${session.plan.length}`)+`<section class="card timer"><div class="progress-track"><div class="progress-fill" style="width:${100*session.index/session.plan.length}%"></div></div><h2>${e(x.title)}</h2><div id="timer-display" class="timer-display" role="timer" aria-label="Resterende tijd">${formatTime(session.remaining)}</div><p>${e(x.desc)}</p><div class="split">${button(session.running?'Pauzeren':'Start timer','toggle-timer','primary',session.remaining===0?'disabled':'')}${button(session.index===session.plan.length-1?'Sessie afronden':'Volgende onderdeel','next-step','secondary')}</div>${x.code?link('Bijbehorende les','#lesson/'+x.code,'ghost'):''}</section>${button('Sessie stoppen','stop-session','ghost')}`;
}
function timerTick(){if(!session?.running)return;session.remaining=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));const el=document.querySelector('#timer-display');if(el)el.textContent=formatTime(session.remaining);if(session.remaining===0){stopTimer();renderSession();notify('Tijd voorbij. Ga door wanneer jullie klaar zijn.');}}
function toggleTimer(){
 if(!session||session.remaining<=0)return;
 if(session.running){timerTick();stopTimer();}else{session.running=true;session.deadline=Date.now()+session.remaining*1000;session.startedAt??=new Date().toISOString();timerInterval=setInterval(timerTick,250);}
 renderSession();
}
function nextStep(){
 if(!session)return;stopTimer();if(session.index===session.plan.length-1){session.finished=true;state.sessions.unshift({date:new Date().toISOString(),minutes:session.plan.reduce((n,x)=>n+x.minutes,0),completed:true,titles:session.plan.map(x=>x.title)});save();}else{session.index++;session.remaining=session.plan[session.index].minutes*60;}renderSession();
}
function stopBeat(){if(beatInterval!==null){clearInterval(beatInterval);beatInterval=null;}}
function renderMetronome(){
 main.innerHTML=header('Visuele metronoom','Oefen de puls zonder geluid.')+`<section class="card timer"><div class="field"><label for="bpm">Tempo: <span id="bpm-value">${bpm}</span> BPM</label><input type="range" min="50" max="140" step="1" value="${bpm}" id="bpm"></div><div class="beat-grid" aria-label="Vier tellen">${[0,1,2,3].map(i=>`<span class="beat ${i===beat&&beatInterval!==null?'active':''}">${i+1}</span>`).join('')}</div><p class="muted">Eenvoudige oefenpuls in vier tellen; volg daarna de muziek zelf.</p>${button(beatInterval!==null?'Stop':'Start','toggle-beat','primary')}</section>`;
}
function startBeat(){stopBeat();beat=0;beatInterval=setInterval(()=>{beat=(beat+1)%4;document.querySelectorAll('.beat').forEach((el,i)=>el.classList.toggle('active',i===beat));},60000/bpm);}
function renderProgress(){
 const statuses=validStatuses.map(x=>({status:x,n:lessons.filter(l=>get(l).status===x).length}));
 const fav=lessons.filter(l=>get(l).favorite), learned=lessons.filter(l=>get(l).status==='mastered');
 main.innerHTML=header('Jullie voortgang','Lokaal in deze ontwikkelversie.')+`<div class="grid grid-3">${statuses.map(x=>`<section class="card"><div class="stat">${x.n}</div><h3>${statusText[x.status]}</h3></section>`).join('')}</div>`+card('Voortgang per dansspoor',phases.map(p=>{const group=lessons.filter(l=>l.phase===p.id), n=group.filter(l=>get(l).status==='mastered').length;return `<div class="progress-row"><div class="split"><strong>${e(p.name)}</strong><span>${n}/${group.length}</span></div><div class="progress-track"><div class="progress-fill" style="width:${100*n/group.length}%"></div></div></div>`;}).join(''))+card('Favorieten & repertoire',fav.length||learned.length?[...new Set([...learned,...fav])].map(lessonRow).join(''):'<p class="empty">Markeer een les als favoriet of beheerst om je repertoire op te bouwen.</p>')+card('Oefendagboek',state.sessions.length?state.sessions.map(s=>`<div class="lesson-row"><span><strong>${e(new Date(s.date).toLocaleDateString('nl-NL'))}</strong><small>${e(s.titles.join(' · '))}</small></span><span>${s.minutes} min gepland</span></div>`).join(''):'<p class="empty">Nog geen afgeronde sessies.</p>');
}
function renderSettings(){
 main.innerHTML=header('Instellingen','De ontwikkelversie is gescheiden van jullie oorspronkelijke app.')+card('Perspectief',roleSwitch())+card('Gegevens',`<p>Deze preview bewaart gegevens alleen in deze browser onder een aparte sleutel. Er is nog geen cloudsync of login. Er wordt niets uit versie 1 gelezen, gewist of overschreven.</p>${button('Exporteer lokale voortgang','export','secondary')}<p class="muted">${storageAvailable?'Lokale opslag is beschikbaar.':'Lokale opslag kon niet worden gelezen of geschreven.'}</p>`);
}
function render(){
 const path=location.hash.slice(1)||'home', [page,param]=path.split('/');
 if(page!=='session')stopTimer();
 if(page!=='metronome')stopBeat();
 document.querySelectorAll('.nav-button').forEach(a=>{let key=a.getAttribute('href').slice(1);const active=key===page||key==='learn'&&page==='lesson'||key==='practice'&&['session','metronome'].includes(page);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(page==='home')renderHome();else if(page==='learn')renderLearn(param||'all');else if(page==='lesson')renderLesson(byCode(param));else if(page==='practice')renderPractice();else if(page==='session')renderSession();else if(page==='metronome')renderMetronome();else if(page==='theory')renderTheory();else if(page==='progress')renderProgress();else if(page==='settings')renderSettings();else renderHome();
}
function rerenderLesson(){if(selectedLesson)renderLesson(byCode(selectedLesson));}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('[data-action]');if(!btn)return;
 const action=btn.dataset.action,v=btn.dataset.value,l=byCode(selectedLesson);
 if(action==='settings'){go('settings');return;}
 if(action==='role'){state.role=v;save();render();return;}
 if(action==='lesson-tab'){selectedTab=v;rerenderLesson();return;}
 if(action==='favorite'&&l){state.lesson[l.code]={...get(l),favorite:!get(l).favorite};save();rerenderLesson();return;}
 if(action==='quiz'&&l){selectedQuiz=Number(v);const correct=selectedQuiz===l.quiz.answer;quizFeedback=correct?'Goed! Pas het principe nu toe in de dans.':'Nog niet. Lees de theorie en probeer opnieuw.';if(correct){state.lesson[l.code]={...get(l),quiz:true};save();}rerenderLesson();return;}
 if(action==='status'&&l){const s=get(l);if(v==='mastered'&&(!s.quiz||!l.mastery.every((_,i)=>s.checks?.[i]))){notify('Vink eerst alle beheerscriteria af en beantwoord de theorievraag goed.');return;}setStatus(l,v);rerenderLesson();notify('Lesstatus bewaard');return;}
 if(action==='save-note'&&l){state.lesson[l.code]={...get(l),note:document.querySelector('#lesson-note').value};save();notify('Notitie bewaard');return;}
 if(action==='start-session'){startSession(buildSession(state.duration,state.style));return;}
 if(action==='lesson-session'&&l){if(get(l).status==='new')setStatus(l,'practicing');startSession([{title:l.title,minutes:l.minutes,desc:l.practice.join(' '),code:l.code}]);return;}
 if(action==='toggle-timer'){toggleTimer();return;}
 if(action==='next-step'){nextStep();return;}
 if(action==='stop-session'){stopTimer();session=null;go('practice');return;}
 if(action==='toggle-beat'){if(beatInterval!==null)stopBeat();else startBeat();renderMetronome();return;}
 if(action==='export'){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='onze-dansreis-v2-voortgang.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
});
document.addEventListener('change',ev=>{
 const el=ev.target,l=byCode(selectedLesson);
 if(el.matches('[data-check]')&&l){const s=get(l);state.lesson[l.code]={...s,checks:{...s.checks,[el.dataset.check]:el.checked},status:!el.checked&&s.status==='mastered'?'practicing':s.status};save();if(!el.checked&&s.status==='mastered'){rerenderLesson();notify('Les teruggezet op Oefenen omdat een beheerscriterium niet meer is afgevinkt.');}return;}
 if(el.id==='duration'){state.duration=Number(el.value);save();document.querySelector('#session-plan').innerHTML=planHtml(buildSession(state.duration,state.style));}
 if(el.id==='practice-style'){state.style=el.value;save();document.querySelector('#session-plan').innerHTML=planHtml(buildSession(state.duration,state.style));}
});
document.addEventListener('input',ev=>{
 const el=ev.target;if(el.id==='lesson-note'&&selectedLesson){const l=byCode(selectedLesson);state.lesson[l.code]={...get(l),note:el.value};save();}if(el.id==='lesson-search'){learnQuery=el.value;const f=currentFilter;document.querySelector('#lesson-results').innerHTML=lessonGroups(l=>(f==='all'||String(l.phase)===f)&&[l.title,l.goal,l.code,phaseFor(l).style].join(' ').toLowerCase().includes(learnQuery.toLowerCase()));}
 if(el.id==='theory-search'){theoryQuery=el.value;document.querySelector('#theory-results').innerHTML=termBody(theoryQuery);}
 if(el.id==='bpm'){bpm=Number(el.value);document.querySelector('#bpm-value').textContent=bpm;if(beatInterval!==null)startBeat();}
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
