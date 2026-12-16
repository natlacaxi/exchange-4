/* ===== Liste des conversations (Apple Messages) ===== */
const name=u=>S.pubs[u]?.pseudo||tr('Utilisateur');
function avatar(u,s){const p=S.pubs[u]||{},a=h('div','av');if(s)a.style.setProperty('--s',s+'px');if(p.av)a.style.backgroundImage=`url(${p.av})`;else{a.textContent=(p.pseudo||'?')[0].toUpperCase();const hue=[...(u||'x')].reduce((x,c)=>x+c.charCodeAt(0),0)%360;a.style.background=`linear-gradient(hsl(${hue} 50% 66%),hsl(${hue} 46% 46%))`}return a}
const msgsOf=c=>Object.values(S.msgs[c]||{}).filter(m=>!S.hid[m.id]).sort((a,b)=>a.ts-b.ts);
const unread=c=>msgsOf(c).filter(m=>m.from!==S.me&&!m.del&&m.ts>(S.lr[c]||0)).length;
const prevT=m=>m.del?tr('Message supprimé'):m.aud||(m.dur&&m.gone)?'🎤 '+tr('Message vocal'):m.vid?'🎬 '+tr('Vidéo'):m.img?'📷 '+tr('Photo'):m.fn?'📎 '+m.fn:m.gone&&!m.text?tr('Pièce jointe expirée'):m.text||'';
const hl=(t,q)=>{const f=document.createDocumentFragment();if(!q){f.append(t);return f}const lo=t.toLowerCase(),ql=q.toLowerCase();let i=0,j;while((j=lo.indexOf(ql,i))>=0){f.append(t.slice(i,j),h('mark','',t.slice(j,j+q.length)));i=j+q.length}f.append(t.slice(i));return f};
function lp(el,fn,ms){ms=ms||440;let t,x,y;const stop=()=>clearTimeout(t);el.addEventListener('pointerdown',e=>{if(e.button)return;x=e.clientX;y=e.clientY;el._lp=0;t=setTimeout(()=>{el._lp=1;navigator.vibrate?.(8);fn(e)},ms)});el.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>10)stop()});['pointerup','pointercancel','pointerleave'].forEach(k=>el.addEventListener(k,stop));el.addEventListener('contextmenu',e=>{e.preventDefault();stop();el._lp=1;fn(e)});el.addEventListener('dragstart',e=>e.preventDefault())}
let dq;const drawSoon=()=>{cancelAnimationFrame(dq);dq=requestAnimationFrame(()=>{renderList();if(S.cur)renderChat();window.rerenderExtra&&rerenderExtra()})};
const savePins=()=>{W('pins',S.pins);if(S.me)set(ref(db,`users/${S.me}/priv/pins`),Object.keys(S.pins).length?S.pins:null).catch(()=>{})};
const hideChat=(c,l)=>{S.hc[c]=l?l.ts:Date.now();delete S.pins[c];savePins()};
function rowMenu(el,c,l){const un=unread(c),del=S.flt==='del';pop(el,del?[[tr('Récupérer'),()=>{delete S.hc[c];persist();drawSoon()},0,'reply']]:[[S.pins[c]?tr('Détacher'):tr('Épingler'),()=>{if(S.pins[c])delete S.pins[c];else{if(Object.keys(S.pins).length>=9){toast('9 conversations épinglées au maximum.');return}S.pins[c]=1}savePins();drawSoon()},0,'pin'],un?[tr('Marquer comme lu'),()=>{S.lr[c]=Date.now();W('lr',S.lr);drawSoon()},0,'check']:null,'-',[tr('Supprimer'),async()=>{if(await ask(tr('Supprimer cette conversation de ta liste ?'),'Supprimer',1)){hideChat(c,l);persist();drawSoon()}},1,'trash']].filter(Boolean),{left:true})}
function rowEl(c,l,q){const r=h('div','crow'),u=unread(c);r.dataset.c=c;
 if(S.edit){const k=h('i','ck0'+(S.sel.has(c)?' on':''));k.innerHTML=ic('check');r.append(k)}
 else if(u&&S.flt!=='del')r.append(h('i','dot'));
 r.append(cav(c));const b=h('div','cb'),t=h('div','cl');t.append(h('div','cn',ctitle(c)));const ct=h('div','ct');ct.append(document.createTextNode(fmtL(l.ts)));ct.insertAdjacentHTML('beforeend',ic('chev'));t.append(ct);
 const p=h('div','cp');p.append(hl(gpre(c,l)+prevT(l),q||''));b.append(t,p);r.append(b);
 r.onclick=()=>{if(r._lp){r._lp=0;return}if(S.edit){S.sel.has(c)?S.sel.delete(c):S.sel.add(c);renderList();return}if(S.flt==='del'){rowMenu(r,c,l);return}openChat(c)};
 if(!S.edit)lp(r,()=>rowMenu(r,c,l));return r}
