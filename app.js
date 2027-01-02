/* Tunnel d'éligibilité Éco Énergie 9. Réglages dans config.js */
(function(){
const C=window.EE9,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const nb=t=>t.replace(/ ([:;?!%€])/g,'\u00a0$1');
const eur=n=>n.toLocaleString('fr-FR').replace(/\u202f/g,'\u00a0')+'\u00a0€';

/* provenance : conservée pendant la visite, jointe à la demande */
const P=new URLSearchParams(location.search);
const KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid'];
let src={};try{src=JSON.parse(sessionStorage.ee9src||'{}')}catch(e){}
KEYS.forEach(k=>{if(P.get(k))src[k]=P.get(k).slice(0,200)});
try{sessionStorage.ee9src=JSON.stringify(src)}catch(e){}
const canal=()=>src.gclid||src.gbraid||src.wbraid||/google/i.test(src.utm_source||'')?'Google Ads':src.fbclid||/meta|facebook|instagram|fb|ig/i.test(src.utm_source||'')?'Meta':src.utm_source||'Site';

/* mesure : rien n'est chargé sans accord */
let consent=null;try{consent=localStorage.ee9consent}catch(e){}
function track(ev,data){
  window.dataLayer=window.dataLayer||[];if(consent!=='oui')return;
  dataLayer.push(Object.assign({event:ev},data||{}));
  if(window.gtag){gtag('event',ev,data||{});if(ev==='generate_lead'&&C.googleAdsConversion)gtag('event','conversion',{send_to:C.googleAdsConversion})}
  if(window.fbq&&ev==='generate_lead')fbq('track','Lead',data||{});
}
function loadTags(){
  if(C.googleTag){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+C.googleTag;document.head.append(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',C.googleTag)}
  if(C.metaPixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',C.metaPixel);fbq('track','PageView')}
}
if(C.googleTag||C.metaPixel){
  if(consent==='oui')loadTags();
  else if(!consent){const d=document.createElement('div');d.className='cookies';d.setAttribute('role','region');d.setAttribute('aria-label','Cookies');
    d.innerHTML='<p>Nous aimerions mesurer l’efficacité de nos publicités avec des cookies. Le site marche aussi bien sans.</p><div class="row"><button class="btn quiet" data-c="non">Refuser</button><button class="btn quiet" data-c="oui">Accepter</button></div>';
    document.body.append(d);d.onclick=e=>{const v=e.target.dataset.c;if(!v)return;consent=v;try{localStorage.ee9consent=v}catch(x){}d.remove();if(v==='oui')loadTags()}}
}

/* questions */
const Q=[
 {id:'statut',t:'Vous êtes…',o:[['occupant','Propriétaire, et j’y habite'],['secondaire','Propriétaire d’une résidence secondaire'],['bailleur','Propriétaire, je mets en location'],['locataire','Locataire']]},
 {id:'logement',t:'Quel logement voulez-vous chauffer ?',tuiles:1,o:[['maison','Une maison'],['appartement','Un appartement'],['pro','Un local professionnel']]},
 {id:'age',t:'Quel âge a la construction ?',o:[['15+','Plus de 15 ans'],['2-15','Entre 2 et 15 ans'],['-2','Moins de 2 ans']]},
 {id:'surface',t:'Quelle surface chauffez-vous ?',h:'À peu près, cela suffit. La surface compte dans le calcul de la prime.',o:[['-70','Moins de 70 m²'],['70-100','De 70 à 100 m²'],['100-150','De 100 à 150 m²'],['150+','Plus de 150 m²']]},
 {id:'energie',t:'Avec quoi vous chauffez-vous aujourd’hui ?',tuiles:1,o:[['fioul','Chaudière au fioul'],['gaz','Chaudière au gaz'],['charbon','Chaudière au charbon'],['bois','Bois ou granulés'],['elec','Électrique'],['pac','Pompe à chaleur']]},
 {id:'emetteur',t:'Qu’est-ce qui chauffe vos pièces ?',h:'Les radiateurs à eau sont reliés à la chaudière par des tuyaux. La pompe à chaleur se branche sur ce même circuit.',o:[['radiateurs','Des radiateurs à eau'],['plancher','Un plancher chauffant à eau'],['convecteurs','Des convecteurs électriques'],['nsp','Je ne sais pas']]},
 {id:'lieu',t:'Où se trouve le logement ?',h:'Nous intervenons dans toute l’Île-de-France.',k:'lieu'},
 {id:'revenu',t:'Quel est le revenu fiscal du foyer ?',h:'C’est le « revenu fiscal de référence », en première page de votre avis d’impôt. Il fixe le niveau de la prime. Votre réponse reste sur cet écran tant que vous ne demandez pas à être rappelé.',k:'revenu'},
 {id:'delai',t:'Quand aimeriez-vous faire les travaux ?',o:[['panne','Dès que possible, je suis en panne'],['3m','Dans les 3 mois'],['6m','Dans les 6 mois'],['info','Je me renseigne, rien ne presse']]}
];
const PIC={maison:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 15 16 5l12 10M7 13v14h18V13M13 27v-8h6v8"/></svg>',appartement:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 28V4h18v24M4 28h24M12 10h2m4 0h2m-8 6h2m4 0h2M14 28v-6h4v6"/></svg>',pro:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 28V12h24v16M4 12l3-7h18l3 7M10 28v-9h6v9m4-9h4v4h-4z"/></svg>',fioul:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M16 4c5 6 8 10 8 15a8 8 0 0 1-16 0c0-5 3-9 8-15Z"/></svg>',gaz:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M16 28c-5 0-8-3-8-8 0-6 6-8 6-16 6 3 10 9 10 16 0 5-3 8-8 8Zm0 0c-2 0-3-2-3-4 0-3 3-4 3-7 2 2 3 4 3 7 0 2-1 4-3 4Z"/></svg>',charbon:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m5 25 3-9 6-3 4 5 6-2 4 9Zm9-12 3-6 6 1 1 8"/></svg>',bois:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9 11h14v14H9zM12 11V7h8v4M13 25v3m6-3v3m-6-11h6"/></svg>',elec:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M18 4 8 18h7l-1 10 10-14h-7Z"/></svg>',pac:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 8h24v17H4zM8 25v3m16-3v3M23 12v3"/><circle cx="13" cy="16.500" r="5"/><path d="M13 11.500v10m-5-5h10"/></svg>'};
const LAB={};Q.forEach(q=>q.o&&q.o.forEach(([v,l])=>LAB[q.id+v]=l));

/* réponses déjà connues : lien de pub (?energie=fioul&cp=93160…) ou visite précédente */
let A={personnes:2};
try{A=Object.assign(A,JSON.parse(sessionStorage.ee9rep||'{}'))}catch(e){}
Q.forEach(q=>{const v=P.get(q.id);if(v&&q.o&&q.o.some(o=>o[0]===v))A[q.id]=v});
if(/^\d{5}$/.test(P.get('cp')||'')){A.cp=P.get('cp');A.cpPre=true}
if(/^[1-9]$/.test(P.get('personnes')||''))A.personnes=+P.get('personnes');
const save=()=>{try{sessionStorage.ee9rep=JSON.stringify(A)}catch(e){}};
const idf=()=>/^(75|77|78|91|92|93|94|95)/.test(A.cp||'');
const plaf=()=>C.plafonds[idf()?'idf':'hors'].map(l=>A.personnes<=5?l[A.personnes-1]:l[4]+(A.personnes-5)*l[5]);
const done=q=>q.k==='lieu'?!!(A.cp&&A.ville):!!A[q.id];

const box=$('#tunnel');
if(box){
 let cur=Math.max(0,Q.findIndex(q=>!done(q)));if(Q.every(done)||(A.ville&&!C.dansZone(A.cp)))cur=Q.length;
 let first=true,started=false;
 const go=n=>{cur=n;save();draw()};
 const next=()=>{track('etape_'+Q[cur].id);go(cur+1)};
 const pick=(id,v)=>{A[id]=v;if(!started){started=true;track('debut_test')}draw(true);setTimeout(next,190)};

 function shell(){
  const n=Math.min(cur,Q.length);
  box.innerHTML=`<div class="prog"><span class="prog-n">${n<Q.length?`Question ${n+1} sur ${Q.length}`:'Votre résultat'}</span><span class="prog-b" role="progressbar" aria-label="Avancement du test" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${n}"><i style="transform:scaleX(${Math.max(.05,(n-(first?0:1))/Q.length)})"></i></span></div><div class="body" style="display:contents"></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=$('.prog-b i',box);if(i)i.style.transform=`scaleX(${Math.max(.05,n/Q.length)})`}));
  return $('.body',box);
 }
 function draw(still){
  const b=shell();
  if(cur>=Q.length){result(b);focusTop(b);first=false;return}
  const q=Q[cur];
  const f=document.createElement('fieldset');f.className='q'+(still||first?'':' in');
  f.innerHTML=`<legend tabindex="-1">${nb(q.t)}</legend>${q.h?`<p class="help">${nb(q.h)}</p>`:'<p class="help" hidden></p>'}`;
  if(q.o){const o=document.createElement('div');o.className='opts'+(q.tuiles?' tiles':'');
   q.o.forEach(([v,l])=>{const x=document.createElement('button');x.type='button';x.className='opt';x.setAttribute('aria-pressed',A[q.id]===v);x.innerHTML=(q.tuiles?PIC[v]||'':'')+`<span>${l}</span>`;x.onclick=()=>pick(q.id,v);o.append(x)});f.append(o)}
  if(q.k==='lieu')lieu(f);
  if(q.k==='revenu')revenu(f);
  const n=document.createElement('div');n.className='nav';
  n.innerHTML=(cur?'<button type="button" class="back">Question précédente</button>':'<p>Le résultat s’affiche sans donner votre numéro.</p>');
  if(cur)$('.back',n).onclick=()=>go(cur-1);
  if(q.k==='lieu'||(q.o&&A[q.id]&&!still)){const s=document.createElement('button');s.type='button';s.className='btn';s.textContent='Continuer';n.append(s);s.onclick=()=>q.k==='lieu'?f.dispatchEvent(new Event('valider')):next()}
  f.append(n);b.append(f);if(!still)focusTop(b);first=false;
 }
 function focusTop(b){if(first)return;const h=$('legend,h2',b);if(h){h.setAttribute('tabindex','-1');h.style.outline='none';h.focus({preventScroll:true})}
  const r=box.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)box.scrollIntoView({block:'start',behavior:'instant'})}

 function lieu(f){
  const d=document.createElement('div');
  d.innerHTML=`<label class="field"><span>Code postal</span><input id="cp" inputmode="numeric" autocomplete="postal-code" maxlength="5" value="${A.cp||''}" aria-describedby="cpe"></label><label class="field" id="vl" hidden><span>Commune</span><select id="ville"></select></label><p class="err" id="cpe" role="alert"></p>`;
  f.append(d);const cp=$('#cp',d),vl=$('#vl',d),sel=$('#ville',d),er=$('#cpe',d);let free=false;
  async function look(){
   er.textContent='';if(!/^\d{5}$/.test(cp.value)){vl.hidden=true;return}
   A.cp=cp.value;
   try{const r=await fetch(`https://geo.api.gouv.fr/communes?codePostal=${cp.value}&fields=nom&format=json`,{signal:AbortSignal.timeout(4000)});const l=await r.json();
    if(!l.length){er.textContent='Ce code postal n’existe pas. Vérifiez les 5 chiffres.';vl.hidden=true;return}
    free=false;sel.innerHTML=l.map(c=>c.nom).sort((a,b)=>a.localeCompare(b,'fr')).map(n=>`<option${n===A.ville?' selected':''}>${n}</option>`).join('');vl.hidden=false}
   catch(e){free=true;vl.hidden=true}
  }
  cp.oninput=()=>{cp.value=cp.value.replace(/\D/g,'');look()};cp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok()}};
  function ok(){if(!f.isConnected)return;if(!/^\d{5}$/.test(cp.value)){er.textContent='Indiquez un code postal à 5 chiffres.';cp.focus();return}
   if(vl.hidden&&!free){look().then(()=>{if(!vl.hidden||free)ok()});return}
   const old=idf();A.cp=cp.value;A.ville=free?'Commune à préciser':sel.value;if(old!==idf())delete A.revenu;if(!C.dansZone(A.cp)){track('hors_zone');go(Q.length);return}next()}
  f.addEventListener('valider',ok);if(A.cp)look();
 }
 function revenu(f){
  const d=document.createElement('div');f.append(d);
  const ren=()=>{const p=plaf();
   d.innerHTML=`<div class="stepper" role="group" aria-label="Personnes dans le foyer"><button type="button" aria-label="Une personne de moins">−</button><output aria-live="polite">${A.personnes}</output><button type="button" aria-label="Une personne de plus">+</button><span>${A.personnes>1?'personnes dans le foyer':'personne dans le foyer'}</span></div><div class="opts"></div>`;
   const [m,pl]=$$('.stepper button',d);
   m.onclick=()=>{if(A.personnes>1){A.personnes--;delete A.revenu;ren();$('.stepper button',d).focus()}};pl.onclick=()=>{if(A.personnes<9){A.personnes++;delete A.revenu;ren();$$('.stepper button',d)[1].focus()}};
   [['bleu',`Jusqu’à ${eur(p[0])}`],['jaune',`De ${eur(p[0]+1)} à ${eur(p[1])}`],['violet',`De ${eur(p[1]+1)} à ${eur(p[2])}`],['rose',`Plus de ${eur(p[2])}`]].forEach(([v,l])=>{
    const x=document.createElement('button');x.type='button';x.className='opt';x.textContent=l;x.setAttribute('aria-pressed',A.revenu===v);x.onclick=()=>{A.revenuTxt=l;pick('revenu',v)};$('.opts',d).append(x)})};
  ren();
 }

 const ico={ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0F7A55"/><path d="m6.5 12.5 3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="2.6"/></svg>',
  q:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#F0A23B"/><path d="M12 6v7.5M12 16v2.4" stroke="#3B2100" stroke-width="2.6"/></svg>',
  no:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#6B7A94"/><path d="m8 8 8 8m0-8-8 8" stroke="#fff" stroke-width="2.6"/></svg>'};

 function result(b){
  const R=C.evaluer(A);A.score=R.score;save();track('resultat',{niveau:R.niveau});
  if(R.niveau==='zone'){const z=document.createElement('div');z.className='q in';z.innerHTML=`<div class="verdict no"><h2>${nb(R.titre)}</h2><p>${nb(R.texte)}</p></div><div class="sendrow"><a class="btn" href="https://france-renov.gouv.fr/servicepublic" target="_blank" rel="noopener">Trouver un conseiller France Rénov’</a></div><div class="nav"><button type="button" class="back">Changer de code postal</button></div>`;b.append(z);$('.back',z).onclick=()=>{delete A.ville;go(Q.findIndex(q=>q.k==='lieu'))};return}
  const d=document.createElement('div');d.className='q in';
  d.innerHTML=`<div class="verdict ${R.niveau==='oui'?'':R.niveau==='etude'?'mid':'no'}"><h2>${nb(R.titre)}</h2><p>${nb(R.texte)}</p></div>
  <ul class="aids">${R.aides.map(a=>`<li>${ico[a[0]]}<span><b>${nb(a[1])}</b>${nb(a[2])}</span></li>`).join('')}</ul>
  ${R.niveau==='non'?`<p class="help">Conseil neutre et gratuit sur vos travaux : <a href="https://france-renov.gouv.fr/servicepublic" target="_blank" rel="noopener">france-renov.gouv.fr</a>, le service public de la rénovation de l’habitat.</p>`:''}
  <form novalidate><p class="qt">${R.niveau==='non'?'Parlons-en quand même':'Faites vérifier ce résultat'}</p><p class="help">Nous reprenons vos réponses avec vous au téléphone, puis nous fixons une visite si le projet tient la route. L’étude et le devis sont gratuits.</p>
  <div class="two"><label class="field"><span>Prénom</span><input name="prenom" autocomplete="given-name" required></label><label class="field"><span>Nom</span><input name="nom" autocomplete="family-name" required></label></div>
  <label class="field"><span>Téléphone</span><input name="tel" type="tel" inputmode="tel" autocomplete="tel" required></label>
  <label class="field"><span>Quand vous rappeler ?</span><select name="creneau"><option>Dès que possible</option><option>Le matin, 10 h à 13 h</option><option>L’après-midi, 14 h à 17 h</option><option>En fin de journée, 17 h à 20 h</option></select></label>
  <label class="hp" aria-hidden="true">Ne pas remplir<input name="site" tabindex="-1" autocomplete="off"></label>
  <label class="consent"><input type="checkbox" name="ok" required><span>Je demande à être rappelé par Éco Énergie 9, sous 5 jours ouvrés, pour mon projet de pompe à chaleur. <a href="${C.base}confidentialite.html">Vos données</a></span></label>
  <p class="err" role="alert"></p><div class="sendrow"><button class="btn" type="submit">${C.leadEndpoint?'Recevoir mon étude gratuite':'Envoyer ma demande par WhatsApp'}</button><a class="btn quiet" href="tel:${C.telIntl}">Appeler le ${C.tel}</a></div></form>
  <div class="nav"><button type="button" class="back">Modifier mes réponses</button></div>`;
  b.append(d);$('.back',d).onclick=()=>go(0);
  const f=$('form',d),er=$('.err',f);
  f.onsubmit=async e=>{e.preventDefault();er.textContent='';
   if(f.site.value)return;
   const tel=f.tel.value.replace(/[\s.\-()]/g,'').replace(/^(\+33|0033)0?/,'0');
   if(f.prenom.value.trim().length<2||f.nom.value.trim().length<2){er.textContent='Indiquez votre prénom et votre nom.';(f.prenom.value.trim().length<2?f.prenom:f.nom).focus();return}
   if(!/^0[1-9]\d{8}$/.test(tel)){er.textContent='Ce numéro semble incomplet : il faut 10 chiffres.';f.tel.focus();return}
   if(!f.ok.checked){er.textContent='Cochez la case pour que nous puissions vous rappeler.';f.ok.focus();return}
   const lead={prenom:f.prenom.value.trim(),nom:f.nom.value.trim(),tel,creneau:f.creneau.value,resultat:R.titre,score:R.score,offre:R.offre,canal:canal(),provenance:src,page:location.pathname,date:new Date().toISOString(),consentement:'Je demande à être rappelé par Éco Énergie 9, sous 5 jours ouvrés, pour mon projet de pompe à chaleur.',reponses:Object.assign({},A)};
   const L=k=>LAB[k+A[k]]||'';
   const msg=[`Bonjour Éco Énergie 9, je viens de faire le test sur votre site.`,``,`Résultat : ${R.titre}`,`Nom : ${lead.prenom} ${lead.nom}`,`Téléphone : ${tel.replace(/(\d\d)(?=\d)/g,'$1 ')}`,`Me rappeler : ${lead.creneau.toLowerCase()}`,``,`Statut : ${L('statut')}`,`Logement : ${L('logement')}, ${L('age').toLowerCase()}`,`Chauffage : ${L('energie')}`,`Émetteurs : ${L('emetteur')}`,`Surface : ${L('surface')}`,`Lieu : ${A.cp} ${A.ville}`,`Foyer : ${A.personnes} pers., ${A.revenuTxt||A.revenu}`,`Délai : ${L('delai')}`,``,`Rappel demandé pour ce projet le ${new Date().toLocaleDateString('fr-FR')}`,`Dossier ${R.score} · ${lead.canal}${src.utm_campaign?' · '+src.utm_campaign:''}`].join('\n');
   const wa=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
   if(C.leadEndpoint){const bt=$('button[type=submit]',f);bt.disabled=true;bt.textContent='Envoi…';
    try{const r=await fetch(C.leadEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({},C.leadExtra,lead,{message:msg})),signal:AbortSignal.timeout(9000)});if(!r.ok)throw 0;
     track('generate_lead',{niveau:R.niveau,score:R.score});merci(b,lead,null)}
    catch(x){bt.disabled=false;bt.textContent='Recevoir mon étude gratuite';er.innerHTML=`L’envoi n’a pas marché. <a href="${wa}" target="_blank" rel="noopener">Envoyez votre demande par WhatsApp</a> ou appelez le ${C.tel}.`}
    return}
   track('generate_lead',{niveau:R.niveau,score:R.score});
   window.open(wa,'_blank','noopener');merci(b,lead,wa);
  };
 }
 function merci(b,l,wa){
  b.innerHTML='';const d=document.createElement('div');d.className='q in';const h=document.createElement('div');h.className='verdict';
  h.innerHTML='<h2></h2><p></p>';$('h2',h).textContent=wa?`${l.prenom}, plus qu’un geste`:`Merci ${l.prenom}`;
  $('p',h).textContent=wa?'WhatsApp vient de s’ouvrir avec votre dossier déjà rédigé. Appuyez sur « envoyer » pour nous le transmettre.':'Votre dossier est arrivé. Nous vous rappelons pour vérifier vos aides et fixer la visite.';
  d.append(h);d.insertAdjacentHTML('beforeend',`<p class="qt">À garder sous la main</p><ul class="aids"><li>${ico.ok}<span><b>Votre dernier avis d’impôt</b>Il confirme votre catégorie de revenus.</span></li><li>${ico.ok}<span><b>Une photo de la chaudière et de sa plaque</b>Elle permet de préparer la dépose.</span></li><li>${ico.ok}<span><b>Votre dernière facture de chauffage</b>Elle sert à dimensionner la pompe à chaleur.</span></li></ul>${wa?`<div class="sendrow"><a class="btn" target="_blank" rel="noopener" href="${wa}">Rouvrir WhatsApp</a><a class="btn quiet" href="tel:${C.telIntl}">Appeler le ${C.tel}</a></div>`:''}`);
  b.append(d);focusTop(b);
 }
 draw();
 $$('[data-pre]').forEach(a=>a.addEventListener('click',()=>{const [k,v]=a.dataset.pre.split('=');A[k]=v;save()}));
}

/* apparitions et barre du téléphone */
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 $$('.rise').forEach(e=>{const s=[...e.parentElement.children].filter(x=>x.classList.contains('rise'));e.style.setProperty('--i',Math.min(5,s.indexOf(e)));io.observe(e)});
 const dock=$('.dock');if(dock&&box)new IntersectionObserver(([e])=>dock.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(box);
}else $$('.rise').forEach(e=>e.classList.add('on'));
/* témoignages : gros bouton de lecture, une seule vidéo à la fois */
const films=$$('.film video');
films.forEach(v=>{v.controls=false;const b=document.createElement('button');b.type='button';b.className='play';b.setAttribute('aria-label','Lire : '+v.getAttribute('aria-label'));b.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v18l16-9Z"/></svg></i>';
 b.onclick=()=>{b.remove();v.controls=true;v.play().catch(()=>{});v.focus()};v.after(b);
 v.addEventListener('play',()=>{films.forEach(o=>o!==v&&o.pause());if(!v.dataset.vu){v.dataset.vu=1;track('temoignage',{video:v.getAttribute('src')})}})});
$$('video[data-auto]').forEach(v=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches){v.muted=true;v.play().catch(()=>{})}});
})();
