/* =========================================================
   BELAJAR BARENG — peta tim, study plan bersama, battle skor, papan skor tes
   Data bersama di Firebase: rooms/{kodeKelas}/players/{uid}, scores/{uid}, battles/{id}, plan/main
   Tanpa login: tiap perangkat masuk sebagai tamu; siapa pun yang tahu kode kelas bisa bergabung.
   ========================================================= */
{
const A=window.APP,$=s=>document.querySelector(s),esc=A.esc,EX=A.EX;
const S=()=>A.state();
let db=null,user=null,uid=null,ready=false,err=null,FB=null,unsubs=[],pushT=null,tab="map",lastPush="",editPlan=false,playing=null;
const D={players:{},scores:{},battles:[],plan:null,pl:false,names:{}};
const PCOL=["#3d4bf2","#f2541f","#0f9a63","#7a3df2","#e2a400","#0b7a75","#d6336c","#495057"];
const visible=()=>$("#squad")&&$("#squad").classList.contains("on");
const errMsg=e=>e&&e.code==="resource-exhausted"?"Kuota harian server gratis sedang penuh. Coba lagi besok.":e&&e.code==="permission-denied"?"Server menolak akses. Pastikan aturan database (Rules) sudah dipasang.":"Data kelas belum bisa dimuat. Coba buka ulang halaman nanti.";

const ALPH="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode=()=>{let c="";crypto.getRandomValues(new Uint32Array(6)).forEach(v=>c+=ALPH[v%ALPH.length]);return c.slice(0,3)+"-"+c.slice(3)};
const normCode=v=>{const c=(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return c.length===6?c.slice(0,3)+"-"+c.slice(3):null};
const urlCode=()=>{try{return normCode(new URLSearchParams(location.search).get("kelas"))}catch(e){return null}};
const invite=c=>location.origin+location.pathname+"?kelas="+encodeURIComponent(c)+"#squad";
async function init(){
 unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[];D.players={};D.scores={};D.battles=[];D.plan=null;D.pl=false;db=null;
 try{FB=await window.FB_READY;uid=FB.uid}catch(e){FB=null;uid=null;err="Belum bisa terhubung ke server. Periksa koneksi internet, lalu muat ulang halaman."}
 const room=S().squad&&S().squad.room;
 if(FB&&room)db=FB.room(room);
 ready=true;if(!db||!uid){if(visible())render();return}
 const to=setTimeout(()=>{if(!D.pl){err="Data kelas belum bisa dijangkau. Mungkin koneksi lambat — coba lagi nanti.";if(visible())render()}},12000);
 unsubs.push(db.collection("players").onSnapshot(s=>{if(!s.metadata.fromCache){D.pl=true;clearTimeout(to);err=null}D.players={};s.docs.forEach(d=>D.players[d.id]=d.data());upd()},e=>{clearTimeout(to);err=errMsg(e);upd()}));
 unsubs.push(db.collection("scores").onSnapshot(s=>{D.scores={};s.docs.forEach(d=>D.scores[d.id]=d.data());upd()},()=>{}));
 unsubs.push(db.collection("battles").orderBy("created","desc").limit(25).onSnapshot(s=>{D.battles=s.docs.map(d=>({id:d.id,...d.data()}));upd()},()=>{}));
 unsubs.push(db.doc("plan/main").onSnapshot(s=>{D.plan=s.exists?s.data():null;upd()},()=>{}));
 if(!pushT)pushT=setInterval(()=>push(false),15000);
}
async function names(){return;try{const ids=Object.keys(D.players);const ps=await user.profiles(ids);ids.forEach(id=>{if(ps&&ps[id]&&ps[id].name)D.names[id]=ps[id].name});upd()}catch(e){}}
const nm=id=>(D.players[id]&&D.players[id].nick)||D.names[id]||"Anggota";
const col=id=>PCOL[Object.keys(D.players).sort().indexOf(id)%PCOL.length]||PCOL[0];
const ini=id=>nm(id).trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const av=(id,sz=40)=>`<span class="av" style="width:${sz}px;height:${sz}px;background:${col(id)}">${esc(ini(id))}</span>`;
function upd(){if(!visible())return;const a=document.activeElement;if(a&&$("#sqBox").contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;if(playing)return;render()}

/* ---------- ringkasan progres milikku ---------- */
function summary(){const s=S(),days={},t=new Date();
 for(let i=0;i<14;i++){const d=new Date(t);d.setDate(t.getDate()-i);const k=A.ds(d);if(s.days&&s.days[k])days[k]=s.days[k]}
 const last=(k,x)=>{const r=(s.tests||[]).filter(z=>z.k===k&&z.ex===x).slice(-1)[0];return r?r.pct:null};
 const pre={},post={};["ielts","toefl","toeic"].forEach(x=>{const a=last("pre",x),b=last("post",x);if(a!=null)pre[x]=a;if(b!=null)post[x]=b});
 const pt={};((s.pt&&s.pt.attempts)||[]).forEach(a=>{const v=parseFloat(a.overall);if(!isNaN(v)&&(pt[a.tid]==null||v>pt[a.tid]))pt[a.tid]=v});
 const skill={};Object.entries(s.skill||{}).forEach(([k,v])=>skill[k]=[v[0],v[1]]);
 return {nick:s.squad.nick,exam:s.goal?s.goal.exam:(s.ex||"ielts"),target:s.goal?String(s.goal.score):"",xp:s.xp||0,streak:s.streak||0,last:s.last||"",days,skill,pre,post,pt,
  lessons:Object.values(s.lessons||{}).reduce((a,b)=>a+b,0),cards:Object.values(s.fc||{}).filter(c=>c.b>=5).length}}
async function push(force){const s=S();if(!db||!uid||!s.squad||!s.squad.joined)return;const body=summary(),j=JSON.stringify(body);if(!force&&j===lastPush)return;lastPush=j;
 try{await db.doc("players/"+uid).set({...body,upd:Date.now()})}catch(e){lastPush="";err=errMsg(e);upd()}}

/* ---------- helpers waktu ---------- */
const dayDiff=d=>{if(!d)return null;const a=new Date(d+"T00:00"),b=new Date(A.today()+"T00:00");return Math.round((b-a)/864e5)};
const lastTxt=d=>{const n=dayDiff(d);return n==null?"belum aktif":n<=0?"aktif hari ini":n===1?"aktif kemarin":`aktif ${n} hari lalu`};
const weekXp=p=>{const t=new Date(),st=new Date(t);st.setDate(t.getDate()-((t.getDay()+6)%7));const k=A.ds(st);return Object.entries(p.days||{}).filter(([d])=>d>=k).reduce((a,[,v])=>a+v,0)};
const strip=p=>{let h="";for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const v=(p.days||{})[A.ds(d)]||0;h+=`<i class="h${v?v<20?1:v<60?2:3:0}" title="${A.ds(d)}: ${v} XP"></i>`}return `<div class="heat">${h}</div>`};
const acc=(p,k)=>{const v=(p.skill||{})[k];return v&&v[1]?Math.round(v[0]/v[1]*100):null};

/* ---------- render ---------- */
function show(){if(!ready){$("#sqBox").innerHTML=`<div class="card"><p class="mut" style="margin:0">Menghubungkan ke data tim…</p></div>`;return}render();push(false)}
function render(){const B=$("#sqBox");if(!B)return;const s=S();
 if(!uid){B.innerHTML=`<div class="card"><h3>Belum terhubung</h3><p class="mut">${esc(err||"Menghubungkan ke server…")}</p><p style="margin-bottom:0"><button class="btn" id="sqRetry">Coba lagi</button></p></div>`;$("#sqRetry").onclick=()=>location.reload();return}
 if(!(s.squad&&s.squad.room)){const pre=urlCode()||"";B.innerHTML=`${err?`<p class="mark">${esc(err)}</p>`:""}<div class="ovw"><div class="card"><h3>Masuk ke kelas belajar</h3><p class="mut">Tanpa login — cukup nama panggilan dan kode kelas. Yang terlihat oleh anggota kelas hanya ringkasan progresmu (XP, streak, akurasi per skill, skor tes); jawaban dan tulisanmu tidak dibagikan.</p>
  <form id="sqJoin" class="form"><label>Nama panggilan<input id="sqNick" maxlength="24" required value="${esc((s.squad&&s.squad.nick)||(s.goal&&s.goal.name)||"")}"></label>
  <label>Kode kelas dari temanmu<input id="sqCode" maxlength="7" placeholder="mis. K7Q-2MX" value="${esc(pre)}" style="text-transform:uppercase;letter-spacing:.08em"></label>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:0"><button class="btn p" data-act="join">Gabung ke kelas</button><button class="btn" data-act="new">Buat kelas baru</button></p></form></div>
  <div class="card"><h3>Yang bisa dilakukan bersama</h3><ul class="lst"><li>🗺️ Peta kelas: aktivitas 14 hari & jejak belajar terakhir</li><li>🏁 Lintasan minggu ini menuju target XP bersama</li><li>📅 Study plan bersama: ujian, tanggal, target mingguan</li><li>⚔️ Battle: soal yang sama untuk semua, adu skor & waktu</li><li>🏆 Papan skor pre-test, post-test & prediction test</li></ul><p class="small mut" style="margin-bottom:0">Satu orang menekan <b>Buat kelas baru</b>, lalu membagikan link undangan atau kodenya ke teman.</p></div></div>`;
  const go=async act=>{const n=$("#sqNick").value.trim().slice(0,24);if(!n){$("#sqNick").focus();return}
   let code;if(act==="new"){code=newCode();try{await FB.create(code.replace("-",""),uid)}catch(e){err="Kelas belum bisa dibuat. "+errMsg(e);render();return}}
   else{code=normCode($("#sqCode").value);if(!code){err="Kode kelas terdiri dari 6 huruf/angka, mis. K7Q-2MX.";render();return}
    if(!(await FB.exists(code.replace("-","")))){err="Kelas dengan kode "+code+" tidak ditemukan. Cek lagi kodenya.";render();return}}
   err=null;s.squad={joined:true,nick:n,room:code.replace("-",""),code};A.save();await init();await push(true);render()};
  B.querySelectorAll("[data-act]").forEach(b=>b.onclick=e=>{e.preventDefault();go(b.dataset.act)});
  $("#sqJoin").onsubmit=e=>{e.preventDefault();go("join")};return}
 if(!db){init().then(render);return}
 const me=D.players[uid];
 if(playing)return;
 const tabs=[["map","🗺️ Peta tim"],["plan","📅 Study plan"],["battle","⚔️ Battle"],["board","🏆 Papan skor"]];
 B.innerHTML=`${err?`<p class="mark">${esc(err)}</p>`:""}<div class="chips">${tabs.map(([k,t])=>`<button class="chip ${k===tab?"on":""}" data-sq="${k}">${t}</button>`).join("")}<button class="chip" id="sqNickBtn" title="Ubah nama">✏️ ${esc(s.squad.nick)}</button></div><div class="card mini"><div><b>Kode kelas: <span style="letter-spacing:.08em">${esc(s.squad.code||s.squad.room)}</span></b><span class="small mut"> · ${Object.keys(D.players).length} anggota · bagikan link undangan ke temanmu</span></div><p style="display:flex;gap:6px;flex-wrap:wrap;margin:0"><button class="btn" id="sqCopy">Salin link undangan</button><button class="btn" id="sqLeave">Keluar kelas</button></p></div><div id="sqIn"></div>`;
 B.querySelectorAll("[data-sq]").forEach(c=>c.onclick=()=>{tab=c.dataset.sq;editPlan=false;render()});
 $("#sqCopy").onclick=async()=>{const c=s.squad.code||s.squad.room,link=invite(c),txt=`Yuk belajar bareng di AcadEnglish Prep! Buka ${link} lalu isi nama kamu. Kode kelas: ${c}`;
  try{if(navigator.share&&/Android|iPhone|iPad/i.test(navigator.userAgent)){await navigator.share({text:txt});return}await navigator.clipboard.writeText(txt);$("#sqCopy").textContent="✓ Tersalin"}catch(e){prompt("Salin link ini:",link)}};
 $("#sqLeave").onclick=()=>{if(!confirm("Keluar dari kelas ini? Kamu bisa gabung lagi dengan kode yang sama."))return;s.squad={nick:s.squad.nick};A.save();init().then(render)};
 $("#sqNickBtn").onclick=()=>{const box=$("#sqIn");box.innerHTML=`<form class="card form" id="nf"><label>Nama panggilan<input id="nfv" maxlength="24" value="${esc(s.squad.nick)}"></label><p><button class="btn p">Simpan</button> <button type="button" class="btn" id="nfx">Batal</button></p></form>`;$("#nfx").onclick=render;$("#nf").onsubmit=e=>{e.preventDefault();const v=$("#nfv").value.trim().slice(0,24);if(v){s.squad.nick=v;A.save();push(true)}render()}};
 ({map,plan,battle,board})[tab]()}

function map(){const ids=Object.keys(D.players).sort((a,b)=>weekXp(D.players[b])-weekXp(D.players[a]));const goal=(D.plan&&+D.plan.weekly)||300;
 $("#sqIn").innerHTML=`<div class="card"><h3>🏁 Lintasan minggu ini</h3><p class="small mut" style="margin-top:0">Target bersama ${goal} XP per minggu${D.plan?"":" (atur di Study plan)"} · dihitung sejak Senin</p>
  <div class="race">${ids.map(id=>{const w=weekXp(D.players[id]),p=Math.min(100,w/goal*100);return `<div class="lane"><div class="ln" style="width:${p}%;background:${col(id)}"></div><div class="rk" style="left:${p}%">${av(id,34)}</div><span class="lx">${esc(nm(id))} · ${w} XP${p>=100?" 🏆":""}</span></div>`}).join("")}<div class="fin">🏁</div></div></div>
 <div class="grid" style="margin-top:16px">${ids.map(id=>{const p=D.players[id],ex=EX[p.exam]?EX[p.exam].short:"";
  const pts=Object.entries(p.pt||{}).sort((a,b)=>a[0]<b[0]?-1:1);
  return `<div class="card pc"><div class="ph">${av(id)}<div><b>${esc(nm(id))}${id===uid?" (kamu)":""}</b><p class="small mut" style="margin:0">${esc(lastTxt(p.last))} · 🔥 ${+p.streak||0} hari</p></div></div>
   ${strip(p)}<p class="small mut" style="margin:4px 0 10px">Aktivitas 14 hari terakhir</p>
   <div class="kv"><span>Target</span><b>${esc(ex)} ${esc(p.target||"—")}</b><span>Total XP</span><b>${+p.xp||0}</b><span>Pelajaran</span><b>${+p.lessons||0}</b><span>Kata dikuasai</span><b>${+p.cards||0}</b></div>
   <div class="rows" style="margin-top:10px">${["listening","reading","grammar","vocab"].map(k=>{const v=acc(p,k);return `<div class="row mini"><span>${k[0].toUpperCase()+k.slice(1)}</span><div class="bar"><i style="width:${v||0}%"></i></div><b>${v==null?"—":v+"%"}</b></div>`}).join("")}</div>
   ${pts.length?`<p class="small" style="margin:10px 0 0">Prediction test terbaik: ${pts.map(([t,v])=>`<b>${esc(t.replace("-pt"," T").toUpperCase())}</b> ${esc(v)}`).join(" · ")}</p>`:""}</div>`}).join("")}</div>
 ${ids.length<2?`<div class="card" style="margin-top:16px"><h3>Ajak teman</h3><p class="mut" style="margin:0">Pemilik app bisa mengundang email teman sebagai Editor lewat tombol Share. Setelah mereka membuka app dan gabung, peta mereka muncul di sini.</p></div>`:""}`}

function plan(){const P=D.plan,box=$("#sqIn");
 if(!P||editPlan){const p=P||{};box.innerHTML=`<form class="card form" id="pf" style="max-width:none"><h3>${P?"Ubah":"Buat"} study plan bersama</h3>
  <div class="g2"><label>Nama rencana<input id="pT" maxlength="60" value="${esc(p.title||"")}" placeholder="mis. Kejar IELTS 7.0 bareng"></label>
  <label>Ujian<select id="pE">${["ielts","toefl","toeic"].map(x=>`<option value="${x}" ${p.exam===x?"selected":""}>${EX[x].name}</option>`).join("")}</select></label>
  <label>Tanggal ujian / tenggat<input type="date" id="pD" value="${esc(p.end||"")}"></label>
  <label>Target XP per minggu per orang<input type="number" id="pW" min="50" max="5000" value="${esc(p.weekly||300)}"></label></div>
  <label>Fokus & kesepakatan (satu per baris)<textarea id="pF" rows="5" placeholder="Senin–Jumat: 30 menit latihan&#10;Sabtu: Prediction Test bareng&#10;Minggu: review error log">${esc((p.focus||[]).join("\n"))}</textarea></label>
  <p style="margin:0"><button class="btn p">Simpan rencana</button>${P?` <button type="button" class="btn" id="pX">Batal</button>`:""}</p></form>`;
  if(P)$("#pX").onclick=()=>{editPlan=false;render()};
  $("#pf").onsubmit=async e=>{e.preventDefault();const body={title:$("#pT").value.trim().slice(0,60)||"Study plan bersama",exam:$("#pE").value,end:$("#pD").value,weekly:Math.max(50,Math.min(5000,+$("#pW").value||300)),focus:$("#pF").value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,12).map(x=>x.slice(0,120)),by:uid,upd:Date.now()};
   try{await db.doc("plan/main").set(body);editPlan=false;D.plan=body;render()}catch(er){err="Rencana belum tersimpan. Pastikan kamu diundang sebagai Editor.";render()}};return}
 const left=P.end?dayDiff(P.end)*-1:null,ids=Object.keys(D.players);
 box.innerHTML=`<div class="plan"><div class="card ph2"><p class="small" style="margin:0;opacity:.85">${esc(EX[P.exam]?EX[P.exam].name:"")}</p><h2 style="margin:.2em 0">${esc(P.title)}</h2>
   <div class="kpis"><div><b>${left==null?"—":left<0?"selesai":left}</b><span>${left==null?"tanggal belum diatur":"hari lagi"}</span></div><div><b>${+P.weekly}</b><span>XP / minggu / orang</span></div><div><b>${ids.length}</b><span>anggota</span></div></div>
   <p style="margin:14px 0 0"><button class="btn" id="pEdit">Ubah rencana</button></p></div>
  <div class="card"><h3>Kesepakatan tim</h3>${(P.focus||[]).length?`<ul class="todo">${P.focus.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:`<p class="mut">Belum ada.</p>`}<p class="small mut" style="margin-bottom:0">Terakhir diubah oleh ${esc(nm(P.by))}</p></div></div>
  <div class="card" style="margin-top:16px"><h3>Progres minggu ini</h3><div class="rows">${ids.map(id=>{const w=weekXp(D.players[id]),p=Math.min(100,Math.round(w/P.weekly*100));return `<div class="row"><span>${av(id,26)} ${esc(nm(id))}</span><div class="bar"><i style="width:${p}%"></i></div><b>${p}%</b></div>`}).join("")}</div></div>`;
 $("#pEdit").onclick=()=>{editPlan=true;render()}}

const POOLS=[["ielts","IELTS (L & R)"],["toefl","TOEFL (R, L, W)"],["toeic","TOEIC (L & R)"],["core","Grammar & kosakata"]];
function battle(){const box=$("#sqIn");
 box.innerHTML=`<div class="ovw"><form class="card form" id="bf" style="max-width:none"><h3>⚔️ Buat battle baru</h3><p class="small mut" style="margin:0">Semua anggota mengerjakan 10 soal yang sama. Skor tertinggi menang; kalau seri, yang lebih cepat menang. Hanya percobaan pertama yang dihitung.</p>
  <label>Bank soal<select id="bP">${POOLS.map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select></label><button class="btn p">Buat & tantang tim</button></form>
  <div class="card"><h3>Skor prediction test juga bisa diadu</h3><p class="mut">Prediction Test berisi soal yang sama untuk semua orang. Kerjakan tes yang sama dengan temanmu, lalu lihat siapa unggul di tab 🏆 Papan skor.</p><button class="btn" data-go="tryout">Buka Prediction Test</button></div></div>
  <div id="bPlay" class="quiz" style="margin:16px 0"></div>
  <h3 style="margin-top:8px">Battle terbaru</h3>${D.battles.length?D.battles.map(b=>bCard(b)).join(""):`<div class="card"><p class="mut" style="margin:0">Belum ada battle. Buat yang pertama!</p></div>`}`;
 $("#bf").onsubmit=async e=>{e.preventDefault();const ex=$("#bP").value;const pool=A.ITEMS.filter(x=>x.ex===ex);const keys=pool.map(x=>[Math.random(),A.ekey(x)]).sort((a,b)=>a[0]-b[0]).slice(0,10).map(x=>x[1]);
  try{await db.collection("battles").add({by:uid,title:(POOLS.find(p=>p[0]===ex)||[])[1]+" · "+A.today(),ex,keys,n:keys.length,created:Date.now()})}catch(er){err="Battle belum tersimpan. "+errMsg(er);render()}};
 box.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>play(D.battles.find(x=>x.id===b.dataset.play)));
 box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>location.hash=b.dataset.go)}
function results(bid){return Object.entries(D.scores).map(([id,v])=>[id,v&&v.battles&&v.battles[bid]]).filter(x=>x[1]).sort((a,b)=>b[1].score-a[1].score||a[1].sec-b[1].sec)}
function bCard(b){const rs=results(b.id),mine=rs.find(r=>r[0]===uid);
 return `<details class="sec bc" ${!mine||b===D.battles[0]?"open":""}><summary><h3>${esc(b.title||"Battle")}</h3><span class="small mut">oleh ${esc(nm(b.by))} · ${rs.length} pemain${mine?` · skormu ${mine[1].score}/${mine[1].max}`:""}</span></summary><div class="secb">
  ${mine?"":`<p><button class="btn p" data-play="${esc(b.id)}">Main sekarang (${+b.n||10} soal)</button></p>`}
  ${rs.length?`<ol class="lb">${rs.map(([id,r],i)=>`<li class="${id===uid?"me":""}"><span class="pos">${i===0?"👑":i+1}</span>${av(id,30)}<b>${esc(nm(id))}</b><span>${r.score}/${r.max}</span><span class="mut small">${Math.floor(r.sec/60)}:${String(r.sec%60).padStart(2,"0")}</span></li>`).join("")}</ol>`:`<p class="mut small">Belum ada yang main.</p>`}</div></details>`}
function play(b){if(!b)return;const items=(b.keys||[]).map(k=>A.IKEY[k]).filter(Boolean);if(!items.length){err="Soal battle ini tidak tersedia di versi app ini.";render();return}
 playing=b.id;const box=$("#bPlay");box.scrollIntoView({behavior:"smooth"});const t0=Date.now();
 A.quiz(box,items,{title:"Battle",noNav:true,end:async(sc)=>{const sec=Math.round((Date.now()-t0)/1000);A.touch(sc*10+20);
  const cur=(D.scores[uid]&&D.scores[uid].battles)||{};if(cur[b.id]){playing=null;return}
  const all={...cur,[b.id]:{score:sc,max:items.length,sec,d:A.today()}};const keep=Object.entries(all).sort((x,y)=>(y[1].d>x[1].d?1:-1)).slice(0,60);
  try{await db.doc("scores/"+uid).set({battles:Object.fromEntries(keep)})}catch(er){err="Skor battle belum tersimpan."}push(false);
  },onDone:()=>{const p=document.createElement("p");p.innerHTML=`<button class="btn p">Lihat papan battle</button>`;box.append(p);p.firstChild.onclick=()=>{playing=null;render()}}})}

function board(){const ids=Object.keys(D.players),PT=window.PT||{};
 const tests=["ielts","toefl","toeic"].flatMap(x=>(PT[x]||[]).map(t=>[t.id,`${EX[x].short} T${t.n}`]));
 const cols=[["wk","XP minggu ini",id=>weekXp(D.players[id])],["xp","Total XP",id=>+D.players[id].xp||0],
  ...["ielts","toefl","toeic"].flatMap(x=>[["pre-"+x,`Pre-test ${EX[x].short}`,id=>(D.players[id].pre||{})[x]],["post-"+x,`Post-test ${EX[x].short}`,id=>(D.players[id].post||{})[x]]]),
  ...tests.map(([tid,l])=>[tid,"Prediction "+l,id=>(D.players[id].pt||{})[tid]])].filter(c=>ids.some(id=>c[2](id)!=null&&c[2](id)!==0||c[0]==="wk"||c[0]==="xp"));
 const best=c=>Math.max(...ids.map(id=>+c[2](id)||0));
 const fmt=(c,v)=>v==null?"—":String(c[0]).startsWith("pre")||String(c[0]).startsWith("post")?v+"%":v;
 $("#sqIn").innerHTML=`<div class="card"><h3>🏆 Papan skor tim</h3><p class="small mut" style="margin-top:0">👑 = tertinggi di kolom itu. Pre/post-test dalam persen benar; prediction test dalam skor ujian (band/skala).</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Anggota</th>${cols.map(c=>`<th class="n">${esc(c[1])}</th>`).join("")}</tr></thead><tbody>${ids.map(id=>`<tr><td>${av(id,26)} <b>${esc(nm(id))}</b></td>${cols.map(c=>{const v=c[2](id),b=best(c);return `<td class="n">${v!=null&&+v===b&&b>0&&ids.length>1?"👑 ":""}${esc(fmt(c,v))}</td>`}).join("")}</tr>`).join("")}</tbody></table></div></div>`}

window.SQUAD={show};
init().then(()=>{if(visible())render()});
if(location.hash==="#squad")show();
}
