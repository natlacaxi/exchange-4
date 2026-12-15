/* ===== Synchronisation ===== */
function startSync(){onValue(ref(db,`userChats/${S.me}`),s=>{s.forEach(c=>{const v=c.val()||{};S.chats[c.key]={...S.chats[c.key],with:v.with,g:v.g?1:0,ok:1};watch(c.key)});persist();drawSoon()},()=>{})}
async function loadPub(uid){const p=S.pubs[uid];if(p&&Date.now()-(p._t||0)<36e5)return;try{const s=await get(ref(db,`users/${uid}/pub`));if(s.exists()){S.pubs[uid]={...s.val(),_t:Date.now()};persist();drawSoon()}}catch{}}
function watch(cid){if(S.watch[cid])return;S.watch[cid]=1;const o=S.chats[cid].with;S.chats[cid].g?gwatch(cid):loadPub(o);const q=query(ref(db,'messages/'+cid),limitToLast(150));
 onChildAdded(q,s=>upd(cid,s.key,s.val(),true),()=>{S.watch[cid]=0});onChildChanged(q,s=>upd(cid,s.key,s.val(),false),()=>{});
 onValue(ref(db,`chats/${cid}/read`),s=>{S.read[cid]=s.val()||{};drawSoon()},()=>{})}
function upd(cid,id,m,added){const M=S.msgs[cid]||(S.msgs[cid]={}),had=M[id];
 if(m.img&&m.exp<Date.now()){remove(ref(db,`messages/${cid}/${id}/img`)).catch(()=>{});delete m.img;m.gone=1}
 else if(!m.img&&m.exp&&!m.del)m.gone=1;
 M[id]={...m,id,pending:had&&had.pending};if(!M[id].pending)delete M[id].pending;
 if(added&&!had&&m.from!==S.me&&m.ts>T0)incoming(cid,m);
 persist();drawSoon()}
async function ensure(cid,o){const up={[`chats/${cid}/members/${S.me}`]:true,[`chats/${cid}/members/${o}`]:true,[`userChats/${S.me}/${cid}`]:{with:o},[`userChats/${o}/${cid}`]:{with:S.me}};await update(ref(db),up);S.chats[cid].ok=1;watch(cid)}
async function flush(cid,id){const m=S.msgs[cid]?.[id];if(!m)return;try{if(!S.chats[cid].ok)await ensure(cid,S.chats[cid].with);const{pending,id:_i,gone,...d}=m;await set(ref(db,`messages/${cid}/${id}`),d);if(S.msgs[cid][id]){delete S.msgs[cid][id].pending;persist();drawSoon()}}catch(e){console.warn(e);toast('Message non envoyé.')}}
async function send(o){const cid=S.cur;if(!cid)return;const id=push(ref(db,'messages/'+cid)).key,m={from:S.me,ts:Date.now()};
 if(o.text)m.text=o.text;if(o.img){m.img=o.img;m.exp=m.ts+3*864e5}if(S.rep){m.rep={id:S.rep.id,t:S.rep.t,f:S.rep.f};S.rep=null;$('#repbar').hidden=true}
 (S.msgs[cid]||(S.msgs[cid]={}))[id]={...m,id,pending:1};S.fresh=1;drawSoon();persist();flush(cid,id)}
function markRead(){const c=S.cur;if(!c||document.hidden)return;S.lr[c]=Date.now();W('lr',S.lr);if(ST.rcpt&&S.chats[c]?.ok)set(ref(db,`chats/${c}/read/${S.me}`),S.lr[c]).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{markRead();drawSoon()});

