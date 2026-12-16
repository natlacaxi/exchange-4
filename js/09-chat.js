/* ===== Conversation (Apple Messages) ===== */
function fx(el){el.classList.add('fx');clearTimeout(el._fx);el._fx=setTimeout(()=>el.classList.remove('fx'),900)}
const URLRE=/https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"]/gi,EMO=/^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|\u{1F3FB}-\u{1F3FF}){1,6}$/u;
function richText(el,t){let last=0,m;URLRE.lastIndex=0;while((m=URLRE.exec(t))){if(m.index>last)el.append(hl(t.slice(last,m.index),S.cq));const a=h('a','lnk2');a.append(hl(m[0],S.cq));a.href=m[0];a.target='_blank';a.rel='noopener noreferrer';a.onclick=e=>e.stopPropagation();el.append(a);last=m.index+m[0].length}if(last<t.length)el.append(hl(t.slice(last),S.cq))}
function lcard(u){let x;try{x=new URL(u)}catch{return null}const a=h('a','lp');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.onclick=e=>e.stopPropagation();const im=new Image();im.src='https://www.google.com/s2/favicons?sz=64&domain='+x.hostname;im.alt='';im.width=im.height=34;const d=h('div','lpt');d.append(h('b','',x.hostname.replace(/^www\./,'')),h('small','',decodeURIComponent((x.pathname+x.search).slice(0,70))||'/'));a.append(im,d);return a}
let AUD=null;
function voiceEl(m){const w=h('div','vm'),b=h('button','vp');b.innerHTML=ic('play');b.setAttribute('aria-label','Lecture');const bars=h('div','vbars');let sd=[...m.id].reduce((a,c)=>a+c.charCodeAt(0),7);const N=26,bs=[];for(let i=0;i<N;i++){sd=(sd*9301+49297)%233280;const e=h('i');e.style.height=(22+sd/233280*78)+'%';bars.append(e);bs.push(e)}
 const d=h('span','vd',fmtDur(m.dur||0)),au=new Audio(b64url(m.id+'a',m.aud));au.preload='metadata';
 const stopUI=()=>{b.innerHTML=ic('play');bs.forEach(e=>e.classList.remove('on'))};
 au.ontimeupdate=()=>{const p=au.currentTime/(au.duration||m.dur||1);bs.forEach((e,i)=>e.classList.toggle('on',i/N<p));d.textContent=fmtDur(au.currentTime)};au.onended=()=>{stopUI();d.textContent=fmtDur(m.dur||0);AUD=null};
 b.onclick=e=>{e.stopPropagation();if(!au.paused){au.pause();stopUI();return}if(AUD&&AUD!==au)AUD.pause();AUD=au;au.play().then(()=>b.innerHTML=ic('pause')).catch(()=>toast('Lecture impossible.'))};w.append(b,bars,d);return w}
function openThread(id){const c=S.cur,all=msgsOf(c),m0=all.find(x=>x.id===id),rs=all.filter(x=>x.rep&&x.rep.id===id);if(!m0)return;const mo=h('div','mod thr'),cd=h('div','mc');cd.append(h('h2','',tr('Réponses')));
 [m0,...rs].forEach(m=>{const r=h('div','row '+(m.from===S.me?'me':'them')+' tl'),b=h('div','bub');if(!m.del&&S.chats[c].g&&m.from!==S.me)cd.append(h('div','snm',name(m.from)));b.textContent=m.del?tr('Message supprimé'):prevT(m);r.append(b);cd.append(r)});
 const rp=h('button','btn-main',tr('Répondre'));rp.onclick=()=>{mo.remove();setReply(m0)};const x=h('button','linkbtn',tr('Fermer'));x.onclick=()=>mo.remove();cd.append(rp,x);mo.onclick=e=>{if(e.target===mo)mo.remove()};mo.append(cd);document.body.append(mo)}
