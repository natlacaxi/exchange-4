/* ===== Consentement (cookies & stockage) : refuser est aussi simple qu'accepter ===== */
const CONSENT_V=1;let CS=L('consent',null);
const hasCS=()=>CS&&CS.v===CONSENT_V;
function applyConsent(){if(hasCS()&&CS.a&&window.startAnalytics)startAnalytics()}
function saveConsent(a){CS={v:CONSENT_V,a:!!a,t:Date.now()};W('consent',CS);document.querySelector('.cbn')?.remove();applyConsent();toast(a?'Préférences enregistrées : mesure d’audience activée.':'Préférences enregistrées : mesure d’audience désactivée.')}
function cookiePrefs(){const m=h('div','mod'),c=h('div','mc');c.append(h('h2','',tr('Cookies et stockage')));
 const mkrow=(t,d,on,lock)=>{const r=h('div','crw'),l=h('div');l.append(h('b','',t),h('small','',d));const i=h('input','sw');i.type='checkbox';i.checked=on;i.disabled=!!lock;r.append(l,i);return[r,i]};
 const[r1]=mkrow('Indispensables','Connexion, session, langue, thème, mémoire locale des conversations, mode hors ligne. Ils ne peuvent pas être désactivés.',true,true);
 const[r2,i2]=mkrow('Mesure d’audience','Firebase Analytics (Google) : pages vues et usage anonymisé de l’application, pour l’améliorer. Désactivée par défaut.',!!(CS&&CS.a));
 c.append(r1,r2);const s=h('button','btn-main','Enregistrer mes choix');s.onclick=()=>{saveConsent(i2.checked);m.remove()};const d=h('button','linkbtn','Lire la politique de cookies');d.onclick=()=>{m.remove();openLegal('cookies')};const x=h('button','linkbtn','Fermer');x.onclick=()=>m.remove();c.append(s,d,x);m.append(c);m.onclick=e=>{if(e.target===m)m.remove()};document.body.append(m)}
function cookieBanner(){if(hasCS()||document.querySelector('.cbn'))return;const b=h('div','cbn'),t=h('div','cbt');t.append(h('b','','Ta vie privée, ton choix'),h('p','','Talco Exchange utilise uniquement le stockage indispensable pour fonctionner. Avec ton accord, nous mesurons aussi l’audience de façon anonymisée. Tu peux changer d’avis à tout moment.'));
 const r=h('div','cbb'),no=h('button','gl','Tout refuser'),cu=h('button','gl','Personnaliser'),ye=h('button','gl yes','Tout accepter');no.onclick=()=>saveConsent(false);ye.onclick=()=>saveConsent(true);cu.onclick=cookiePrefs;r.append(no,cu,ye);b.append(t,r);document.body.append(b)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-cookies]');if(a){e.preventDefault();cookiePrefs()}});
applyConsent();setTimeout(cookieBanner,1900);
