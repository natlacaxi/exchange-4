/* ===== Connexion / création ===== */
let step='login',busy=false;const C={};
const err=t=>{$('#err').textContent=t||''},shakeIt=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
function mk(box){const cs=[];for(let i=0;i<6;i++){const e=h('input','cell');e.inputMode='numeric';e.maxLength=1;e.autocomplete='off';e.placeholder=' ';e.setAttribute('aria-label',(i+1)+'/6');box.append(e);cs.push(e)}
 cs.forEach((c,i)=>{c.oninput=()=>{c.value=c.value.replace(/\D/g,'').slice(-1);if(c.value&&i<5)cs[i+1].focus();err();refresh()};
  c.onkeydown=e=>{if(e.key==='Backspace'&&!c.value&&i>0){cs[i-1].value='';cs[i-1].focus();refresh()}else if(e.key==='ArrowLeft'&&i>0)cs[i-1].focus();else if(e.key==='ArrowRight'&&i<5)cs[i+1].focus();else if(e.key==='Enter')go()};
  c.onpaste=e=>{const d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);if(!d)return;e.preventDefault();[...d].forEach((x,k)=>cs[k].value=x);cs[Math.min(d.length,5)].focus();refresh()}});return cs}
C[0]=mk($('#c0'));C[1]=mk($('#c1'));C[2]=mk($('#c2'));
const val=cs=>cs.map(c=>c.value).join(''),clr=cs=>cs.forEach(c=>c.value=''),mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
let remembered=L('last','');
function ready(){if(busy)return false;const v=x=>$(x).value.trim();
 if(step==='login')return(remembered||mailOk(v('#em')))&&val(C[0]).length===6;if(step==='tfa')return val(C[0]).length===6;
 if(step===1)return v('#fn')&&v('#ln');if(step===2)return mailOk(v('#em2'))&&pn(v('#ph')).replace('+','').length>=8;
 return val(C[1]).length===6&&(!$('#tf').checked||val(C[2]).length===6)&&$('#ok1').checked&&$('#ok2').checked}
function refresh(){$('#authBtn').disabled=!ready()}
const TXT={login:['Entre ton code à 6 chiffres pour retrouver tes messages.','Se connecter','Sur cet appareil, la connexion est mémorisée.'],tfa:['Double authentification : entre ton second code à 6 chiffres.','Valider',''],1:['Étape 1 sur 3 — Qui es-tu ?','Continuer',''],2:['Étape 2 sur 3 — Comment te joindre ?','Continuer','Ton e-mail et ton téléphone restent privés.'],3:['Étape 3 sur 3 — Choisis un code à 6 chiffres. Ce sera ta seule clé d’accès, note-le bien.','Créer mon compte','Si quelqu’un connaît ton code, il peut lire tes messages.']};
let prevStep=null;const ORD=['login','tfa',1,2,3];
function setStep(s){const back=prevStep!==null&&ORD.indexOf(s)<ORD.indexOf(prevStep);prevStep=s;step=s;const lg=s==='login'||s==='tfa',n=lg?0:s;['s0','s1','s2','s3'].forEach((id,i)=>$('#'+id).hidden=i!==n);
 $('#tLogin').setAttribute('aria-selected',lg);$('#tCreate').setAttribute('aria-selected',!lg);
 $('#lead').textContent=TXT[s][0];document.querySelectorAll('#lead,#s0,#s1,#s2,#s3').forEach(e=>{e.classList.remove('stp','back');void e.offsetWidth;if(!e.hidden)e.classList.add('stp');if(back)e.classList.add('back')});$('#authBtn').textContent=TXT[s][1];$('#fine').textContent=TXT[s][2];
 $('#em').hidden=s!=='login'||!!remembered;$('#other').hidden=!(s==='login'&&remembered);$('#bk').hidden=!(s===2||s===3||s==='tfa');
 C[0].forEach(c=>c.type='password');C[1].forEach(c=>c.type='text');C[2].forEach(c=>c.type='text');
 if(s!=='tfa'||true){clr(C[0])}err();refresh();
 const f=s==='login'?(remembered?C[0][0]:$('#em')):s==='tfa'?C[0][0]:s===1?$('#fn'):s===2?$('#em2'):C[1][0];f&&f.focus()}
