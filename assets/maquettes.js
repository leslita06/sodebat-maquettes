/* SODEBAT, nouveaux espaces : maquettes cliquables (données d'exemple). */
(function () {
var P = {
  inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  landmark:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  radar:'<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  building:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  'hard-hat':'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>',
  tel:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>', ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  spark:'<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  userp:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sync:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[n]||P.info)+'</svg>';}
function $(s){return document.querySelector(s);}
function icons(){document.querySelectorAll('i[data-i]').forEach(function(e){var m={'inbox':'inbox','landmark':'landmark','radar':'radar','phone':'phone','building':'building','hard-hat':'hard-hat','info':'info'};e.outerHTML=ic(m[e.getAttribute('data-i')]);});}
function toast(t){var x=$('#toast');x.innerHTML=ic('check')+'<span>'+t+'</span>';x.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove('on');},3200);}
var CAN={mail:['ml','mail','Email'],wa:['wa','wa','WhatsApp'],web:['web','globe','Configurateur'],tel:['tel','tel','Appel']};
function canal(k){var c=CAN[k];return '<span class="tag '+c[0]+'">'+ic(c[1])+c[2]+'</span>';}
function score(v){var c=v>=75?'var(--grn)':v>=55?'var(--acc)':v>=40?'var(--amb)':'var(--mut2)';return '<div class="score"><div class="bar"><i style="width:'+v+'%;background:'+c+'"></i></div><b style="color:'+c+'">'+v+'</b></div>';}