function setReply(m){S.em=null;S.rep={id:m.id,t:(m.text||prevT(m)).slice(0,70),f:m.from};const r=$('#repbar');r.hidden=false;r.textContent='';r.append(h('span','',tr('Réponse à')+' '+(m.from===S.me?tr('toi'):name(m.from))+' : '+S.rep.t));const x=h('button','',''); x.innerHTML=ic('x');x.onclick=()=>{S.rep=null;r.hidden=true};r.append(x);$('#inp').focus()}
function setEdit(m){S.rep=null;S.em={id:m.id};const r=$('#repbar');r.hidden=false;r.textContent='';r.append(h('span','',tr('Modification du message')));const x=h('button','','');x.innerHTML=ic('x');x.onclick=()=>{S.em=null;r.hidden=true;$('#inp').value='';sync()};r.append(x);$('#inp').value=m.text;sync();$('#inp').focus()}
function openChat(c){S.cur=c;S.cnt=S.cnt||{};S.cnt[c]=0;fx($('#msgs'));S.fresh=1;S.rep=null;S.em=null;$('#repbar').hidden=true;$('#chat').classList.add('open');history.replaceState(null,'','#'+c);if(!S.chats[c].g)loadPub(S.chats[c].with);$('#inp').value='';sync();
 if(S.cq){$('#csbar').hidden=false;$('#csq').value=S.cq}else csClose();renderChat();if(S.cq&&S.jump){S.ci=S.hits.indexOf(S.jump);csUpd()}markRead();renderList()}