$('#tLogin').onclick=()=>setStep('login');$('#tCreate').onclick=()=>setStep(1);
$('#other').onclick=()=>{remembered='';setStep('login')};
$('#bk').onclick=async()=>{if(step==='tfa'){PEND=false;await signOut(auth);setStep('login')}else setStep(step-1)};
$('#gen').onclick=()=>{const n=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0');[...n].forEach((x,k)=>C[1][k].value=x);refresh()};
$('#tf').onchange=()=>{$('#c2').hidden=!$('#tf').checked;refresh()};$('#ok1').onchange=$('#ok2').onchange=refresh;
$('#langBtn').textContent=LANG==='fr'?'FR · EN':'EN · FR';$('#langBtn').onclick=()=>setLang(LANG==='fr'?'en':'fr');
['#em','#fn','#ln','#em2','#ph'].forEach(s=>{$(s).oninput=()=>{err();refresh()};$(s).onkeydown=e=>{if(e.key==='Enter'&&ready())go()}});
const wait1=async()=>{const b=$('#authBtn');b.innerHTML='<span class="spin"></span>';b.disabled=true;await new Promise(r=>setTimeout(r,1000))};
const AE={'auth/invalid-credential':'E-mail ou code incorrect.','auth/wrong-password':'Code incorrect.','auth/user-not-found':'Aucun compte avec cet e-mail.','auth/too-many-requests':'Trop d’essais. Réessaie dans quelques minutes.','auth/email-already-in-use':'Un compte existe déjà avec cet e-mail.','auth/network-request-failed':'Pas de connexion internet.','auth/invalid-email':'E-mail invalide.','auth/operation-not-allowed':'Connexion par e-mail désactivée dans Firebase (Authentication › Méthode de connexion › E-mail/Mot de passe).','auth/weak-password':'Code trop faible : choisis-en un autre.','auth/password-does-not-meet-requirements':'Le code ne respecte pas la politique de mot de passe du projet Firebase.','auth/missing-password':'Code manquant.','auth/network-request-failed':'Pas de connexion internet.','auth/unauthorized-domain':'Domaine non autorisé dans Firebase (Authentication › Paramètres › Domaines autorisés).','auth/admin-restricted-operation':'La création de comptes est restreinte dans Firebase.','auth/quota-exceeded':'Quota Firebase dépassé, réessaie plus tard.'};
const errMsg=e=>{const c=String(e.code||''),m=String(e.message||'');if(e.code==='tf')return'Second code incorrect.';if(e.code==='x')return e.message;if(AE[c])return AE[c];if(/permission.denied/i.test(c+m))return'Accès refusé par les règles de la base : republie database.rules.json dans Firebase.';return tr('Connexion impossible.')+(c?' ('+c.replace('auth/','')+')':'')};
async function go(){if(!ready())return;err();if(!navigator.onLine){err('Pas de connexion internet.');return}busy=true;const b=$('#authBtn');
 try{
  if(step==='login'){const email=remembered||$('#em').value.trim().toLowerCase();PEND=true;
   const u=(await signInWithEmailAndPassword(auth,email,val(C[0]))).user;remembered=email;W('last',email);
   const t=(await get(ref(db,`users/${u.uid}/priv/tfa`))).val();if(t){TF={uid:u.uid,t};busy=false;setStep('tfa');return}
   PEND=false;busy=false;enter(u)}
  else if(step==='tfa'){if(await sha(TF.uid+val(C[0]))===TF.t){PEND=false;busy=false;enter(auth.currentUser)}else{TF.n=(TF.n||0)+1;if(TF.n>=5){PEND=false;await signOut(auth);busy=false;setStep('login');err('Trop d’essais.');return}throw{code:'tf'}}}
  else if(step===1){await wait1();busy=false;setStep(2)}
  else if(step===2){await wait1();busy=false;setStep(3)}
  else{await create()}
 }catch(e){busy=false;PEND=false;console.warn(e);err(errMsg(e));shakeIt(step==='login'||step==='tfa'?$('#c0'):$('#c1'));b.textContent=TXT[step][1];refresh()}
 finally{if(!busy)refresh()}}
$('#authBtn').onclick=go;
async function create(){const fn=$('#fn').value.trim(),ln=$('#ln').value.trim(),email=$('#em2').value.trim().toLowerCase(),phone=pn($('#ph').value),code=val(C[1]);
 PEND=true;let u,fresh=true;
 try{u=(await createUserWithEmailAndPassword(auth,email,code)).user}
 catch(e){if(e.code!=='auth/email-already-in-use')throw e;
  /* compte déjà créé par un essai précédent resté sans profil : on le répare s'il s'ouvre avec ce code */
  try{u=(await signInWithEmailAndPassword(auth,email,code)).user}catch{throw e}
  if((await get(ref(db,`users/${u.uid}/pub`))).exists()){await signOut(auth);throw e}fresh=false}
 try{if((await get(ref(db,`index/phone/${phone}`))).exists())throw{code:'x',message:tr('Ce numéro est déjà utilisé.')};
  let pseudo=fn.slice(0,20),k=pk(pseudo);for(let i=0;i<5&&(await get(ref(db,`index/pseudo/${k}`))).exists();i++){pseudo=fn.slice(0,16)+Math.floor(100+Math.random()*900);k=pk(pseudo)}
  const priv={email,phone,at:Date.now(),terms:{v:'2026-12',t:Date.now(),age15:true}};if($('#tf').checked)priv.tfa=await sha(u.uid+val(C[2]));
  await update(ref(db),{[`users/${u.uid}/pub`]:{pseudo,first:fn,last:ln},[`users/${u.uid}/priv`]:priv,[`index/email/${ek(email)}`]:u.uid,[`index/phone/${phone}`]:u.uid,[`index/pseudo/${k}`]:u.uid})}
 catch(e){if(fresh)await deleteUser(u).catch(()=>{});else await signOut(auth).catch(()=>{});throw e}
 remembered=email;W('last',email);PEND=false;busy=false;try{await enter(u)}catch(e){console.warn('enter',e)}}