/* ---------------- Demandes de devis ---------------- */
var DEM=[
 {c:'mail',cl:'Résidence Les Cocotiers, Cocody',who:'Syndic, Mme Aka',nv:1,obj:'2 ascenseurs neufs, immeuble R+8 en construction',bud:'110 à 140 M',sc:78,st:['o','Réponse prête'],h:'il y a 25 min',
  src:'Bonjour, nous livrons en juin un immeuble R+8 à Cocody Angré. Nous cherchons 2 ascenseurs 8 personnes avec installation et contrat d\'entretien. Pouvez-vous nous faire une offre ? Merci.',
  why:'Projet neuf avec date de livraison, deux appareils, contrat d\'entretien demandé : budget et calendrier clairs.',
  rep:'Bonjour Madame Aka,\n\nMerci pour votre demande. Pour deux ascenseurs 8 personnes sur un R+8, notre fourchette indicative se situe entre 110 et 140 M FCFA HT, installation comprise.\n\nNous vous proposons une visite technique gratuite mardi 1er décembre à 10 h 30 pour vérifier la gaine et la fosse, puis un devis ferme sous 48 h.\n\nCordialement,\nService commercial SODEBAT'},
 {c:'web',cl:'Clinique Saint-Jean, Marcory',who:'Dr Bamba, directeur',nv:1,obj:'Monte-malades 1 600 kg, extension R+3',bud:'45 à 60 M',sc:82,st:['g','Visite le 2/12, 10 h 30'],h:'il y a 1 h',
  src:'Demande reçue depuis le configurateur du site : clinique, monte-malades, 4 niveaux, finitions « Santé », sol caoutchouc. Visite demandée mercredi 2 décembre à 10 h 30.',
  why:'Visite déjà réservée par le client, besoin réglementaire (transport de patients), estimation acceptée en ligne.',
  rep:'Bonjour Docteur Bamba,\n\nNous confirmons la visite technique du mercredi 2 décembre à 10 h 30. Notre technicien, M. Yao, vous appellera la veille.\n\nVotre estimation en ligne (45 à 60 M FCFA HT) sera confirmée après la visite.\n\nCordialement,\nService commercial SODEBAT'},
 {c:'mail',cl:'Hôtel Les Aigrettes, Yamoussoukro',who:'Client sous contrat depuis 2019',nv:0,obj:'Modernisation de l\'ascenseur clients 1',bud:'38 M',sc:88,st:['a','Devis en préparation'],h:'hier, 17 h 40',
  src:'Suite aux pannes répétées, la direction souhaite moderniser l\'ascenseur clients 1 avant la saison. Merci de nous adresser une proposition.',
  why:'Client existant, 6 pannes en 12 mois : la modernisation règle le problème et protège le renouvellement du contrat (fin au 31/01).',
  rep:'Bonjour,\n\nMerci pour votre confiance. Vous recevrez lundi notre proposition de modernisation de l\'ascenseur clients 1 (armoire de commande, moteur, portes palières), avec un planning de 3 semaines hors période d\'affluence.\n\nCordialement,\nService commercial SODEBAT'},
 {c:'wa',cl:'M. Koné, villa Riviera Golf',who:'Particulier',nv:1,obj:'Ascenseur privatif, villa sur 3 niveaux',bud:'25 à 35 M',sc:55,st:['n','À qualifier'],h:'aujourd\'hui, 7 h 12',
  src:'Bonsoir, combien pour un petit ascenseur dans une maison de 3 étages ? Merci',
  why:'Besoin réel mais budget et gaine inconnus ; une photo de l\'emplacement suffit pour qualifier.',
  rep:'Bonjour M. Koné, merci pour votre message. Pour une villa sur 3 niveaux, comptez entre 25 et 35 M FCFA HT selon l\'emplacement. Pouvez-vous nous envoyer une photo de l\'endroit prévu ? Nous vous rappelons ensuite pour une visite gratuite.'},
 {c:'mail',cl:'SCI Plateau Horizon',who:'Promoteur, M. Diallo',nv:1,obj:'2 escaliers mécaniques, centre commercial',bud:'90 à 120 M',sc:64,st:['o','Réponse prête'],h:'hier, 11 h 05',
  src:'Bonjour, dans le cadre de notre projet de centre commercial au Plateau, nous consultons pour 2 escalators. Quels sont vos délais ?',
  why:'Gros montant, mais consultation ouverte à plusieurs fournisseurs : à traiter vite pour être dans la short-list.',
  rep:'Bonjour M. Diallo,\n\nPour deux escaliers mécaniques, notre délai habituel est de 14 à 18 semaines de la commande à la mise en service. Nous pouvons vous présenter deux gammes lors d\'un rendez-vous cette semaine.\n\nCordialement,\nService commercial SODEBAT'},
 {c:'wa',cl:'Immeuble Les Acajous',who:'Client sous contrat',nv:0,obj:'Remplacement de la carte de commande, ascenseur A',bud:'4,2 M',sc:70,st:['b','Devis envoyé'],h:'mercredi',
  src:'Bonjour, le gestionnaire valide le remplacement de la carte. Pouvez-vous envoyer le devis signé à la comptabilité ?',
  why:'Appareil à l\'arrêt, client déjà d\'accord sur le principe : signature attendue cette semaine.',
  rep:'Bonjour, le devis est parti ce matin à la comptabilité. Dès réception du bon pour accord, la carte est commandée et posée sous 5 jours.'},
 {c:'tel',cl:'Résidence Les Palmiers II',who:'Client sous contrat',nv:0,obj:'Mise en conformité, 2 ascenseurs',bud:'12 M',sc:46,st:['r','À relancer'],h:'il y a 6 jours',
  src:'Appel du gestionnaire : intéressé par la mise en conformité, attend l\'accord de l\'assemblée des copropriétaires.',
  why:'Décision collective, pas de date d\'assemblée connue : relance utile dans 2 semaines.',
  rep:'Bonjour, nous revenons vers vous au sujet de la mise en conformité des deux ascenseurs. Avez-vous une date pour l\'assemblée des copropriétaires ? Nous pouvons y présenter le projet en 15 minutes.'},
 {c:'mail',cl:'Groupe scolaire Les Lauriers',who:'Intendance',nv:1,obj:'Monte-charge pour la cuisine',bud:'8 à 12 M',sc:38,st:['n','À qualifier'],h:'lundi',
  src:'Bonjour, nous voudrions un devis pour un monte-charge entre la cuisine et le réfectoire.',
  why:'Petit montant, budget scolaire incertain : réponse type et visite à grouper avec une tournée à Cocody.',
  rep:'Bonjour, merci pour votre demande. Un monte-charge de service coûte entre 8 et 12 M FCFA HT selon la charge et le nombre d\'arrêts. Nous pouvons passer la semaine prochaine pour vous faire une offre précise.'}
];
var dSeg='all';
function vDemandes(){
  var L=DEM.filter(function(d){return dSeg=='all'||(dSeg=='nv'?d.nv:dSeg=='anc'?!d.nv:d.c==dSeg);});
  var tot=DEM.length,nv=DEM.filter(function(d){return d.nv;}).length,hot=DEM.filter(function(d){return d.sc>=75;}).length;
  return '<div class="vh"><h1>Demandes de devis</h1><p class="lede">Toutes les demandes arrivent ici, quel que soit le canal : email de la boîte commerciale, WhatsApp, configurateur du site, appels notés. Chacune est lue, classée et reçoit une réponse prête à envoyer.</p></div>'+
  '<div class="kstrip mt"><div class="kc key"><p class="l">'+ic('inbox')+'Demandes cette semaine</p><div class="vr"><p class="v">'+tot+'</p></div><p class="s">dont <b>'+nv+' nouveaux clients</b></p></div>'+
  '<div class="kc"><p class="l">'+ic('spark')+'Fortes chances de signer</p><div class="vr"><p class="v">'+hot+'</p></div><p class="s">score de 75 ou plus, à traiter aujourd\'hui</p></div>'+
  '<div class="kc"><p class="l">'+ic('clock')+'Délai de première réponse</p><div class="vr"><p class="v">18<small>min</small></p></div><p class="s">contre 2 jours en moyenne avant</p></div>'+
  '<div class="kc"><p class="l">'+ic('file')+'Montant demandé</p><div class="vr"><p class="v">330<small>M FCFA</small></p></div><p class="s">fourchettes hautes, hors taxes</p></div></div>'+
  '<div class="flow mt"><div class="fl"><b>'+ic('mail')+'1. Réception</b><p>Email, WhatsApp, site ou appel : la demande est captée en moins d\'une minute.</p></div><div class="fl-a">'+ic('arrow')+'</div>'+
  '<div class="fl"><b>'+ic('user')+'2. Qui est-ce ?</b><p>Nouveau client ou client existant, avec son parc et ses contrats.</p></div><div class="fl-a">'+ic('arrow')+'</div>'+
  '<div class="fl"><b>'+ic('spark')+'3. Chances de signer</b><p>Budget, délai, décideur, historique : un score de 0 à 100 et sa raison.</p></div><div class="fl-a">'+ic('arrow')+'</div>'+
  '<div class="fl"><b>'+ic('send')+'4. Réponse prête</b><p>Le commercial relit et envoie en un clic. Copie à leslie@mstudio.vc.</p></div></div>'+
  '<div class="row sp-b mt"><div class="roles" id="d-seg">'+[['all','Toutes'],['nv','Nouveaux clients'],['anc','Clients existants'],['mail','Email'],['wa','WhatsApp'],['web','Configurateur']].map(function(s){return '<button data-ds="'+s[0]+'" class="'+(dSeg==s[0]?'on':'')+'">'+s[1]+'</button>';}).join('')+'</div></div>'+
  '<div class="card tblc mt"><table class="tbl"><thead><tr><th>Client et besoin</th><th>Canal</th><th>Client</th><th>Chances de signer</th><th>Statut</th><th class="r">Budget HT</th></tr></thead><tbody>'+
  L.map(function(d){var i=DEM.indexOf(d);return '<tr class="clk" data-d="'+i+'"><td><b>'+d.cl+'</b><div class="s2">'+d.obj+' · '+d.h+'</div></td><td>'+canal(d.c)+'</td><td>'+(d.nv?'<span class="tag web">'+ic('userp')+'Nouveau</span>':'<span class="tag">'+ic('user')+'Existant</span>')+'</td><td>'+score(d.sc)+'</td><td><span class="pill '+d.st[0]+'">'+d.st[1]+'</span></td><td class="r"><b>'+d.bud+'</b></td></tr>';}).join('')+'</tbody></table></div>'+
  '<p class="note2">Cliquez sur une ligne pour voir le message reçu, la raison du score et la réponse préparée.</p>';
}
function openDem(i){var d=DEM[i];
  $('#dw-t').innerHTML=d.cl;$('#dw-s').innerHTML=canal(d.c)+' '+(d.nv?'<span class="tag web">Nouveau client</span>':'<span class="tag">Client existant</span>');
  $('#dw-b').innerHTML='<dl class="kv"><dt>Contact</dt><dd>'+d.who+'</dd><dt>Besoin</dt><dd>'+d.obj+'</dd><dt>Budget estimé</dt><dd>'+d.bud+' FCFA HT</dd><dt>Reçue</dt><dd>'+d.h+'</dd><dt>Chances de signer</dt><dd>'+score(d.sc)+'</dd></dl>'+
   '<p class="lbl2">Message reçu</p><div class="msgsrc">'+d.src+'</div><p class="lbl2">Pourquoi ce score</p><p style="font-size:13.5px">'+d.why+'</p><p class="lbl2">Réponse préparée</p><div class="draft">'+d.rep+'</div>';
  $('#dw-f').innerHTML='<button class="btn2 ghost" data-close>Modifier</button><button class="btn2" data-send="'+i+'">'+ic('send')+'Envoyer par '+(d.c=='wa'?'WhatsApp':'email')+'</button>';
  openDw();}

