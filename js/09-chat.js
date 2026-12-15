/* ===== Conversation ===== */
function fx(el){el.classList.add('fx');clearTimeout(el._fx);el._fx=setTimeout(()=>el.classList.remove('fx'),900)}
function openChat(c){S.cur=c;S.cnt=S.cnt||{};S.cnt[c]=0;fx($('#msgs'));S.fresh=1;S.rep=null;$('#repbar').hidden=true;$('#chat').classList.add('open');history.replaceState(null,'','#'+c);const o=S.chats[c].with;if(!S.chats[c].g)loadPub(o);renderChat();markRead();renderList()}
$('#back').onclick=()=>{S.cur=null;$('#chat').classList.remove('open');history.replaceState(null,'',location.pathname);renderList()};
$('#vid').onclick=()=>toast('Appels vidéo bientôt disponibles.');
function renderChat(){const c=S.cur;if(!c)return;const o=S.chats[c].with,p=S.pubs[o]||{};
 $('#who').textContent='';$('#who').append(cav(c,52));const sp=h('span','',ctitle(c));sp.append(h('small','',S.chats[c].g?gsub(c):p.first?`${p.first} ${p.last||''}`:'Talco Exchange'));$('#who').append(sp);
 const arr=msgsOf(c),box=$('#msgs'),near=S.fresh||box.scrollHeight-box.scrollTop-box.clientHeight<140;S.fresh=0;box.textContent='';
 const lastMine=[...arr].reverse().find(m=>m.from===S.me&&!m.del);let prev=0;
 arr.forEach((m,i)=>{if(m.ts-prev>36e5)box.append(h('div','tm',fmtT(m.ts)));prev=m.ts;
  const mine=m.from===S.me,nx=arr[i+1],tail=!nx||nx.from!==m.from||nx.ts-m.ts>18e4,rx=[...new Set(Object.values(m.rx||{}))];
  const r=h('div','row '+(mine?'me':'them')+(tail?' tl':'')+(m.pending?' pend':'')+(rx.length?' hasrx':'')),b=h('div','bub');b.dataset.id=m.id;
  if(m.del){b.classList.add('del');b.textContent='Message supprimé'}else{
   if(m.rep){const q=h('div','quote',m.rep.t);q.onclick=e=>{e.stopPropagation();const t=box.querySelector(`[data-id="${m.rep.id}"]`);t&&t.scrollIntoView({block:'center',behavior:'smooth'})};b.append(q)}
   if(m.img){b.classList.add('ph');const im=new Image();im.src=b64url(m.id,m.img);im.className='pic';im.draggable=false;im.alt='Photo';im.onclick=e=>{e.stopPropagation();const l=h('div','lb');l.append(Object.assign(new Image(),{src:im.src}));l.onclick=()=>l.remove();document.body.append(l)};b.append(im)}
   else if(m.gone&&!m.text)b.append(h('span','gone','Photo expirée'));
   if(m.text)b.append(document.createTextNode(m.text));
   if(rx.length){const x=h('div','rx',rx.join(''));if(Object.keys(m.rx).length>1)x.textContent+=' '+Object.keys(m.rx).length;b.append(x)}
   hold(b,m)}
  if(S.chats[c].g&&!mine&&!m.del&&(i===0||arr[i-1].from!==m.from||m.ts-arr[i-1].ts>18e4))box.append(h('div','snm',name(m.from)));
  r.append(b);box.append(r);
  if(lastMine&&m.id===lastMine.id)box.append(h('div','st',m.pending?'Envoi…':(ST.rcpt&&S.read[c]?.[o]>=m.ts?'Lu':'Distribué')))});
 S.cnt=S.cnt||{};if(S.cnt[c]&&arr.length>S.cnt[c]){const rs=box.querySelectorAll('.row');rs.length&&rs[rs.length-1].classList.add('nw')}S.cnt[c]=arr.length;
 if(near)box.scrollTop=box.scrollHeight}
