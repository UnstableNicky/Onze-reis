import {phases, lessons} from './curriculum.js';
import {openStore,connect,PROFILE_IDS,LABELS,equal,progress} from './sync.js';

const KEY='onze-dansreis-v2-preview';
const validStatuses=['new','practicing','mastered'];
const defaults=()=>({version:1,role:'together',last:null,lesson:{},sessions:[],duration:20,style:'all',theme:'system',textSize:'normal',bpm:90});
let storageAvailable=true;
const profileStore=openStore(defaults());
let activeProfile=profileStore.active(),state=profileStore.view(activeProfile),cloud=null;
function profileSwitch(){return '<div class="profile-switch"><span>Voortgang van</span>'+settingsOptions(PROFILE_IDS.map(id=>[id,LABELS[id]]),activeProfile,'profile','Voortgangsprofiel')+'</div>'}
function cloudChanged(){
 const next=profileStore.view(activeProfile),changed=!equal(progress(state),progress(next));state=next;
 const info=cloud?.info(),label=document.querySelector('#sync-status'),header=document.querySelector('.mode-indicator');
 if(label&&info)label.textContent=info.message;
 if(header)header.textContent=LABELS[activeProfile]+' · '+(info?.member&&(activeProfile==='together'||activeProfile===info.member)?'cloud':'lokaal');
 const page=location.hash.slice(1).split('/')[0]||'home';
 if(changed&&['home','progress','learn','lesson'].includes(page))render();
 if(info&&page==='settings'&&!pendingDataAction&&!document.querySelector('#sync-controls input:focus')&&document.querySelector('#sync-controls')){
   const el=document.querySelector('#sync-controls');el.innerHTML=cloudControls();
 }
}
const themes=[['system','Systeem'],['light','Licht'],['dark','Donker']];
const textSizes=[['normal','Standaard'],['large','Groter']];
const durations=[10,15,20,30,45];
const systemTheme=window.matchMedia('(prefers-color-scheme: dark)');
function applyAppearance(){
 const theme=themes.some(([id])=>id===state.theme)?state.theme:'system';
 const dark=theme==='dark'||theme==='system'&&systemTheme.matches;
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.documentElement.dataset.textSize=state.textSize==='large'?'large':'normal';
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#191219':'#fbf7f4');
}
systemTheme.addEventListener?.('change',applyAppearance);
applyAppearance();
const main=document.querySelector('#main');
const toast=document.querySelector('#toast');
let toastTimer;
function notify(msg){toast.textContent=msg;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3200);}
function save(){try{profileStore.write(activeProfile,state);cloud?.queue();}catch{storageAvailable=false;notify('Lokale opslag niet beschikbaar. Wijzigingen blijven alleen in deze sessie.');}}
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
let session=null, timerInterval=null, beatInterval=null, beat=0, bpm=Number.isInteger(state.bpm)&&state.bpm>=50&&state.bpm<=140?state.bpm:90;
const roles=[['together','Samen'],['nicky','Nicky · leiden'],['linda','Linda · volgen']];
const roleSwitch=()=>`<div class="role-switch" role="group" aria-label="Perspectief">${roles.map(([id,label])=>`<button type="button" class="tab" data-action="role" data-value="${id}" aria-pressed="${state.role===id}">${label}</button>`).join('')}</div>`;
function lessonRow(l){
 const s=get(l);return `<a class="lesson-row" href="#lesson/${l.code}"><span class="lesson-meta"><span class="eyebrow">${e(phaseFor(l).style)} · ${e(l.code)}</span><strong>${e(l.title)}</strong><small>${e(l.goal)}</small></span><span class="status ${s.status}">${s.favorite?'♥ ':''}${statusText[s.status]} <span aria-hidden="true">›</span></span></a>`;
}
const mastered=()=>lessons.filter(l=>get(l).status==='mastered').length;
function nextLesson(){return lessons.find(l=>activeIssue(l))||lessons.find(l=>get(l).status==='practicing')||lessons.find(l=>get(l).status==='new')||lessons[0];}
// Each dance has its own learning track; Urban Kiz combines its two phases.
const dashboardTracks=[
 {id:'kizomba',name:'Kizomba',phases:[1]},
 {id:'urban',name:'Urban Kiz',phases:[2,5]},
 {id:'douceur',name:'Douceur',phases:[3]},
 {id:'konpa',name:'Konpa',phases:[4]}
];
const dashboardTrackFor=l=>dashboardTracks.find(t=>t.phases.includes(l.phase));
function rememberDashboardPosition(l,tab){
 const track=dashboardTrackFor(l), part=tab==='overview'?'theory':tab==='practice'?'practice':null;
 if(!track||!part)return;
 const positions=state.dashboardResume&&typeof state.dashboardResume==='object'?state.dashboardResume:{};
 if(positions[track.id]?.[part]===l.code)return;
 state.dashboardResume={...positions,[track.id]:{...positions[track.id],[part]:l.code}};save();
}
function dashboardMeasure(group,part,track){
 const complete=l=>part==='theory'?get(l).quiz===true:l.mastery.every((_,i)=>get(l).checks?.[i]===true);
 const total=part==='theory'?group.length:group.reduce((n,l)=>n+l.mastery.length,0);
 const done=part==='theory'?group.filter(complete).length:group.reduce((n,l)=>n+l.mastery.filter((_,i)=>get(l).checks?.[i]===true).length,0);
 const percent=total?Math.round(done/total*100):0;
 const last=group.find(l=>l.code===state.dashboardResume?.[track.id]?.[part]);
 const next=(last&&!complete(last)?last:null)||group.find(l=>!complete(l));
 return {done,total,percent,next,last};
}
function dashboardGauge(track,group,part){
 const m=dashboardMeasure(group,part,track),title=part==='theory'?'Theorie':'Praktijk',unit=part==='theory'?'quizzen':'criteria';
 const href=m.next?'#lesson/'+m.next.code+'/'+(part==='theory'?'overview':'practice'):'';
 return `<div class="dash-part ${part}">
 <h3>${title}</h3>
 <div class="dash-reading" role="progressbar" aria-label="${e(track.name)} ${title.toLowerCase()}: ${m.done} van ${m.total} ${unit}" aria-valuenow="${m.percent}" aria-valuemin="0" aria-valuemax="100">
   <div class="dash-gauge" style="--sweep:${m.percent*1.8}deg" aria-hidden="true"><div class="dash-dial"></div></div>
   <div class="dash-value"><strong>${m.percent}%</strong><small>${m.done}/${m.total} ${unit}</small></div>
 </div>
 ${m.next?`<a class="dash-resume" href="${e(href)}"><span>Verder · les ${e(m.next.code)}</span><strong>${e(m.next.title)}</strong></a>`:'<div class="dash-done"><strong>Afgerond</strong><span>Alle onderdelen voltooid</span></div>'}
 </div>`;
}
function renderHome(){
 const orientation=lessons.filter(l=>l.phase===0), orientationDone=orientation.filter(l=>get(l).quiz===true&&l.mastery.every((_,i)=>get(l).checks?.[i]===true)).length;
 main.innerHTML=`<div class="dance-dashboard">
 <div class="dash-heading"><h1>Dashboard</h1></div>${profileSwitch()}
 <div class="dash-tracks">${dashboardTracks.map(t=>{const group=lessons.filter(l=>t.phases.includes(l.phase));return `<section class="card dash-track" aria-labelledby="dash-${t.id}"><h2 id="dash-${t.id}">${e(t.name)}</h2><div class="dash-pair">${dashboardGauge(t,group,'theory')}${dashboardGauge(t,group,'practice')}</div></section>`}).join('')}</div>
 <div class="dash-footer"><a href="#learn/0">Oriëntatie · ${orientationDone}/${orientation.length} afgerond</a></div>
 <details class="dash-explanation"><summary>Hoe wordt voortgang berekend?</summary><p>Theorie: correct beantwoorde quizzen. Praktijk: afgevinkte beheerscriteria. Verder verwijst naar de laatst geopende, nog niet afgeronde les in dit onderdeel, of de eerste open les als er nog geen positie bekend is.</p></details>
 </div>`;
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
function renderLesson(l,requestedTab){
 if(!l){main.innerHTML=header('Les niet gevonden')+link('Terug naar lessen','#learn');return;}
 if(selectedLesson!==l.code){selectedLesson=l.code;selectedTab='overview';selectedQuiz=null;quizFeedback='';visualStep=0;state.last=l.code;save();}
 if(['overview','roles','practice','check'].includes(requestedTab))selectedTab=requestedTab;
 rememberDashboardPosition(l,selectedTab);
 const s=get(l), p=phaseFor(l), idx=lessons.indexOf(l);
 const tabs=[['overview','Begrijpen'],['roles','Jullie rollen'],['practice','Oefenen'],['check','Evalueren']];
 let content='';
 if(selectedTab==='overview'){
   content=card('Leerdoel',`<p>${e(l.goal)}</p>`)+card('Theorie',`<p>${e(l.theory)}</p>${l.coach?`<div class="coach-cue"><strong>Waarom werkt dit?</strong><p>${e(l.coach.why)}</p></div>`:''}<div class="notice"><strong>Veelgemaakte fout</strong><p>${e(l.commonMistake)}</p></div>`)+visual(l)+source(l);
 }else if(selectedTab==='roles'){
   content=roleSwitch()+ (state.role!=='linda'?card('Nicky · leiden',`<p>${e(l.leader)}</p>${l.coach?`<div class="coach-cue"><strong>Let hierop</strong><p>${e(l.coach.leaderCue)}</p></div>`:''}`):'')+(state.role!=='nicky'?card('Linda · volgen',`<p>${e(l.follower)}</p>${l.coach?`<div class="coach-cue"><strong>Let hierop</strong><p>${e(l.coach.followerCue)}</p></div>`:''}`):'')+card('Samen',`<p>${e(l.goal)}</p><p class="muted">Bespreek wat jullie voelen; stop of maak de beweging kleiner als deze ongemakkelijk wordt.</p>`);
 }else if(selectedTab==='practice'){
   content=focusCard(l)+visual(l)+(l.coach?card('Gerichte oefening',`<p>${e(l.coach.drill)}</p>`):'')+card('Oefenstappen',`<ol class="practice-steps">${l.practice.map(x=>`<li>${e(x)}</li>`).join('')}</ol>${button('Oefen deze les met timer','lesson-session','primary')}`)+card('Oefenritme',`<p>Gebruik een visueel tempo als hulpmiddel, niet als vervanging voor de muziek.</p>${link('Open visuele metronoom','#metronome')}`);
 }else{
   content=focusCard(l)+diagnosis(l)+(l.coach?card('Klaar voor de volgende uitdaging?',`<p>${e(l.coach.progression)}</p>`):'')+card('Beheerscriteria',`<p>Vink pas af als jullie het allebei herkennen in de uitvoering.</p><div class="checklist">${l.mastery.map((x,i)=>`<label class="check-row"><input type="checkbox" data-check="${i}" ${s.checks?.[i]?'checked':''}><span>${e(x)}</span></label>`).join('')}</div>`)+quiz(l,s)+card('Jullie notitie',`<label for="lesson-note">Wat gaat goed en wat vraagt aandacht?</label><textarea id="lesson-note" rows="4" placeholder="Schrijf jullie observatie…">${e(s.note)}</textarea>${button('Bewaar notitie','save-note','secondary')}`)+card('Lesstatus',`<div class="split">${validStatuses.map(x=>`<button type="button" class="tab" data-action="status" data-value="${x}" aria-pressed="${s.status===x}">${statusText[x]}</button>`).join('')}</div><p class="muted">Beheerst wordt pas beschikbaar wanneer alle criteria zijn afgevinkt en de theorievraag klopt.</p>`);
 }
 main.innerHTML=`<a class="back-link" href="#learn/${p.id}">← ${e(p.name)}</a><section class="lesson-header"><span class="eyebrow">${e(p.style)} · Les ${e(l.code)}</span><div class="section-head"><h1>${e(l.title)}</h1><button type="button" class="button ghost" data-action="favorite" aria-pressed="${s.favorite}" aria-label="Favoriet">${s.favorite?'♥':'♡'}</button></div><p>${e(l.goal)}</p><div class="split">${pill(l.minutes+' min')}${pill(statusText[s.status])}</div></section><div class="tabs" role="group" aria-label="Lesonderdelen">${tabs.map(([id,label])=>`<button type="button" class="tab" data-action="lesson-tab" data-value="${id}" aria-pressed="${id===selectedTab}">${label}</button>`).join('')}</div><div class="lesson-content">${content}</div><div class="split">${idx>0?link('← Vorige','#lesson/'+lessons[idx-1].code,'ghost'):''}${idx<lessons.length-1?link('Volgende →','#lesson/'+lessons[idx+1].code,'ghost'):''}</div>`;
}
const activeIssue=l=>{
 const i=get(l).focus;
 return Number.isInteger(i)&&i>=0?l.coach?.issues[i]:null;
};
const visualModels={
 transfer:{title:'Steunvoet en vrije voet',type:'feet',states:[['Start','L','Gewicht op links; rechts is vrij.'],['Verplaats','B','Breng het gewicht rustig naar de andere voet.'],['Eind','R','Gewicht op rechts; links is vrij.']],help:'Dit is een losse balansoefening, geen vaste Kizomba-basic.'},
 tap:{title:'Tap tegenover transfer',type:'feet',states:[['Start','L','Links draagt het gewicht.'],['Tap','T','Rechts raakt de vloer; links blijft steunvoet.'],['Transfer','R','Pas bij een echte stap wordt rechts de steunvoet.']],help:'Controleer door de niet-belaste voet voorzichtig vrij te maken.'},
 direction:{title:'Rechte en diagonale richting',type:'floor',states:[['Start',4,'Begin op het midden.'],['Rechtdoor',1,'Kies eerst richting zonder zijwaartse component.'],['Diagonaal',2,'Keer terug naar het midden en kies richting vooruit én zijwaarts.']],help:'Bovenaanzicht van een solopad; links/rechts zijn op het scherm, niet een voorgeschreven voet.'},
 curve:{title:'Compact cirkelpad',type:'floor',states:[['Begin',7,'Start onderaan het oefenvlak.'],['Kleine boog',8,'Loop langs een kleine boog met losse stappen.'],['Nieuwe richting',5,'Eindig stabiel voordat jullie terugkeren naar de basis.']],help:'Schematisch solopad: geen draai op een vastgezette knie, geen exacte figuur.'},
 contact:{title:'Verbinding zonder dwang',type:'partner',states:[['Voorbereiden','rust','Ieder draagt het eigen gewicht.'],['Uitnodigen','richting','Nicky geeft richting via een kleine eigen beweging.'],['Antwoorden','samen','Linda reageert vanuit eigen balans; Nicky past zich aan.']],help:'Schematische interactie, geen voorgeschreven handplaatsing of afstand.'},
 timing:{title:'Dezelfde puls, andere stapfrequentie',type:'beat',states:[['Normaal','SSSS','Op elke puls één kleine transfer.'],['Half time','S·S·','Eén transfer per twee pulsen; punten zijn geen nieuwe stap.']],help:'De getallen zijn pulsen, niet de officiële telling van een dansstijl.'},
 slow:{title:'Eén beweging verdelen over tijd',type:'beat',states:[['Normaal','SSSS','Eén transfer per puls.'],['Vertraagd','BMME','Begin op 1, beweeg geleidelijk en voltooi op 4.']],help:'Oefen deze telling zonder muziek; later kies je passende muzikale momenten.'},
 pause:{title:'Stop en hervatten',type:'beat',states:[['Voorbereiden','SS··','Twee kleine transfers, dan bewust rust.'],['Hervatten','··SS','Blijf stabiel tijdens rust; hervat met een herkenbare uitnodiging.']],help:'De puls loopt door tijdens een pauze.'},
 figure8:{title:'Kleine achtvorm',type:'figure8',states:[['Linkerboog','left','Verken een kleine boog naar links vanuit comfortabele gewichtsverplaatsing.'],['Midden','center','Keer soepel terug naar het midden.'],['Rechterboog','right','Verken de andere boog; houd de beweging ontspannen.']],help:'Schematisch bewegingsidee voor het bekken, geen exacte route of voorgeschreven grootte.'},
 groove:{title:'Groove behouden tijdens variatie',type:'beat',states:[['Basis','SSSS','Houd de puls met eenvoudige gewichtsacties.'],['Versiering','STSS','Voeg een kleine onbelaste tap toe op 2; houd de puls.']],help:'Een ritmisch oefenvoorbeeld, geen vast Konpa-passenpatroon. De tap verandert de steunvoet niet.'},
};
const visualByLesson={'1.1':'transfer','1.2':'contact','1.3':'contact','1.5':'curve','2.1':'direction','2.2':'curve','2.3':'contact','2.4':'tap','3.1':'transfer','3.2':'contact','3.4':'pause','4.1':'transfer','4.2':'figure8','4.5':'figure8','4.3':'contact','4.4':'tap','5.1':'timing','5.2':'slow','5.3':'pause','5.5':'groove','5.6':'pause'};
let visualStep=0;
function visual(l){
 const m=visualModels[visualByLesson[l.code]];if(!m)return '';
 const i=Math.min(visualStep,m.states.length-1),[name,pattern,desc]=m.states[i];
 let diagram='';
 if(m.type==='feet'){
  diagram='<div class="foot-demo" aria-hidden="true">'+['L','R'].map(f=>'<div class="foot '+(pattern===f||pattern==='B'||pattern==='T'&&f==='L'?'support':'')+(pattern==='T'&&f==='R'?' tap':'')+'">'+f+'</div>').join('')+'</div><p class="diagram-key"><span class="key-dot"></span> Draagt gewicht · lege voet = vrij</p>';
 }else if(m.type==='floor'){
  const origin=m===visualModels.curve?7:4;
  diagram='<div class="floor-demo" aria-hidden="true">'+Array.from({length:9},(_,cell)=>'<span class="floor-cell '+(cell===pattern?'position ':'')+(cell===origin&&cell!==pattern?'origin':'')+'">'+(cell===pattern?'Nu':cell===origin?'Start':'')+'</span>').join('')+'</div>';
 }else if(m.type==='figure8'){
  diagram='<div class="figure-eight" aria-hidden="true"><div class="loop left '+(pattern==='left'?'current':'')+'"></div><div class="loop right '+(pattern==='right'?'current':'')+'"></div><div class="loop-marker '+pattern+'"></div></div><p class="diagram-key">Kleine vloeiende boog · midden · andere boog</p>';
 }else if(m.type==='partner'){
  diagram='<div class="partner-demo" aria-hidden="true"><div class="person leader">N</div><div class="connection '+pattern+'">'+(pattern==='richting'?'→':pattern==='samen'?'↔':'·')+'</div><div class="person follower">L</div></div><p class="diagram-key">Nicky · informatie en reactie · Linda</p>';
 }else{
  const labels={S:'Stap',T:'Tap','·':'Rust',B:'Begin',E:'Eind',M:'Beweeg'};
  diagram='<div class="pulse-demo" aria-hidden="true">'+[...pattern].map((x,j)=>'<div class="pulse-cell '+(x==='·'?'rest':'')+'"><strong>'+(j+1)+'</strong><span>'+(x==='·'&&m===visualModels.timing?'Geen stap':labels[x])+'</span></div>').join('')+'</div>';
 }
 return card('Beweging in beeld','<div class="visual-coach"><h3>'+e(m.title)+'</h3>'+diagram+'<div class="visual-caption" aria-live="polite"><strong>'+e(name)+'</strong><p>'+e(desc)+'</p></div><div class="visual-controls" role="group" aria-label="Bewegingsstappen">'+m.states.map((s,j)=>'<button type="button" class="tab" data-action="visual-step" data-value="'+j+'" aria-pressed="'+(j===i)+'">'+e(s[0])+'</button>').join('')+'</div><p class="muted">'+e(m.help)+'</p></div>');
}
function focusCard(l){
 const current=activeIssue(l);if(!current)return '';
 return card('Jullie gekozen oefenpunt','<strong>'+e(current.symptom)+'</strong><p>'+e(current.fix)+'</p><div class="split">'+button('Oefenpunt afsluiten','clear-focus','secondary')+'</div><p class="muted">Sluit dit pas af als de correctie herhaalbaar werkt.</p>');
}
function diagnosis(l){
 if(!l.coach)return '';
 const current=activeIssue(l);
 return card('Wat lukt nog niet?','<p>Kies wat jullie herkennen. De app onthoudt dit voor de volgende sessie.</p>'+l.coach.issues.map((x,i)=>'<details class="coach-issue" '+(current===x?'open':'')+'><summary>'+e(x.symptom)+(current===x?' <span class="focus-label">Oefenpunt</span>':'')+'</summary><div class="issue-content"><p><strong>Mogelijke oorzaak</strong><br>'+e(x.cause)+'</p><p><strong>Probeer dit</strong><br>'+e(x.fix)+'</p>'+button(current===x?'Gekozen':'Kies als oefenpunt','choose-focus','secondary','data-value="'+i+'" aria-pressed="'+(current===x)+'"')+'</div></details>').join('')+'<p class="muted">Dit zijn mogelijke oorzaken, geen diagnose op afstand.</p>');
}

function source(l){
 if(!l.sources?.length)return card('Aanvullende bronnen',`<p>${e(l.sourceNote||'Deze oefenles is zelfstandig te volgen; er is geen externe bron nodig.')}</p>`);
 return card('Aanvullende bronnen',l.sources.map(s=>`<div class="notice"><strong>${e(s.label)}</strong><p class="muted">${e(s.kind)}</p><p>${e(s.description)}</p><a class="button secondary" href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${s.videoId?'Open video ↗':'Open bron ↗'}</a></div>`).join('')+'<p class="muted">Bronnenaudit: 1 januari 2027. Webpagina’s en videobeschrijvingen gecontroleerd; video’s niet afgespeeld. Externe beschikbaarheid kan veranderen. De oefenstappen blijven in de app beschikbaar.</p>');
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
 const issue=activeIssue(l);if(issue)return issue.fix;
 if(l.coach?.drill)return l.coach.drill;
 const options=l.practice.filter(x=>/oefen|dans|leid|loop|herhaal|wandel/i.test(x)&&!/bekijk|analyseer|observeer|bespreek/i.test(x));
 const drill=options.find(x=>/samen|partner|volger|leider/i.test(x))||options[0]||l.practice[0];
 return drill.replace(/^\d+\s*min:\s*/i,'');
}
function buildSession(duration,style){
 const pool=candidates(style).length?candidates(style):lessons, focus=pool.find(l=>activeIssue(l))||pool.find(l=>get(l).status==='practicing')||pool.find(l=>get(l).status==='new')||pool[0];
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
 main.innerHTML=header('Voortgang · '+LABELS[activeProfile])+profileSwitch()+`<div class="grid grid-3">${statuses.map(x=>`<section class="card"><div class="stat">${x.n}</div><h3>${statusText[x.status]}</h3></section>`).join('')}</div>`+card('Voortgang per dansspoor',phases.map(p=>{const group=lessons.filter(l=>l.phase===p.id), n=group.filter(l=>get(l).status==='mastered').length;return `<div class="progress-row"><div class="split"><strong>${e(p.name)}</strong><span>${n}/${group.length}</span></div><div class="progress-track"><div class="progress-fill" style="width:${100*n/group.length}%"></div></div></div>`;}).join(''))+card('Favorieten & repertoire',fav.length||learned.length?[...new Set([...learned,...fav])].map(lessonRow).join(''):'<p class="empty">Markeer een les als favoriet of beheerst om je repertoire op te bouwen.</p>')+card('Oefendagboek',state.sessions.length?state.sessions.map(s=>`<div class="lesson-row"><span><strong>${e(new Date(s.date).toLocaleDateString('nl-NL'))}</strong><small>${e(s.titles.join(' · '))}</small></span><span>${s.minutes} min gepland</span></div>`).join(''):'<p class="empty">Nog geen afgeronde sessies.</p>');
}
let pendingDataAction=null;
const settingsOptions=(items,value,action,label)=>`<div class="settings-options" role="group" aria-label="${e(label)}">${items.map(([id,text])=>`<button type="button" class="button ghost" data-action="${action}" data-value="${e(id)}" aria-pressed="${id===value}">${e(text)}</button>`).join('')}</div>`;
const isRecord=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function parseProgressBackup(raw){
 if(!isRecord(raw)||raw.version!==1||!isRecord(raw.lesson)||!Array.isArray(raw.sessions))throw Error('Geen geldige Onze Dansreis 2.0-back-up.');
 const lesson={};
 for(const [code,x] of Object.entries(raw.lesson)){
  const l=byCode(code);
  if(!l||!isRecord(x))throw Error('Onbekende of ongeldige les in de back-up.');
  const s={};
  if(x.status!==undefined){if(!validStatuses.includes(x.status))throw Error('Ongeldige lesstatus.');s.status=x.status;}
  for(const field of ['favorite','quiz'])if(x[field]!==undefined){if(typeof x[field]!=='boolean')throw Error('Ongeldige lesvoortgang.');s[field]=x[field];}
  if(x.note!==undefined){if(typeof x.note!=='string')throw Error('Ongeldige notitie.');s.note=x.note;}
  if(x.updatedAt!==undefined){if(x.updatedAt!==null&&(typeof x.updatedAt!=='string'||!Number.isFinite(Date.parse(x.updatedAt))))throw Error('Ongeldige datum.');s.updatedAt=x.updatedAt;}
  if(x.checks!==undefined){if(!isRecord(x.checks))throw Error('Ongeldige criteria.');s.checks={};for(const [i,v] of Object.entries(x.checks)){if(!/^\d+$/.test(i)||!l.mastery[Number(i)]||typeof v!=='boolean')throw Error('Ongeldig beheerscriterium.');s.checks[i]=v;}}
  if(x.focus!==undefined&&x.focus!==null){if(!Number.isInteger(x.focus)||!l.coach?.issues[x.focus])throw Error('Ongeldig oefenpunt.');s.focus=x.focus;}
  if(s.status==='mastered'&&(!s.quiz||!l.mastery.every((_,i)=>s.checks?.[i]===true)))throw Error('Inconsistente beheersstatus in de back-up.');
  lesson[code]=s;
 }
 const sessions=raw.sessions.map(x=>{
  if(!isRecord(x)||typeof x.date!=='string'||!Number.isFinite(Date.parse(x.date))||!Number.isInteger(x.minutes)||x.minutes<1||x.minutes>180||x.completed!==true||!Array.isArray(x.titles)||x.titles.some(t=>typeof t!=='string'))throw Error('Ongeldige oefensessie.');
  return {date:x.date,minutes:x.minutes,completed:true,titles:x.titles};
 });
 const dashboardResume={};
 if(raw.dashboardResume!==undefined){
  if(!isRecord(raw.dashboardResume))throw Error('Ongeldige hervatposities.');
  for(const [id,parts] of Object.entries(raw.dashboardResume)){
   const t=dashboardTracks.find(t=>t.id===id);if(!t||!isRecord(parts))throw Error('Onbekende dans in hervatposities.');
   dashboardResume[id]={};
   for(const part of ['theory','practice'])if(parts[part]!==undefined){const l=byCode(parts[part]);if(!l||!t.phases.includes(l.phase))throw Error('Ongeldige hervatpositie.');dashboardResume[id][part]=l.code;}
  }
 }
 if(raw.last!==undefined&&raw.last!==null&&!byCode(raw.last))throw Error('Ongeldige laatste les.');
 return {lesson,sessions,dashboardResume,last:raw.last??null};
}
function commitProgress(progress){
 const next={...state,...progress};
 try{profileStore.write(activeProfile,next);cloud?.queue();}
 catch{storageAvailable=false;notify('Kon de voortgang niet opslaan. Er is niets gewijzigd.');return false;}
 storageAvailable=true;state=next;stopTimer();stopBeat();session=null;selectedLesson=null;selectedQuiz=null;quizFeedback='';selectedTab='overview';visualStep=0;return true;
}
function confirmDataHtml(){
 if(!pendingDataAction)return '';
 const reset=pendingDataAction.kind==='reset',word=reset?'RESET':'HERSTEL';
 const detail=reset?'Alle lesresultaten, notities, favorieten, oefenpunten, hervatposities en het oefendagboek van het geselecteerde profiel worden verwijderd. Als sync aanstaat, wordt ook de cloudvoortgang van dit profiel gereset. Thema en oefenvoorkeuren blijven bewaard. Exporteer eerst een back-up als je later wilt kunnen herstellen.':`Deze back-up bevat gegevens van ${Object.keys(pendingDataAction.progress.lesson).length} lessen en ${pendingDataAction.progress.sessions.length} oefensessies. De voortgang van het geselecteerde profiel wordt vervangen; instellingen blijven behouden.`;
 return `<section class="settings-confirm" aria-labelledby="confirm-title"><h3 id="confirm-title">${reset?'Voortgang definitief resetten?':'Voortgang vervangen?'}</h3><p>${e(detail)}</p><label for="confirm-progress-word">Typ <strong>${word}</strong> om profiel ${e(LABELS[activeProfile])} te bevestigen.</label><input id="confirm-progress-word" type="text" autocomplete="off" spellcheck="false"><div class="settings-actions">${button('Annuleren','cancel-data','ghost')}${button(reset?'Definitief resetten':'Back-up herstellen','confirm-data','danger','disabled')}</div></section>`;
}
function recoveryControls(recovery){
 const label=e(recovery.email);
 if(recovery.stage==='password')return `<p>Je e-mailadres is geverifieerd: <strong>${label}</strong>.</p><div class="field"><label for="recovery-new">Nieuw wachtwoord (minimaal 12 tekens)</label><input id="recovery-new" type="password" minlength="12" autocomplete="new-password"></div><div class="field"><label for="recovery-repeat">Herhaal nieuw wachtwoord</label><input id="recovery-repeat" type="password" minlength="12" autocomplete="new-password"></div><div class="settings-actions">${button('Wachtwoord opslaan','recovery-complete','primary')}${button('Annuleren','recovery-cancel','ghost')}</div>`;
 return `<p>Wachtwoordherstel voor <strong>${label}</strong>.</p><ol><li>Open je inbox of spam.</li><li>Kopieer de link in de mail (lang indrukken, linkadres kopiëren). Klik de link niet aan. Als de mail een cijfercode bevat, kun je die gebruiken.</li><li>Plak de link of code hieronder, alleen in deze app.</li></ol><div class="field"><label for="recovery-proof">Herstellink of cijfercode</label><input id="recovery-proof" type="password" autocomplete="off" spellcheck="false" autocapitalize="off"></div><div class="settings-actions">${button('Verifiëren','recovery-verify','primary')}${button('Opnieuw versturen','recovery-resend','ghost')}${button('Annuleren','recovery-cancel','ghost')}</div>`;
}
function cloudControls(){
 const info=cloud?.info()||{message:'Lokaal oefenen is mogelijk.',conflicts:[]};
 if(info.recovery)return `<p id="sync-status" role="status">${e(info.message)}</p>${recoveryControls(info.recovery)}`;
 return `<p id="sync-status" role="status">${e(info.message)}</p>${info.signedIn?`<p>${info.member?'Aangemeld als '+e(LABELS[info.member])+'. Sync omvat Samen en je eigen profiel. Het andere persoonlijke profiel blijft op dit apparaat lokaal.':'Account wordt gecontroleerd.'}</p><div class="settings-actions">${button('Nu synchroniseren','sync-now')}${button('Uitloggen','sync-logout','ghost')}</div>`:`<div class="field"><label for="sync-email">Bestaand e-mailadres</label><input id="sync-email" type="email" autocomplete="username"></div><div class="field"><label for="sync-password">Wachtwoord</label><input id="sync-password" type="password" autocomplete="current-password"></div>${button('Inloggen en synchroniseren','sync-login','primary')}${button('Wachtwoord vergeten?','recovery-request','ghost')}${button('Ik heb al een herstelmail','recovery-resume','ghost')}`}
 ${info.conflicts.map(id=>`<section class="settings-confirm"><h3>${e(LABELS[id])}: twee verschillende versies</h3><p>Er zijn wijzigingen op beide apparaten. Kies bewust welke versie actief wordt. Beide versies worden eerst in het lokale archief bewaard; exporteer dit via Instellingen.</p><div class="settings-actions">${button('Gebruik dit apparaat','sync-resolve-local','secondary','data-value="'+id+'"')}${button('Gebruik cloud','sync-resolve-cloud','secondary','data-value="'+id+'"')}</div></section>`).join('')}`;
}
function renderSettings(){
 const theme=themes.some(([id])=>id===state.theme)?state.theme:'system',size=state.textSize==='large'?'large':'normal';
 main.innerHTML=`<div class="settings-page"><h1>Instellingen</h1>
 ${card('Profiel & synchronisatie',profileSwitch()+'<div id="sync-controls">'+cloudControls()+'</div>')}
 ${card('Weergave',`<div class="settings-option"><h3>Thema</h3>${settingsOptions(themes,theme,'set-theme','Thema')}</div><div class="settings-option"><h3>Tekstgrootte</h3>${settingsOptions(textSizes,size,'set-text-size','Tekstgrootte')}</div>`)}
 ${card('Oefenvoorkeuren',`<div class="settings-option"><h3>Perspectief</h3>${roleSwitch()}</div><div class="settings-field-grid"><div class="field"><label for="setting-duration">Standaard oefenduur</label><select id="setting-duration">${durations.map(n=>`<option value="${n}" ${state.duration===n?'selected':''}>${n} minuten</option>`).join('')}</select></div><div class="field"><label for="setting-style">Voorkeursdansspoor</label><select id="setting-style"><option value="all" ${state.style==='all'?'selected':''}>Automatisch kiezen</option>${phases.map(p=>`<option value="${p.id}" ${String(state.style)===String(p.id)?'selected':''}>${e(p.name)}</option>`).join('')}</select></div></div><div class="settings-option"><div class="split"><label for="setting-bpm">Standaard metronoomtempo</label><strong><span id="setting-bpm-value">${bpm}</span> BPM</strong></div><input id="setting-bpm" type="range" min="50" max="140" step="1" value="${bpm}"></div>`)}
 ${card('Back-up en gegevens',`<p>De voortgang wordt direct lokaal opgeslagen. Na inloggen synchroniseer je Samen en je eigen profiel. Een profiel uit een volledig archief herstel je door eerst dat profiel te kiezen. De oorspronkelijke app blijft ongewijzigd.</p><div class="settings-actions">${button('Exporteer dit profiel','export','secondary')}${button('Exporteer alle profielen (archief)','export-all','ghost')}<label class="button ghost backup-file-label" for="backup-file">Importeer back-up</label><input id="backup-file" class="visually-hidden" type="file" accept=".json,application/json"></div><p class="muted">${storageAvailable?'Lokale opslag is beschikbaar.':'Lokale opslag kon niet worden gelezen of geschreven.'}</p>${pendingDataAction?.kind==='restore'?confirmDataHtml():''}`)}
 ${card('Opnieuw beginnen',`<p>Verwijder de voortgang van ${e(LABELS[activeProfile])} en begin opnieuw. Andere profielen en instellingen blijven behouden.</p>${button('Reset voortgang','request-reset','danger')}${pendingDataAction?.kind==='reset'?confirmDataHtml():''}`)}
 </div>`;
}
function render(){
 const path=location.hash.slice(1)||'home', [page,param,tab]=path.split('/');
 if(page!=='settings')pendingDataAction=null;
 if(page!=='session')stopTimer();
 if(page!=='metronome')stopBeat();
 document.querySelectorAll('.nav-button').forEach(a=>{let key=a.getAttribute('href').slice(1);const active=key===page||key==='learn'&&page==='lesson'||key==='practice'&&['session','metronome'].includes(page);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(page==='home')renderHome();else if(page==='learn')renderLearn(param||'all');else if(page==='lesson')renderLesson(byCode(param),tab);else if(page==='practice')renderPractice();else if(page==='session')renderSession();else if(page==='metronome')renderMetronome();else if(page==='theory')renderTheory();else if(page==='progress')renderProgress();else if(page==='settings')renderSettings();else renderHome();
}
function rerenderLesson(){if(selectedLesson)renderLesson(byCode(selectedLesson));}
document.addEventListener('click',async ev=>{
 const btn=ev.target.closest('[data-action]');if(!btn)return;
 const action=btn.dataset.action,v=btn.dataset.value,l=byCode(selectedLesson);
 if(action==='settings'){go('settings');return;}
 if(action==='profile'&&PROFILE_IDS.includes(v)){
  if(v===activeProfile)return;
  try{profileStore.switch(v);activeProfile=v;state=profileStore.view(v);pendingDataAction=null;stopTimer();stopBeat();session=null;selectedLesson=null;selectedQuiz=null;quizFeedback='';selectedTab='overview';render();cloudChanged()}catch{notify('Kon profiel niet opslaan.')}return;
 }
 if(action==='sync-login'){
  const email=document.querySelector('#sync-email')?.value.trim(),input=document.querySelector('#sync-password'),password=input?.value;
  if(!email||!password){notify('Vul je e-mailadres en wachtwoord in.');return}
  btn.disabled=true;try{await cloud.login(email,password);input.value='';notify('Aangemeld. Synchronisatie wordt gestart.')}catch(err){notify(err.message);btn.disabled=false}return;
 }
 if(action.startsWith('recovery-')){
  if(!cloud)return;
  const fields={email:document.querySelector('#sync-email')?.value.trim(),proof:document.querySelector('#recovery-proof'),password:document.querySelector('#recovery-new'),repeat:document.querySelector('#recovery-repeat')};
  const recoveryButtons=[...document.querySelectorAll('#sync-controls button')];recoveryButtons.forEach(b=>b.disabled=true);
  try{
   if(action==='recovery-request'){await cloud.requestRecovery(fields.email);}
   else if(action==='recovery-resume'){cloud.resumeRecovery(fields.email);}
   else if(action==='recovery-resend'){await cloud.requestRecovery(cloud.info().recovery?.email);}
   else if(action==='recovery-verify'){await cloud.verifyRecovery(fields.proof?.value);if(fields.proof)fields.proof.value='';}
   else if(action==='recovery-complete'){await cloud.completeRecovery(fields.password?.value,fields.repeat?.value);if(fields.password)fields.password.value='';if(fields.repeat)fields.repeat.value='';notify('Wachtwoord gewijzigd. Je bent aangemeld.');}
   else if(action==='recovery-cancel'){await cloud.cancelRecovery();}
   if(location.hash==='#settings')renderSettings();
  }catch(err){notify(err.message);recoveryButtons.forEach(b=>b.disabled=false);}
  return;
 }
 if(action==='sync-now'){cloud?.sync();return;}
 if(action==='sync-logout'){try{await cloud?.logout();renderSettings()}catch{notify('Uitloggen mislukt.')}return;}
 if(action==='sync-resolve-local'||action==='sync-resolve-cloud'){try{cloud?.resolve(v,action.endsWith('local')?'local':'cloud');state=profileStore.view(activeProfile);renderSettings()}catch{notify('Kon de versies niet veilig bewaren.')}return;}
 if(action==='export-all'){downloadBackup(profileStore.backup(),'onze-dansreis-v2-alle-profielen.json');return;}

 if(action==='role'){state.role=v;save();render();return;}
 if(action==='set-theme'&&themes.some(([id])=>id===v)){state.theme=v;save();applyAppearance();renderSettings();document.querySelector('[data-action="set-theme"][data-value="'+v+'"]')?.focus();return;}
 if(action==='set-text-size'&&textSizes.some(([id])=>id===v)){state.textSize=v;save();applyAppearance();renderSettings();document.querySelector('[data-action="set-text-size"][data-value="'+v+'"]')?.focus();return;}
 if(action==='request-reset'){pendingDataAction={kind:'reset'};renderSettings();document.querySelector('#confirm-progress-word')?.focus();return;}
 if(action==='cancel-data'){pendingDataAction=null;renderSettings();return;}
 if(action==='confirm-data'&&pendingDataAction){
  const reset=pendingDataAction.kind==='reset',word=reset?'RESET':'HERSTEL';
  if(document.querySelector('#confirm-progress-word')?.value.trim()!==word)return;
  const progress=reset?{lesson:{},sessions:[],dashboardResume:{},last:null}:pendingDataAction.progress;
  if(commitProgress(progress)){pendingDataAction=null;renderSettings();notify(reset?'Voortgang gereset.':'Back-up hersteld.');}return;
 }
 if(action==='lesson-tab'&&l){selectedTab=v;go('lesson/'+l.code+'/'+v);rerenderLesson();return;}
 if(action==='visual-step'&&l){const m=visualModels[visualByLesson[l.code]],i=Number(v);if(m&&Number.isInteger(i)&&i>=0&&i<m.states.length){visualStep=i;rerenderLesson();document.querySelector('[data-action="visual-step"][data-value="'+i+'"]')?.focus();}return;}
 if(action==='choose-focus'&&l){const i=Number(v);if(Number.isInteger(i)&&l.coach?.issues[i]){const s=get(l);state.lesson[l.code]={...s,focus:i,status:s.status==='new'?'practicing':s.status};save();rerenderLesson();notify('Oefenpunt bewaard voor jullie volgende sessie.');}return;}
 if(action==='clear-focus'&&l){const s=get(l);delete s.focus;state.lesson[l.code]=s;save();rerenderLesson();notify('Oefenpunt afgesloten.');return;}
 if(action==='favorite'&&l){state.lesson[l.code]={...get(l),favorite:!get(l).favorite};save();rerenderLesson();return;}
 if(action==='quiz'&&l){selectedQuiz=Number(v);const correct=selectedQuiz===l.quiz.answer;quizFeedback=correct?'Goed! Pas het principe nu toe in de dans.':'Nog niet. Lees de theorie en probeer opnieuw.';if(correct){state.lesson[l.code]={...get(l),quiz:true};save();}rerenderLesson();return;}
 if(action==='status'&&l){const s=get(l);if(v==='mastered'&&(!s.quiz||!l.mastery.every((_,i)=>s.checks?.[i]))){notify('Vink eerst alle beheerscriteria af en beantwoord de theorievraag goed.');return;}setStatus(l,v);rerenderLesson();notify('Lesstatus bewaard');return;}
 if(action==='save-note'&&l){state.lesson[l.code]={...get(l),note:document.querySelector('#lesson-note').value};save();notify('Notitie bewaard');return;}
 if(action==='start-session'){startSession(buildSession(state.duration,state.style));return;}
 if(action==='lesson-session'&&l){if(get(l).status==='new')setStatus(l,'practicing');startSession(l.practice.map((p,i)=>{const m=p.match(/^(\d+)\s*min:\s*(.*)$/i);return {title:l.title+' · stap '+(i+1),minutes:Number(m[1]),desc:m[2]+(i===0&&activeIssue(l)?' Oefenpunt voor deze sessie: '+activeIssue(l).fix:''),code:l.code};}));return;}
 if(action==='toggle-timer'){toggleTimer();return;}
 if(action==='next-step'){nextStep();return;}
 if(action==='stop-session'){stopTimer();session=null;go('practice');return;}
 if(action==='toggle-beat'){if(beatInterval!==null)stopBeat();else startBeat();renderMetronome();return;}
 if(action==='export'){downloadBackup(state,'onze-dansreis-v2-'+activeProfile+'.json');return;}
});
function downloadBackup(value,name){const blob=new Blob([JSON.stringify(value,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
document.addEventListener('change',async ev=>{
 const el=ev.target,l=byCode(selectedLesson);
 if(el.id==='setting-duration'){const n=Number(el.value);if(durations.includes(n)){state.duration=n;save();}return;}
 if(el.id==='setting-style'){if(el.value==='all'||phases.some(p=>String(p.id)===el.value)){state.style=el.value;save();}return;}
 if(el.id==='setting-bpm'||el.id==='bpm'){const n=Number(el.value);if(Number.isInteger(n)&&n>=50&&n<=140){bpm=n;state.bpm=n;save();}return;}
 if(el.id==='backup-file'){
  const file=el.files?.[0],targetProfile=activeProfile;if(!file)return;
  try{if(file.size>5*1024*1024)throw Error('Back-up is groter dan 5 MB.');const raw=JSON.parse(await file.text());const progress=parseProgressBackup(raw?.profiles?raw.profiles[targetProfile]:raw);if(location.hash!=='#settings'||activeProfile!==targetProfile)return;pendingDataAction={kind:'restore',progress};renderSettings();document.querySelector('#confirm-progress-word')?.focus();}
  catch(err){if(location.hash!=='#settings')return;pendingDataAction=null;renderSettings();notify('Back-up niet geladen: '+(err instanceof SyntaxError?'ongeldig JSON-bestand.':err.message));}return;
 }
 if(el.matches('[data-check]')&&l){const s=get(l);state.lesson[l.code]={...s,checks:{...s.checks,[el.dataset.check]:el.checked},status:!el.checked&&s.status==='mastered'?'practicing':s.status};save();if(!el.checked&&s.status==='mastered'){rerenderLesson();notify('Les teruggezet op Oefenen omdat een beheerscriterium niet meer is afgevinkt.');}return;}
 if(el.id==='duration'){state.duration=Number(el.value);save();document.querySelector('#session-plan').innerHTML=planHtml(buildSession(state.duration,state.style));}
 if(el.id==='practice-style'){state.style=el.value;save();document.querySelector('#session-plan').innerHTML=planHtml(buildSession(state.duration,state.style));}
});
document.addEventListener('input',ev=>{
 const el=ev.target;
 if(el.id==='confirm-progress-word'&&pendingDataAction){const btn=document.querySelector('[data-action="confirm-data"]');if(btn)btn.disabled=el.value.trim()!==(pendingDataAction.kind==='reset'?'RESET':'HERSTEL');return;}
 if(el.id==='setting-bpm'){document.querySelector('#setting-bpm-value').textContent=el.value;return;}
 if(el.id==='lesson-note' &&selectedLesson){const l=byCode(selectedLesson);state.lesson[l.code]={...get(l),note:el.value};save();}if(el.id==='lesson-search'){learnQuery=el.value;const f=currentFilter;document.querySelector('#lesson-results').innerHTML=lessonGroups(l=>(f==='all'||String(l.phase)===f)&&[l.title,l.goal,l.code,phaseFor(l).style].join(' ').toLowerCase().includes(learnQuery.toLowerCase()));}
 if(el.id==='theory-search'){theoryQuery=el.value;document.querySelector('#theory-results').innerHTML=termBody(theoryQuery);}
 if(el.id==='bpm'){bpm=Number(el.value);document.querySelector('#bpm-value').textContent=bpm;if(beatInterval!==null)startBeat();}
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
cloud=connect(profileStore,parseProgressBackup,cloudChanged);cloudChanged();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
