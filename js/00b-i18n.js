/* ===== Langue : français / anglais (traduction du texte affiché, dictionnaire dans 00a-en.js) ===== */
const LANG=(()=>{const s=(()=>{try{return JSON.parse(localStorage.getItem('tx:lang'))}catch{return null}})()||'auto';return s==='auto'?((navigator.language||'fr').toLowerCase().startsWith('fr')?'fr':'en'):s})();
const LOC=LANG==='fr'?'fr-FR':'en-US';document.documentElement.lang=LANG;
const tr=s=>{if(LANG==='fr'||!s)return s;const k=s.trim();if(EN[k]!==undefined)return s.replace(k,EN[k]);for(const[re,f]of ENP){const m=k.match(re);if(m)return s.replace(k,f(...m.slice(1)))}return s};
const T=tr;
const SKIP='.bub,.ptxt,.cp,.cn,.pn,.pbio,.pfn,.ph2 button,.snm,.mrow span,.ctt b,.tmeta,.lt small,.quote,.lpt,.doc-body,[translate=no],textarea,input,.fn';
function trNode(n){if(n.nodeType===3){const t=n.nodeValue;if(!t.trim())return;if(n.parentElement&&n.parentElement.closest(SKIP))return;const r=tr(t);if(r!==t)n.nodeValue=r}
 else if(n.nodeType===1){if(n.closest&&n.closest('[translate=no]'))return;['placeholder','aria-label','title','alt'].forEach(a=>{if(n.hasAttribute&&n.hasAttribute(a)){const v=n.getAttribute(a),r=tr(v);if(r!==v)n.setAttribute(a,r)}});if(n.tagName==='SCRIPT'||n.tagName==='STYLE')return;n.childNodes.forEach(trNode)}}
if(LANG!=='fr'){
 const run=()=>{trNode(document.body);document.title=tr(document.title);const d=document.querySelector('meta[name=description]');if(d)d.content=tr(d.content)};
 const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(trNode);else if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trNode(m.target)}});
 const go=()=>{run();mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title','alt']})};
 document.body?go():addEventListener('DOMContentLoaded',go)}
function setLang(v){try{localStorage.setItem('tx:lang',JSON.stringify(v))}catch{}location.reload()}
