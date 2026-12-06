(function(){
var ADMIN_V='2026.11.27b';
(function(){
  var l=document.createElement('link');l.rel='stylesheet';l.href='assets/css/admin-reference.css?v='+ADMIN_V;document.head.appendChild(l);
  var p=document.createElement('link');p.rel='stylesheet';p.href='assets/css/admin-premium.css?v='+ADMIN_V;document.head.appendChild(p);
})();
var A=document.getElementById('adm');

var K='ea_admin_v1',D,V='dash',SEL=0,MS=null,MODAL_RETURN_FOCUS=null;
var IMP=[
{id:1,n:'Akouè App',d:'Application mobile de gestion financière personnelle : portefeuilles multiples, suivi des transactions et statistiques pour piloter son budget au quotidien.',cat:'Mobile',st:'Publié',t:'Expo 54, React Native, TypeScript, Supabase',u:'https://akoue-app.vercel.app',preview:PREVIEWS['Akouè App'],video_url:'https://www.tiktok.com/@eucher.dev/video/7711482762934471957',don:'Non',dl:'',cover:''},
{id:2,n:'NaviGarde IA',d:'Cockpit maritime de supervision : embarcations, alertes, inspections, rapports et bulletins, avec assistance IA et validation humaine.',cat:'IA',st:'En cours',t:'React, TypeScript, Node.js, tRPC, MySQL',u:'https://t0b0i7.github.io/NaviGarde_IA/',preview:PREVIEWS['NaviGarde IA'],don:'Non',dl:'',cover:'',repo:'',repo_visible:false},
{id:3,n:'Clavis',d:'Application de test de frappe : modes minutés, citations et zen, clavier interactif, sons mécaniques et statistiques de précision.',cat:'Web',st:'Publié',t:'Next.js 16, React 19, TypeScript',u:'https://clavis-azure.vercel.app',preview:PREVIEWS.Clavis,don:'Non',dl:'',cover:''},
{id:4,n:'Havre',d:'Site immobilier complet : landing, catalogue de biens, journal éditorial et visite 3D générée depuis un plan.',cat:'Web',st:'Publié',t:'JavaScript, HTML, CSS',u:'https://havre-olive.vercel.app',preview:PREVIEWS.Havre,don:'Non',dl:'',cover:''},
{id:5,n:'Cauris Group International',d:'Site corporate multi-pages : accueil, à propos, services, projets, blog et contact, avec composants réutilisables et styles normés.',cat:'Web',st:'Publié',t:'Next.js 13, React 18, TypeScript',u:'https://github.com/T0b0i7/cauris-group-international-site-web-corporate',preview:PREVIEWS['Cauris Group International'],don:'Non',dl:'',cover:''},
{id:6,n:'Savekari Beauty',d:'Portfolio numérique et catalogue produits pour une marque de beauté : histoire, valeurs, produits phares et commande directe par WhatsApp.',cat:'Web',st:'Publié',t:'Next.js, React, TypeScript',u:'https://github.com/T0b0i7/savekari-beauty',don:'Non',dl:'',cover:''},
{id:8,n:'Portefolio.OS',d:'Template de portfolio prêt à personnaliser : structure modulaire, sections réutilisables et base de design system.',cat:'Web',st:'Publié',t:'Next.js, React, TypeScript',u:'https://portefolio-os-bice.vercel.app',preview:PREVIEWS['Portefolio.OS'],don:'Non',dl:'',cover:''},
{id:9,n:'Vigilance BJ',d:'Plateforme collaborative de signalement anonyme des menaces numériques au Bénin : arnaques, faux profils, harcèlement et phishing.',cat:'Web',st:'Publié',t:'Next.js, React, TypeScript, Supabase',u:'https://vigilance-bj.vercel.app',preview:PREVIEWS['Vigilance BJ'],don:'Non',dl:'',cover:''}
];
var IC={home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',set:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',chart:'<path d="M3 3v18h18M7 14l4-4 3 3 5-6"/>',doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'};
function I(n,s){return '<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function seed(){var n=Date.now(),H=36e5;return{
profile:Object.assign({},window.SEED_PROFILE),
projects:[
{id:1,n:'CodeDrive',d:'Hub numérique mobile-first pour dématérialiser le parcours du permis de conduire au Bénin.',cat:'Web',st:'Publié',t:'React, Node.js, QR Code, NFC',u:''},
{id:2,n:'ZemPro',d:'Plateforme des conducteurs de taxi-moto (Zémidjan) : carte pro, tontine, SOS.',cat:'Mobile',st:'Publié',t:'React, Node.js, Mobile Money',u:''},
{id:3,n:'CertiDiplôme BJ',d:'Authentification et équivalence des diplômes au Bénin.',cat:'Web',st:'Publié',t:'NPI / ANIP, QR Code, ECTS / GPA',u:''},
{id:4,n:'Kiffa-Agro IA',d:'Diagnostic des maladies des plantes par IA, avec restitution audio en langues locales.',cat:'IA',st:'Publié',t:'Next.js 14, TypeScript, PWA, MobileNetV3',u:''}],
skills:window.SEED_SKILLS.map(function(s){return Object.assign({},s)}),exp:window.SEED_EXP.map(function(s){return Object.assign({},s)}),edu:window.SEED_EDU.map(function(s){return Object.assign({},s)}),cert:(window.SEED_CERT||[]).map(function(s){return Object.assign({},s)}),cvV:3,
msgs:[],
set:{titre:'Eucher ABATTI | AI-Augmented & Agentic Software Engineer',desc:'Portfolio de Eucher ABATTI, AI-Augmented & Agentic Software Engineer.',domain:'',ticker:'',online:true,maint:false,sound:false,avail:true,no_journey:false,hide_cv:false,sh_intro:false,sh_svc:false,sh_blog:false,sh_shop:false,sh_bot:true,sh_orbit:true,sh_pal:true,dlink:'',momo:'',damounts:'',wa:'',accent:'#e60012'},
posts:[],services:(window.SEED_SERVICES||[]).map(function(x){return Object.assign({},x)}),steps:(window.SEED_STEPS||[]).map(function(x){return Object.assign({},x)}),shopV:3,shop:[],act:[{t:n-6*H,a:'Portfolio créé',b:'Thème rouge et noir',c:'var(--ac)',i:'home'},{t:n-5*H,a:'Projets importés',b:'CodeDrive, ZemPro, CertiDiplôme BJ, Kiffa-Agro IA',c:'var(--ok)',i:'folder'}],upd:n}}
function load(){try{D=JSON.parse(localStorage.getItem(K))}catch(e){D=null}if(!D||!D.projects)D=seed();D.msgs=Array.isArray(D.msgs)?D.msgs:[];D.skills=Array.isArray(D.skills)?D.skills:[];D.exp=Array.isArray(D.exp)?D.exp:[];D.edu=Array.isArray(D.edu)?D.edu:[];D.cert=Array.isArray(D.cert)?D.cert:(window.SEED_CERT||[]).map(function(s){return Object.assign({},s)});D.act=Array.isArray(D.act)?D.act:[];D.posts=Array.isArray(D.posts)?D.posts:[];D.shop=Array.isArray(D.shop)?D.shop:[];D.services=Array.isArray(D.services)?D.services:[];D.steps=Array.isArray(D.steps)?D.steps:[];D.profile=D.profile&&typeof D.profile==='object'?D.profile:{};D.set=Object.assign({sh_bot:true,desc:''},D.set||{});if(D.projV!==1){D.projV=1;D.projects=[];save()}if(D.impV!==1){D.impV=1;D.projects=IMP.map(function(x){return Object.assign({},x)});save()}if(D.projectMediaV!==1){D.projects=D.projects.filter(function(p){return p.n!=='Victoria Ahouéfa Camillia'});D.projects.forEach(function(p){var preview=PREVIEWS[p.n];if(preview&&(p.n==='Cauris Group International'||!String(p.preview||'').trim()))p.preview=preview});D.projectMediaV=1;save()}if(!D.posts)D.posts=[];if(!D.shop)D.shop=[];if(D.mockV!==1){D.mockV=1;D.posts=[];D.shop=[];save()}if(D.shopV!==3){D.shopV=3}
if(D.msgV!==2){D.msgV=2;D.msgs=(D.msgs||[]).filter(function(m){return ['Jean Dupont','Marie L.','Thomas K.'].indexOf(m.from)<0});save()}
if(!D.services||!D.steps){D.services=D.services||window.SEED_SERVICES.map(function(x){return Object.assign({},x)});D.steps=D.steps||window.SEED_STEPS.map(function(x){return Object.assign({},x)});save()}
if(!D.cvV){D.cvV=1;var cp=function(x){return Object.assign({},x)};D.profile=Object.assign({},D.profile,window.SEED_PROFILE);D.skills=window.SEED_SKILLS.map(cp);D.exp=window.SEED_EXP.map(cp);D.edu=window.SEED_EDU.map(cp);save()}
if(D.cvV===1){D.cvV=2;D.edu=(D.edu||[]).filter(function(x){return x.t!=='Baccalauréat scientifique, série D'});D.edu.forEach(function(x){if(/^Licence professionnelle/.test(x.t)&&/Major de promotion/.test(x.d||''))x.d='Soutenue avec mention très bien.'});save()}
if(D.cvV===2){D.cvV=3;var SP=window.SEED_PROFILE,pf=D.profile=D.profile||{};['hook_r','about_r','hook_c','about_c','proof'].forEach(function(k){if(!pf[k])pf[k]=SP[k]});if(!/Fran[cç]ais/i.test(pf.langues||''))pf.langues=SP.langues;if(!pf.interets||pf.interets==='Innovation numérique, veille technologique, lecture, jeux de stratégie, cuisine')pf.interets=SP.interets;
if(D.cvV===4){D.cvV=5;(D.edu||[]).forEach(function(x){if(/^Candidature\s*[—-]\s*Master 1 Génie Logiciel/i.test(x.t)||/Admission en cours/i.test(x.d||'')){x.t='Master 1 Génie Logiciel';x.o='IFRI, Université d’Abomey-Calavi';x.l='Abomey-Calavi';x.p='En cours';x.d='En cours de réalisation.'}})}
(D.exp||[]).forEach(function(x){var s=window.SEED_EXP.filter(function(y){return y.t===x.t})[0];if(s)['k','s','logo'].forEach(function(k){if(x[k]===undefined&&s[k]!==undefined)x[k]=s[k]})});
(D.edu||[]).forEach(function(x){if(/^Licence professionnelle/.test(x.t)&&x.d==='Soutenue avec mention très bien.')x.d='Soutenue avec mention très bien.\nMajor de promotion sur plusieurs semestres.'});
if(D.cvV===3){D.cvV=4;var SP2=window.SEED_PROFILE,pf2=D.profile=D.profile||{};['en_titre','en_bio','en_langues','en_interets','en_ville','en_slogan'].forEach(function(k){if(!pf2[k]&&SP2[k])pf2[k]=SP2[k]});if(!pf2.en_titre)pf2.en_titre=SP2.titre;if(!pf2.en_bio)pf2.en_bio='Software engineer specialized in augmented AI, agentic systems, software architecture and digital transformation. I design reliable, intelligent solutions focused on business impact.';if(!pf2.en_langues)pf2.en_langues='French: fluent, Minan: native, English: B2 level';if(!pf2.en_interets)pf2.en_interets='Digital innovation, Artificial intelligence, Cybersecurity and IAM, Web3 and fintech, Tech community (GDG Cotonou), Technology watch, Reading, Strategy games, Cooking';if(!pf2.en_ville)pf2.en_ville='Porto-Novo, Benin';if(!pf2.en_slogan)pf2.en_slogan='Clean code. Real impact.'}
save()}document.documentElement.style.setProperty('--ac',D.set.accent)}
function save(immediate){D.upd=Date.now();window.EA_ADMIN_DIRTY=true;try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}if(window.eaPush)window.eaPush(immediate)}
function log(a,b,i,c){D.act.unshift({t:Date.now(),a:a,b:b,i:i||'bolt',c:c||'var(--ac)'});D.act=D.act.slice(0,12)}
function ago(t){var m=Math.round((Date.now()-t)/6e4);return m<1?'à l’instant':m<60?'Il y a '+m+' min':m<1440?'Il y a '+Math.round(m/60)+' h':'Il y a '+Math.round(m/1440)+' j'}
function toast(s,type,title,duration){
  var c=document.getElementById('toast');
  if(!c)return;
  var normType=type==='ok'?'success':(type==='error'||type==='del')?'danger':type==='wa'?'warning':(type==='success'||type==='danger'||type==='warning'||type==='info')?type:'info';
  if(!type&&/obligatoire|invalide|impossible|échoué|indisponible/i.test(String(s||'')))normType='warning';
  if(!type&&/supprimé/i.test(String(s||'')))normType='danger';
  var defaultTitles={success:'Succès',danger:'Suppression',warning:'Attention',info:'Information'};
  var finalTitle=title||defaultTitles[normType]||'Notification';
  var dur=Number(duration)||3500;
  var icons={
    success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    danger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };
  var el=document.createElement('div');
  el.className='ea-toast ea-toast--'+normType;
  el.setAttribute('role','status');
  el.setAttribute('aria-live','polite');
  el.innerHTML='<div class="ea-toast-icon">'+icons[normType]+'</div>'
    +'<div class="ea-toast-content"><div class="ea-toast-title">'+esc(finalTitle)+'</div><div class="ea-toast-message">'+esc(s)+'</div></div>'
    +'<button class="ea-toast-close" type="button" aria-label="Fermer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>'
    +'<div class="ea-toast-progress"><div class="ea-toast-progress-bar" style="animation-duration:'+dur+'ms"></div></div>';
  var closeBtn=el.querySelector('.ea-toast-close');
  var closed=false;
  function dismiss(){
    if(closed)return;
    closed=true;
    el.classList.add('ea-toast-hiding');
    setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},260);
  }
  if(closeBtn)closeBtn.addEventListener('click',dismiss);
  c.appendChild(el);
  while(c.children.length>4){if(c.firstElementChild)c.removeChild(c.firstElementChild)}
  setTimeout(dismiss,dur);
}
toast.success=function(s,t,d){return toast(s,'success',t,d)};
toast.danger=function(s,t,d){return toast(s,'danger',t,d)};
toast.error=toast.danger;
toast.warning=function(s,t,d){return toast(s,'warning',t,d)};
toast.info=function(s,t,d){return toast(s,'info',t,d)};
window.toast=toast;
function nid(a){return a.reduce(function(m,x){return Math.max(m,x.id)},0)+1}
function unread(){return D.msgs.filter(function(m){return !m.r}).length}
function sections(){var p=D.profile,P=D.projects.filter(function(x){return x.st==='Publié'});return[['Profil',!!(p.nom&&p.titre)],['À propos',p.bio.length>40],['Contact',!!p.email],['Réseaux sociaux',!!(p.linkedin&&p.github)],['Projets publiés (3 minimum)',P.length>=3],['Compétences (8 minimum)',D.skills.length>=8],['Liens des projets',D.projects.length>0&&D.projects.every(function(x){return x.u})],['Référencement (SEO)',D.set.desc.length>20]]}
var SB_OPEN={content:true,data:true,config:true};
var LABELS={dash:'Tableau de bord',proj:'Projets & Réalisations',skills:'Compétences & Stack',par:'Parcours & Carrière',prof:'Profil & Biographie',media:'Médiathèque & Fichiers',tax:'Catégories & Tags',catalog:'Catalogue GitHub',msg:'Boîte de Réception',appearance:'Thème & Apparence',set:'Configuration Générale'};
var GROUPS=[
  {id:'cockpit',label:'Cockpit',items:['dash'],single:true},
  {id:'content',label:'Portfolio & Contenu',items:['proj','skills','par','prof']},
  {id:'data',label:'Médias & Données',items:['media','tax','catalog']},
  {id:'comms',label:'Communication',items:['msg'],single:true},
  {id:'config',label:'Configuration & Thème',items:['appearance','set']}
];
function nav(){
var N=[['dash','home','Tableau de bord'],['proj','folder','Projets',D.projects.length],['par','doc','Parcours',(D.exp||[]).length+(D.edu||[]).length],['skills','code','Compétences',D.skills.length],['tax','code','Taxonomie'],['catalog','folder','Catalogue GitHub'],['appearance','set','Apparence'],['media','folder','Médias'],['prof','user','Profil'],['msg','mail','Messages',unread()||''],['set','set','Paramètres']];
var map={};N.forEach(function(it){map[it[0]]=it});
GROUPS.forEach(function(g){if(g.items.indexOf(V)>=0)SB_OPEN[g.id]=true});
var navHtml=GROUPS.map(function(g){
  if(g.single){var n=map[g.items[0]];if(!n)return '';return '<button class="nv'+(V===n[0]?' on':'')+'" data-v="'+n[0]+'">'+I(n[1])+'<span>'+(LABELS[n[0]]||n[2])+'</span>'+(n[3]!==undefined&&n[3]!==''?'<span class="bd">'+n[3]+'</span>':'')+'</button>'}
  var isOpen=SB_OPEN[g.id]!==false;
  var subHtml=g.items.map(function(k){var n=map[k];if(!n)return '';return '<button class="nv sub'+(V===n[0]?' on':'')+'" data-v="'+n[0]+'">'+I(n[1],17)+'<span>'+(LABELS[n[0]]||n[2])+'</span>'+(n[3]!==undefined&&n[3]!==''?'<span class="bd">'+n[3]+'</span>':'')+'</button>'}).join('');
  return '<div class="sb-group"><div class="sb-group-head'+(isOpen?' open':'')+'" data-tg="'+g.id+'"><span>'+g.label+'</span><span class="sb-arrow">'+(isOpen?'▾':'▸')+'</span></div><div class="sb-sub-items'+(isOpen?'':' collapsed')+'" id="sbg-'+g.id+'">'+subHtml+'</div></div>'
}).join('');
document.getElementById('sb').innerHTML='<div class="brand"><span class="lg">E<i>A</i></span><div><b>'+esc(D.profile.nom)+'</b><small>Portfolio Admin</small></div></div><div class="sb-nav-list">'+navHtml+'</div><div class="qt">Un bon outil<br><b>ne remplace pas ta vision,</b><br>il la rend plus puissante.<br><br>— '+esc(D.profile.nom)+'</div>';
document.getElementById('mn').textContent=D.profile.nom}
function pc(p){var cov=String((window.__dashCovers||{})[p.id]||p.cover||'').replace(/['"]/g,'');return '<div class="pcd"><div class="th" style="--h:'+(p.id*37%40)+(cov?';background-image:url('+cov+');background-size:cover;background-position:center':'')+'"><span class="chip '+(p.st==='Publié'?'ok':'wa')+'">'+p.st+'</span>'+(cov?'':esc(p.n.slice(0,2).toUpperCase()))+'</div><h4>'+esc(p.n)+'</h4><p>'+esc(p.d)+'</p><div class="rw"><button class="bt sm gh" data-a="editp" data-i="'+p.id+'">Gérer '+I('arrow',14)+'</button><button class="ib" data-a="delp" data-i="'+p.id+'" aria-label="Supprimer">'+I('trash',16)+'</button></div></div>'}
function stat(i,c,l,v,s){return '<div class="cd st"><span class="ico" style="background:'+c+'">'+I(i,24)+'</span><div><small>'+l+'</small><b>'+v+'</b><em>'+s+'</em></div></div>'}
function ring(p){var C=2*Math.PI*52;return '<div class="ring"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="52" fill="none" stroke="#2a2a33" stroke-width="10"/><circle cx="65" cy="65" r="52" fill="none" stroke="var(--ac)" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+(C*p/100)+' '+C+'" transform="rotate(-90 65 65)"/></svg><div><b>'+p+'%</b></div></div>'}
var CMP=false;
var VW={
catalog:function(){return window.EA_CATALOG?window.EA_CATALOG.render():'<div class="cd">Catalogue indisponible.</div>'},
appearance:function(){return window.EA_APPEARANCE?window.EA_APPEARANCE.render():'<div class="cd">Apparence indisponible.</div>'},
media:function(){return window.EA_MEDIA?window.EA_MEDIA.render():'<div class="cd">Médias indisponibles.</div>'},
tax:function(){return window.EA_TAX?window.EA_TAX.render():'<div class="cd">Taxonomie indisponible.</div>'},
dash:function(){var S=sections(),ok=S.filter(function(s){return s[1]}).length,pc2=Math.round(ok/S.length*100),pub=D.projects.filter(function(p){return p.st==='Publié'}).length,cats=new Set(D.skills.map(function(s){return s.cat})).size,parCount=(D.exp||[]).length+(D.edu||[]).length,catCounts=['Web','Mobile','IA','Design'].map(function(c){return [c,D.projects.filter(function(p){return p.cat===c}).length]});
return '<div class="hd"><div><h1>Tableau de bord</h1><p class="sbt">Cockpit de gestion aligné sur votre portfolio en ligne.</p></div><div class="sbt">'+new Date().toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short',year:'numeric'})+'</div></div>'
+'<div class="g4">'+stat('folder','var(--ac)','Projets',D.projects.length,pub+' publiés')+stat('code','var(--pu)','Compétences',D.skills.length,cats+' catégories')+stat('doc','var(--ok)','Parcours',parCount,(D.exp||[]).length+' exp · '+(D.edu||[]).length+' form.')+stat('mail','var(--bl)','Messages',D.msgs.length,'<span style="color:var(--mu)">'+unread()+' non lus</span>')+'</div>'
+'<div class="dash"><div class="col"><div class="two"><div class="cd"><h3>'+I('chart')+'Répartition des projets<a data-v="proj">Détails →</a></h3><div style="display:grid;gap:12px;margin-top:8px">'+catCounts.map(function(c){var pct=D.projects.length?Math.round(c[1]/D.projects.length*100):0;return '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>'+c[0]+'</span><b>'+c[1]+' ('+pct+'%)</b></div><div style="height:8px;background:#1f1f27;border-radius:999px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:var(--ac);border-radius:999px"></div></div></div>'}).join('')+'</div></div>'
+'<div class="cd"><h3 style="font-size:14px">Taux de complétion du portfolio</h3>'+ring(pc2)+'<p style="text-align:center;color:var(--mu);margin-bottom:12px">'+ok+' / '+S.length+' sections</p>'+(CMP?'<div style="margin-bottom:12px">'+S.map(function(s){return '<div style="color:'+(s[1]?'var(--ok)':'#f5a524')+'">'+(s[1]?'✓ ':'○ ')+s[0]+'</div>'}).join('')+'</div>':'')+'<button class="bt gh blk" style="justify-content:center" data-a="cmp">Voir les détails '+I('arrow',14)+'</button></div></div>'
+'<div class="cd"><h3>'+I('folder')+'Gestion des projets<a data-v="proj">Voir tous →</a></h3><div class="pg">'+D.projects.slice(0,4).map(pc).join('')+'</div></div>'
+'<div class="two"><div class="cd"><h3>'+I('code')+'Mes compétences<a data-v="skills">Gérer →</a></h3><div class="tags">'+D.skills.map(function(s){return '<span class="tg">'+esc(s.n)+'</span>'}).join('')+'</div></div>'
+'<div class="cd msgs"><h3>'+I('mail')+'Messages<a data-v="msg">Voir tout →</a></h3>'+(D.msgs.slice(0,3).map(function(m,i){return '<div class="m'+(m.r?'':' un')+'" data-a="openm" data-i="'+i+'"><span class="pill">'+esc(m.from[0])+'</span><div><b>'+esc(m.from)+'</b><br><small>'+esc(m.txt.slice(0,34))+'…</small></div><time>'+ago(m.t)+'</time></div>'}).join('')||'<small style="color:var(--mu)">Aucun message reçu.</small>')+'</div></div></div>'
+'<div class="col"><div class="cd"><h3>'+I('bolt')+'Activité récente</h3>'+D.act.slice(0,5).map(function(a){return '<div class="act"><span class="ico" style="background:'+a.c+'">'+I(a.i,18)+'</span><div><b>'+esc(a.a)+'</b><small>'+esc(a.b)+'</small></div><time>'+ago(a.t)+'</time></div>'}).join('')+'</div>'
+'<div class="cd"><h3>'+I('bolt')+'Actions rapides</h3><button class="bt blk" data-a="addp">'+I('plus')+'Ajouter un projet</button><button class="bt gh blk" data-v="media">'+I('folder')+'Médiathèque (images)</button><button class="bt gh blk" data-a="addsk">'+I('plus')+'Ajouter une compétence</button><button class="bt gh blk" data-v="par">'+I('doc')+'Gérer le parcours</button><button class="bt gh blk" data-v="prof">'+I('user')+'Modifier le profil</button><button class="bt gh blk" data-v="msg">'+I('mail')+'Voir les messages</button></div>'
+'<div class="cd"><div class="live"><i></i>Portfolio '+(D.set.online?'en ligne':'hors ligne')+'</div><small style="color:var(--mu)">Dernière mise à jour : '+new Date(D.upd).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+'</small><br><br><button class="bt gh sm" data-a="close">Voir le portfolio '+I('arrow',14)+'</button></div></div></div>'},
proj:function(){var q=(VW.pq||'').toLowerCase(),f=VW.pf||'Toutes',L=D.projects.filter(function(p){return(f==='Toutes'||p.cat===f||p.st===f)&&(p.n+p.d+p.t).toLowerCase().indexOf(q)>-1});
return '<div class="hd"><div><h1>Projets</h1><p class="sbt">Ajoutez, modifiez et publiez vos réalisations.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt gh" type="button" data-a="syncbd" title="Synchroniser avec la base de données Supabase">🔄 Synchroniser BD</button><button class="bt gh" type="button" data-v="catalog">Importer depuis GitHub</button><button class="bt" data-a="addp">'+I('plus')+'Ajouter un projet</button></div></div><div class="tb"><input id="pq" placeholder="Filtrer les projets…" value="'+esc(VW.pq||'')+'"><select id="pf">'+['Toutes','Web','Mobile','IA','Design','Publié','Brouillon','Archivé'].map(function(o){return '<option'+(o===f?' selected':'')+'>'+o+'</option>'}).join('')+'</select></div>'
+'<div class="cd" style="overflow:auto"><table><tr><th>Projet</th><th>Catégorie</th><th>Technologies</th><th>Statut</th><th></th></tr>'+(L.map(function(p){return '<tr><td><b>'+esc(p.n)+'</b><br><small style="color:var(--mu)">'+esc(p.d.slice(0,60))+'…</small></td><td>'+p.cat+'</td><td style="max-width:220px;color:var(--mu)">'+esc(p.t)+'</td><td><button class="chip '+(p.st==='Publié'?'ok':'wa')+'" style="border:0;cursor:pointer" data-a="togp" data-i="'+p.id+'" title="Changer le statut">'+p.st+'</button></td><td style="white-space:nowrap"><button class="ib" data-a="editp" data-i="'+p.id+'" aria-label="Modifier">'+I('edit',17)+'</button><button class="ib" data-a="delp" data-i="'+p.id+'" aria-label="Supprimer">'+I('trash',17)+'</button></td></tr>'}).join('')||'<tr><td colspan="5" style="color:var(--mu)">Aucun projet.</td></tr>')+'</table></div>'},
skills:function(){var cs=['Frontend & Mobile','Backend & API','Bases de données','Sécurité & IAM','DevOps & Outils','AI Engineering','Design'];D.skills.forEach(function(s){if(s.cat&&cs.indexOf(s.cat)<0)cs.push(s.cat)});return '<div class="hd"><div><h1>Compétences</h1><p class="sbt">Organisez vos outils et réglez votre niveau.</p></div><button class="bt" data-a="addsk">'+I('plus')+'Ajouter une compétence</button></div><div class="two" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">'+cs.map(function(c){return '<div class="cd"><h3>'+c+'</h3>'+(D.skills.filter(function(s){return s.cat===c}).map(function(s){return '<div class="skr"><span class="sic">'+(window.skI?skI(s.n,1):'')+'</span><b style="width:110px">'+esc(s.n)+'</b><span style="flex:1"></span><button class="ib" data-a="editsk" data-i="'+s.id+'" aria-label="Modifier">'+I('edit',16)+'</button><button class="ib" data-a="delsk" data-i="'+s.id+'" aria-label="Supprimer">'+I('trash',16)+'</button></div>'}).join('')||'<small style="color:var(--mu)">Aucune compétence.</small>')+'</div>'}).join('')+'</div>'},
prof:function(){var p=D.profile,F=[['nom','Nom complet'],['titre','Titre'],['slogan','Slogan de l’accueil','w'],['bio','À propos','w','a'],['email','E-mail'],['linkedin','LinkedIn'],['github','GitHub'],['ville','Ville'],['tel','Téléphone (affiché seulement sur le CV)'],['langues','Langues (séparées par des virgules)','w'],['interets','Centres d’intérêt (séparés par des virgules)','w'],['hook_c','Accroche « J’ai un projet »','w'],['about_c','Texte « J’ai un projet » (paragraphes séparés par une ligne vide)','w','a'],['proof','Chiffres clés (valeur|libellé, séparés par des virgules)','w'],['en_titre','Titre en anglais'],['en_bio','À propos en anglais','w','a'],['en_langues','Langues en anglais (séparées par des virgules)','w'],['en_interets','Centres d’intérêt en anglais (séparés par des virgules)','w'],['en_ville','Ville en anglais'],['en_slogan','Slogan en anglais','w'],['en_hook_c','Accroche « J’ai un projet » en anglais','w'],['en_about_c','Texte « J’ai un projet » en anglais','w','a']];
return '<div class="hd"><div><h1>Profil</h1><p class="sbt">Ces informations alimentent l’accueil, la section À propos et le contact.</p></div><button class="bt" data-a="svp">Enregistrer</button></div><div class="two"><div class="cd fm" id="pf">'+F.map(function(f){return '<label class="'+(f[2]||'')+'">'+f[1]+(f[3]?'<textarea data-k="'+f[0]+'" rows="4">'+esc(p[f[0]])+'</textarea>':'<input data-k="'+f[0]+'" value="'+esc(p[f[0]])+'">')+'</label>'}).join('')+'<div class="w"><button class="bt gh" data-a="tren" type="button" data-map=\'{"titre":"en_titre","bio":"en_bio","langues":"en_langues","interets":"en_interets","ville":"en_ville","slogan":"en_slogan"}\'>✨ Traduire le CV en anglais</button><small style="color:var(--mu);display:block;margin-top:4px">Brouillon à relire avant d’enregistrer.</small></div><div class="w"><button class="bt gh" data-a="tren" type="button" data-map=\'{"hook_c":"en_hook_c","about_c":"en_about_c"}\'>✨ Traduire l’À propos en anglais</button><small style="color:var(--mu);display:block;margin-top:4px">Brouillon à relire avant d’enregistrer.</small></div></div><div class="cd"><h3>Aperçu</h3><div class="cc2"><small style="letter-spacing:2px;color:#666">CARTE DE VISITE</small><h4>'+esc(p.nom)+'</h4><p style="font-weight:600">'+esc(p.titre)+'</p><p style="color:#555;font-size:13px">'+esc(p.email)+'<br>'+esc(p.linkedin)+'<br>'+esc(p.github)+'</p></div></div></div>'},
msg:function(){var m=D.msgs[SEL];return '<div class="hd"><div><h1>Messages</h1><p class="sbt">'+unread()+' non lu(s) sur '+D.msgs.length+'.</p></div><button class="bt gh" type="button" data-a="msgpull">🔄 Actualiser</button></div><div class="mg"><div class="cd ml">'+(D.msgs.map(function(x,i){return '<div class="m'+(x.r?'':' un')+(i===SEL?' on':'')+'" data-a="openm" data-i="'+i+'"><span class="pill">'+esc((x.from||'?')[0])+'</span><div><b>'+esc(x.from)+'</b><br><small style="color:var(--mu)">'+ago(x.t)+'</small></div></div>'}).join('')||'<small style="color:var(--mu)">Boîte vide.</small>')+'</div><div class="cd">'+(m?'<h3>'+esc(m.from)+(m.email?' <small style="color:var(--mu);font-weight:400">&lt;'+esc(m.email)+'&gt;</small>':'')+'</h3>'+(m.subject?'<p style="font-size:13px;color:var(--ac);margin-bottom:10px;font-weight:600">'+esc(m.subject)+'</p>':'')+'<p style="margin-bottom:20px;line-height:1.7;white-space:pre-wrap">'+esc(m.txt)+'</p><div class="ac" style="justify-content:flex-start"><a class="bt" style="text-decoration:none" href="mailto:'+esc(m.email||'')+'?subject=Re: '+encodeURIComponent(m.subject||'Votre message sur mon portfolio')+'">'+I('mail',16)+'Répondre</a><button class="bt gh" data-a="unr" data-i="'+SEL+'">Marquer non lu</button><button class="bt gh" data-a="delm" data-i="'+SEL+'">'+I('trash',16)+'Supprimer</button></div>':'<small style="color:var(--mu)">Sélectionnez un message.</small>')+'</div></div>'},
set:function(){var s=D.set;function sw(k,t,d,inv){var on=inv?!s[k]:!!s[k];return '<div class="row"><div><b>'+t+'</b><small>'+d+'</small></div><button class="sw'+(on?' on':'')+'" data-a="tog" data-k="'+k+'" role="switch" aria-checked="'+on+'" aria-label="'+t+'"></button></div>'}
return '<div class="hd"><div><h1>Paramètres</h1><p class="sbt">Réglez la publication, l’apparence et vos données.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt gh" type="button" data-a="recruiter_mode" title="Active la configuration épurée idéale pour les recruteurs">🎯 Mode Recruteur (Léger)</button><button class="bt" data-a="svs">Enregistrer</button></div></div><div class="two" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))"><div class="cd fm" id="sf"><h3 class="w">Général &amp; SEO</h3><label class="w">Titre du site (SEO)<input data-k="titre" value="'+esc(s.titre)+'"></label><label class="w">Description (SEO)<textarea data-k="desc" rows="3">'+esc(s.desc)+'</textarea></label><label class="w">Nom de domaine<input data-k="domain" placeholder="exemple.com" value="'+esc(s.domain)+'"></label><label class="w">Bandeau défilant (phrases séparées par des virgules)<textarea data-k="ticker" rows="2" placeholder="Clean code, Real-world impact, Full Stack Developer, Next.js, React Native, AI Engineering">'+esc(s.ticker)+'</textarea></label></div>'
+'<div class="cd"><h3>Publication et effets</h3>'+sw('online','Portfolio en ligne','Rend le portfolio visible aux visiteurs')+sw('maint','Mode maintenance','Affiche une page « bientôt de retour »')+sw('sh_intro','Écran d’intro animé','Page d’accueil animée avant le portfolio (déconseillé pour les recruteurs)')+sw('sound','Sons du portfolio','Effets sonores et musique d’ambiance')+sw('avail','Badge « Disponible »','Affiche « Disponible pour de nouvelles missions » sur l’accueil')+'<div class="row" style="border:0;padding-bottom:0"><b>Sections et extras</b></div>'+sw('no_journey','Afficher la section Parcours','Affiche votre expérience, formation, certifications et langues',true)+sw('hide_cv','Afficher la section CV (PDF)','Affiche les boutons « Télécharger mon CV (PDF) » et l’aperçu imprimable',true)+sw('sh_bot','Aether, assistant texte','Assistant animé et écrit')+sw('sh_orbit','Orbite 3D des technologies','Anneau 3D sous les compétences')+sw('sh_pal','Palette de commandes','Bouton et raccourci Ctrl+K')+'<div class="row"><div><b>Couleur d’accent</b><small>Appliquée au tableau de bord et au portfolio</small></div><div class="cols">'+['#e60012','#f97316','#3b82f6','#22c55e'].map(function(c){return '<button class="'+(s.accent===c?'on':'')+'" style="background:'+c+'" data-a="acc" data-k="'+c+'" aria-label="Couleur '+c+'"></button>'}).join('')+'</div></div></div>'
+'<div class="cd"><h3>Données</h3><div class="row"><div><b>Exporter</b><small>Télécharge un fichier JSON avec tout le contenu</small></div><button class="bt gh sm" data-a="exp">'+I('dl',16)+'Exporter</button></div><div class="row"><div><b>Réinitialiser</b><small>Revient aux données de départ</small></div><button class="bt gh sm" data-a="reset">Réinitialiser</button></div></div></div>'}};
function render(){try{sessionStorage.setItem('ea_admin_view',V)}catch(e){}nav();document.getElementById('ct').innerHTML=VW[V]();if(V==='dash'&&!window.__dashCovers&&SB&&!window.__dashCovLoad){window.__dashCovLoad=1;SB.from('portfolio_media').select('project_id,url').eq('kind','cover').then(function(r){window.__dashCovLoad=0;var m={};if(!r.error)(r.data||[]).forEach(function(x){if(!m[x.project_id])m[x.project_id]=x.url});window.__dashCovers=m;if(V==='dash')render()}).catch(function(){window.__dashCovLoad=0;window.__dashCovers={}})}if(V==='tax'&&window.EA_TAX)window.EA_TAX.load();if(V==='media'&&window.EA_MEDIA)window.EA_MEDIA.load();if(V==='catalog'&&window.EA_CATALOG)window.EA_CATALOG.load();if(V==='appearance'&&window.EA_APPEARANCE)window.EA_APPEARANCE.load();document.getElementById('si').innerHTML=I('search');document.getElementById('gi').innerHTML=I('bolt',18)}
function go(v){V=v;render();A.scrollTo(0,0)}
function closeM(restoreFocus){document.getElementById('md').className='';if(restoreFocus!==false&&MODAL_RETURN_FOCUS&&MODAL_RETURN_FOCUS.isConnected)MODAL_RETURN_FOCUS.focus();MODAL_RETURN_FOCUS=null}
function formM(title,F,Vl,ok){
var m=document.getElementById('md');
function field(f){
if(f.t==='img')return '<label>'+f.l+'<input type="file" accept="image/*" data-imgfor="'+f.k+'"><input type="hidden" data-k="'+f.k+'" value="'+esc(Vl[f.k]||'')+'">'+(Vl[f.k]&&(String(Vl[f.k]).indexOf('data:image')===0||/^https?:\/\//i.test(String(Vl[f.k])))?'<img class="imgp" src="'+esc(Vl[f.k])+'" alt="" style="max-height:48px;margin-top:6px;background:#fff;padding:3px">':(Vl[f.k]==='ea'?'<small style="color:var(--mu)">Logo EA par défaut. Choisis une image pour le remplacer.</small>':''))+'</label>';
if(f.t==='mpick'){var cur=String(Vl[f.k]||'');return '<label>'+f.l+'<select data-k="'+f.k+'" data-mpick="1"><option value="">\u2014 Aucune (repli : premi\u00e8re image du projet) \u2014</option>'+(cur?'<option value="'+esc(cur)+'" selected>Image actuelle</option>':'')+'</select><small style="color:var(--mu);display:block;margin-top:4px" data-mpickhint>Chargement des images de la M\u00e9diath\u00e8que\u2026</small></label>'}
if(f.t==='tr')return '<div><button class="bt gh" data-a="tren" type="button" data-map=\''+JSON.stringify(f.map)+'\'>✨ '+f.l+'</button><small style="color:var(--mu);display:block;margin-top:4px">Brouillon à relire avant d’enregistrer.</small></div>';
if(f.t==='checks'){var arr=Array.isArray(Vl[f.k])?Vl[f.k]:String(Vl[f.k]==null?'':Vl[f.k]).split(',').map(function(x){return x.trim()});return '<div style="margin:8px 0"><b style="display:block;margin-bottom:4px">'+f.l+'</b>'+(f.o||[]).map(function(opt){var val=opt.v||opt;var lab=opt.l||opt;return '<label style="display:flex;gap:6px;align-items:center;font-weight:400;margin:3px 0"><input type="checkbox" data-k="'+f.k+'" value="'+esc(val)+'"'+(arr.indexOf(val)>=0?' checked':'')+'> '+esc(lab)+'</label>'}).join('')+'</div>'}
if(f.t==='date')return '<label>'+f.l+'<input type="date" data-k="'+f.k+'" value="'+esc(String(Vl[f.k]||'').slice(0,10))+'"></label>';
if(f.t==='number')return '<label>'+f.l+'<input type="number" min="0" step="1" data-k="'+f.k+'" value="'+esc(Vl[f.k]==null?'':Vl[f.k])+'"></label>';
var v=Vl[f.k]==null?'':Vl[f.k];
var max=f.max?' maxlength="'+f.max+'"':'';
var hint=f.h?'<small style="display:block;color:var(--mu);margin-top:3px;font-weight:400">'+f.h+'</small>':'';
return '<label>'+f.l+(f.t==='area'?'<textarea data-k="'+f.k+'" rows="3"'+max+'>'+esc(v)+'</textarea>':f.t==='select'?'<select data-k="'+f.k+'">'+f.o.map(function(o){return '<option'+(o===v?' selected':'')+'>'+o+'</option>'}).join('')+'</select>':f.t==='range'?'<span><input data-k="'+f.k+'" type="range" min="1" max="100" value="'+(v||60)+'" style="width:85%"> <b class="rg2">'+(v||60)+'%</b></span>':'<input data-k="'+f.k+'" value="'+esc(v)+'"'+max+'>')+hint+'</label>'
}
var core=F.filter(function(f){return !f.advanced}).map(field).join('');
var advanced=F.filter(function(f){return f.advanced}).map(field).join('');
MODAL_RETURN_FOCUS=document.activeElement;
m.innerHTML='<div class="mb2" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title"><h3 id="admin-modal-title">'+title+'</h3>'+core+(advanced?'<details class="md-advanced"><summary>Options avancées</summary><div class="md-advanced-fields">'+advanced+'</div></details>':'')+'<div class="ac"><button class="bt gh" data-a="mx">Annuler</button><button class="bt" data-a="ms">Enregistrer</button></div></div>';
m.className='open';
var mp=m.querySelector('select[data-mpick]');
if(mp&&SB&&Vl.id){SB.from('portfolio_media').select('url,kind,alt,storage_path').eq('project_id',Vl.id).order('sort_order').then(function(r){var h=mp.parentNode.querySelector('[data-mpickhint]'),rows=(r&&r.data)||[];if(!rows.length){if(h)h.textContent='Aucune image dans la M\u00e9diath\u00e8que pour ce projet \u2014 ajoute des images dans M\u00e9dias.';return}rows.forEach(function(x){if(!x.url)return;var o=document.createElement('option');o.value=x.url;o.textContent=(x.kind==='cover'?'Couverture \u2014 ':'Galerie \u2014 ')+(x.alt||String(x.storage_path||'').split('/').pop());mp.appendChild(o)});if(h)h.textContent='Choisis une image de la M\u00e9diath\u00e8que.'}).catch(function(){})}else if(mp){var h2=mp.parentNode.querySelector('[data-mpickhint]');if(h2)h2.textContent='Nouveau projet : ajoute d\u2019abord ses images dans M\u00e9dias, puis reviens choisir la couverture.'}
var firstField=m.querySelector('input:not([type="hidden"]):not([type="file"]),textarea,select,button');
if(firstField)firstField.focus();
MS=function(){var o={};m.querySelectorAll('[data-k]').forEach(function(i){if(i.type==='checkbox'){if(!Array.isArray(o[i.dataset.k]))o[i.dataset.k]=[];if(i.checked)o[i.dataset.k].push(i.value)}else{o[i.dataset.k]=i.value}});if(ok(o)!==false){closeM(false);var focusTarget=document.querySelector('#ct [data-a="addp"]')||document.querySelector('#ct [data-a]');if(focusTarget)focusTarget.focus()}}
}
document.addEventListener('keydown',function(e){
var m=document.getElementById('md');
if(!m.classList.contains('open'))return;
if(e.key==='Escape'){e.preventDefault();closeM();return}
if(e.key!=='Tab')return;
var focusable=Array.prototype.slice.call(m.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')).filter(function(el){var details=el.closest('details');return !el.hidden&&(!details||details.open||el.tagName==='SUMMARY')});
if(!focusable.length)return;
var first=focusable[0],last=focusable[focusable.length-1];
if(e.shiftKey&&(document.activeElement===first||!m.contains(document.activeElement))){e.preventDefault();last.focus()}
else if(!e.shiftKey&&(document.activeElement===last||!m.contains(document.activeElement))){e.preventDefault();first.focus()}
});
function pform(id,prefill){
var p=id?D.projects.find(function(x){return x.id===id}):Object.assign({cat:'Web',st:'Publié'},prefill||{});
if(!p)p={cat:'Web',st:'Publié'};
var cache=window.EA_TAX_CACHE||{categories:[],tags:[]};
var cachedCats=(cache.categories||[]).map(function(c){return {v:c.slug,l:(c.parent_id?'↳ ':'')+c.name}});
var cachedTags=(cache.tags||[]).map(function(t){return {v:t.slug,l:t.name}});
var hasCachedCats=cachedCats.length>0,hasCachedTags=cachedTags.length>0;
function includeStored(options,values){
var stored=Array.isArray(values)?values:String(values==null?'':values).split(',');
stored.forEach(function(value){var slug=String(value).trim();if(slug&&!options.some(function(option){return option.v===slug}))options.push({v:slug,l:slug})});
return options
}
var catOpts=includeStored(cachedCats,p.cats),tagOpts=includeStored(cachedTags,p.tags);
formM(id?'Modifier le projet':'Nouveau projet',[
{k:'n',l:'Nom du projet',max:70,h:'70 caractères max — un titre court s’affiche mieux sur les cartes.'},
{k:'d',l:'Description',t:'area',max:220,h:'220 caractères max : les cartes n’en affichent que 2 lignes.'},
{k:'cat',l:'Catégorie',t:'select',o:['Web','Mobile','IA','Design']},
{k:'t',l:'Technologies (séparées par des virgules)'},
{k:'u',l:'Lien du projet'},
{k:'preview',l:'Lien de preview'},
{k:'video_url',l:'Lien vidéo / TikTok (Teaser)'},
{t:'mpick',k:'cover',l:'Image de couverture (Médiathèque)'},
{k:'st',l:'Statut',t:'select',o:['Publié','Brouillon','Archivé']},
{k:'long',l:'Description détaillée (étude de cas)',t:'area',advanced:true},
{k:'f',l:'Fonctionnalités clés (une par ligne)',t:'area',advanced:true},
{k:'role',l:'Rôle sur le projet',advanced:true},
{k:'sec',l:'Secteur / domaine',advanced:true},
{k:'cats',l:'Catégories',t:hasCachedCats?'checks':'text',o:catOpts,advanced:true},
{k:'tags',l:'Tags',t:hasCachedTags?'checks':'text',o:tagOpts,advanced:true},
{k:'featured',l:'Mise en avant',t:'select',o:['Non','Oui'],advanced:true},
{k:'sort',l:'Ordre d’affichage',t:'number',advanced:true},
{k:'published_at',l:'Date de publication',t:'date',advanced:true},
{k:'don',l:'Activer les dons sur ce projet',t:'select',o:['Non','Oui'],advanced:true},
{k:'dl',l:'Lien de don propre à ce projet (optionnel)',advanced:true},
{k:'en_d',l:'Description en anglais',t:'area',advanced:true},
{t:'tr',l:'Traduire en anglais',map:{d:'en_d'},advanced:true}
],Object.assign({},p,{f:Array.isArray(p.f)?p.f.join('\n'):(p.f||''),en_d:(p.en||{}).d,featured:p.featured?'Oui':'Non',published_at:String(p.published_at||'').slice(0,10)}),function(o){
['cats','tags'].forEach(function(k){o[k]=String(o[k]||'').split(',').map(function(s){return s.trim()}).filter(function(s){return !!s}).filter(function(s,i,a){return a.indexOf(s)===i})});
o.f=String(o.f||'').split('\n').map(function(s){return s.trim()}).filter(Boolean);
o.featured=o.featured==='Oui'||o.featured===true;
o.sort=parseInt(o.sort,10)||0;
o=packEn(o);
if(!o.n.trim()){toast.warning('Le nom est obligatoire');return false}
var preview=String(o.preview||'').trim();
if(preview&&!window.safePreviewUrl(preview)){toast.warning('Le lien de preview doit être une URL HTTP(S) valide');return false}
o.preview=preview?window.safePreviewUrl(preview):'';
o.video_url=String(o.video_url||'').trim();
if(id){Object.assign(p,o);log('Projet '+o.n+' mis à jour',o.cat+' · '+o.st,'folder','var(--ok)')}
else{o.id=nid(D.projects);D.projects.push(o);log('Nouveau projet ajouté',o.n,'folder','var(--ok)')}
save(true);render();toast.success(id?'Projet « '+o.n+' » mis à jour avec succès':'Nouveau projet « '+o.n+' » créé avec succès');
if(o.st!=='Publié'){var pslug=(o.slug||(window.eaSlug?window.eaSlug(o.n):''))||'';window.open('project.html?project='+encodeURIComponent(pslug)+'&preview=1','_blank')}
})
}
function sform(id){var s=D.skills.find(function(x){return x.id===id})||{cat:'Frontend & Mobile',lv:80};formM(id?'Modifier la compétence':'Nouvelle compétence',[{k:'n',l:'Nom'},{k:'cat',l:'Catégorie',t:'select',o:['Frontend & Mobile','Backend & API','Bases de données','Sécurité & IAM','DevOps & Outils','Design']}],s,function(o){if(!o.n.trim()){toast.warning('Le nom est obligatoire');return false}o.lv=+o.lv||80;if(id)Object.assign(s,o);else{o.id=nid(D.skills);D.skills.push(o)}log('Compétence '+(id?'modifiée':'ajoutée'),o.n,'code','var(--pu)');save();render();toast.success(id?'Compétence « '+o.n+' » mise à jour':'Compétence « '+o.n+' » ajoutée')})}
window.EA_HAS_PROJECT=function(url,name){
var u=String(url||'').trim().toLowerCase(),n=String(name||'').trim().toLowerCase().replace(/[-_]+/g,' ');
return D.projects.find(function(x){return(u&&String(x.u||'').trim().toLowerCase()===u)||(n&&String(x.n||'').trim().toLowerCase().replace(/[-_]+/g,' ')===n)})||null;
};
window.EA_IMPORT_PROJECT=function(prefill){
var existing=window.EA_HAS_PROJECT(prefill&&prefill.u,prefill&&prefill.n);
if(existing){pform(existing.id);return}
pform(null,prefill);
};
function gen(){var P=D.projects.filter(function(p){return p.st==='Publié'}),j=JSON.stringify({generatedAt:new Date().toISOString(),profile:D.profile,projects:P,skills:D.skills,settings:D.set},null,2);
(window.claude?claude.use('downloads'):Promise.resolve({save:function(o){var a=document.createElement('a');a.href=URL.createObjectURL(o.data);a.download=o.filename;document.body.appendChild(a);a.click();a.remove();return Promise.resolve()}})).then(function(dl){if(!dl){toast('Téléchargement indisponible ici');return}return dl.save({filename:'portfolio-data.json',data:new Blob([j],{type:'application/json'})}).then(function(){log('Portfolio généré',P.length+' projets · '+D.skills.length+' compétences','bolt');save();render();toast('Données du portfolio générées')})}).catch(function(e){if(!e||e.code!=='declined')toast('Export impossible')})}
document.addEventListener('click',function(e){var tg=e.target.closest('[data-tg]');if(tg){var gid=tg.dataset.tg;SB_OPEN[gid]=!SB_OPEN[gid];nav();return}var t=e.target.closest('[data-v],[data-a]');if(!t)return;if(t.dataset.v){go(t.dataset.v);return}var a=t.dataset.a,i=+t.dataset.i;
if(a==='syncbd'){toast.info('Synchronisation Supabase en cours…');draftPull();setTimeout(function(){toast.success('Synchronisation terminée ('+D.projects.length+' projets)')},900)}
else if(a==='msgpull'){toast.info('Actualisation de la boîte de réception…');msgPull();setTimeout(function(){toast.success('Messages synchronisés ('+D.msgs.length+')')},700)}
else if(a==='recruiter_mode'){D.set=Object.assign({},D.set,{online:true,maint:false,sh_intro:false,sound:false,avail:true,no_journey:false,hide_cv:false,sh_svc:false,sh_blog:false,sh_shop:false,sh_orbit:true,sh_pal:true,sh_bot:true});save();render();toast.success('Mode Recruteur activé : portfolio allégé et synchronisé !','Mode Recruteur')}
else if(a==='addp')pform();else if(a==='editp')pform(i);else if(a==='delp'){var pr=D.projects.find(function(x){return x.id===i});ask({type:'danger',title:'Supprimer le projet ?',item:pr?pr.n:'Projet #'+i,message:'Ce projet sera retiré de la liste et ne sera plus visible sur le portfolio.',confirmText:'Supprimer définitivement'},function(){D.projects=D.projects.filter(function(p){return p.id!==i});log('Projet supprimé',pr?pr.n:'','trash','#ef4444');save();render();toast.danger('Projet « '+(pr?pr.n:'')+' » supprimé')})}
else if(a==='togp'){var p=D.projects.find(function(x){return x.id===i});p.st=p.st==='Publié'?'Brouillon':(p.st==='Brouillon'?'Archivé':'Publié');log('Statut de '+p.n,p.st,'folder','var(--ok)');save();render();toast.info('Statut de « '+p.n+' » : '+p.st)}
else if(a==='addsk')sform();else if(a==='editsk')sform(i);else if(a==='delsk'){var sk=D.skills.find(function(s){return s.id===i});ask({type:'danger',title:'Supprimer la compétence ?',item:sk?sk.n:'Compétence',message:'Cette compétence sera retirée de votre profil et de la grille de compétences.',confirmText:'Supprimer'},function(){D.skills=D.skills.filter(function(s){return s.id!==i});save();render();toast.danger('Compétence « '+(sk?sk.n:'')+' » supprimée')})}
else if(a==='openm'){SEL=i;D.msgs[i].r=1;save();if(SB&&D.msgs[i].id)SB.from('messages').update({read:true}).eq('id',D.msgs[i].id).then(function(){}).catch(function(){});V='msg';render()}else if(a==='unr'){D.msgs[i].r=0;save();if(SB&&D.msgs[i].id)SB.from('messages').update({read:false}).eq('id',D.msgs[i].id).then(function(){}).catch(function(){});render()}else if(a==='delm'){var msgObj=D.msgs[i];ask({type:'danger',title:'Supprimer le message ?',item:msgObj?(msgObj.from||msgObj.email):'Message',message:'Ce message sera définitivement effacé de la boîte de réception.',confirmText:'Supprimer le message'},function(){if(SB&&msgObj&&msgObj.id)SB.from('messages').delete().eq('id',msgObj.id).then(function(){}).catch(function(){});D.msgs.splice(i,1);SEL=0;save();render();toast.danger('Message supprimé')})}
else if(a==='cmp'){CMP=!CMP;render()}else if(a==='gen')applyClose();else if(a==='exp')gen();else if(a==='close')window.closeAdmin();else if(a==='mx')closeM();else if(a==='ms'&&MS)MS();
else if(a==='svp'||a==='svs'){document.querySelectorAll(a==='svp'?'#pf [data-k]':'#sf [data-k]').forEach(function(x){(a==='svp'?D.profile:D.set)[x.dataset.k]=x.value});log(a==='svp'?'Profil mis à jour':'Paramètres enregistrés','','user','var(--bl)');save();render();toast.success(a==='svp'?'Profil mis à jour avec succès':'Paramètres enregistrés avec succès')}
else if(a==='tog'){D.set[t.dataset.k]=!D.set[t.dataset.k];save();render();toast.info(D.set[t.dataset.k]?'Option activée':'Option désactivée')}else if(a==='acc'){D.set.accent=t.dataset.k;document.documentElement.style.setProperty('--ac',t.dataset.k);save();render()}
else if(a==='reset'){ask({type:'warning',title:'Réinitialiser les données ?',item:'Configuration & Projets locaux',message:'Attention : vous allez revenir aux données de départ. Les projets locaux seront vidés.',confirmText:'Réinitialiser'},function(){D=seed();D.projects=[];save();document.documentElement.style.setProperty('--ac',D.set.accent);render();toast.warning('Données réinitialisées aux valeurs par défaut')})}});
document.addEventListener('change',function(e){if(e.target.dataset.a==='rg'){RG=+e.target.value;render()}if(e.target.id==='pf'){VW.pf=e.target.value;render()}});
document.addEventListener('input',function(e){var t=e.target;if(t.id==='pq'){VW.pq=t.value;var p=t.selectionStart;render();var n=document.getElementById('pq');n.focus();n.setSelectionRange(p,p)}if(t.type==='range'&&t.nextElementSibling)t.nextElementSibling.textContent=t.value+'%';if(t.id==='q')srch(t.value)});
function srch(v){var r=document.getElementById('res'),q=v.trim().toLowerCase();if(!q){r.style.display='none';return}var H=[];[['dash','Tableau de bord'],['proj','Projets'],['skills','Compétences'],['par','Parcours'],['prof','Profil'],['media','Médiathèque'],['tax','Catégories & Tags'],['catalog','Catalogue GitHub'],['msg','Messages'],['appearance','Apparence'],['set','Paramètres']].forEach(function(x){if(x[1].toLowerCase().indexOf(q)>-1)H.push([x[0],x[1],'Menu'])});D.projects.forEach(function(p){if(p.n.toLowerCase().indexOf(q)>-1)H.push(['proj',p.n,'Projet'])});D.skills.forEach(function(s){if(s.n.toLowerCase().indexOf(q)>-1)H.push(['skills',s.n,'Compétence'])});(D.exp||[]).forEach(function(x){if((x.t||'').toLowerCase().indexOf(q)>-1)H.push(['par',x.t,'Parcours'])});
r.innerHTML=H.slice(0,6).map(function(h){return '<button data-v="'+h[0]+'">'+esc(h[1])+'<small>'+h[2]+'</small></button>'}).join('')||'<button disabled>Aucun résultat</button>';r.style.display='block'}
document.addEventListener('click',function(e){if(!e.target.closest('.sr')||e.target.closest('#res')){document.getElementById('res').style.display='none';if(e.target.closest('#res'))document.getElementById('q').value=''}});
addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});


// Modules Blog, Boutique et Services retirés du backoffice (désactivés sur le portfolio public)
function ask(opts,cb){
  var o=typeof opts==='string'?{message:opts}:Object.assign({},opts);
  var msgText=String(o.message||'Confirmer cette action ?');
  var type=o.type;
  if(!type){
    if(/supprimer/i.test(msgText))type='danger';
    else if(/réinitialiser|revenir|attention/i.test(msgText))type='warning';
    else type='info';
  }
  var defaultTitles={danger:'Confirmer la suppression',warning:'Action sensible',success:'Confirmer l’enregistrement',info:'Confirmation'};
  var badgeLabels={danger:'Suppression',warning:'Attention',success:'Validation',info:'Confirmation'};
  var defaultBtns={danger:'Supprimer définitivement',warning:'Confirmer',success:'Enregistrer',info:'Confirmer'};
  var title=o.title||defaultTitles[type]||'Confirmation';
  var badge=o.badge||badgeLabels[type]||'Confirmation';
  var confirmText=o.confirmText||defaultBtns[type]||'Confirmer';
  var cancelText=o.cancelText||'Annuler';
  var item=o.item||'';
  if(!item&&typeof opts==='string'){
    var match=msgText.match(/«\s*([^»]+)\s*»/);
    if(match)item=match[1].trim();
  }
  var icons={
    danger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>',
    warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };
  var d=document.getElementById('md');
  MODAL_RETURN_FOCUS=document.activeElement;
  d.innerHTML='<div class="mb2 ea-confirm-dialog ea-confirm-dialog--'+type+'" role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title">'
    +'<div class="ea-confirm-head">'
      +'<div class="ea-confirm-icon-box">'+(icons[type]||icons.info)+'</div>'
      +'<div class="ea-confirm-titles"><span class="ea-confirm-badge">'+esc(badge)+'</span><h3 id="confirm-modal-title" class="ea-confirm-title">'+esc(title)+'</h3></div>'
    +'</div>'
    +'<div class="ea-confirm-body">'
      +(item?'<div class="ea-confirm-item-preview"><span class="ea-confirm-item-label">Élément :</span><strong class="ea-confirm-item-name">'+esc(item)+'</strong></div>':'')
      +'<p class="ea-confirm-desc">'+esc(msgText)+'</p>'
      +(type==='danger'?'<div class="ea-confirm-warning-note"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg><span>Cette action est irréversible.</span></div>':'')
    +'</div>'
    +'<div class="ac ea-confirm-actions">'
      +'<button class="bt gh ea-btn-cancel" data-a="mx" type="button">'+esc(cancelText)+'</button>'
      +'<button class="bt ea-btn-confirm ea-btn-confirm--'+type+'" data-a="ms" type="button">'+esc(confirmText)+'</button>'
    +'</div>'
  +'</div>';
  d.className='open';
  var btnConfirm=d.querySelector('[data-a="ms"]');
  if(btnConfirm)btnConfirm.focus();
  MS=function(){closeM();if(typeof cb==='function')cb()}
}
window.ask=ask;

function packEn(o){var en={};Object.keys(o).forEach(function(k){if(k.indexOf('en_')===0){if(String(o[k]||'').trim())en[k.slice(3)]=o[k];delete o[k]}});o.en=en;return o}
function trFill(root,map){var src={},keys=Object.keys(map);keys.forEach(function(k){var el=root.querySelector('[data-k="'+k+'"]');src[k]=el?el.value:''});
if(!keys.some(function(k){return src[k].trim()})){toast('Remplis d’abord les champs en français');return}
if(!window.claude||!claude.use){toast('Traduction automatique indisponible : saisis la version anglaise à la main');return}
toast('Traduction en cours…');
claude.use('sample').then(function(s){if(!s)throw{code:'none'};return s('Tu es traducteur professionnel du français vers l’anglais, pour un portfolio de développeur. Traduis chaque valeur du JSON ci-dessous en anglais naturel et professionnel. Conserve la mise en forme Markdown, les retours à la ligne, les noms propres et les noms de technologies. Réponds uniquement avec un JSON valide, mêmes clés, sans commentaire ni bloc de code.\n'+JSON.stringify(src),{modelTier:'quick'})}).then(function(r){var t=String(r.text||'').trim().replace(/^```(?:json)?/,'').replace(/```$/,'').trim(),o=JSON.parse(t);
keys.forEach(function(k){var el=root.querySelector('[data-k="'+map[k]+'"]');if(el&&typeof o[k]==='string'){el.value=o[k];el.dispatchEvent(new Event('input',{bubbles:true}))}});toast('Brouillon prêt : relis-le puis enregistre')}).catch(function(e){toast(e&&e.code==='none'?'Traduction indisponible ici':'La traduction a échoué : réessaie ou saisis-la à la main')})}
document.addEventListener('click',function(e){var t=e.target.closest('[data-a="tren"]');if(!t)return;e.preventDefault();trFill(t.closest('#bf,#pf')||document.getElementById('md'),JSON.parse(t.dataset.map))});

VW.par=function(){function tbl(kind,title,hint){var a=D[kind]||[];return '<div class="cd" style="margin-bottom:20px;overflow:auto"><h3>'+title+'<a data-a="pnew" data-k="'+kind+'">+ Ajouter</a></h3><p style="color:var(--mu);margin:-6px 0 10px">'+hint+'</p><table><tr><th>Période</th><th>Intitulé</th><th>Organisation</th><th></th></tr>'+(a.map(function(x){var at=' data-k="'+kind+'" data-i="'+x.id+'"';return '<tr><td style="white-space:nowrap;color:var(--mu)">'+esc(x.p)+'</td><td><b>'+esc(x.t)+'</b></td><td style="color:var(--mu)">'+esc([x.o,x.l].filter(Boolean).join(' · '))+'</td><td style="white-space:nowrap"><button class="ib" data-a="pup"'+at+' aria-label="Monter">▲</button><button class="ib" data-a="pdn"'+at+' aria-label="Descendre">▼</button><button class="ib" data-a="pedit"'+at+' aria-label="Modifier">'+I('edit',17)+'</button><button class="ib" data-a="pdel"'+at+' aria-label="Supprimer">'+I('trash',17)+'</button></td></tr>'}).join('')||'<tr><td colspan="4" style="color:var(--mu)">Aucun élément.</td></tr>')+'</table></div>'}
return '<div class="hd"><div><h1>Parcours</h1><p class="sbt">Expérience, formation et certifications affichées sur le portfolio et sur le CV.</p></div></div>'+tbl('exp','Expérience professionnelle','Du plus récent au plus ancien. Utilise ▲ ▼ pour réordonner.')+tbl('edu','Formation','Les langues et centres d’intérêt se règlent dans le menu Profil.')+tbl('cert','Certifications','Affichées dans le CV après la formation. Intitulés conservés en anglais en FR et EN.')};
function parform(kind,id){var arr=D[kind],p=arr.find(function(x){return x.id===id})||{};
formM(id?'Modifier l’élément':'Nouvel élément',[{k:'t',l:'Intitulé'},{k:'o',l:'Organisation'},{k:'l',l:'Lieu'},{k:'p',l:'Période (ex. août 2026 – présent)'},{k:'d',l:'Détails (une ligne par point)',t:'area'},{k:'k',l:'Chiffres clés (valeur|libellé, séparés par des virgules)'},{k:'s',l:'Mots-clés (séparés par des virgules)'},{t:'img',k:'logo',l:'Logo de l’organisation (image, optionnel)'},{k:'en_t',l:'Intitulé en anglais'},{k:'en_p',l:'Période en anglais'},{k:'en_d',l:'Détails en anglais (une ligne par point)',t:'area'},{k:'en_k',l:'Chiffres clés en anglais (même format)'},{t:'tr',l:'Traduire en anglais',map:{t:'en_t',p:'en_p',d:'en_d',k:'en_k'}}],Object.assign({},p,{en_t:(p.en||{}).t,en_p:(p.en||{}).p,en_d:(p.en||{}).d,en_k:(p.en||{}).k}),function(o){o=packEn(o);if(!o.t.trim()){toast.warning('L’intitulé est obligatoire');return false}
if(id)Object.assign(p,o);else{o.id=nid(arr);arr.push(o)}log('Parcours mis à jour',o.t,'doc','var(--ok)');save();render();toast.success(id?'Parcours mis à jour':'Élément ajouté au parcours')})}
document.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(!t)return;var a=t.dataset.a,k=t.dataset.k,i=+t.dataset.i;
if(a==='pnew')parform(k);else if(a==='pedit')parform(k,i);
else if(a==='pdel'){var p=D[k].find(function(x){return x.id===i});ask({type:'danger',title:'Supprimer cet élément ?',item:p?p.t:'Élément',message:'Cet élément sera retiré de votre parcours et de votre CV.',confirmText:'Supprimer'},function(){D[k]=D[k].filter(function(x){return x.id!==i});log('Élément supprimé',p.t,'trash','#ef4444');save();render();toast.danger('Élément supprimé du parcours')})}
else if(a==='pup'||a==='pdn'){var A2=D[k],ix=A2.findIndex(function(x){return x.id===i}),j=a==='pup'?ix-1:ix+1;if(j>=0&&j<A2.length){var tmp=A2[ix];A2[ix]=A2[j];A2[j]=tmp;save();render()}}});

document.addEventListener('change',function(e){var t=e.target;if(!t.dataset||!t.dataset.imgfor)return;var hid=t.parentNode.querySelector('[data-k="'+t.dataset.imgfor+'"]'),f=t.files&&t.files[0];if(!f){hid.value='';return}
var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));var ctx=c.getContext('2d');ctx.drawImage(im,0,0,c.width,c.height);var cover=c.toDataURL('image/webp',0.82);hid.value=cover.indexOf('data:image/webp')===0?cover:c.toDataURL('image/png');var pv=t.parentNode.querySelector('.imgp');if(!pv){pv=document.createElement('img');pv.className='imgp';pv.style.cssText='max-height:48px;margin-top:6px;background:#fff;padding:3px';t.parentNode.appendChild(pv)}pv.src=hid.value};im.src=r.result};r.readAsDataURL(f)});
function applyClose(){log('Portfolio mis à jour',D.projects.filter(function(p){return p.st==='Publié'}).length+' projets publiés','bolt','var(--ok)');save(true);window.closeAdmin()}
var openAdminRaw=function(){load();V='dash';try{var sv=sessionStorage.getItem('ea_admin_view');if(sv&&VW[sv])V=sv}catch(e){}SEL=0;render();A.classList.add('open');document.body.classList.add('adm-open');document.body.style.overflow='hidden';A.scrollTo(0,0);A._s=window.on;if(window.on)setSound(false);draftPull();try{if(location.hash!=='#admin')history.replaceState(null,'',location.pathname+location.search+'#admin')}catch(e){}};
window.closeAdmin=function(){try{sessionStorage.removeItem('ea_admin_view')}catch(e){}A.classList.remove('open');document.body.classList.remove('adm-open');document.body.style.overflow='';if(A._s){setSound(true);A._s=false}applyData();try{if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
/* Client Supabase unique : créé une seule fois, exposé sous window.SB. */
var SB=null;
try{if(window.supabase&&SBU.url&&SBU.key)SB=supabase.createClient(SBU.url,SBU.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){SB=null}
window.SB=SB;
window.EA_ADMIN_SETTINGS=function(p){D.set=Object.assign({},D.set,p);save();};
window.EA_TAX_CACHE={categories:[],tags:[],technologies:[]};
function loadTaxCache(){if(!SB)return;Promise.all([SB.from('portfolio_categories').select('slug,name,parent_id,sort_order').order('sort_order',{ascending:true}),SB.from('portfolio_tags').select('slug,name').order('name',{ascending:true}),SB.from('portfolio_technologies').select('slug,name').order('name',{ascending:true})]).then(function(r){window.EA_TAX_CACHE={categories:(r[0]&&r[0].data)||[],tags:(r[1]&&r[1].data)||[],technologies:(r[2]&&r[2].data)||[]}})}
loadTaxCache();window.addEventListener('unhandledrejection',function(e){try{console.warn('admin async',e.reason&&e.reason.message||e.reason)}catch(x){}});
if(!window.claude)document.documentElement.classList.add('no-ai');
var pushT=null;
/* Le document public ne reçoit que les projets publiés et est assaini
   (sans msgs, act ni profile.tel). Le document complet, brouillons compris,
   part dans la table privée portfolio_drafts (RLS propriétaire). */
function syncFail(where,error){
  try{console.warn('sync '+where,error&&error.message||error)}catch(e){}
  try{if(A.classList.contains('open'))toast('Synchronisation impossible — réessaie')}catch(e){}
}
function remotePush(immediate){if(!SB||!window.SB_ADMIN)return;clearTimeout(pushT);var run=function(){
  try{
    var now=new Date().toISOString();
    var pub=(window.EA_DOC&&window.EA_DOC.toPublicDocument)?window.EA_DOC.toPublicDocument(D):D;
    var req=SB.from('portfolio').upsert({id:1,data:pub,updated_at:now});
    if(req&&typeof req.then==='function'){
      req.then(function(r){
        if(r&&r.error){syncFail('portfolio',r.error);return}
        var dreq=SB.from('portfolio_drafts').upsert({id:1,data:D,updated_at:now});
        if(dreq&&typeof dreq.then==='function'){
          dreq.then(function(r2){
            if(r2&&r2.error)try{console.warn('sync drafts',r2.error.message)}catch(e){}
          }).catch(function(e){try{console.warn('sync drafts',e&&e.message||e)}catch(x){}});
        }
      }).catch(function(e){syncFail('portfolio',e)});
    }
  }catch(e){try{syncFail('portfolio',e)}catch(x){}}
};if(immediate){run();return}pushT=setTimeout(run,700)}
window.eaPush=remotePush;
/* Récupère les données distantes (table portfolio ou portfolio_drafts) pour synchroniser le back-office */
function draftPull(){
  if(!SB)return;
  // 1. Récupérer d'abord les brouillons / document admin complet s'il existe
  SB.from('portfolio_drafts').select('data').eq('id',1).maybeSingle().then(function(r){
    if(!r.error&&r.data&&r.data.data&&Array.isArray(r.data.data.projects)&&r.data.data.projects.length){
      syncRemoteDoc(r.data.data);
      return;
    }
    // 2. Sinon, synchroniser avec la table maître portfolio (contenant tous les projets publiés en BD)
    SB.from('portfolio').select('data').eq('id',1).maybeSingle().then(function(r2){
      if(!r2.error&&r2.data&&r2.data.data&&Array.isArray(r2.data.data.projects)&&r2.data.data.projects.length){
        syncRemoteDoc(r2.data.data);
      }
    }).catch(function(){});
  }).catch(function(){});
}
function syncRemoteDoc(remote){
  if(!remote||!Array.isArray(remote.projects))return;
  var changed=false;
  // Si la BD a des projets que le localStorage n'a pas (ou inversement), on fusionne par ID / nom
  var map={};
  D.projects.forEach(function(p){if(p&&p.id)map['id_'+p.id]=p;if(p&&p.n)map['n_'+p.n.toLowerCase()]=p;});
  remote.projects.forEach(function(rp){
    if(!rp)return;
    var existing=(rp.id&&map['id_'+rp.id])||(rp.n&&map['n_'+rp.n.toLowerCase()]);
    if(!existing){
      D.projects.push(rp);
      changed=true;
    }else if((remote.upd||0)>(D.upd||0)){
      Object.assign(existing,rp);
      changed=true;
    }
  });
  if(changed||(remote.upd||0)>(D.upd||0)){
    D.upd=Math.max(D.upd||0,remote.upd||Date.now());
    try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}
    render();
  }
}

/* eaLoad et le client Supabase vivent dans remote.js */
function msgPull(){if(!SB)return;SB.from('messages').select('*').order('created_at',{ascending:false}).then(function(r){if(r.error)return;D.msgs=(r.data||[]).map(function(m){return{id:m.id,from:m.name||'Anonyme',email:m.email||'',txt:m.body||'',subject:m.subject||'',t:m.created_at?new Date(m.created_at).getTime():Date.now(),r:m.read?1:0}});try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}if(A.classList.contains('open'))render()}).catch(function(){})}
window.eaMsgPull=msgPull;
var lg=document.createElement('div');lg.id='lg';lg.setAttribute('data-notr','1');document.body.appendChild(lg);
var GH='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';
function login(mode,who){var M2={net:'Impossible de joindre Supabase. Réessaie dans un instant.',denied:'Connexion refusée : ce compte GitHub n’est pas autorisé.',cfg:'La connexion administrateur n’est pas encore configurée.'},cfg=!!SB,msg=M2[mode]||'Accès réservé au propriétaire du site. Connecte-toi avec ton compte GitHub autorisé.';if(mode==='denied')msg+=' [version '+ADMIN_V+']';if(who&&mode==='denied')msg+=' (compte détecté : '+esc(who)+')';var dg=window.__ADMIN_DIAG;if(mode==='denied'&&dg)msg+=' [uid : '+(dg.uid||'aucun')+' · rôle : '+(dg.role||'?')+' · owner : '+dg.owner+' · admins : '+dg.adminRows+']';
lg.innerHTML='<div class="lb" role="dialog" aria-modal="true"><h3>Espace administrateur <small style="color:#888">v'+ADMIN_V+'</small></h3><p>'+msg+'</p><button class="gh" id="lgb">'+GH+'<span>Se connecter avec GitHub</span></button><p class="lgn" id="lgn"'+(cfg?' hidden':'')+'>⚙ La connexion administrateur n’est pas encore configurée.</p><div id="lgo"></div><button class="x" id="lgx">Fermer</button></div>';
lg.classList.add('open');
document.getElementById('lgb').onclick=function(){if(!cfg){var n=document.getElementById('lgn');n.hidden=false;n.classList.remove('fl');void n.offsetWidth;n.classList.add('fl');return}SB.auth.signInWithOAuth({provider:'github',options:{redirectTo:location.origin+location.pathname+'#admin'}}).then(function(r){if(r&&r.error)login('net')}).catch(function(){login('net')})};
document.getElementById('lgx').onclick=function(){lg.classList.remove('open')};
}
/* Vérification serveur de l'ownership : la ligne de la session existe-t-elle
   dans public.admins ? Aucun champ du JWT modifiable (user_metadata) n'est lu. */
function checkAdmin(sess,cb){
  if(!SB||!sess||!sess.user){cb(false);return}
  var attempt=0;
  function fromSession(){return !!(sess.user&&sess.user.id)}
  function run(){
    attempt+=1;
    SB.rpc('is_owner').then(function(r){
      if(r&&!r.error&&r.data===true){cb(true);return}
      if(attempt<4){setTimeout(run,300*attempt);return}
      if(!fromSession()){cb(false);return}
      SB.rpc('log_admin_attempt').then(function(d){window.__ADMIN_DIAG=d&&d.data}).catch(function(){});
      SB.from('admins').select('uid').eq('uid',sess.user.id).maybeSingle()
        .then(function(t){cb(!t.error&&!!t.data)})
        .catch(function(){cb(false)});
    }).catch(function(){
      if(attempt<3){setTimeout(run,350*attempt);return}
      cb(false);
    });
  }
  run();
}
function enter(){
  if(!SB||(window.SB_ADMIN&&A.classList.contains('open')))return;
  lg.classList.remove('open');
  window.SB_ADMIN=true;
  openAdminRaw();
  msgPull();
  draftPull();
  SB.from('portfolio').select('id').eq('id',1).maybeSingle().then(function(r){if(!r.error&&!r.data)remotePush()}).catch(function(){});
}
window.SB_ADMIN=window.SB_ADMIN||false;
window.__requestAdmin=function(){
  if(!SB)return login('cfg');
  var tries=0;
  function ask(){
    tries+=1;
    SB.auth.getSession().then(function(r){
      var s=r&&r.data&&r.data.session;
      if(!s){
        if(tries<6){setTimeout(ask,300*tries);return}
        login();return
      }
      checkAdmin(s,function(ok){
        if(ok)enter();
        else{
          window.SB_ADMIN=false;
          var who=(s.user.user_metadata&&(s.user.user_metadata.user_name||s.user.user_metadata.preferred_username))||s.user.email||'';
          login('denied',who);
        }
      })
    }).catch(function(){
      if(tries<6){setTimeout(ask,300*tries);return}
      login('net');
    })
  }
  ask();
};
if(SB)SB.auth.onAuthStateChange(function(ev,s){
  if(ev!=='SIGNED_IN'&&ev!=='INITIAL_SESSION')return;
  var sess=s||null;
  /* setTimeout : on ne rappelle pas l'API auth depuis le callback lui-même. */
  setTimeout(function(){
    if(!sess){window.SB_ADMIN=false;return}
    setTimeout(function(){checkAdmin(sess,function(ok){
      if(ok){enter();return}
      if(!window.SB_ADMIN&&!A.classList.contains('open'))window.SB_ADMIN=false;
    })},250)
  },0)
});
})();
