/* ===== Entrée dans l'app ===== */
function showAuth(){document.documentElement.classList.remove('s');remembered=L('last','');setStep('login')}
async function enter(u){S.me=u.uid;W('session',{uid:u.uid});document.documentElement.classList.add('s');applyST();bootApp();
 try{const[p,q,pn]=await Promise.all([get(ref(db,`users/${u.uid}/pub`)),get(ref(db,`users/${u.uid}/priv/tfa`)),get(ref(db,`users/${u.uid}/priv/pins`))]);if(p.exists()){S.pubs[u.uid]={...p.val(),_t:Date.now()};S.tfa=!!q.val();if(pn.exists()){S.pins=pn.val();W('pins',S.pins)}persist()}}catch{}
 startSync();cmStart();drawSoon()}
function wipe(){Object.keys(localStorage).filter(k=>k.startsWith('tx:')&&!['tx:last','tx:set','tx:wpimg'].includes(k)).forEach(k=>localStorage.removeItem(k))}
async function logout(){try{await signOut(auth)}catch{}wipe();location.reload()}
let booted=false;
function bootApp(){if(booted)return;booted=true;S.me=S.me||L('session',{}).uid;purge();setInterval(purge,36e5);
 Object.entries(S.msgs).forEach(([c,o])=>Object.values(o).forEach(m=>{if(m.pending&&navigator.onLine&&S.chats[c])flush(c,m.id)}));drawSoon();const hs=location.hash.slice(1);if(hs&&S.chats[hs])openChat(hs)}
function purge(){const n=Date.now();Object.values(S.msgs).forEach(o=>Object.values(o).forEach(m=>{if(m.exp<n&&MED.some(k=>m[k])){MED.forEach(k=>delete m[k]);m.gone=1}}));persist()}

