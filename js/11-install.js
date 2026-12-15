/* ===== Installation PWA ===== */
const iosNo=/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone;
function install(){if(DP){DP.prompt();DP=null}else toast('Sur iPhone : Partager › Sur l’écran d’accueil.')}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();DP=e;$('#inst').hidden=false});if(iosNo)$('#inst').hidden=false;$('#inst').onclick=install;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});


