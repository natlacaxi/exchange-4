/* ===== Écran d'ouverture : 1 s d'apparition, fondu noir, puis le site (une fois tout chargé) ===== */
let authDone;const authP=new Promise(r=>authDone=r);setTimeout(()=>authDone(),3500);
(async()=>{await Promise.all([new Promise(r=>setTimeout(r,1400)),authP,document.readyState==='complete'?0:new Promise(r=>addEventListener('load',r))]);const sp=$('#splash');sp.classList.add('f');setTimeout(()=>sp.classList.add('o'),480);setTimeout(()=>sp.remove(),1200)})();

