/* Réglages du site : tout ce qui change se trouve ici. */
window.EE9={
  base:'',
  tel:'06 20 62 90 11', telIntl:'+33620629011', whatsapp:'33620629011',

  /* Réception des demandes. Vide = la demande part par WhatsApp, déjà rédigée.
     Avec une adresse (Web3Forms, Make, HubSpot…), elle part toute seule. */
  leadEndpoint:'', leadExtra:{},

  /* Publicité. Chargé seulement après accord du visiteur. */
  googleTag:'',            /* AW-XXXXXXXXX ou G-XXXXXXX */
  googleAdsConversion:'',  /* AW-XXXXXXXXX/étiquette */
  metaPixel:'',

  /* Plafonds 2027 de revenu fiscal de référence (service-public.gouv.fr, F35083).
     Par ligne : 1, 2, 3, 4, 5 personnes, puis par personne en plus. */
  plafonds:{
    idf:[[24771,36367,43662,50979,58323,7335],[30154,44256,53153,62063,70999,8930],[42109,61901,74059,87167,99799,12635]],
    hors:[[17898,26175,31481,36775,42093,5310],[22945,33556,40354,47144,53961,6802],[32146,47255,56896,66539,76184,9646]]
  },

  /* Règles : Coup de pouce Chauffage (ecologie.gouv.fr, barème du 11/12/2026),
     fiche BAR-TH-171, TVA 278-0 bis A du CGI, éco-PTZ (service-public F19905). */
  /* Pilote : Île-de-France seulement. */
  departements:['75','77','78','91','92','93','94','95'],
  dansZone(cp){return this.departements.includes(String(cp||'').slice(0,2))},
  evaluer(a){
    if(a.cp&&!this.dansZone(a.cp))return{niveau:'zone',score:'X',offre:'',aides:[],titre:'Nous n’intervenons pas encore chez vous',texte:'Éco Énergie 9 travaille en Île-de-France pour le moment. France Rénov’ vous oriente gratuitement vers un conseiller près de chez vous.'};
    const fossile=['fioul','gaz','charbon'].includes(a.energie), neuf=a.age==='-2', loc=a.statut==='locataire', pro=a.logement==='pro';
    const eau=a.emetteur==='radiateurs'||a.emetteur==='plancher', maison=a.logement==='maison';
    const bonus={bleu:'Votre tranche de revenus donne droit à la bonification « très modestes ».',jaune:'Votre tranche de revenus donne droit à la bonification « modestes ».',violet:'Votre tranche correspond aux revenus intermédiaires, mieux aidés depuis le 11 décembre 2026.',rose:'La prime existe aussi à votre niveau de revenus, avec une bonification plus simple.'}[a.revenu]||'';
    const aides=[];let niveau,titre,texte;
    if(neuf){niveau='non';titre='Logement trop récent pour la prime';texte='La prime CEE demande un logement de plus de 2 ans. Vous pouvez installer une pompe à chaleur, mais sans cette aide.'}
    else if(loc&&fossile&&eau&&maison){niveau='etude';titre='Possible, avec l’accord du propriétaire';texte='Un locataire peut demander la prime CEE si le propriétaire autorise les travaux. Parlez-lui-en avant de nous laisser votre numéro.'}
    else if(a.statut==='secondaire'){niveau='etude';titre='Projet possible, sans prime renforcée';texte='La prime Coup de pouce Chauffage vise les résidences principales. Pour une résidence secondaire, d’autres aides restent à étudier selon le projet.'}
    else if(a.energie==='pac'){niveau='non';titre='Pas de prime renforcée pour vous';texte='La prime renforcée finance le remplacement d’une chaudière. Pour une pompe à chaleur à remplacer, demandez un avis technique.'}
    else if(fossile&&eau&&maison&&a.statut==='occupant'){niveau='oui';titre='Bonne nouvelle, vous semblez éligible';texte='Vous remplacez une chaudière '+({fioul:'au fioul',gaz:'au gaz',charbon:'au charbon'})[a.energie]+' dans votre maison : c’est le cas prévu par la prime CEE Coup de pouce Chauffage.'}
    else{niveau='etude';titre='Votre projet mérite une étude';
      const r=[];if(loc)r.push('il faut l’accord du propriétaire');if(!fossile)r.push('la prime renforcée vise le remplacement d’une chaudière au fioul, au gaz ou au charbon');if(a.emetteur==='convecteurs')r.push('des convecteurs électriques demandent de créer un circuit d’eau');if(a.emetteur==='nsp')r.push('il faut vérifier vos émetteurs de chaleur');if(!maison&&!pro)r.push('en appartement, il faut une chaudière individuelle et une place pour l’unité extérieure');if(pro)r.push('un local professionnel relève d’autres règles');if(a.statut==='bailleur')r.push('le logement loué doit être la résidence principale de l’occupant');
      texte='À vérifier avec vous : '+r.join(' ; ')+'.'}
    const cee=niveau==='oui'?'ok':niveau==='etude'&&!pro&&a.statut!=='secondaire'?'q':'no';
    aides.push([cee,'Prime CEE Coup de pouce Chauffage',cee==='no'?'Non accessible dans votre situation.':(fossile?bonus+' ':'Le montant renforcé n’est pas acquis. ')+'Le montant exact figure dans l’offre de prime, à accepter avant de signer le devis.']);
    if(!loc)aides.push([neuf?'no':pro?'q':'ok','TVA à 5,5 %',neuf?'Réservée aux logements de plus de 2 ans.':pro?'Réservée aux logements.':'Au lieu de 20 %, sur la pompe à chaleur et sa pose, dans un logement de plus de 2 ans.']);
    if(!loc&&!neuf&&!pro&&a.statut!=='secondaire')aides.push(['q','Éco-prêt à taux zéro','Jusqu’à 15 000 €, sans condition de revenus, pour une résidence principale. La banque décide.']);
    if(!loc&&!neuf)aides.push(['no','MaPrimeRénov’ pour une pompe à chaleur seule','Les nouveaux dossiers ne sont plus acceptés. Déjà un dossier en cours ? Dites-le-nous, cela change la prime.']);
    const vite=['panne','3m'].includes(a.delai);
    const score=loc?'C':niveau==='oui'?(vite?'A':'B'):niveau==='etude'?(vite?'B':'C'):'D';
    const offre='Pompe à chaleur avec ballon';
    return{niveau,titre,texte,aides,score,offre};
  }
};
