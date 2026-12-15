/* ===== Démarrage ===== */
applyST();sync();if(!L('session'))setStep('login');else{S.me=L('session').uid;bootApp()}
onAuthStateChanged(auth,u=>{authDone();if(u){if(PEND)return;if(!S.me||!booted||!S.pubs[u.uid]||!S.pubs[u.uid]._t)enter(u);else{S.me=u.uid;startSync();cmStart();loadPub(u.uid)}}else if(!PEND&&navigator.onLine&&L('session')){showAuth()}});
addEventListener('online',()=>{Object.entries(S.msgs).forEach(([c,o])=>Object.values(o).forEach(m=>m.pending&&S.chats[c]&&flush(c,m.id)))});
