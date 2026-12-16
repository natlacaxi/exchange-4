/* Chargeur : initialise Firebase puis charge les modules de l'application dans l'ordre. */
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,deleteUser} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getDatabase,ref,get,set,update,push,remove,onValue,onChildAdded,onChildChanged,query,limitToLast,limitToFirst,orderByKey,orderByChild,startAt,endAt,runTransaction} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const app=initializeApp({apiKey:"AIzaSyA5BcWPdspitp2RE1-4VufxGiZ7hpuyETE",authDomain:"talco-exchange-1f47a.firebaseapp.com",databaseURL:"https://talco-exchange-1f47a-default-rtdb.europe-west1.firebasedatabase.app",projectId:"talco-exchange-1f47a",storageBucket:"talco-exchange-1f47a.firebasestorage.app",messagingSenderId:"90316775355",appId:"1:90316775355:web:b7105dfe020541de1f2e9e",measurementId:"G-MPN2L0EVQK"});
let an=0;window.startAnalytics=async()=>{if(an)return;an=1;try{const m=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js");if(await m.isSupported())m.getAnalytics(app)}catch{}};

/* Les modules suivants sont des scripts classiques : ils partagent la même portée globale. */
Object.assign(window,{auth:getAuth(app),db:getDatabase(app),createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,deleteUser,
 ref,get,set,update,push,remove,onValue,onChildAdded,onChildChanged,query,limitToLast,limitToFirst,orderByKey,orderByChild,startAt,endAt,runTransaction});

const FILES=['00a-en','00b-i18n','01-util','01b-keyboard','02-state','03-modal','04-auth','05-session','06-sync','07-notifs','08-list','09-chat','10-settings','11-install','12-groups','13-people','14-community','16-legal','17-cookies','15-tabs','18-splash','19-start'];
for(const f of FILES)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src=`js/${f}.js`;s.onload=ok;s.onerror=()=>ko(new Error('Module introuvable : '+f));document.body.append(s)});
