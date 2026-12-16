/* ===== État & réglages ===== */
const DEF={theme:'auto',bubble:'#0a84ff',acc:'#0a84ff',wp:'none',dim:.25,fs:17,ding:true,notif:false,prev:true,rcpt:true,lp:true};
const MED=['img','aud','vid','fil'];
const WPS={night:'linear-gradient(160deg,#0a2a6b,#0b5bd3 55%,#071a45)',sunset:'linear-gradient(160deg,#ff9a5a,#d6407a 60%,#3b1d6b)',aurora:'linear-gradient(160deg,#0b3d3a,#1fa37a 55%,#123a6b)',forêt:'linear-gradient(160deg,#0e2a1a,#2f7d4a)',rose:'linear-gradient(160deg,#ffd1dc,#c9a7ff)',noir:'#000',gris:'#1c1c1e',clair:'#f2f2f7'};
const COLS=['#0a84ff','#34c759','#bf5af2','#ff375f','#ff9f0a','#ff453a','#30b0c7','#8e8e93'];
let ST={...DEF,...L('set',{})};
const S={me:null,msgs:L('msgs',{}),chats:L('chats',{}),pubs:L('pubs',{}),lr:L('lr',{}),hc:L('hc',{}),hid:L('hid',{}),pins:L('pins',{}),flt:'all',typ:{},read:{},watch:{},cur:null,rep:null,edit:false};
const T0=Date.now();let PEND=false,TF=null,DP=null;
function applyST(){const d=document.documentElement,t=ST.theme==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):ST.theme;d.dataset.theme=t;const s=d.style;
 s.setProperty('--me',ST.bubble);s.setProperty('--meink',lum(ST.bubble)>.45?'#000':'#fff');s.setProperty('--acc',ST.acc);s.setProperty('--fs',ST.fs+'px');
 const b=ST.acc;s.setProperty('--brand',b);s.setProperty('--brand-ink',lum(b)>.4?'#1d1400':'#fff');
 const none=!ST.wp||ST.wp==='none';$('#wp').style.background=none?'transparent':ST.wp==='img'?`url(${L('wpimg','')}) center/cover`:WPS[ST.wp]||WPS.night;$('#wpd').style.opacity=none?0:ST.dim;document.querySelector('meta[name=theme-color]').content=t==='dark'?'#000000':'#ffffff'}
const save=()=>{W('set',ST);applyST();drawSoon()};
let ptm;const persist=()=>{clearTimeout(ptm);ptm=setTimeout(()=>{W('chats',S.chats);W('pubs',S.pubs);W('hc',S.hc);W('hid',S.hid);const sv=()=>{try{localStorage.setItem('tx:msgs',JSON.stringify(S.msgs,(k,v)=>typeof v==='string'&&v.length>60000&&MED.includes(k)?undefined:v));return true}catch{return false}};let ok=sv();if(!ok){const all=Object.values(S.msgs).flatMap(o=>Object.values(o)).sort((a,b)=>a.ts-b.ts);for(const m of all){if(MED.some(k=>m[k])){MED.forEach(k=>delete m[k]);m.gone=1}if(sv())break}}},400)};

