/* ===== Communauté : salon général ouvert à tous + sujets de discussion ===== */
const CATS=[['gen','Général','💬'],['q','Questions','❓'],['idee','Idées','💡'],['fun','Détente','🎮'],['ann','Annonces','📣']];
const CM={top:[],lng:[],posts:{},cat:'all',on:0,view:null,off:null,seen:L('lseen',0),last:0};
const catOf=k=>CATS.find(c=>c[0]===k)||CATS[0],snip=(t,n)=>(t||'').replace(/\s+/g,' ').slice(0,n),pl=(n,w)=>`${n} ${w}${n>1?'s':''}`;
function cmStart(){if(CM.on||!S.me)return;CM.on=1;if(!CM.seen){CM.seen=Date.now();W('lseen',CM.seen)}
 onValue(query(ref(db,'topics'),orderByChild('last'),limitToLast(80)),s=>{const a=[];s.forEach(c=>{a.push({id:c.key,...c.val()})});CM.top=a.sort((x,y)=>y.last-x.last);a.forEach(t=>loadPub(t.by));cmDraw()},()=>{});
 onValue(query(ref(db,'lounge'),limitToLast(100)),s=>{const a=[];s.forEach(c=>{a.push({id:c.key,...c.val()})});CM.lng=a;a.forEach(m=>loadPub(m.from));if(CM.view&&CM.view.k==='l'){CM.seen=Date.now();W('lseen',CM.seen)}cmDraw()},()=>{});
 pStart()}
function cmDraw(){if(document.body.dataset.tab==='com')cmList();if(CM.view)cmDetail();tabBadges()}
function cmList(){const b=$('#cbody'),y=b.scrollTop;b.textContent='';
 const l=CM.lng[CM.lng.length-1],lc=h('button','lcard'),t=h('div','lt');
 t.append(h('b','','Salon général'),h('small','',l?`${name(l.from)} : ${snip(l.text,70)}`:'Tout le monde peut parler ici. Lance la discussion !'));lc.append(h('span','lic','💬'),t);lc.onclick=openLounge;b.append(lc);
 const cs=h('div','chips');[['all','Tous',''],...CATS.map(c=>[c[0],c[1],c[2]])].forEach(([k,lb,e])=>{const c=h('button','chip',(e?e+' ':'')+lb);c.setAttribute('aria-pressed',CM.cat===k);c.onclick=()=>{CM.cat=k;cmList()};cs.append(c)});b.append(cs);
 const a=CM.top.filter(t=>CM.cat==='all'||t.cat===CM.cat);
 a.forEach(t=>{const r=h('div','crow'),bd=h('div','cb'),hd=h('div','cl'),k=catOf(t.cat);r.onclick=()=>openTopic(t.id);r.append(avatar(t.by));
  hd.append(h('div','cn',t.title),h('div','ct',fmtL(t.last)));bd.append(hd,h('div','cp',snip(t.body,140)||'…'),h('div','tmeta',`${k[2]} ${k[1]} · ${name(t.by)} · ${pl(t.n||0,'réponse')}`));r.append(bd);b.append(r)});
 if(!a.length)b.append(h('div','empty','Aucun sujet ici pour l’instant. Touche ✎ pour en lancer un.'));b.scrollTop=y}
const openPane=()=>{$('#cdet').classList.add('open');history.replaceState(null,'',location.pathname)};
function openLounge(){fx($('#cmsgs'));CM.view={k:'l'};if(CM.off){CM.off();CM.off=null}CM.seen=Date.now();W('lseen',CM.seen);$('#cinp').placeholder='Message au salon';openPane();cmDetail(true);tabBadges()}
function openTopic(id){fx($('#cmsgs'));CM.view={k:'t',id};if(CM.off)CM.off();$('#cinp').placeholder='Répondre au sujet';
 CM.off=onValue(ref(db,'topicPosts/'+id),s=>{const a=[];s.forEach(c=>{a.push({id:c.key,...c.val()})});CM.posts[id]=a.sort((x,y)=>x.ts-y.ts);a.forEach(p=>loadPub(p.by));cmDetail()},()=>{});openPane();cmDetail(true)}
function cmClose(){$('#cdet').classList.remove('open');if(CM.off){CM.off();CM.off=null}CM.view=null}
$('#cback').onclick=cmClose;
function cmDetail(first){const v=CM.view;if(!v)return;const box=$('#cmsgs'),near=first||box.scrollHeight-box.scrollTop-box.clientHeight<160,y=box.scrollTop,tt=$('#ctt');box.textContent='';tt.textContent='';
 if(v.k==='l'){tt.append(h('b','','Salon général'),h('small','','Ouvert à tous les membres'));let p=null;
  CM.lng.forEach(m=>{if(!p||m.ts-p.ts>36e5)box.append(h('div','tm',fmtT(m.ts)));const f=!p||p.from!==m.from||m.ts-p.ts>3e5,r=h('div','lm'+(f?' first':'')),b=h('div','lbd');
   if(f){const av=avatar(m.from,36);av.onclick=()=>showProfile(m.from);r.append(av);const hd=h('div','ph2'),n=h('button','pn',name(m.from));n.onclick=()=>showProfile(m.from);hd.append(n,h('small','',hm(new Date(m.ts))));b.append(hd)}else r.append(h('span','gap'));
   b.append(h('div','ptxt',m.text));const x=h('button','mini','⋯');x.setAttribute('aria-label','Options');x.onclick=()=>pop(x,m.from===S.me?[['Supprimer',()=>remove(ref(db,'lounge/'+m.id)),1]]:[['Voir le profil',()=>showProfile(m.from)],['Signaler',()=>cReport(m.id,m.from,m.text),1]]);
   r.append(b,x);box.append(r);p=m});
  if(!CM.lng.length)box.append(h('div','empty','Le salon est vide. Dis bonjour 👋'))}
 else{const t=CM.top.find(x=>x.id===v.id);if(!t){tt.append(h('b','','Sujet'));box.append(h('div','empty','Sujet introuvable ou supprimé.'));return}
  const k=catOf(t.cat);tt.append(h('b','',t.title),h('small','',`${k[2]} ${k[1]} · ${name(t.by)}`));box.append(postEl({by:t.by,ts:t.ts,text:t.body,likes:t.likes},t,true));
  const a=CM.posts[t.id]||[];box.append(h('div','sep2',pl(a.length,'réponse')));a.forEach(p=>box.append(postEl(p,t,false)))}
 box.scrollTop=near?box.scrollHeight:y}