$('#back').onclick=()=>{setTyping(false);S.cur=null;S.cq='';S.jump=null;recStop(false);$('#chat').classList.remove('open');csClose();history.replaceState(null,'',location.pathname);renderList()};
function renderChat(){const c=S.cur;if(!c||!S.chats[c])return;const x=S.chats[c],g=!!x.g,o=x.with,who=$('#who');who.textContent='';who.append(cav(c,60));const sp=h('span','',ctitle(c));sp.insertAdjacentHTML('beforeend',ic('chev'));who.append(sp);
 const arr=msgsOf(c),box=$('#msgs'),near=S.fresh||box.scrollHeight-box.scrollTop-box.clientHeight<140;S.fresh=0;box.textContent='';
 const cnt={};arr.forEach(m=>{if(m.rep&&m.rep.id)cnt[m.rep.id]=(cnt[m.rep.id]||0)+1});const lastMine=[...arr].reverse().find(m=>m.from===S.me&&!m.del),ql=(S.cq||'').toLowerCase();S.hits=[];
 arr.forEach((m,i)=>{const pv=arr[i-1],nx=arr[i+1],mine=m.from===S.me;
  if(!pv||m.ts-pv.ts>36e5){const t=h('div','tm');if(!pv)t.append(h('div','svc','Talco Exchange'));const d=new Date(m.ts);t.append(h('b','',fmtD(m.ts)),document.createTextNode(' '+hm(d)));box.append(t)}
  const first=!pv||pv.from!==m.from||m.ts-pv.ts>18e4||m.ts-pv.ts>36e5,tail=!nx||nx.from!==m.from||nx.ts-m.ts>18e4;
  const rxs=Object.entries(m.rx||{}),rxu=[...new Set(rxs.map(e=>e[1]))],emo=!m.del&&m.text&&!m.rep&&!MED.some(k=>m[k])&&m.text.length<=24&&EMO.test(m.text.trim())&&[...m.text.trim()].filter(ch=>ch!=='\uFE0F'&&ch!=='\u200D').length<=3;
  const r=h('div','row '+(mine?'me':'them')+(tail?' tl':'')+(first?' fs':'')+(m.pending?' pend':'')+(rxu.length?' hasrx':'')+(emo?' emo1':'')),b=h('div','bub');b.dataset.id=m.id;
  if(g&&!mine&&!m.del&&first)box.append(h('div','snm',name(m.from)));
  if(g&&!mine){const s=h('div','gav');if(tail)s.append(avatar(m.from,28));r.append(s)}
  if(m.del){b.classList.add('del');b.textContent=tr('Message supprimé')}else{
   if(m.rep){const q=h('div','quote');q.append(h('b','',m.rep.f===S.me?tr('Toi'):name(m.rep.f)),h('span','',m.rep.t));q.onclick=e=>{e.stopPropagation();const t=box.querySelector(`[data-id="${m.rep.id}"]`);if(t){t.scrollIntoView({block:'center',behavior:'smooth'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1200)}};b.append(q)}
   let media=false;
   if(m.img){media=true;b.classList.add('ph');const im=new Image();im.src=b64url(m.id,m.img);im.className='pic';im.draggable=false;im.alt='Photo';im.onclick=e=>{e.stopPropagation();const l=h('div','lb');l.append(Object.assign(new Image(),{src:im.src}));l.onclick=()=>l.remove();document.body.append(l)};b.append(im)}
   if(m.vid){media=true;b.classList.add('ph');const v=document.createElement('video');v.src=b64url(m.id+'v',m.vid);v.controls=true;v.playsInline=true;v.preload='metadata';v.className='pic';v.onclick=e=>e.stopPropagation();b.append(v)}
   if(m.aud){b.classList.add('vox');b.append(voiceEl(m))}
   if(m.fil){const a=h('a','fcard');a.href=b64url(m.id+'f',m.fil);a.download=m.fn||'fichier';a.onclick=e=>e.stopPropagation();const d=h('div','fcn');d.append(h('b','fn',m.fn||'Fichier'),h('small','',kb1(m.fs||0)));a.insertAdjacentHTML('afterbegin',ic('doc'));a.append(d);b.append(a)}
   if(m.gone&&!MED.some(k=>m[k])&&!m.text)b.append(h('span','gone',tr(m.dur?'Message vocal expiré':'Pièce jointe expirée')));
   if(m.text){const t=h('span','bt');richText(t,m.text);b.append(t);if(ST.lp){const u=(m.text.match(URLRE)||[])[0];if(u){const lc=lcard(u);if(lc){b.classList.add('hasl');b.append(lc)}}}
    if(ql&&m.text.toLowerCase().includes(ql))S.hits.push(m.id)}
   if(rxu.length){const k=h('div','rx'+(m.rx[S.me]?' mine':''),rxu.slice(0,3).join(''));if(rxs.length>2)k.append(h('small','',String(rxs.length)));b.append(k)}
   lp(b,()=>openMenu(b,m))}
  r.append(b);box.append(r);
  if(cnt[m.id]){const t=h('button','thr '+(mine?'me':'them'),cnt[m.id]+' '+tr(cnt[m.id]>1?'réponses':'réponse'));t.onclick=()=>openThread(m.id);box.append(t)}
  if(m.edited&&!m.del)box.append(h('div','ed '+(mine?'me':'them'),tr('Modifié')));
  if(lastMine&&m.id===lastMine.id){const rd=S.read[c]&&o?S.read[c][o]:0;box.append(h('div','st',m.pending?tr('Envoi…'):(!g&&ST.rcpt&&rd>=m.ts?tr('Lu')+' '+hm(new Date(rd)):tr('Distribué'))))}});
 const now=Date.now(),ty=Object.entries(S.typ[c]||{}).filter(([u,t])=>u!==S.me&&now-t<6000);
 if(ty.length){const r=h('div','row them tl typ');if(g){const s=h('div','gav');s.append(avatar(ty[0][0],28));r.append(s)}const b=h('div','bub dots');b.innerHTML='<i></i><i></i><i></i>';r.append(b);box.append(r)}
 box.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));
 if(S.cq){csUpd();const id=S.hits[S.ci];const el=id&&box.querySelector(`[data-id="${id}"]`);if(el){el.classList.add('hit');if(S.jump===id||S.cjump){el.scrollIntoView({block:'center'});S.jump=null;S.cjump=0;return}}}
 if(near)box.scrollTop=box.scrollHeight}
