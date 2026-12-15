/* ===== Personnes : annuaire, recherche, abonnements, profils ===== */
const PP={mode:'dir',n:25,fol:L('fol',{}),list:[],seq:0};
async function findUsers(raw,n){const v=(raw||'').trim();
 try{if(v.includes('@')&&v[0]!=='@'){const u=(await get(ref(db,`index/email/${ek(v)}`))).val();return u?[u]:[]}
  if(/^\+?[\d\s.-]{7,}$/.test(v)){const u=(await get(ref(db,`index/phone/${pn(v)}`))).val();return u?[u]:[]}
  const p=pk(v.replace(/^@/,'')),s=await get(query(ref(db,'index/pseudo'),orderByKey(),startAt(p),endAt(p+'\uf8ff'),limitToFirst(n||PP.n)));const a=[];s.forEach(c=>{a.push(c.val())});return a}
 catch(e){console.warn(e);return []}}
function pStart(){onValue(ref(db,`follows/${S.me}`),s=>{PP.fol=s.val()||{};W('fol',PP.fol);if(PP.mode==='fol')pRun();else pDraw()},()=>{});pRun()}
async function pRun(){const my=++PP.seq,q=$('#pq').value.trim();let ids;
 if(PP.mode==='fol'){const ql=q.toLowerCase();ids=Object.keys(PP.fol);await Promise.all(ids.map(loadPub));ids=ids.filter(u=>!ql||name(u).toLowerCase().includes(ql))}
 else{ids=await findUsers(q);ids=ids.filter(u=>u!==S.me);await Promise.all(ids.map(loadPub))}
 if(my!==PP.seq)return;PP.list=ids;PP.done=true;pDraw()}
function pDraw(){const b=$('#prows');if(!b||document.body.dataset.tab!=='ppl')return;const y=b.scrollTop;b.textContent='';
 PP.list.forEach(u=>{const p=S.pubs[u]||{},r=h('div','crow');r.onclick=()=>showProfile(u);r.append(avatar(u,48));
  const bd=h('div','cb'),hd=h('div','cl'),f=h('button','fbtn'+(PP.fol[u]?' on':''),PP.fol[u]?'Suivi':'Suivre');f.onclick=e=>{e.stopPropagation();follow(u)};
  hd.append(h('div','cn',name(u)),f);bd.append(hd,h('div','cp',[`${p.first||''} ${p.last||''}`.trim(),p.bio].filter(Boolean).join(' · ')));r.append(bd);b.append(r)});
 if(PP.done&&!PP.list.length)b.append(h('div','empty',PP.mode==='fol'?'Tu ne suis personne pour l’instant. Cherche des gens dans l’annuaire.':'Aucune personne trouvée.'));
 if(PP.mode==='dir'&&PP.list.length>=PP.n&&!$('#pq').value.trim()){const m=h('button','linkbtn','Voir plus');m.onclick=()=>{PP.n+=25;pRun()};b.append(m)}
 b.scrollTop=y}
async function follow(u){const on=!PP.fol[u];if(on)PP.fol[u]=1;else delete PP.fol[u];pDraw();
 try{await update(ref(db),{[`follows/${S.me}/${u}`]:on?true:null,[`followers/${u}/${S.me}`]:on?true:null})}catch{toast('Action impossible.')}}
async function openDM(u){const c=[S.me,u].sort().join('_');S.chats[c]=S.chats[c]||{with:u};await loadPub(u);if(S.chats[c].ok)watch(c);setTab('msg');openChat(c)}
async function showProfile(u){if(u===S.me){openSettings();return}await loadPub(u);const p=S.pubs[u]||{},w=h('div','pf'),st=h('div','pst','…');
 w.append(avatar(u,92),h('div','pfn',`${p.first||''} ${p.last||''}`.trim()),h('div','pbio',p.bio||'Pas encore de bio.'),st);
 Promise.all([get(ref(db,`followers/${u}`)),get(ref(db,`follows/${u}`))]).then(([a,b])=>{st.textContent=`${a.size} abonné${a.size>1?'s':''} · ${b.size} abonnement${b.size>1?'s':''}`}).catch(()=>{st.textContent=''});
 modal('@'+(p.pseudo||'utilisateur'),[w],[['Envoyer un message',m=>{m.remove();openDM(u)},1],[PP.fol[u]?'Ne plus suivre':'Suivre',async m=>{await follow(u);m.remove();showProfile(u)}]])}
let pq0;$('#pq').oninput=()=>{clearTimeout(pq0);pq0=setTimeout(pRun,280)};
document.querySelectorAll('.pseg button').forEach(b=>b.onclick=()=>{PP.mode=b.dataset.p;document.querySelectorAll('.pseg button').forEach(x=>x.setAttribute('aria-selected',x===b));PP.n=25;pRun()});