function postEl(p,t,op){const r=h('div','post'+(op?' op':'')),av=avatar(p.by,40);av.onclick=()=>showProfile(p.by);r.append(av);
 const b=h('div','pb'),hd=h('div','ph2'),n=h('button','pn',name(p.by));n.onclick=()=>showProfile(p.by);hd.append(n,h('small','',fmtT(p.ts)));b.append(hd);
 if(op)b.append(h('h2','',t.title));if(p.text)b.append(h('div','ptxt',p.text));
 const lk=p.likes||{},on=!!lk[S.me],a=h('div','pact'),l=h('button',on?'on':'',(on?'❤️ ':'🤍 ')+(Object.keys(lk).length||''));l.onclick=()=>cLike(p,t,op,!on);a.append(l);
 const mine=p.by===S.me,m=h('button','',mine?'Supprimer':'Signaler');m.onclick=()=>mine?cRm(p,t,op):cReport((op?t.id:p.id),p.by,p.text||t.title);a.append(m);b.append(a);r.append(b);return r}
const cLike=(p,t,op,on)=>set(ref(db,(op?`topics/${t.id}`:`topicPosts/${t.id}/${p.id}`)+`/likes/${S.me}`),on?true:null).catch(()=>toast('Action impossible.'));
async function cRm(p,t,op){if(!confirm(op?'Supprimer ce sujet et toutes ses réponses ?':'Supprimer cette réponse ?'))return;
 try{if(op){await update(ref(db),{[`topics/${t.id}`]:null,[`topicPosts/${t.id}`]:null});cmClose()}else{await remove(ref(db,`topicPosts/${t.id}/${p.id}`));runTransaction(ref(db,`topics/${t.id}/n`),v=>Math.max(0,(v||1)-1))}}catch{toast('Suppression impossible.')}}
async function cReport(id,from,t){try{await push(ref(db,'reports'),{cid:'community',mid:id,by:S.me,from,t:snip(t,300),ts:Date.now()});toast('Signalé à TalcoAdministration.')}catch{toast('Signalement impossible.')}}
function pop(el,items){if(S.menu)return;S.menu=1;const ov=h('div','ov'),mn=h('div','menu'),close=()=>{ov.remove();mn.remove();S.menu=0};ov.onclick=close;
 items.forEach(([l,f,red])=>{const a=h('button','it'+(red?' red':''),l);a.onclick=()=>{close();f()};mn.append(a)});document.body.append(ov,mn);
 const r=el.getBoundingClientRect(),w=240;mn.style.left=Math.max(10,Math.min(innerWidth-w-10,r.right-w))+'px';mn.style.top=Math.max(10,Math.min(innerHeight-mn.offsetHeight-10,r.bottom+6))+'px'}
/* composer */
const cin=$('#cinp'),cgrow=()=>{cin.style.height='auto';cin.style.height=Math.min(cin.scrollHeight,120)+'px';$('#csnd').hidden=!cin.value.trim()};
async function cSend(){const t=cin.value.trim(),v=CM.view;if(!t||!v)return;const now=Date.now();if(now-CM.last<1200){toast('Doucement 🙂');return}CM.last=now;cin.value='';cgrow();
 try{if(v.k==='l')await set(push(ref(db,'lounge')),{from:S.me,ts:now,text:t.slice(0,500)});
  else{await set(push(ref(db,'topicPosts/'+v.id)),{by:S.me,ts:now,text:t.slice(0,4000)});set(ref(db,`topics/${v.id}/last`),now);runTransaction(ref(db,`topics/${v.id}/n`),n=>(n||0)+1)}}
 catch(e){console.warn(e);cin.value=t;cgrow();toast('Envoi impossible.')}}
cin.oninput=cgrow;cin.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(hover:hover)').matches){e.preventDefault();cSend()}};$('#csnd').onclick=cSend;
/* nouveau sujet */
$('#cnew').onclick=()=>{let c='gen';const ti=h('input','fld'),bo=h('textarea','fld'),e=h('div','msg-err'),cs=h('div','chips cc');ti.placeholder='Titre du sujet';ti.maxLength=120;bo.placeholder='De quoi veux-tu parler ?';bo.rows=5;bo.maxLength=4000;
 const draw=()=>{cs.textContent='';CATS.forEach(k=>{const b=h('button','chip',k[2]+' '+k[1]);b.setAttribute('aria-pressed',c===k[0]);b.onclick=()=>{c=k[0];draw()};cs.append(b)})};draw();
 modal('Nouveau sujet',[cs,ti,bo,e],[['Publier',async m=>{const t=ti.value.trim(),b=bo.value.trim();if(t.length<3){e.textContent='Le titre est trop court.';return}
  const id=push(ref(db,'topics')).key,now=Date.now();try{await set(ref(db,'topics/'+id),{title:t,body:b,by:S.me,ts:now,last:now,n:0,cat:c});m.remove();openTopic(id)}catch{e.textContent='Publication impossible.'}},1]]);setTimeout(()=>ti.focus(),50)};