/* recherche dans la conversation */
function csUpd(){const n=S.hits.length;$('#csn').textContent=S.cq?(n?`${S.ci+1}/${n}`:'0'):''}
function csNext(d){const n=S.hits.length;if(!n)return;S.ci=((S.ci==null?n:S.ci)+d+n)%n;S.cjump=1;renderChat()}
function csClose(keep){$('#csbar').hidden=true;$('#chat').classList.remove('searching');if(!keep){S.cq='';S.hits=[];S.ci=null;$('#csq').value=''}}
$('#csrch').onclick=()=>{if($('#csbar').hidden){$('#csbar').hidden=false;$('#chat').classList.add('searching');$('#csq').focus()}else{csClose();renderChat()}};
$('#csq').oninput=()=>{S.cq=$('#csq').value.trim();renderChat();S.ci=S.hits.length;csNext(-1)};$('#csu').onclick=()=>csNext(-1);$('#csd').onclick=()=>csNext(1);$('#csq').onkeydown=e=>{if(e.key==='Enter')csNext(e.shiftKey?-1:1)};
/* menu contextuel : message soulevé + Tapback + actions */
function openMenu(b,m){if(S.menu)return;S.menu=1;const c=S.cur,mine=m.from===S.me,ov=h('div','ov blur'),r=b.getBoundingClientRect(),close=()=>{ov.remove();S.menu=0};ov.onclick=close;
 const cl=b.cloneNode(true);const cs=getComputedStyle(b);cl.classList.add('lift');cl.style.background=cs.backgroundColor;cl.style.color=cs.color;cl.removeAttribute('data-id');cl.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;`;
 const em=h('div','tapbar');['❤️','👍','👎','😂','‼️','❓'].forEach(e=>{const s=h('button',m.rx?.[S.me]===e?'on':'',e);s.onclick=ev=>{ev.stopPropagation();close();react(c,m,e)};em.append(s)});
 const mn=h('div','menu ctx'),it=(l,f,red,icn)=>{const a=h('button','it'+(red?' red':''));a.append(h('span','',l));a.insertAdjacentHTML('beforeend',ic(icn));a.onclick=ev=>{ev.stopPropagation();close();f()};mn.append(a)};
 it(tr('Répondre'),()=>setReply(m),0,'reply');if(m.text)it(tr('Copier'),()=>navigator.clipboard?.writeText(m.text).then(()=>toast('Copié')),0,'copy');
 if(mine&&m.text&&!m.del&&Date.now()-m.ts<9e5)it(tr('Modifier'),()=>setEdit(m),0,'edit');
 it(tr('Supprimer pour moi'),()=>{S.hid[m.id]=1;persist();drawSoon()},1,'trash');
 if(mine)it(tr('Annuler l’envoi'),()=>del(c,m),1,'trashx');else it(tr('Signaler'),()=>report(c,m),1,'flag');
 ov.append(em,cl,mn);document.body.append(ov);
 const eh=em.offsetHeight,mh=mn.offsetHeight,mw=mn.offsetWidth,ew=em.offsetWidth,topMin=eh+64,bot=innerHeight-24;let top=Math.max(r.top,topMin);if(top+r.height+10+mh>bot)top=Math.max(topMin,bot-mh-10-r.height);
 cl.style.top=top+'px';const side=(w)=>Math.max(12,Math.min(innerWidth-w-12,mine?r.right-w:r.left));em.style.left=side(ew)+'px';em.style.top=(top-eh-10)+'px';mn.style.left=side(mw)+'px';mn.style.top=(top+r.height+10)+'px';mn.style.transformOrigin=(mine?'top right':'top left');em.style.transformOrigin=(mine?'bottom right':'bottom left')}
function react(c,m,e){const M=S.msgs[c][m.id];M.rx=M.rx||{};const k=`messages/${c}/${m.id}/rx/${S.me}`;if(M.rx[S.me]===e){delete M.rx[S.me];set(ref(db,k),null)}else{M.rx[S.me]=e;set(ref(db,k),e)}persist();drawSoon()}
async function del(c,m){if(!await ask(tr('Annuler l’envoi de ce message pour tout le monde ?'),'Annuler l’envoi',1))return;try{await update(ref(db,`messages/${c}/${m.id}`),{del:true,text:null,img:null,aud:null,vid:null,fil:null,rep:null,rx:null,edited:null})}catch{toast('Suppression impossible.')}}
async function report(c,m){try{await push(ref(db,'reports'),{cid:c,mid:m.id,by:S.me,from:m.from,t:(m.text||'['+prevT(m)+']').slice(0,300),ts:Date.now()});toast('Message signalé à TalcoAdministration.')}catch{toast('Signalement impossible.')}}
/* barre de composition */
const inp=$('#inp');const sync=()=>{inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,128)+'px';const e=!inp.value.trim();$('#snd').hidden=e;$('#wv').hidden=!e};
const go1=async()=>{const t=inp.value.trim();if(!t)return;inp.value='';sync();
 if(S.em){const id=S.em.id,c=S.cur;S.em=null;$('#repbar').hidden=true;const M=S.msgs[c][id];if(M&&t!==M.text){M.text=t;M.edited=Date.now();persist();drawSoon();try{await update(ref(db,`messages/${c}/${id}`),{text:t,edited:M.edited})}catch{toast('Modification impossible.')}}return}
 send({text:t.slice(0,3000)})};
inp.oninput=()=>{sync();setTyping(!!inp.value.trim())};inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(hover:hover)').matches){e.preventDefault();go1()}};$('#snd').onclick=go1;
async function sendMedia(f){if(f.type.startsWith('video/')){if(f.size>3.6e6){toast('Vidéo trop lourde (3,5 Mo max).');return}send({vid:await rd(f)});return}let d=await shrink(f,1280,.72);if(d.length>14e5)d=await shrink(f,900,.55);send({img:d})}
async function sendFile(f){if(f.size>9e5){toast('Fichier trop lourd (900 Ko max).');return}send({fil:await rd(f),fn:f.name.slice(0,100),fs:f.size})}
$('#plus').onclick=()=>pop($('#plus'),[[tr('Photo ou vidéo'),()=>pick(sendMedia,'image/*,video/*'),0,'photo'],[tr('Appareil photo'),()=>pick(sendMedia,'image/*','environment'),0,'camera'],[tr('Fichier'),()=>pick(sendFile,'*/*'),0,'doc']],{up:true,left:true});
/* message vocal */
const REC={on:0};
async function recStart(){if(REC.on)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('Enregistrement non supporté sur ce navigateur.');return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mt=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t)),rc=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:24000}:{audioBitsPerSecond:24000});
  Object.assign(REC,{on:1,rc,st,ch:[],t0:Date.now(),keep:false});rc.ondataavailable=e=>e.data.size&&REC.ch.push(e.data);rc.start(300);
  $('#comp').hidden=true;$('#rec').hidden=false;const w=$('#rcw');w.textContent='';const bars=[];for(let i=0;i<30;i++){const e=h('i');w.append(e);bars.push(e)}
  let an;try{const ac=new(window.AudioContext||window.webkitAudioContext)(),sr=ac.createMediaStreamSource(st);an=ac.createAnalyser();an.fftSize=64;sr.connect(an);REC.ac=ac}catch{}
  const buf=an&&new Uint8Array(an.frequencyBinCount);REC.iv=setInterval(()=>{const s=(Date.now()-REC.t0)/1000;$('#rct').textContent=fmtDur(s);if(an){an.getByteFrequencyData(buf);const v=buf.slice(0,12).reduce((a,b)=>a+b,0)/12/255;bars.shift().style.height='';const e=h('i');e.style.height=Math.max(8,v*100)+'%';w.append(e);bars.push(e)}if(s>=90)recStop(true)},90)}
 catch{toast('Micro refusé ou indisponible.')}}
function recStop(keep){if(!REC.on)return;REC.on=0;clearInterval(REC.iv);const{rc,st,ch,t0}=REC,dur=Math.round((Date.now()-t0)/1000);$('#rec').hidden=true;$('#comp').hidden=false;
 rc.onstop=async()=>{st.getTracks().forEach(t=>t.stop());REC.ac&&REC.ac.close().catch(()=>{});if(!keep)return;if(dur<1){toast('Maintiens plus longtemps pour enregistrer.');return}const d=await rd(new Blob(ch,{type:rc.mimeType||'audio/webm'}));if(d.length>1.6e6){toast('Message vocal trop long.');return}send({aud:d,dur})};try{rc.stop()}catch{}}
$('#wv').onclick=recStart;$('#rcx').onclick=()=>recStop(false);$('#rcs').onclick=()=>recStop(true);
