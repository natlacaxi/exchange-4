/* ===== Groupes de discussion ===== */
const ctitle=c=>{const x=S.chats[c];return x&&x.g?(x.name||'Groupe'):name(x&&x.with)};
const gsub=c=>{const n=Object.keys(S.chats[c].members||{}).length;return n?`${n} membre${n>1?'s':''}`:'Groupe'};
const gpre=(c,l)=>S.chats[c]&&S.chats[c].g&&!l.del?(l.from===S.me?'Toi : ':name(l.from)+' : '):'';
function cav(c,s){const x=S.chats[c];if(!x||!x.g)return avatar(x&&x.with,s);const a=h('div','av');if(s)a.style.setProperty('--s',s+'px');a.textContent=(x.name||'G')[0].toUpperCase();
 const hue=[...c].reduce((n,ch)=>n+ch.charCodeAt(0),0)%360;a.style.background=`linear-gradient(hsl(${hue} 55% 58%),hsl(${(hue+40)%360} 50% 40%))`;return a}
function gwatch(cid){const c=S.chats[cid];
 onValue(ref(db,`chats/${cid}/meta`),s=>{const m=s.val();if(m){c.name=m.name;c.owner=m.owner;persist();drawSoon()}},()=>{});
 onValue(ref(db,`chats/${cid}/members`),s=>{c.members=s.val()||{};Object.keys(c.members).forEach(loadPub);persist();drawSoon()},()=>{})}
/* sélecteur de personnes réutilisable (recherche par pseudo / e-mail / numéro) */
function picker(ex,onPick){const box=h('div'),q=h('input','fld'),res=h('div','mres');q.placeholder='Chercher une personne…';q.autocomplete='off';let tm;
 q.oninput=()=>{clearTimeout(tm);tm=setTimeout(async()=>{const us=(await findUsers(q.value,8)).filter(u=>u!==S.me&&!ex.has(u));await Promise.all(us.map(loadPub));res.textContent='';
  us.slice(0,8).forEach(u=>{const r=h('button','mrow');r.append(avatar(u,34),h('span','',name(u)));r.onclick=()=>{ex.add(u);q.value='';res.textContent='';onPick(u)};res.append(r)})},250)};
 box.append(q,res);return box}
function groupModal(){const sel=new Set(),n=h('input','fld'),chips=h('div','mchips'),e=h('div','msg-err');n.placeholder='Nom du groupe';n.maxLength=40;
 const draw=()=>{chips.textContent='';[...sel].forEach(u=>{const b=h('button','chip',name(u)+' ✕');b.onclick=()=>{sel.delete(u);draw()};chips.append(b)})};
 modal('Nouveau groupe',[n,chips,picker(sel,draw),e],[['Créer le groupe',async m=>{const nm=n.value.trim();
  if(nm.length<2){e.textContent='Donne un nom au groupe.';return}if(!sel.size){e.textContent='Ajoute au moins une personne.';return}
  const cid='grp_'+push(ref(db,'chats')).key,all=[S.me,...sel],mem=Object.fromEntries(all.map(u=>[u,true]));
  try{await update(ref(db),{[`chats/${cid}/members`]:mem,[`chats/${cid}/meta`]:{name:nm,owner:S.me,ts:Date.now()}});
   await update(ref(db),Object.fromEntries(all.map(u=>[`userChats/${u}/${cid}`,{g:1}])));
   S.chats[cid]={g:1,name:nm,members:mem,owner:S.me,ok:1};watch(cid);m.remove();setTab('msg');openChat(cid);
   send({text:`👋 ${name(S.me)} a créé le groupe « ${nm} »`})}catch(x){console.warn(x);e.textContent='Création impossible.'}},1]])}
$('#new').onclick=()=>modal('Nouvelle discussion',[],[['Message privé',m=>{m.remove();setTab('ppl');$('#pq').focus()},1],['Nouveau groupe',m=>{m.remove();groupModal()}]]);
$('#who').onclick=()=>{const c=S.cur,x=S.chats[c];if(!x)return;if(!x.g){showProfile(x.with);return}
 const w=h('div','pf'),ls=h('div','mlist');w.append(cav(c,84),h('div','pfn',gsub(c)));
 const draw=()=>{ls.textContent='';Object.keys(x.members||{}).forEach(u=>{const r=h('button','mrow');r.append(avatar(u,36),h('span','',name(u)+(u===x.owner?' · admin':'')+(u===S.me?' (toi)':'')));r.onclick=()=>{if(u!==S.me)showProfile(u)};ls.append(r)})};draw();
 const add=picker(new Set(Object.keys(x.members||{})),async u=>{try{await update(ref(db),{[`chats/${c}/members/${u}`]:true});await update(ref(db),{[`userChats/${u}/${c}`]:{g:1}});x.members={...x.members,[u]:true};draw();toast(name(u)+' ajouté')}catch{toast('Ajout impossible.')}});
 modal(x.name||'Groupe',[w,ls,h('p','','Ajouter quelqu’un'),add],[['Quitter le groupe',async m=>{if(!confirm('Quitter ce groupe ?'))return;
  try{await update(ref(db),{[`chats/${c}/members/${S.me}`]:null,[`userChats/${S.me}/${c}`]:null});delete S.chats[c];delete S.msgs[c];persist();m.remove();$('#back').click()}catch{toast('Impossible de quitter.')}}]])};