/* ---------------- Appels d'offres ---------------- */
var AO=[
 {a:'CHU de Bouaké',o:'Fourniture et installation de 4 ascenseurs et 2 monte-malades',src:'Journal des marchés publics',dl:'14/12/2026',j:17,bud:'420 M',cau:'8 M',sc:84,st:['g','Go, dossier en cours'],p:'Agrément, références hospitalières (3), attestation CNPS, caution bancaire'},
 {a:'Port autonome de San Pedro',o:'Contrat d\'entretien de 12 appareils de levage sur 3 ans',src:'Site de l\'acheteur',dl:'08/12/2026',j:11,bud:'96 M',cau:'2 M',sc:76,st:['o','À décider cette semaine'],p:'Références entretien, présence locale, planning d\'astreinte'},
 {a:'Programme de logements sociaux, lot 3',o:'Ascenseurs pour 6 immeubles R+5',src:'Plateforme d\'un bailleur international',dl:'20/01/2027',j:54,bud:'310 M',cau:'6 M',sc:68,st:['n','À étudier'],p:'Dossier en anglais, chiffre d\'affaires 3 ans, certification qualité'},
 {a:'Ministère, cité administrative',o:'Modernisation de 8 ascenseurs, tours A et B',src:'Journal des marchés publics',dl:'02/12/2026',j:5,bud:'180 M',cau:'3,6 M',sc:58,st:['r','Délai court'],p:'Visite de site obligatoire le 30/11, références modernisation'},
 {a:'Université, campus de Cocody',o:'Mise en conformité de 5 ascenseurs',src:'Veille presse',dl:'18/12/2026',j:21,bud:'45 M',cau:'0,9 M',sc:61,st:['n','À étudier'],p:'Attestations fiscales, références secteur public'},
 {a:'Aéroport régional',o:'2 passerelles et 2 escaliers mécaniques',src:'Site de l\'acheteur',dl:'25/11/2026',j:-2,bud:'260 M',cau:'5 M',sc:40,st:['n','Écarté : délai dépassé'],p:''}
];
function vAppels(){
  var open=AO.filter(function(a){return a.j>=0;});
  return '<div class="vh"><h1>Appels d\'offres</h1><p class="lede">Les appels d\'offres sont séparés des demandes de devis. Chaque matin, les nouveaux sont repérés, résumés et notés ; chaque lundi, une lettre récapitulative part par email avec les pièces à préparer pour postuler.</p></div>'+
  '<div class="kstrip mt"><div class="kc key"><p class="l">'+ic('landmark')+'Ouverts</p><div class="vr"><p class="v">'+open.length+'</p></div><p class="s"><b>1 345 M FCFA</b> de budget cumulé</p></div>'+
  '<div class="kc"><p class="l">'+ic('spark')+'Recommandés (Go)</p><div class="vr"><p class="v">2</p></div><p class="s">score de 75 ou plus</p></div>'+
  '<div class="kc"><p class="l">'+ic('clock')+'Prochaine date limite</p><div class="vr"><p class="v">5<small>jours</small></p></div><p class="s">cité administrative, visite le 30/11</p></div>'+
  '<div class="kc"><p class="l">'+ic('file')+'Cautions à mobiliser</p><div class="vr"><p class="v">21,4<small>M FCFA</small></p></div><p class="s">si tous les dossiers partent</p></div></div>'+
  '<div class="card tblc mt"><table class="tbl"><thead><tr><th>Acheteur et objet</th><th>Source</th><th>Date limite</th><th>Intérêt</th><th>Décision</th><th class="r">Budget</th></tr></thead><tbody>'+
  AO.map(function(a,i){return '<tr class="clk" data-ao="'+i+'"><td><b>'+a.a+'</b><div class="s2">'+a.o+'</div></td><td><span class="s2">'+a.src+'</span></td><td><b>'+a.dl+'</b><div class="s2">'+(a.j>=0?'dans '+a.j+' j':'clos')+'</div></td><td>'+score(a.sc)+'</td><td><span class="pill '+a.st[0]+'">'+a.st[1]+'</span></td><td class="r"><b>'+a.bud+'</b></td></tr>';}).join('')+'</tbody></table></div>'+
  '<div class="sh mt"><h2>'+ic('mail')+'La lettre du lundi, telle qu\'elle arrive</h2></div>'+
  '<div class="mail"><div class="mail-h"><span>De : <b>Veille appels d\'offres SODEBAT</b></span><span>À : <b>leslie@mstudio.vc</b></span><span>Objet : <b>3 appels d\'offres à traiter cette semaine, 696 M FCFA</b></span></div>'+
  '<div class="mail-top"><img src="assets/logo-sodebat.png" alt="SODEBAT"><p>Lundi 30 novembre 2026</p></div><div class="mail-b"><h3>Cette semaine : 3 dossiers, dont 1 à déposer avant mercredi</h3><p class="in">Voici les appels d\'offres ouverts qui correspondent à nos métiers, du plus urgent au plus lointain. Les pièces à préparer sont listées sous chaque dossier.</p>'+
  AO.filter(function(a){return a.j>=0&&a.sc>=58;}).sort(function(a,b){return a.j-b.j;}).slice(0,3).map(function(a){return '<div class="mi2"><h4>'+a.a+' : '+a.o+'</h4><p class="m">Date limite '+a.dl+' · budget estimé '+a.bud+' FCFA · caution '+a.cau+'</p><p><b>Pièces à préparer :</b> '+a.p+'.</p><div class="row"><span class="btn2 sm">'+ic('ext')+'Voir l\'avis</span><span class="btn2 sm ghost">'+ic('file')+'Ouvrir le dossier préparé</span></div></div>';}).join('')+
  '</div><div class="mail-f">Lettre envoyée chaque lundi à 7 h. Répondre « stop » pour ne plus la recevoir.</div></div>';
}
function openAo(i){var a=AO[i];
  $('#dw-t').innerHTML=a.a;$('#dw-s').innerHTML='<span class="pill '+a.st[0]+'">'+a.st[1]+'</span>';
  $('#dw-b').innerHTML='<dl class="kv"><dt>Objet</dt><dd>'+a.o+'</dd><dt>Source</dt><dd>'+a.src+'</dd><dt>Date limite</dt><dd>'+a.dl+'</dd><dt>Budget estimé</dt><dd>'+a.bud+' FCFA</dd><dt>Caution</dt><dd>'+a.cau+' FCFA</dd><dt>Intérêt</dt><dd>'+score(a.sc)+'</dd></dl>'+
   (a.p?'<p class="lbl2">Pièces à préparer pour postuler</p><div class="msgsrc">'+a.p.split(', ').map(function(x){return '☐ '+x;}).join('\n')+'</div>':'')+
   '<p class="lbl2">Pour postuler</p><p style="font-size:13.5px">1. Acheter le dossier auprès de l\'acheteur. 2. Réunir les pièces ci-dessus. 3. Faire établir la caution. 4. Déposer avant la date limite, en main propre ou sur la plateforme.</p>';
  $('#dw-f').innerHTML='<button class="btn2 ghost" data-close>Écarter</button><button class="btn2" data-go>'+ic('check')+'Go : préparer le dossier</button>';
  openDw();}