function hold(b,m){let t,x,y;const stop=()=>clearTimeout(t);
 b.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;t=setTimeout(()=>openMenu(b,m),380)});
 b.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>10)stop()});['pointerup','pointercancel','pointerleave'].forEach(k=>b.addEventListener(k,stop));
 b.addEventListener('contextmenu',e=>{e.preventDefault();openMenu(b,m)});b.addEventListener('dragstart',e=>e.preventDefault())}
function openMenu(b,m){if(S.menu)return;S.menu=1;navigator.vibrate?.(8);const ov=h('div','ov'),mn=h('div','menu'),c=S.cur,mine=m.from===S.me,close=()=>{ov.remove();mn.remove();S.menu=0};ov.onclick=close;
 const em=h('div','emo');['❤️','👍','👎','😂','‼️','❓'].forEach(e=>{const s=h('button',m.rx?.[S.me]===e?'on':'',e);s.onclick=()=>{close();react(c,m,e)};em.append(s)});mn.append(em);
 const it=(l,f,red)=>{const a=h('button','it'+(red?' red':''),l);a.onclick=()=>{close();f()};mn.append(a)};
 it('Répondre',()=>{S.rep={id:m.id,t:(m.text||'📷 Photo').slice(0,70),f:m.from};const r=$('#repbar');r.hidden=false;r.textContent='';r.append(h('span','','Réponse à '+(mine?'toi':name(m.from))+' : '+S.rep.t));const x=h('button','','✕');x.onclick=()=>{S.rep=null;r.hidden=true};r.append(x);$('#inp').focus()});
 if(m.text)it('Copier',()=>navigator.clipboard?.writeText(m.text).then(()=>toast('Copié')));
 it(mine?'Supprimer':'Supprimer pour moi',()=>mine?del(c,m):(S.hid[m.id]=1,persist(),drawSoon()),1);
 if(!mine)it('Signaler',()=>report(c,m),1);
 document.body.append(ov,mn);const r=b.getBoundingClientRect(),w=240,hh=mn.offsetHeight;mn.style.left=Math.max(10,Math.min(innerWidth-w-10,mine?r.right-w:r.left))+'px';mn.style.top=Math.max(10,Math.min(innerHeight-hh-10,r.bottom+8))+'px'}
function react(c,m,e){const M=S.msgs[c][m.id];M.rx=M.rx||{};const k=`messages/${c}/${m.id}/rx/${S.me}`;if(M.rx[S.me]===e){delete M.rx[S.me];set(ref(db,k),null)}else{M.rx[S.me]=e;set(ref(db,k),e)}persist();drawSoon()}
async function del(c,m){if(!confirm('Supprimer ce message pour tout le monde ?'))return;try{await update(ref(db,`messages/${c}/${m.id}`),{del:true,text:null,img:null,rep:null,rx:null})}catch{toast('Suppression impossible.')}}
async function report(c,m){try{await push(ref(db,'reports'),{cid:c,mid:m.id,by:S.me,from:m.from,t:(m.text||'[photo]').slice(0,300),ts:Date.now()});toast('Message signalé à TalcoAdministration.')}catch{toast('Signalement impossible.')}}
/* composer */
const inp=$('#inp');const sync=()=>{inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px';const e=!inp.value.trim();$('#snd').hidden=e;$('#wv').hidden=!e};
const go1=()=>{const t=inp.value.trim();if(!t)return;inp.value='';sync();send({text:t.slice(0,3000)})};
inp.oninput=sync;inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(hover:hover)').matches){e.preventDefault();go1()}};$('#snd').onclick=go1;
$('#plus').onclick=()=>pick(async f=>{let d=await shrink(f,1280,.72);if(d.length>14e5)d=await shrink(f,900,.55);send({img:d})});
$('#edit').onclick=()=>{S.edit=!S.edit;$('#edit').textContent=S.edit?'Terminé':'Modifier';renderList()};
$('#q').oninput=renderList;

