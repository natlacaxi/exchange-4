/* ===== Clavier : l'interface ne bouge pas, seule la zone de saisie se place au-dessus du clavier ===== */
(()=>{const vv=window.visualViewport,r=document.documentElement;let raf;
 const upd=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const k=vv?Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop)):0,on=k>90&&/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
  r.style.setProperty('--kb',(on?k:0)+'px');r.classList.toggle('kbd',on);if(window.scrollY||document.scrollingElement.scrollTop)scrollTo(0,0);
  if(on&&window.S&&S.cur&&document.activeElement.id==='inp'){const b=$('#msgs');b.scrollTop=b.scrollHeight}})};
 if(vv){vv.addEventListener('resize',upd);vv.addEventListener('scroll',upd)}
 addEventListener('focusin',e=>{setTimeout(upd,60);setTimeout(upd,300);const t=e.target,a=t.closest&&t.closest('#auth');if(a&&/^(INPUT|TEXTAREA)$/.test(t.tagName))setTimeout(()=>{const R=t.getBoundingClientRect(),V=vv?vv.height:innerHeight;if(R.bottom>V-16||R.top<60)t.scrollIntoView({block:'center',behavior:'smooth'})},320)});
 addEventListener('focusout',()=>setTimeout(upd,120));
 document.addEventListener('touchmove',e=>{if(!e.target.closest('#msgs,#rows,#cmsgs,#cbody,#prows,#auth,.sheet,.mc,.doc-body,#eact,.pins,textarea,.mres,.menu,.cbn'))e.preventDefault()},{passive:false})})();