/* ---------------- Veille concurrents ---------------- */
function vVeille(){
  return '<div class="vh"><h1>Veille concurrents</h1><p class="lede">Chaque vendredi, un email résume ce qui a bougé chez les concurrents : marchés gagnés, recrutements, nouveaux produits, prix observés. Ci-dessous, la forme de cet email ; les signaux sont des exemples.</p></div>'+
  '<div class="g2 mt"><div class="card" style="padding:18px 20px"><p class="lbl2" style="margin-top:0">Ce qui est surveillé</p><div class="notif"><span class="d"></span><div><b>Sites et pages LinkedIn des concurrents</b><div class="s2">multinationales et installateurs locaux</div></div></div><div class="notif"><span class="d"></span><div><b>Résultats des appels d\'offres</b><div class="s2">qui gagne quoi, à quel prix</div></div></div><div class="notif"><span class="d"></span><div><b>Offres d\'emploi</b><div class="s2">un concurrent qui recrute des techniciens à Yamoussoukro prépare une agence</div></div></div><div class="notif"><span class="d"></span><div><b>Chantiers et immeubles en construction</b><div class="s2">les projets où un ascenseur sera nécessaire</div></div></div></div>'+
  '<div class="card" style="padding:18px 20px"><p class="lbl2" style="margin-top:0">Réglages</p><dl class="kv"><dt>Destinataire</dt><dd>leslie@mstudio.vc</dd><dt>Fréquence</dt><dd>Chaque vendredi, 8 h</dd><dt>Alerte immédiate</dt><dd>Si un concurrent gagne chez un client SODEBAT</dd><dt>Format</dt><dd>5 signaux au plus, chacun avec sa source</dd></dl></div></div>'+
  '<div class="sh mt"><h2>'+ic('mail')+'L\'email du vendredi</h2></div>'+
  '<div class="mail"><div class="mail-h"><span>De : <b>Veille concurrents SODEBAT</b></span><span>À : <b>leslie@mstudio.vc</b></span><span>Objet : <b>Veille du 27/11 : un marché perdu, deux signaux à suivre</b></span></div>'+
  '<div class="mail-top"><img src="assets/logo-sodebat.png" alt="SODEBAT"><p>Vendredi 27 novembre 2026</p></div><div class="mail-b"><h3>3 signaux cette semaine</h3><p class="in">Exemples de signaux, pour montrer la forme de l\'email.</p>'+
  '<div class="mi2"><h4>Un concurrent remporte l\'entretien d\'une résidence à Cocody</h4><p class="m">Résultat d\'appel d\'offres · source : avis d\'attribution</p><p>Prix retenu environ 15 % sous notre offre. <b>À faire :</b> revoir notre grille d\'entretien pour les résidences de moins de 4 appareils.</p></div>'+
  '<div class="mi2"><h4>Un installateur recrute 4 techniciens à San Pedro</h4><p class="m">Offre d\'emploi · source : page carrières</p><p>Signe d\'une ouverture d\'agence dans l\'Ouest. <b>À faire :</b> appeler nos 6 clients de San Pedro avant la fin du mois.</p></div>'+
  '<div class="mi2"><h4>Trois immeubles R+10 annoncés au Plateau</h4><p class="m">Permis et presse · source : annonce du promoteur</p><p>Livraison prévue fin 2027, aucun fournisseur d\'ascenseurs choisi. <b>À faire :</b> rendez-vous avec le promoteur.</p></div>'+
  '</div><div class="mail-f">Email envoyé chaque vendredi à 8 h.</div></div>';
}

