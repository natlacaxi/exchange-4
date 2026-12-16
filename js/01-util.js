/* ===== Utilitaires ===== */
const $=s=>document.querySelector(s),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem('tx:'+k))??d}catch{return d}},W=(k,v)=>{try{localStorage.setItem('tx:'+k,JSON.stringify(v));return true}catch{return false}};
const IC={back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',video:'<rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/>',plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',compose:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',lines:'<path d="M4 7h16M7 12h10M10 17h4"/>',wave:'<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const P=n=>String(n).padStart(2,'0'),hm=d=>P(d.getHours())+':'+P(d.getMinutes()),same=(a,b)=>a.toDateString()===b.toDateString();
const dayDiff=(a,b)=>Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const fmtD=t=>{const d=new Date(t),n=new Date(),k=dayDiff(d,n);return k===0?tr('Aujourd’hui'):k===1?tr('Hier'):k<7?d.toLocaleDateString(LOC,{weekday:'long'}):d.toLocaleDateString(LOC,{day:'numeric',month:'long',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'})};
const fmtT=t=>{const d=new Date(t);return fmtD(t)+(LANG==='fr'?' à ':' at ')+hm(d)};
const fmtL=t=>{const d=new Date(t),n=new Date(),k=dayDiff(d,n);if(k===0)return hm(d);if(k===1)return tr('Hier');return k<7?d.toLocaleDateString(LOC,{weekday:'long'}):d.toLocaleDateString(LOC,{day:'2-digit',month:'2-digit',year:'2-digit'})};
const fmtDur=s=>Math.floor(s/60)+':'+P(Math.round(s%60));
const kb1=n=>n<1024?n+' o':n<1048576?Math.round(n/1024)+' Ko':(n/1048576).toFixed(1)+' Mo';
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const lum=c=>{const n=parseInt(c.slice(1),16);const[r,g,b]=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ek=e=>e.trim().toLowerCase().replace(/\./g,','),pk=p=>p.trim().toLowerCase().replace(/[.#$\[\]\/]/g,'_'),pn=p=>p.replace(/[^\d+]/g,'');
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)};
const shrink=(f,max,q)=>new Promise((ok,ko)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};i.onerror=ko;i.src=u});
const urls={};const b64url=(id,d)=>urls[id]||(urls[id]=(()=>{try{return b64raw(d)}catch{return''}})());const b64raw=d=>{const[m,b]=d.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:m.match(/:(.*?);/)[1]}))};
const pick=(cb,acc,cap)=>{const f=$('#file');f.accept=acc||'image/*';cap?f.setAttribute('capture',cap):f.removeAttribute('capture');f.onchange=async()=>{const x=f.files[0];f.value='';if(x)try{await cb(x)}catch{toast('Fichier illisible.')}};f.click()};
const rd=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(f)});

