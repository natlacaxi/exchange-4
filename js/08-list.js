/* ===== Liste ===== */
const name=u=>S.pubs[u]?.pseudo||'Utilisateur';
function avatar(u,s){const p=S.pubs[u]||{},a=h('div','av');if(s)a.style.setProperty('--s',s+'px');if(p.av)a.style.backgroundImage=`url(${p.av})`;else{a.textContent=(p.pseudo||'?')[0].toUpperCase();const hue=[...(u||'x')].reduce((x,c)=>x+c.charCodeAt(0),0)%360;a.style.background=`linear-gradient(hsl(${hue} 45% 62%),hsl(${hue} 40% 44%))`}return a}
const msgsOf=c=>Object.values(S.msgs[c]||{}).filter(m=>!S.hid[m.id]).sort((a,b)=>a.ts-b.ts);
const unread=c=>msgsOf(c).filter(m=>m.from!==S.me&&!m.del&&m.ts>(S.lr[c]||0)).length;
const prevT=m=>m.del?'Message supprimé':m.img||m.gone&&!m.text?'Pièce jointe : 1 photo':m.text||'';
let dq;const drawSoon=()=>{cancelAnimationFrame(dq);dq=requestAnimationFrame(()=>{renderList();if(S.cur)renderChat();window.rerenderExtra&&rerenderExtra()})};
function renderList(){if(!S.me)return;const q=$('#q').value.trim().toLowerCase(),box=$('#rows');box.textContent='';
 const rows=Object.keys(S.chats).map(c=>({c,l:msgsOf(c).pop()})).filter(x=>x.l&&x.l.ts>(S.hc[x.c]||0)).filter(x=>!q||ctitle(x.c).toLowerCase().includes(q)||prevT(x.l).toLowerCase().includes(q)).sort((a,b)=>b.l.ts-a.l.ts);
 rows.forEach(({c,l})=>{const o=S.chats[c].with,r=h('div','crow');r.onclick=()=>openChat(c);const u=unread(c);if(u)r.append(h('i','dot'));r.append(cav(c));
  const b=h('div','cb'),t=h('div','cl');t.append(h('div','cn',ctitle(c)));const ct=h('div','ct');
  if(S.edit){const d=h('button','trash','Supprimer');d.onclick=e=>{e.stopPropagation();S.hc[c]=l.ts;persist();drawSoon()};ct.append(d)}else{ct.append(document.createTextNode(fmtL(l.ts)));ct.insertAdjacentHTML('beforeend',ic('chev'))}
  t.append(ct);b.append(t,h('div','cp',gpre(c,l)+prevT(l)));r.append(b);box.append(r)});
 if(!rows.length)box.append(h('div','empty',q?'Aucun résultat.':'Aucune conversation. Touche ✎ pour écrire à quelqu’un ou créer un groupe, ou trouve du monde dans l’onglet Personnes.'));
 const tot=Object.keys(S.chats).filter(c=>c!==S.cur).reduce((n,c)=>n+unread(c),0),bc=$('#bc');if(bc){bc.hidden=!tot;bc.textContent=tot}}