/* ---------------- App technicien ---------------- */
function vTech(){
  return '<div class="vh"><h1>App technicien</h1><p class="lede">Sur son téléphone, le technicien voit sa tournée, coche ses contrôles, prend ses photos et fait signer le client. Le rapport part tout seul : le tableau de bord, le carnet d\'entretien et le portail client sont à jour avant qu\'il ait quitté l\'immeuble.</p></div>'+
  '<div class="phones mt"><div><div class="ph"><div class="ph-s"><div class="ph-top"><small>Vendredi 27 novembre</small><h4>Bonjour Yao, 5 visites aujourd\'hui</h4></div><div class="ph-b">'+
  [['8 h 30','Immeuble Les Acajous','Dépannage, ascenseur A à l\'arrêt','r','Urgent'],['10 h 00','Résidence Les Cocotiers','Visite technique, devis','b','Commercial'],['11 h 30','Clinique Les Tecks','Entretien mensuel, monte-malades','g','Préventif'],['14 h 00','Immeuble Kappa','Entretien mensuel, 2 ascenseurs','g','Préventif'],['16 h 00','Hôtel Les Aigrettes','Contrôle après réparation','a','Suivi']].map(function(v,i){return '<div class="pc'+(i==0?' on':'')+'"><div class="row sp-b"><b>'+v[0]+'</b><span class="pill '+v[3]+'">'+v[4]+'</span></div><div style="margin-top:4px"><b>'+v[1]+'</b></div><div class="s2">'+v[2]+'</div></div>';}).join('')+
  '<div class="ph-btn">Démarrer la tournée</div></div></div></div><p class="ph-cap">1. La tournée du jour, triée par urgence et par trajet</p></div>'+
  '<div><div class="ph"><div class="ph-s"><div class="ph-top"><small>Immeuble Les Acajous · ascenseur A</small><h4>Dépannage en cours</h4></div><div class="ph-b"><div class="pc">'+
  [['Arrivée sur site 8 h 41',1],['Personnes bloquées : aucune',1],['Cause : carte de commande',1],['Pièce posée',0],['Essais à vide et en charge',0]].map(function(c){return '<div class="chk"><i class="'+(c[1]?'ok':'')+'">'+(c[1]?ic('check'):'')+'</i>'+c[0]+'</div>';}).join('')+
  '</div><div class="pc"><b>Photos</b><div class="photos" style="margin-top:8px"><span></span><span></span><span></span></div></div><div class="pc"><b>Pièce utilisée</b><div class="s2">Carte de commande, réf. CC-220, sortie du stock Cocody</div></div><div class="pc"><b>Signature du gestionnaire</b><div class="sig" style="margin-top:8px">Signer ici</div></div><div class="ph-btn">Clôturer l\'intervention</div></div></div></div><p class="ph-cap">2. La fiche d\'intervention : contrôles, photos, pièces, signature</p></div>'+
  '<div><div class="ph"><div class="ph-s"><div class="ph-top" style="background:#18794E"><small>8 h 58</small><h4>Intervention clôturée</h4></div><div class="ph-b"><div class="pc"><b>Rapport envoyé</b><div class="s2">au gestionnaire de l\'immeuble, par email et WhatsApp</div></div><div class="pc"><b>Tableau de bord mis à jour</b><div class="s2">ascenseur A repassé « En service », délai d\'arrivée 11 min</div></div><div class="pc"><b>Stock mis à jour</b><div class="s2">1 carte CC-220 en moins, réassort proposé</div></div><div class="pc"><b>Carnet d\'entretien</b><div class="s2">intervention ajoutée, visible sur le portail client</div></div><div class="ph-btn" style="background:#0B1B33">Visite suivante : 10 h 00</div></div></div></div><p class="ph-cap">3. Tout se met à jour sans ressaisie</p></div></div>'+
  '<div class="flow mt"><div class="fl"><b>'+ic('phone')+'Technicien</b><p>Saisit une seule fois, sur place, même sans réseau (envoi au retour du réseau).</p></div><div class="fl-a">'+ic('arrow')+'</div><div class="fl"><b>'+ic('sync')+'Tableaux</b><p>Direction, opérations et SAV voient l\'état du parc en direct.</p></div><div class="fl-a">'+ic('arrow')+'</div><div class="fl"><b>'+ic('building')+'Client</b><p>Le gestionnaire reçoit le rapport et le retrouve sur son portail.</p></div></div>';
}