function section(box,t){box.append(h('h3','sh',t))}
function renderList(){if(!S.me)return;const q=$('#q').value.trim(),ql=q.toLowerCase(),box=$('#rows'),y=box.scrollTop;box.textContent='';
 const all=Object.keys(S.chats).map(c=>({c,l:msgsOf(c).pop()})).filter(x=>x.l),vis=all.filter(x=>x.l.ts>(S.hc[x.c]||0)),dl=all.filter(x=>S.hc[x.c]&&x.l.ts<=S.hc[x.c]);
 $('#ltitle').textContent=tr({all:'Messages',unread:'Non lus',groups:'Groupes',del:'Suppressions récentes'}[S.flt]);
 if(q){const cs=vis.filter(x=>ctitle(x.c).toLowerCase().includes(ql)).sort((a,b)=>b.l.ts-a.l.ts),ms=[];vis.forEach(({c})=>msgsOf(c).forEach(m=>{if(m.text&&!m.del&&m.text.toLowerCase().includes(ql))ms.push({c,m})}));ms.sort((a,b)=>b.m.ts-a.m.ts);
  if(cs.length){section(box,tr('Conversations'));cs.forEach(({c,l})=>box.append(rowEl(c,l,q)))}
  if(ms.length){section(box,tr('Messages'));ms.slice(0,60).forEach(({c,m})=>{const r=h('div','crow'),b=h('div','cb'),t=h('div','cl');r.append(cav(c));t.append(h('div','cn',ctitle(c)),h('div','ct',fmtL(m.ts)));const p=h('div','cp');p.append(hl(m.text.slice(0,200),q));b.append(t,p);r.append(b);r.onclick=()=>{S.cq=q;S.jump=m.id;openChat(c)};box.append(r)})}
  if(!cs.length&&!ms.length)box.append(h('div','empty',tr('Aucun résultat')));box.scrollTop=0;return}
 let base=S.flt==='del'?dl:vis;if(S.flt==='unread')base=base.filter(x=>unread(x.c));if(S.flt==='groups')base=base.filter(x=>S.chats[x.c].g);
 base.sort((a,b)=>b.l.ts-a.l.ts);
 const pins=S.flt==='all'?base.filter(x=>S.pins[x.c]):[],rest=base.filter(x=>!pins.includes(x));
 if(pins.length){const g=h('div','pins');pins.forEach(({c})=>{const b=h('button','pin'),av=cav(c,76);if(unread(c))b.append(h('i','dot'));b.append(av,h('span','',ctitle(c)));b.onclick=()=>{if(b._lp){b._lp=0;return}S.edit?null:openChat(c)};lp(b,()=>rowMenu(b,c,msgsOf(c).pop()));g.append(b)});box.append(g)}
 rest.forEach(({c,l})=>box.append(rowEl(c,l)));
 if(!base.length)box.append(h('div','empty',S.flt==='del'?tr('Aucune conversation supprimée.'):S.flt!=='all'?tr('Aucune conversation dans ce filtre.'):tr('Aucune conversation. Touche ✎ pour écrire à quelqu’un ou créer un groupe, ou trouve du monde dans l’onglet Personnes.')));
 box.scrollTop=y;const tot=Object.keys(S.chats).filter(c=>c!==S.cur).reduce((n,c)=>n+unread(c),0),bc=$('#bc');if(bc){bc.hidden=!tot;bc.textContent=tot}
 $('#edel').textContent=tr('Supprimer')+(S.sel.size?` (${S.sel.size})`:'');$('#edel').disabled=!S.sel.size}
S.sel=new Set();
$('#edit').onclick=()=>{S.edit=!S.edit;S.sel.clear();$('#edit').textContent=tr(S.edit?'Terminé':'Modifier');$('#eact').hidden=!S.edit;document.body.classList.toggle('editing',S.edit);renderList()};
$('#eread').onclick=()=>{const cs=S.sel.size?[...S.sel]:Object.keys(S.chats);cs.forEach(c=>S.lr[c]=Date.now());W('lr',S.lr);renderList();toast('Conversations marquées comme lues.')};
$('#edel').onclick=async()=>{if(!S.sel.size)return;if(!await ask(tr('Supprimer les conversations sélectionnées de ta liste ?'),'Supprimer',1))return;S.sel.forEach(c=>hideChat(c,msgsOf(c).pop()));S.sel.clear();persist();$('#edit').click()};
$('#filt').onclick=()=>pop($('#filt'),[[tr('Messages'),()=>{S.flt='all';renderList()},0,'',S.flt==='all'],[tr('Non lus'),()=>{S.flt='unread';renderList()},0,'',S.flt==='unread'],[tr('Groupes'),()=>{S.flt='groups';renderList()},0,'',S.flt==='groups'],[tr('Suppressions récentes'),()=>{S.flt='del';renderList()},0,'',S.flt==='del'],'-',[tr('Réglages'),openSettings,0,'gear']],{checks:true});
$('#q').oninput=renderList;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(SR){$('#mi').hidden=false;$('#mi').onclick=()=>{try{const r=new SR();r.lang=LOC;r.onresult=e=>{$('#q').value=e.results[0][0].transcript;renderList()};r.onerror=()=>toast('Dictée indisponible.');r.start();toast('Parle…')}catch{toast('Dictée indisponible.')}}}
