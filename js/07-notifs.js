/* ===== Notifications ===== */
function ding(){if(!ST.ding)return;try{const a=new(window.AudioContext||window.webkitAudioContext)();[[880,0],[1318.5,.1]].forEach(([f,t])=>{const o=a.createOscillator(),g=a.createGain(),x=a.currentTime+t;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(.35,x+.01);g.gain.exponentialRampToValueAtTime(.001,x+.9);o.connect(g).connect(a.destination);o.start(x);o.stop(x+1)})}catch{}}
async function incoming(cid,m){const open=S.cur===cid&&!document.hidden;if(open){markRead();return}ding();const n=ctitle(cid);
 if(!document.hidden){toast(n+' : '+(ST.prev?(m.text||prevT(m)):tr('Nouveau message')));return}
 if(ST.notif&&window.Notification&&Notification.permission==='granted'){try{const r=await navigator.serviceWorker.ready;r.showNotification(n,{body:ST.prev?(m.text||prevT(m)):tr('Nouveau message'),icon:'icons/icon-192.png',badge:'icons/badge-96.png',tag:cid,data:{cid},silent:true})}catch{}}}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.cid&&S.chats[e.data.cid])openChat(e.data.cid)});

