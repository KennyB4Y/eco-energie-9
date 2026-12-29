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
 {id:'statut',t:'Vous êtes…',o:[['occupant','Propriétaire, et j’y habite'],['bailleur','Propriétaire bailleur'],['locataire','Locataire']]},
 {id:'logement',t:'Quel logement voulez-vous chauffer ?',o:[['maison','Une maison'],['appartement','Un appartement'],['pro','Un local professionnel']]},
 {id:'age',t:'De quand date la construction ?',o:[['15+','Plus de 15 ans'],['2-15','Entre 2 et 15 ans'],['-2','Moins de 2 ans']]},
 {id:'energie',t:'Avec quoi vous chauffez-vous aujourd’hui ?',o:[['fioul','Chaudière au fioul'],['gaz','Chaudière au gaz'],['charbon','Chaudière au charbon'],['bois','Chaudière ou poêle à bois'],['elec','Chauffage électrique'],['pac','J’ai déjà une pompe à chaleur']]},
 {id:'emetteur',t:'La chaleur arrive par…',h:'La pompe à chaleur air-eau se branche sur votre circuit d’eau chaude existant.',o:[['radiateurs','Des radiateurs à eau'],['plancher','Un plancher chauffant à eau'],['convecteurs','Des convecteurs électriques'],['nsp','Je ne sais pas']]},
 {id:'ecs',t:'Et l’eau chaude sanitaire ?',o:[['chaudiere','La chaudière s’en occupe'],['ballon','J’ai un ballon électrique'],['thermo','J’ai un ballon thermodynamique'],['nsp','Je ne sais pas']]},
 {id:'lieu',t:'Où se trouve le logement ?',h:'Les plafonds de revenus changent entre l’Île-de-France et les autres régions.',k:'lieu'},
 {id:'revenu',t:'Votre foyer fiscal',h:'Revenu fiscal de référence : la ligne figure en première page de votre avis d’impôt.',k:'revenu'},
 {id:'delai',t:'Quand voulez-vous changer ?',o:[['panne','Tout de suite, je suis en panne'],['3m','Dans les 3 mois'],['6m','Dans les 6 mois'],['info','Je me renseigne']]}
];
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
 let cur=Math.max(0,Q.findIndex(q=>!done(q)));if(Q.every(done))cur=Q.length;
 let first=true,started=false;
 const go=n=>{cur=n;save();draw()};
 const next=()=>{track('etape_'+Q[cur].id);go(cur+1)};
 const pick=(id,v)=>{A[id]=v;if(!started){started=true;track('debut_test')}draw(true);setTimeout(next,190)};

 function shell(){
  const n=Math.min(cur,Q.length),t=9+Math.round(n/Q.length*10);
  box.innerHTML=`<div class="thermo"><span class="thermo-t" aria-hidden="true">${t}°</span><span class="thermo-b" role="progressbar" aria-label="Avancement du test" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${n}"><i style="transform:scaleX(${Math.max(.05,(n-(first?0:1))/Q.length)})"></i></span><span class="thermo-n">${n<Q.length?`${n+1} sur ${Q.length}`:'Résultat'}</span></div><div class="body" style="display:contents"></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=$('.thermo-b i',box);if(i)i.style.transform=`scaleX(${Math.max(.05,n/Q.length)})`}));
  return $('.body',box);
 }
 function draw(still){
  const b=shell();
  if(cur>=Q.length){result(b);focusTop(b);first=false;return}
  const q=Q[cur];
  const f=document.createElement('fieldset');f.className='q'+(still||first?'':' in');
  f.innerHTML=`<legend tabindex="-1">${nb(q.t)}</legend>${q.h?`<p class="help">${nb(q.h)}</p>`:'<p class="help" hidden></p>'}`;
  if(q.o){const o=document.createElement('div');o.className='opts';
   q.o.forEach(([v,l])=>{const x=document.createElement('button');x.type='button';x.className='opt';x.setAttribute('aria-pressed',A[q.id]===v);x.textContent=l;x.onclick=()=>pick(q.id,v);o.append(x)});f.append(o)}
  if(q.k==='lieu')lieu(f);
  if(q.k==='revenu')revenu(f);
  const n=document.createElement('div');n.className='nav';
  n.innerHTML=(cur?'<button type="button" class="back">Question précédente</button>':'<p>Résultat immédiat, sans donner votre numéro.</p>');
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
  function ok(){if(!/^\d{5}$/.test(cp.value)){er.textContent='Indiquez un code postal à 5 chiffres.';cp.focus();return}
   if(vl.hidden&&!free){look().then(()=>{if(!vl.hidden||free)ok()});return}
   const old=idf();A.cp=cp.value;A.ville=free?'Commune à préciser':sel.value;if(old!==idf())delete A.revenu;next()}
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

 const ico={ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0B7F48"/><path d="m6.5 12.5 3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="2.6"/></svg>',
  q:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#F2711C"/><path d="M12 6v7.5M12 16v2.4" stroke="#0A2E38" stroke-width="2.6"/></svg>',
  no:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#5C747B"/><path d="m8 8 8 8m0-8-8 8" stroke="#fff" stroke-width="2.6"/></svg>'};

 function result(b){
  const R=C.evaluer(A);A.score=R.score;save();track('resultat',{niveau:R.niveau});
  const d=document.createElement('div');d.className='q in';
  d.innerHTML=`<div class="verdict ${R.niveau==='oui'?'':R.niveau==='etude'?'mid':'no'}"><h2>${nb(R.titre)}</h2><p>${nb(R.texte)}</p></div>
  <ul class="aids">${R.aides.map(a=>`<li>${ico[a[0]]}<span><b>${nb(a[1])}</b>${nb(a[2])}</span></li>`).join('')}</ul>
  ${R.niveau==='non'?`<p class="help">Conseil neutre et gratuit sur vos travaux : <a href="https://france-renov.gouv.fr/servicepublic" target="_blank" rel="noopener">france-renov.gouv.fr</a>, le service public de la rénovation de l’habitat.</p>`:''}
  <form novalidate><p class="qt">${R.niveau==='non'?'Parlons-en quand même':'Faites vérifier ce résultat'}</p><p class="help">Vous partez avec une étude et un devis gratuits, sans engagement.</p>
  <div class="two"><label class="field"><span>Prénom</span><input name="prenom" autocomplete="given-name" required></label><label class="field"><span>Nom</span><input name="nom" autocomplete="family-name" required></label></div>
  <label class="field"><span>Téléphone</span><input name="tel" type="tel" inputmode="tel" autocomplete="tel" required></label>
  <label class="field"><span>Quand vous rappeler ?</span><select name="creneau"><option>Dès que possible</option><option>Le matin</option><option>Entre midi et 14 h</option><option>L’après-midi</option><option>Après 18 h</option></select></label>
  <label class="hp" aria-hidden="true">Ne pas remplir<input name="site" tabindex="-1" autocomplete="off"></label>
  <label class="consent"><input type="checkbox" name="ok" required><span>Je demande à être rappelé par Éco Énergie 9 pour mon projet de pompe à chaleur. <a href="${C.base}confidentialite.html">Vos données</a></span></label>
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
   const lead={prenom:f.prenom.value.trim(),nom:f.nom.value.trim(),tel,creneau:f.creneau.value,resultat:R.titre,score:R.score,offre:R.offre,canal:canal(),provenance:src,page:location.pathname,date:new Date().toISOString(),consentement:'Je demande à être rappelé par Éco Énergie 9 pour mon projet de pompe à chaleur.',reponses:Object.assign({},A)};
   const L=k=>LAB[k+A[k]]||'';
   const msg=[`Bonjour Éco Énergie 9, je viens de faire le test sur votre site.`,``,`Résultat : ${R.titre}`,`Nom : ${lead.prenom} ${lead.nom}`,`Téléphone : ${tel.replace(/(\d\d)(?=\d)/g,'$1 ')}`,`Me rappeler : ${lead.creneau.toLowerCase()}`,``,`Statut : ${L('statut')}`,`Logement : ${L('logement')}, ${L('age').toLowerCase()}`,`Chauffage : ${L('energie')}`,`Émetteurs : ${L('emetteur')}`,`Eau chaude : ${L('ecs')}`,`Lieu : ${A.cp} ${A.ville}`,`Foyer : ${A.personnes} pers., ${A.revenuTxt||A.revenu}`,`Délai : ${L('delai')}`,``,`Rappel demandé pour ce projet le ${new Date().toLocaleDateString('fr-FR')}`,`Dossier ${R.score} · ${lead.canal}${src.utm_campaign?' · '+src.utm_campaign:''}`].join('\n');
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
$$('video[data-auto]').forEach(v=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches){v.muted=true;v.play().catch(()=>{})}});
})();
