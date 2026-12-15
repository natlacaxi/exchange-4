/* ===== Navigation : onglets (barre en bas sur mobile, rail à gauche sur grand écran) ===== */
Object.assign(IC,{
 msg:'<path d="M20.5 12a8.5 7.5 0 01-12.6 6.6L3.5 20l1.4-4A8.5 7.5 0 1120.5 12z"/>',
 com:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.2" cy="9" r="2.4"/><path d="M17.2 14c2.4 0 4.3 1.8 4.3 4.5"/>',
 ppl:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M19 7v6M16 10h6"/>'});
const TABS=[['msg','Messages'],['com','Communauté'],['ppl','Personnes']];
$('#tabs').append(...TABS.map(([k,l])=>{const b=h('button');b.dataset.t=k;b.innerHTML=ic(k)+`<span>${l}</span><b hidden></b>`;b.onclick=()=>setTab(k);return b}));
function setTab(t){const pn=document.getElementById({msg:'rows',com:'cbody',ppl:'prows'}[t]);if(pn)fx(pn);document.body.dataset.tab=t;W('tab',t);$('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
 if(t==='com'){cmStart();cmList()}if(t==='ppl'){if(!PP.done)pRun();pDraw()}if(t==='msg')renderList();tabBadges()}
function tabBadges(){if(!S.me)return;const n=Object.keys(S.chats).reduce((a,c)=>a+unread(c),0),lounge=CM.on&&!(CM.view&&CM.view.k==='l')&&CM.lng.some(m=>m.ts>CM.seen&&m.from!==S.me);
 const set1=(k,v,txt)=>{const b=$(`#tabs [data-t=${k}] b`);if(b){b.hidden=!v;b.textContent=txt||''}};set1('msg',n,n>99?'99+':n);set1('com',lounge,'')}
window.rerenderExtra=()=>{pDraw();if(document.body.dataset.tab==='com')cmList();if(CM.view)cmDetail();tabBadges()};
['gear2','gear3'].forEach(i=>{$('#'+i).innerHTML=ic('lines');$('#'+i).onclick=openSettings});
$('#cnew').innerHTML=ic('compose');$('#cback').innerHTML=ic('back');$('#psi').innerHTML=ic('search');$('#csnd').innerHTML=ic('up');
const h0=(location.hash.match(/tab=(msg|com|ppl)/)||[])[1];setTab(h0||L('tab','msg'));
