/* Koneksi Firebase: masuk tamu (anonymous) + data kelas di Firestore rooms/{kode}/… — tanpa login */
(function(){
const V="10.12.2",B="https://www.gstatic.com/firebasejs/"+V+"/";
const load=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>no(new Error("load "+src));document.head.appendChild(s)});
function wrapQ(q){return{orderBy:(f,d)=>wrapQ(q.orderBy(f,d)),limit:n=>wrapQ(q.limit(n)),add:o=>q.add(o),
 onSnapshot:(cb,eb)=>q.onSnapshot(s=>cb({metadata:s.metadata,docs:s.docs.map(d=>({id:d.id,data:()=>d.data()}))}),eb)}}
window.FB_READY=(async()=>{
 await load(B+"firebase-app-compat.js");await Promise.all([load(B+"firebase-auth-compat.js"),load(B+"firebase-firestore-compat.js")]);
 const app=firebase.initializeApp(window.FIREBASE_CONFIG);const auth=firebase.auth(),fs=firebase.firestore();
 if(!auth.currentUser){await new Promise(r=>{const u=auth.onAuthStateChanged(x=>{u();r(x)})})}
 if(!auth.currentUser)await auth.signInAnonymously();
 const uid=auth.currentUser.uid;
 function room(code){const base=fs.collection("rooms").doc(code);
  return{collection:n=>wrapQ(base.collection(n)),
   doc:p=>{const [c,id]=p.split("/");const r=base.collection(c).doc(id);return{set:o=>r.set(o),get:()=>r.get(),
    onSnapshot:(cb,eb)=>r.onSnapshot(s=>cb({exists:s.exists,data:()=>s.data()}),eb)}}}}
 async function exists(code){try{const s=await fs.collection("rooms").doc(code).collection("meta").doc("info").get();return s.exists}catch(e){return false}}
 async function create(code,by){await fs.collection("rooms").doc(code).collection("meta").doc("info").set({created:Date.now(),by})}
 const sdoc=c=>fs.collection("sync").doc(c);
 const sync={get:async c=>{const s=await sdoc(c).get();return s.exists?s.data():null},set:(c,o)=>sdoc(c).set(o),
  watch:(c,cb,eb)=>sdoc(c).onSnapshot(s=>cb(s.exists?s.data():null),eb)};
 return{uid,room,exists,create,sync}})();
window.FB_READY.catch(e=>console.warn("Firebase",e));
})();