/* ---------------- Portail client ---------------- */
var ROLE='gest';
var ROLES={gest:'Gestionnaire d\'immeuble',prop:'Propriétaire multi-sites',tech:'Technicien SODEBAT',dir:'Direction SODEBAT'};
function vPortail(){
  var r=ROLE,parc=[['Ascenseur A','Schindler, 8 pers.','r','À l\'arrêt','Réparation en cours, retour prévu ce jour'],['Ascenseur B','Schindler, 8 pers.','g','En service','Prochaine visite 03/12'],['Monte-charge livraisons','IMEM, 1 000 kg','g','En service','Prochaine visite 10/12']];
  var head='<div class="vh"><h1>Portail client</h1><p class="lede">Chaque client suit son parc d\'ascenseurs avec un identifiant et un mot de passe : état des appareils, visites, échéances, factures. Ce que chacun voit dépend de son rôle.</p></div>'+
  '<div class="login mt"><div class="l"><img src="assets/logo-sodebat.png" alt="SODEBAT"><div><h3>Mon parc SODEBAT</h3><p>Vos ascenseurs, vos visites et vos échéances, au même endroit.</p></div><p style="font-size:12px;opacity:.6">Accès sécurisé, une adresse par personne</p></div><div class="r"><b style="font-size:16px">Se connecter</b><div class="inp">gestion@residence-acajous.ci</div><div class="inp">••••••••••</div><div class="row sp-b"><span class="s2" style="font-size:12.5px;color:var(--mut)">Mot de passe oublié ?</span><span class="btn2">'+ic('lock')+'Entrer</span></div></div></div>'+
  '<div class="row sp-b mt"><div class="roles" id="roles">'+Object.keys(ROLES).map(function(k){return '<button data-role="'+k+'" class="'+(r==k?'on':'')+'">'+ROLES[k]+'</button>';}).join('')+'</div><span class="s2" style="color:var(--mut);font-size:12.5px">Vue affichée : '+ROLES[r]+'</span></div>';
  var body='';
  if(r=='gest'){body='<div class="kstrip k3 mt"><div class="kc key"><p class="l">'+ic('building')+'Immeuble Les Acajous</p><div class="vr"><p class="v">2<small>sur 3 en service</small></p></div><p class="s">1 ascenseur en réparation</p></div><div class="kc"><p class="l">'+ic('cal')+'Prochaine visite</p><div class="vr"><p class="v">3<small>décembre</small></p></div><p class="s">entretien mensuel, technicien Yao</p></div><div class="kc"><p class="l">'+ic('file')+'Contrat</p><div class="vr"><p class="v">31/12</p></div><p class="s">renouvellement à signer, proposition envoyée</p></div></div>'+
   '<div class="g2 mt"><div class="card tblc"><table class="tbl"><thead><tr><th>Appareil</th><th>État</th><th>Suite</th></tr></thead><tbody>'+parc.map(function(p){return '<tr><td><b>'+p[0]+'</b><div class="s2">'+p[1]+'</div></td><td><span class="pill '+p[2]+'">'+p[3]+'</span></td><td><span class="s2">'+p[4]+'</span></td></tr>';}).join('')+'</tbody></table></div>'+
   '<div class="card" style="padding:16px 20px"><p class="lbl2" style="margin-top:0">'+ic('bell')+' Notifications</p>'+[['Le technicien est arrivé à 8 h 41','Ascenseur A, dépannage'],['Rapport d\'intervention disponible','Carte de commande remplacée, photos jointes'],['Contrôle réglementaire dans 45 jours','À programmer avant le 10/01'],['Facture de novembre disponible','1,2 M FCFA TTC, échéance 15/12']].map(function(n){return '<div class="notif"><span class="d"></span><div><b>'+n[0]+'</b><div class="s2">'+n[1]+'</div></div></div>';}).join('')+'<p class="note2">Reçues aussi par email et WhatsApp, au choix du client.</p></div></div>';}
  if(r=='prop'){body='<div class="card tblc mt"><table class="tbl"><thead><tr><th>Site</th><th>Appareils</th><th>Disponibilité</th><th>Prochaine échéance</th><th class="r">Coût annuel</th></tr></thead><tbody>'+[['Immeuble Les Acajous','3','r','2 sur 3','Contrat le 31/12','11,5 M'],['Résidence Les Palmiers II','2','a','Sous surveillance','Mise en conformité','7,2 M'],['Immeuble Kappa','2','g','2 sur 2','Visite le 05/12','6,4 M'],['Bureaux Plateau Sud','4','g','4 sur 4','Contrôle le 20/01','14,8 M']].map(function(s){return '<tr><td><b>'+s[0]+'</b></td><td>'+s[1]+'</td><td><span class="pill '+s[2]+'">'+s[3]+'</span></td><td>'+s[4]+'</td><td class="r"><b>'+s[5]+'</b></td></tr>';}).join('')+'</tbody></table></div><p class="note2">Le propriétaire voit tous ses immeubles, les coûts et les factures ; il ne voit pas le détail technique des interventions.</p>';}
  if(r=='tech'){body='<div class="card mt" style="padding:16px 20px"><p class="lbl2" style="margin-top:0">Ce que voit le technicien sur le portail</p><div class="notif"><span class="d"></span><div><b>Historique technique de chaque appareil</b><div class="s2">pannes, pièces changées, schémas, codes d\'accès machinerie</div></div></div><div class="notif"><span class="d"></span><div><b>Ses interventions du jour</b><div class="s2">les mêmes que dans l\'app technicien</div></div></div><div class="notif"><span class="d"></span><div><b>Pas de montants</b><div class="s2">ni contrats, ni factures</div></div></div></div>';}
  if(r=='dir'){body='<div class="kstrip mt"><div class="kc key"><p class="l">'+ic('building')+'Clients connectés</p><div class="vr"><p class="v">28<small>sur 41</small></p></div><p class="s">ce mois-ci</p></div><div class="kc"><p class="l">'+ic('bell')+'Notifications envoyées</p><div class="vr"><p class="v">312</p></div><p class="s">dont 74 rapports d\'intervention</p></div><div class="kc"><p class="l">'+ic('tel')+'Appels au standard</p><div class="vr"><p class="v">-38<small>%</small></p></div><p class="s">les clients trouvent la réponse seuls</p></div><div class="kc"><p class="l">'+ic('file')+'Renouvellements signés en ligne</p><div class="vr"><p class="v">6</p></div><p class="s">depuis l\'ouverture</p></div></div>';}
  var perm='<div class="sh mt"><h2>'+ic('lock')+'Qui voit quoi</h2></div><div class="card tblc"><table class="tbl perm"><thead><tr><th>Information</th>'+Object.keys(ROLES).map(function(k){return '<th>'+ROLES[k]+'</th>';}).join('')+'</tr></thead><tbody>'+
   [['État des appareils',1,1,1,1],['Rapports d\'intervention',1,0,1,1],['Contrats et échéances',1,1,0,1],['Factures et paiements',1,1,0,1],['Détail technique et pièces',0,0,1,1],['Tous les clients',0,0,0,1]].map(function(x){return '<tr><td><b>'+x[0]+'</b></td>'+x.slice(1).map(function(v){return '<td class="'+(v?'y':'n')+'">'+(v?'Oui':'Non')+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';
  return head+body+perm;
}

/* ---------------- Chantiers ---------------- */
var ETAPES=['Étude','Commande usine','Transport','Génie civil','Pose','Essais','Réception'];
var CH=[
 {c:'Résidence Les Jardins de Cocody',o:'2 ascenseurs neufs 8 personnes, R+9',e:4,l:12,p:'68 M',cf:'Kouadio',nx:'Fin de pose ascenseur 2 le 04/12',ph:'Pose des guides, photo du 26/11'},
 {c:'Clinique Les Badamiers',o:'Monte-malades 1 600 kg, extension R+5',e:2,l:6,p:'52,8 M',cf:'Traoré',nx:'Dédouanement au port, prévu le 01/12',ph:'Conteneur arrivé au port le 24/11'},
 {c:'Immeuble Le Phare',o:'Remplacement d\'un monte-charge 1 000 kg',e:6,l:4,p:'28,5 M',cf:'Assi',nx:'Procès-verbal de réception à signer',ph:'Essais en charge réussis le 26/11'},
 {c:'Bureaux Plateau Sud',o:'Modernisation de 4 ascenseurs',e:3,l:0,p:'96 M',cf:'Koné',nx:'Fin du génie civil gaine 3 le 30/11',ph:'Fosse reprise, photo du 25/11'}
];
function vChantiers(){
  return '<div class="vh"><h1>Suivi des chantiers</h1><p class="lede">Chaque chantier avance étape par étape, de l\'étude à la réception. Le chef de chantier met à jour depuis l\'app technicien ; le client reçoit un point chaque vendredi avec photos, et une alerte dès qu\'une étape glisse.</p></div>'+
  '<div class="kstrip mt"><div class="kc key"><p class="l">'+ic('hard-hat')+'Chantiers en cours</p><div class="vr"><p class="v">4</p></div><p class="s"><b>245,3 M FCFA</b> HT</p></div><div class="kc"><p class="l">'+ic('clock')+'En retard</p><div class="vr"><p class="v">3</p></div><p class="s">dont 1 de plus de 10 jours</p></div><div class="kc"><p class="l">'+ic('check')+'Réception cette semaine</p><div class="vr"><p class="v">1</p></div><p class="s">Immeuble Le Phare</p></div><div class="kc"><p class="l">'+ic('mail')+'Points clients envoyés</p><div class="vr"><p class="v">4<small>sur 4</small></p></div><p class="s">vendredi dernier, avec photos</p></div></div>'+
  '<div class="card mt">'+CH.map(function(c){return '<div class="chc"><div class="row sp-b"><div><b style="font-size:14.5px">'+c.c+'</b><div class="s2" style="color:var(--mut);font-size:12.5px">'+c.o+' · chef de chantier '+c.cf+'</div></div><div class="row"><b>'+c.p+'</b>'+(c.l?'<span class="pill r">'+c.l+' j de retard</span>':'<span class="pill g">Dans les temps</span>')+'</div></div>'+
   '<div class="steps2">'+ETAPES.map(function(e,i){return '<i class="'+(i<c.e?'d':i==c.e?(c.l?'l':'c'):'')+'" title="'+e+'"></i>';}).join('')+'</div><div class="stl">'+ETAPES.map(function(e,i){return '<span style="'+(i==c.e?'color:var(--ink);font-weight:600':'')+'">'+e+'</span>';}).join('')+'</div>'+
   '<div class="row mt" style="margin-top:10px;font-size:12.5px;color:var(--ink2)">'+ic('arrow')+'<span><b>Prochaine étape :</b> '+c.nx+'</span><span style="color:var(--mut)">· '+c.ph+'</span></div></div>';}).join('')+'</div>';
}

/* ---------------- Routage ---------------- */
var V={demandes:['Demandes de devis',vDemandes],appels:['Appels d\'offres',vAppels],veille:['Veille concurrents',vVeille],technicien:['App technicien',vTech],portail:['Portail client',vPortail],chantiers:['Suivi des chantiers',vChantiers]};
function show(){var v=(location.hash||'#demandes').slice(1);if(!V[v])v='demandes';
  document.querySelectorAll('.ni').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')==v);});
  $('#crumb-v').textContent=V[v][0];$('#content').innerHTML='<div class="view-in">'+V[v][1]()+'</div>';document.title='SODEBAT, '+V[v][0].toLowerCase();}
document.body.insertAdjacentHTML('beforeend','<div class="dw-s" id="dws"></div><aside class="dw" id="dw" aria-label="Détail"><div class="dw-h"><div><h2 id="dw-t"></h2><div class="row" id="dw-s" style="margin-top:8px"></div></div><button class="x" data-close aria-label="Fermer">'+ic('x')+'</button></div><div class="dw-b" id="dw-b"></div><div class="dw-f" id="dw-f"></div></aside>');
function openDw(){$('#dw').classList.add('on');$('#dws').classList.add('on');}
function closeDw(){$('#dw').classList.remove('on');$('#dws').classList.remove('on');}
document.addEventListener('click',function(e){var t;
  if((t=e.target.closest('.ni[data-v]'))){location.hash=t.getAttribute('data-v');return;}
  if((t=e.target.closest('[data-ds]'))){dSeg=t.getAttribute('data-ds');show();return;}
  if((t=e.target.closest('[data-role]'))){ROLE=t.getAttribute('data-role');show();return;}
  if((t=e.target.closest('[data-d]'))){openDem(+t.getAttribute('data-d'));return;}
  if((t=e.target.closest('[data-ao]'))){openAo(+t.getAttribute('data-ao'));return;}
  if((t=e.target.closest('[data-send]'))){var d=DEM[+t.getAttribute('data-send')];d.st=['g','Réponse envoyée'];closeDw();show();toast('Réponse envoyée à '+d.cl+', copie à leslie@mstudio.vc');return;}
  if(e.target.closest('[data-go]')){closeDw();toast('Dossier ouvert, pièces demandées à l\'administration');return;}
  if(e.target.closest('[data-close]')||e.target.id=='dws'){closeDw();}
});
document.addEventListener('keydown',function(e){if(e.key=='Escape')closeDw();});
addEventListener('hashchange',show);
icons();
$('#k-dem').textContent=DEM.filter(function(d){return d.st[0]!='g'&&d.st[0]!='b';}).length;$('#k-ao').textContent=AO.filter(function(a){return a.j>=0;}).length;
show();
})();
