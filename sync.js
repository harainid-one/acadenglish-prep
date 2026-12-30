/* Sinkron progres antar perangkat (HP ↔ laptop) lewat kode rahasia, tanpa login.
   Data disimpan di Firestore: sync/{kode} = {s: progres (JSON), t: waktu, dev: id perangkat}.
   Data kelas Belajar bareng (S.squad) tidak ikut disinkron karena terikat ke perangkat. */
(function(){
const A=window.APP,$=q=>document.querySelector(q),esc=A.esc;
const SK="acadeng-sync",AL="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const rand=n=>{const a=new Uint32Array(n);crypto.getRandomValues(a);return Array.from(a,x=>AL[x%32]).join("")};
let cfg={};try{cfg=JSON.parse(localStorage.getItem(SK)||"{}")||{}}catch(e){cfg={}}
const store=()=>{try{localStorage.setItem(SK,JSON.stringify(cfg))}catch(e){}};
if(!cfg.dev){cfg.dev=rand(8);store()}
const fmt=c=>c.replace(/(.{4})(?=.)/g,"$1-");
const clean=t=>String(t||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const clock=t=>new Date(t).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
let fb=null,unsub=null,timer=null,applying=false,status="",joinArm=null;
const api=async()=>fb||(fb=await window.FB_READY);
const payload=()=>{const s=Object.assign({},A.state());delete s.squad;return s};
const setStatus=t=>{status=t;render()};
const errText=e=>{const c=e&&e.code||"";
 if(c==="permission-denied")return"Ditolak server. Pastikan Firestore Rules terbaru sudah di-publish.";
 if(c==="unavailable"||!navigator.onLine)return"Belum tersinkron — tidak ada internet. Dicoba lagi otomatis.";
 return"Belum tersinkron ("+(c||e&&e.message||"galat")+")."};

async function push(){clearTimeout(timer);timer=null;if(!cfg.code)return;
 try{const f=await api();const t=Date.now();const s=JSON.stringify(payload());
  if(s.length>900000){setStatus("Progres terlalu besar untuk disinkron.");return}
  await f.sync.set(cfg.code,{s,t,dev:cfg.dev});cfg.t=t;cfg.dirty=false;store();setStatus("Tersinkron · "+clock(t))}
 catch(e){setStatus(errText(e))}}
function dirty(){if(!cfg.code||applying)return;cfg.dirty=true;store();clearTimeout(timer);timer=setTimeout(push,2500)}

/* Dua perangkat sama-sama berubah sebelum sempat sinkron: gabungkan tanpa kehilangan XP/streak. */
function merge(loc,rem){
 const lr=rem.last||"",ll=loc.last||"";
 const base=lr>ll||(lr===ll&&(rem.xp||0)>=(loc.xp||0))?rem:loc;
 const o=JSON.parse(JSON.stringify(base));
 o.xp=Math.max(loc.xp||0,rem.xp||0);
 o.days=Object.assign({},loc.days||{});for(const[k,v]of Object.entries(rem.days||{}))o.days[k]=Math.max(o.days[k]||0,v||0);
 if(lr===ll)o.streak=Math.max(loc.streak||0,rem.streak||0);
 return o}
function apply(o,re){applying=true;try{A.replace(o,re)}finally{applying=false}}

function incoming(d,first){
 if(!d||!d.s)return;
 if(d.dev===cfg.dev){if(d.t>(cfg.t||0)){cfg.t=d.t;store()}return}
 if(d.t<=(cfg.t||0))return;
 let rem;try{rem=JSON.parse(d.s)}catch(e){return}
 if(cfg.dirty){apply(merge(payload(),rem),first);cfg.t=d.t;store();push()}
 else{apply(rem,first);cfg.t=d.t;store();setStatus("Tersinkron · "+clock(d.t));if(!first)toastMsg("🔄 Progres diperbarui dari perangkat lain")}}
const toastMsg=m=>{const box=document.getElementById("toast");if(!box)return;const t=document.createElement("div");t.className="tst";t.textContent=m;box.append(t);setTimeout(()=>t.remove(),2600)};

async function watch(){if(unsub){unsub();unsub=null}if(!cfg.code)return;
 try{const f=await api();let first=true;
  unsub=f.sync.watch(cfg.code,d=>{incoming(d,first);first=false;if(cfg.dirty&&!timer)push();else if(!status.startsWith("Tersinkron"))setStatus(cfg.t?"Tersinkron · "+clock(cfg.t):"Tersambung")},e=>setStatus(errText(e)))}
 catch(e){setStatus("Tidak bisa terhubung ke server. Cek internet lalu buka ulang aplikasi.")}}

async function create(){const b=$("#syBtnNew");if(b)b.disabled=true;
 cfg.code=rand(12);cfg.t=0;cfg.dirty=true;store();setStatus("Menyimpan…");await push();
 if(!cfg.t){const msg=status;cfg.code=null;cfg.dirty=false;store();setStatus(msg);return}
 watch()}
async function join(){const inp=$("#syIn"),code=clean(inp&&inp.value),msg=$("#syJoinMsg");
 if(code.length!==12){msg.textContent="Kode harus 12 huruf/angka (contoh: ABCD-EFGH-JKLM).";return}
 msg.textContent="Mencari kode…";
 let d;try{const f=await api();d=await f.sync.get(code)}catch(e){msg.textContent=errText(e);return}
 if(!d||!d.s){msg.textContent="Kode tidak ditemukan. Cek lagi ketikannya.";joinArm=null;return}
 let rem;try{rem=JSON.parse(d.s)}catch(e){msg.textContent="Data di kode ini rusak.";return}
 const loc=payload();
 if((loc.xp||0)>0&&joinArm!==code){joinArm=code;
  msg.innerHTML=`Kode ini berisi <b>${rem.xp||0} XP</b>, streak <b>${rem.streak||0} hari</b>. Progres di perangkat ini (${loc.xp} XP) akan <b>digabung</b> ke dalamnya. Klik <b>Sambungkan</b> sekali lagi untuk lanjut.`;return}
 joinArm=null;cfg.code=code;cfg.t=d.t;
 if((loc.xp||0)>0){apply(merge(loc,rem),true);cfg.dirty=true;store();await push()}
 else{apply(rem,true);cfg.dirty=false;store();setStatus("Tersinkron · "+clock(d.t))}
 toastMsg("🔄 Tersambung! Progres sudah sama dengan perangkat lain");watch()}
function leave(){if(unsub){unsub();unsub=null}clearTimeout(timer);timer=null;cfg.code=null;cfg.t=0;cfg.dirty=false;store();status="";render()}

let leaveArm=false;
function render(){const box=$("#syncBox");if(!box)return;
 if(cfg.code){box.innerHTML=`<p class="small mut" style="margin-top:0">Sinkron <b>aktif</b> di perangkat ini. Progres, XP dan streak otomatis sama di semua perangkat yang memakai kode ini.</p>
  <p class="small mut" style="margin:0 0 4px">Kode sinkron kamu</p>
  <p style="font:800 22px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.06em;margin:0 0 10px;user-select:all">${esc(fmt(cfg.code))}</p>
  <p style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p" id="syCopy">Salin kode</button><button class="btn" id="syNow">Sinkron sekarang</button><button class="btn" id="syLeave">${leaveArm?"Yakin putuskan?":"Putuskan di perangkat ini"}</button></p>
  <p class="small" id="syStat" style="margin:0">${esc(status||"Menghubungkan…")}</p>
  <p class="small mut">Di perangkat lain: buka <b>Pengaturan → Sinkron</b>, ketik kode ini, lalu <b>Sambungkan</b>. Jangan bagikan kode ke orang lain — siapa pun yang punya kode bisa melihat dan mengubah progresmu.</p>`;
  $("#syCopy").onclick=async()=>{try{await navigator.clipboard.writeText(fmt(cfg.code));$("#syStat").textContent="Kode tersalin ✓"}catch(e){$("#syStat").textContent="Salin manual: "+fmt(cfg.code)}};
  $("#syNow").onclick=()=>{setStatus("Menyinkronkan…");cfg.dirty=true;store();push()};
  $("#syLeave").onclick=()=>{if(!leaveArm){leaveArm=true;render();setTimeout(()=>{leaveArm=false;render()},4000);return}leaveArm=false;leave()};
 }else{box.innerHTML=`<p class="small mut" style="margin-top:0">Belajar di HP dan laptop bergantian? Sambungkan keduanya supaya XP, streak, flashcard dan error log selalu sama. Tanpa login.</p>
  <h4 style="margin:12px 0 6px">1. Di perangkat utama (yang streak-nya mau dipakai)</h4>
  <p><button class="btn p" id="syBtnNew">Buat kode sinkron</button></p>
  <h4 style="margin:14px 0 6px">2. Di perangkat lain</h4>
  <p style="display:flex;gap:8px;flex-wrap:wrap"><input id="syIn" placeholder="ABCD-EFGH-JKLM" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;min-width:170px;font-family:ui-monospace,Menlo,monospace;text-transform:uppercase"><button class="btn" id="syJoin">Sambungkan</button></p>
  <p class="small" id="syJoinMsg" style="margin:0">${esc(status)}</p>`;
  $("#syBtnNew").onclick=create;$("#syJoin").onclick=join;
  $("#syIn").oninput=()=>{joinArm=null;$("#syJoinMsg").textContent=""};
  $("#syIn").onkeydown=e=>{if(e.key==="Enter")join()}}}

addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&cfg.code&&cfg.dirty)push()});
addEventListener("online",()=>{if(cfg.code&&cfg.dirty)push()});
window.SYNC={dirty,push,state:()=>({...cfg,status})};
render();if(cfg.code){status="Menghubungkan…";render();watch()}
})();
