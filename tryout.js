/* =========================================================
   PREDICTION TEST (try-out) + LEMBAR JAWABAN untuk buku latihan sendiri
   Data tes ada di pt-*.js (window.PT). Helper dari index.html (window.APP).
   ========================================================= */
{
const A=window.APP, PT=window.PT||{ielts:[],toefl:[],toeic:[]};
const $=s=>document.querySelector(s), esc=A.esc, EXIDS=["ielts","toefl","toeic"];
const st=()=>{const S=A.state();S.pt=S.pt||{attempts:[]};S.sheets=S.sheets||[];S.keys=S.keys||{};return S};
const LEVEL=n=>n<=3?"Dasar":n<=6?"Menengah":"Lanjut";
const TOTAL=8;
const FORMAT={ielts:["Listening · 40 soal · 30 menit","Reading · 40 soal · 60 menit","Writing · 2 tugas · 60 menit","Speaking · 3 part · 11–14 menit"],
 toefl:["Reading · ±50 item · 30 menit","Listening · ±47 item · 29 menit","Writing · 12 item · 23 menit","Speaking · 11 item · 8 menit"],
 toeic:["Listening · 100 soal · 45 menit","Reading · 100 soal · 75 menit"]};
const RULES=["Timer berjalan otomatis per bagian; saat habis, jawaban langsung dikumpulkan.","Bagian yang sudah dikumpulkan tidak bisa dibuka lagi.","Audio diputar sekali seperti ujian asli (tombol putar ulang darurat tersedia, tetapi hindari).","Progres tersimpan otomatis — jika halaman tertutup, tes bisa dilanjutkan.","Writing & Speaking dinilai dengan penilaian diri berdasarkan kriteria resmi; skor dari tutor bisa dimasukkan."];

/* ---------- scoring ---------- */
const T_IL=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[11,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
const T_IR=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
const tab=(t,raw,max)=>{const r=Math.round(raw*40/max);return t.find(x=>r>=x[0])[1]};
const ieltsRound=x=>{const f=Math.floor(x),d=x-f;return d<.25?f:d<.75?f+.5:f+1};
const half=x=>Math.round(x*2)/2, r5=x=>Math.round(x/5)*5, clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
const toeicL=(raw,max)=>{const r=raw*100/max;return raw===0?5:clamp(5,495,r5(r*5+10))};
const toeicR=(raw,max)=>{const r=raw*100/max;return raw===0?5:clamp(5,495,r5(r*5-15))};
const toeflBand=p=>clamp(1,6,half(1+p*5));
const TOEFL120={6:118,5.5:110,5:100,4.5:88,4:76,3.5:62,3:48,2.5:36,2:26,1.5:16,1:8};
const recBand=(ex,sid,raw,max)=>ex==="ielts"?(sid==="L"?tab(T_IL,raw,max):tab(T_IR,raw,max)):ex==="toeic"?(sid==="L"?toeicL(raw,max):toeicR(raw,max)):toeflBand(raw/max);
const CRIT={ielts:{W:["Task Achievement / Response","Coherence & Cohesion","Lexical Resource","Grammatical Range & Accuracy"],S:["Fluency & Coherence","Lexical Resource","Grammatical Range & Accuracy","Pronunciation"],scale:[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9]},
 toefl:{W:["Isi & pengembangan ide","Organisasi","Kosakata","Grammar"],S:["Kelancaran","Isi & relevansi","Kosakata & grammar","Pelafalan"],scale:[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6]}};
const overallTxt=(ex,b)=>{
 if(ex==="toeic"){const tot=(b.L||0)+(b.R||0);return {main:String(tot),sub:`Listening ${b.L} + Reading ${b.R} (skala 10–990)`}}
 const vals=["L","R","W","S"].map(k=>b[k]).filter(v=>v!=null);if(!vals.length)return {main:"—",sub:""};
 const avg=vals.reduce((a,c)=>a+c,0)/vals.length;
 if(ex==="ielts"){const o=ieltsRound(avg);return {main:o.toFixed(1),sub:vals.length<4?"Overall sementara (hanya bagian yang sudah dinilai)":"Overall band IELTS"}}
 const o=half(avg);return {main:o.toFixed(1),sub:`Skala 1–6 · setara ±${TOEFL120[o]||"—"}/120`}};

/* ---------- answer helpers ---------- */
const kindOf=q=>q.words?"order":q.ans?"gap":"mc";
const isRight=(q,v)=>{if(v==null||v==="")return false;const k=kindOf(q);if(k==="mc")return +v===q.a;if(k==="gap")return A.gapOK(q,v);return A.norm(v)===A.norm(q.ans)};
const rightTxt=q=>{const k=kindOf(q);return k==="mc"?q.o[q.a]:k==="gap"?q.ans[0]:q.ans};
const yourTxt=(q,v)=>v==null||v===""?"(kosong)":kindOf(q)==="mc"?q.o[+v]:String(v);
const flatQs=sec=>{const out=[];sec.parts.forEach((p,pi)=>p.qs.forEach((q,qi)=>out.push({q,pi,qi,n:out.length+1})));return out};
const getT=id=>EXIDS.flatMap(x=>PT[x]||[]).find(t=>t.id===id);

/* ---------- timer ---------- */
let tick=null;
function startClock(el,endsAt,onEnd){clearInterval(tick);const f=()=>{const s=Math.round((endsAt-Date.now())/1000);el.textContent=A.mmss(Math.max(0,s));el.classList.toggle("low",s<300);if(s<=0){clearInterval(tick);onEnd()}};f();tick=setInterval(f,1000)}

/* ---------- home ---------- */
let view={tab:null};
function show(){const S=st();if(!view.tab)view.tab=S.ex||"ielts";
 const B=$("#toBox");
 const chips=[...EXIDS.map(x=>[x,A.EX[x].short]),["sheet","Lembar jawaban (buku latihanmu)"]];
 let h=`<div class="chips">${chips.map(([k,t])=>`<button class="chip ${k===view.tab?"on":""}" data-tt="${k}">${t}</button>`).join("")}</div>`;
 if(S.ptRun){const t=getT(S.ptRun.tid);if(t)h+=`<div class="card resume"><b>Tes sedang berjalan:</b> ${esc(t.title)} — bagian ${esc(t.sections[Math.min(S.ptRun.si,t.sections.length-1)].name)}. <button class="btn p" data-resume>Lanjutkan</button> <button class="btn" data-abandon>Batalkan tes</button></div>`}
 if(view.tab==="sheet"){B.innerHTML=h;sheetHome();bindChips();return}
 const ex=view.tab,list=PT[ex]||[];
 h+=`<div class="ovw"><div class="card"><h3>Format try-out ${A.EX[ex].short}</h3><ul class="lst">${FORMAT[ex].map(f=>`<li>${f}</li>`).join("")}</ul><p class="small mut" style="margin-bottom:0">Level: Tes 1–3 Dasar · 4–6 Menengah · 7–8 Lanjut</p></div>
  <div class="card"><h3>Aturan seperti ujian asli</h3><ul class="lst small">${RULES.map(r=>`<li>${r}</li>`).join("")}</ul></div></div>
  <div class="grid">${Array.from({length:TOTAL},(_,i)=>{const n=i+1,t=list.find(x=>x.n===n),at=S.pt.attempts.filter(a=>t&&a.tid===t.id),best=at.length?at.map(a=>parseFloat(a.overall)).filter(x=>!isNaN(x)).sort((x,y)=>x-y).slice(-1)[0]:null;
   return `<div class="card ptc ${t?"":"lock"}"><p class="small mut" style="margin:0">Level ${LEVEL(n)}</p><h3 style="margin:.2em 0">Prediction Test ${n}</h3>
    ${t?`<p class="small" style="margin:0 0 10px">${at.length?`Dikerjakan ${at.length}× · terbaik <b>${esc(best)}</b>`:"Belum dikerjakan"}</p><button class="btn p" data-start="${t.id}">${at.length?"Kerjakan ulang":"Mulai"}</button>`:`<p class="small mut" style="margin:0 0 10px">Sedang disusun — akan ditambahkan.</p><button class="btn" disabled>Segera</button>`}</div>`}).join("")}</div>`;
 h+=`<div class="card" style="margin-top:16px"><h3>Riwayat prediction score</h3>${historyHTML()}</div>`;
 B.innerHTML=h;bindChips()}
function bindChips(){const B=$("#toBox");
 B.querySelectorAll("[data-tt]").forEach(c=>c.onclick=()=>{view.tab=c.dataset.tt;show()});
 const r=B.querySelector("[data-resume]");if(r)r.onclick=()=>enter();
 const ab=B.querySelector("[data-abandon]");if(ab)ab.onclick=()=>{if(ab.dataset.arm){st().ptRun=null;A.save();show()}else{ab.dataset.arm=1;ab.textContent="Klik lagi untuk membatalkan"}};
 B.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>intro(getT(b.dataset.start)));
 B.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{const a=st().pt.attempts[+b.dataset.rev];reviewPage(getT(a.tid),a)})}

function intro(t){const B=$("#toBox");
 B.innerHTML=`<div class="card quiz"><p class="small mut" style="margin:0">${A.EX[t.ex].short} · Level ${t.level}</p><h2>${esc(t.title)}</h2>
  <table><tbody>${t.sections.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${s.type==="rec"?flatQs(s).length+" soal":s.type==="write"?s.tasks.length+" tugas":s.tasks.length+" part"}</td><td class="n">${s.minutes?s.minutes+" menit":"±"+Math.round(s.tasks.reduce((a,k)=>a+(k.prep||0)+k.talk,0)/60)+" menit"}</td></tr>`).join("")}</tbody></table>
  <h3 style="margin-top:16px">Sebelum mulai</h3><ul class="lst"><li>Pakai headset dan cek suara: <button class="btn" data-test-audio>▶ Tes audio</button></li><li>Ruangan tenang, siapkan kertas coretan</li><li>Sediakan waktu ±3 jam tanpa gangguan (IELTS)</li></ul>
  <p><button class="btn p" data-go-test>Mulai tes</button> <button class="btn" data-back>Kembali</button></p></div>`;
 B.querySelector("[data-test-audio]").onclick=()=>A.speak("N: This is a sound check. If you can hear this clearly, you are ready to begin.");
 B.querySelector("[data-back]").onclick=show;
 B.querySelector("[data-go-test]").onclick=()=>{st().ptRun={tid:t.id,si:0,part:0,ans:{},flags:{},played:{},endsAt:null,w:[],sp:0,res:{}};A.save();enter()}}

/* ---------- runner ---------- */
function enter(){const S=st(),R=S.ptRun,t=getT(R.tid);if(!t){S.ptRun=null;A.save();return show()}
 window.scrollTo(0,0);
 if(R.si>=t.sections.length)return report(t);
 const sec=t.sections[R.si];
 if(sec.minutes&&!R.endsAt){R.endsAt=Date.now()+sec.minutes*60000;A.save()}
 if(sec.type==="rec")recView(t,sec);else if(sec.type==="write")writeView(t,sec);else speakView(t,sec)}
function nextSection(t,sec){const R=st().ptRun;clearInterval(tick);try{speechSynthesis.cancel()}catch(e){}
 if(sec.type==="rec"){const a=R.ans[sec.id]||{};const qs=flatQs(sec);const raw=qs.filter(x=>isRight(x.q,a[x.n])).length;R.res[sec.id]={raw,max:qs.length}}
 R.si++;R.part=0;R.endsAt=null;R.sp=0;A.save();A.touch(30);enter()}
function endBtn(btn,fn){btn.onclick=()=>{if(btn.dataset.arm)return fn();btn.dataset.arm=1;btn.textContent="Yakin? Klik lagi untuk mengumpulkan";setTimeout(()=>{if(btn.isConnected){delete btn.dataset.arm;btn.textContent=btn.dataset.l}},4000)}}

function recView(t,sec){const R=st().ptRun,B=$("#toBox"),a=R.ans[sec.id]||(R.ans[sec.id]={}),fl=R.flags[sec.id]||(R.flags[sec.id]={});
 const qs=flatQs(sec),off=[];let c=0;sec.parts.forEach((p,i)=>{off[i]=c;c+=p.qs.length});
 const p=sec.parts[R.part],isL=sec.id==="L"&&p.au,pk=sec.id+R.part;
 B.innerHTML=`<div class="tohead"><b>${esc(t.title)} · ${esc(sec.name)}</b><span class="timer" id="toT"></span><button class="btn p" id="toEnd" data-l="Kumpulkan ${esc(sec.name)}">Kumpulkan ${esc(sec.name)}</button></div>
 <div class="chips" style="margin-top:12px">${sec.parts.map((x,i)=>`<button class="chip ${i===R.part?"on":""}" data-part="${i}">${esc(x.title)}</button>`).join("")}</div>
 <div class="tobody ${p.p&&sec.id==="R"?"two":""}">
  <div class="toleft"><p class="instr">${esc(p.instr)}</p>${p.note?`<p><b>${esc(p.note)}</b></p>`:""}
   ${isL?`<p><button class="btn ${R.played[pk]?"":"p"}" id="toPlay">${R.played[pk]?"↻ Putar ulang (darurat)":"▶ Putar audio "+esc(p.title)}</button> <span class="small mut">${R.played[pk]?"Di ujian asli audio hanya sekali.":"Baca soal dulu, lalu putar. Audio hanya sekali."}</span></p>`:""}
   ${p.p?`<div class="passage tall">${esc(p.p)}</div>`:""}</div>
  <div class="toright">${p.qs.map((q,qi)=>{const n=off[R.part]+qi+1,v=a[n],k=kindOf(q);
   return `${q.h?`<p class="qh">${esc(q.h)}</p>`:""}<div class="tq" id="q${n}"><div class="tqn"><b>${n}</b><button class="flag ${fl[n]?"on":""}" data-flag="${n}" title="Tandai ragu">⚑</button></div><div class="tqb"><p>${esc(q.q)}</p>
    ${k==="mc"?`<div class="tqo">${q.o.map((o,oi)=>`<button class="o ${v!=null&&+v===oi?"sel":""}" data-n="${n}" data-v="${oi}">${esc(o)}</button>`).join("")}</div>`:
      k==="gap"?`<input class="tin" data-n="${n}" value="${esc(v||"")}" autocomplete="off" placeholder="Jawaban">`:
      `<input class="tin" data-n="${n}" value="${esc(v||"")}" placeholder="Ketik kalimat lengkap"><p class="small mut">Kata: ${q.words.map(esc).join(" · ")}</p>`}</div></div>`}).join("")}
   <p style="text-align:end">${R.part<sec.parts.length-1?`<button class="btn" data-part="${R.part+1}">${esc(sec.parts[R.part+1].title)} →</button>`:""}</p></div></div>
 <div class="togrid">${qs.map(x=>`<button class="gn ${a[x.n]!=null&&a[x.n]!==""?"done":""} ${fl[x.n]?"fl":""}" data-jump="${x.n}" data-pi="${x.pi}">${x.n}</button>`).join("")}<span class="small mut">${Object.values(a).filter(v=>v!==""&&v!=null).length}/${qs.length} terjawab · ⚑ ditandai</span></div>`;
 startClock($("#toT"),R.endsAt,()=>nextSection(t,sec));
 const btn=$("#toEnd");endBtn(btn,()=>nextSection(t,sec));
 B.querySelectorAll("[data-part]").forEach(b=>b.onclick=()=>{R.part=+b.dataset.part;A.save();recView(t,sec);window.scrollTo(0,0)});
 B.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{const pi=+b.dataset.pi;if(pi!==R.part){R.part=pi;A.save();recView(t,sec)}const el=$("#q"+b.dataset.jump);if(el)el.scrollIntoView({block:"center"})});
 B.querySelectorAll(".o").forEach(b=>b.onclick=()=>{a[b.dataset.n]=b.dataset.v;A.save();b.parentNode.querySelectorAll(".o").forEach(x=>x.classList.toggle("sel",x===b));grid()});
 B.querySelectorAll(".tin").forEach(i=>i.oninput=()=>{a[i.dataset.n]=i.value;A.save();grid()});
 B.querySelectorAll("[data-flag]").forEach(b=>b.onclick=()=>{const n=b.dataset.flag;fl[n]=!fl[n];A.save();b.classList.toggle("on",!!fl[n]);grid()});
 const pl=$("#toPlay");if(pl)pl.onclick=()=>{A.speak(p.au);R.played[pk]=1;A.save();pl.textContent="↻ Putar ulang (darurat)";pl.classList.remove("p")};
 function grid(){B.querySelectorAll(".gn").forEach(g=>{const n=g.dataset.jump;g.classList.toggle("done",a[n]!=null&&a[n]!=="");g.classList.toggle("fl",!!fl[n])});const s=B.querySelector(".togrid .small");if(s)s.textContent=`${Object.values(a).filter(v=>v!==""&&v!=null).length}/${qs.length} terjawab · ⚑ ditandai`}}

function writeView(t,sec){const R=st().ptRun,B=$("#toBox");R.wt=R.wt||0;const i=R.wt,task=sec.tasks[i];
 const wc=s=>(String(s||"").trim().match(/\S+/g)||[]).length;
 B.innerHTML=`<div class="tohead"><b>${esc(t.title)} · Writing</b><span class="timer" id="toT"></span><button class="btn p" id="toEnd" data-l="Kumpulkan Writing">Kumpulkan Writing</button></div>
  <div class="chips" style="margin-top:12px">${sec.tasks.map((k,j)=>`<button class="chip ${j===i?"on":""}" data-wt="${j}">${esc(k.title.split(" (")[0])} · ${wc(R.w[j])} kata</button>`).join("")}</div>
  <div class="tobody two"><div class="toleft"><p class="instr">${esc(task.title)}</p><div class="passage tall">${esc(task.w)}</div></div>
  <div class="toright"><textarea id="wTa" rows="18" style="width:100%" placeholder="Tulis jawabanmu…">${esc(R.w[i]||"")}</textarea><p class="small mut"><span id="wC">${wc(R.w[i])}</span> kata · minimal ${task.min}</p></div></div>`;
 startClock($("#toT"),R.endsAt,()=>nextSection(t,sec));endBtn($("#toEnd"),()=>nextSection(t,sec));
 const ta=$("#wTa");ta.oninput=()=>{R.w[i]=ta.value;$("#wC").textContent=wc(ta.value);A.save()};
 B.querySelectorAll("[data-wt]").forEach(b=>b.onclick=()=>{R.wt=+b.dataset.wt;A.save();writeView(t,sec)})}

function speakView(t,sec){const R=st().ptRun,B=$("#toBox"),task=sec.tasks[R.sp];
 B.innerHTML=`<div class="tohead"><b>${esc(t.title)} · Speaking — ${esc(task.title)}</b><span class="timer" id="spT">${A.mmss(task.prep||task.talk)}</span><span class="small mut">${R.sp+1}/${sec.tasks.length}</span></div>
  <div class="card quiz" style="margin-top:12px">
  ${task.s?`<div class="passage">${esc(task.s)}</div>`:""}
  ${task.qs?`<ol class="lst">${task.qs.map((q,k)=>`<li style="margin:8px 0">${esc(q)} <button class="btn" data-sq="${k}" style="min-height:36px;padding:4px 10px">▶</button></li>`).join("")}</ol><p class="small mut">Putar setiap pertanyaan seolah penguji bertanya, lalu jawab keras-keras 2–4 kalimat.</p>`:""}
  <p>${task.prep?`<button class="btn" id="spP">Persiapan ${A.mmss(task.prep)}</button> `:""}<button class="btn p" id="spK">Mulai bicara ${A.mmss(task.talk)}</button></p>
  <textarea rows="3" style="width:100%" placeholder="Catatan (opsional)"></textarea>
  <p class="small mut">Rekam jawabanmu dengan aplikasi perekam HP. Kamu akan menilai rekamannya di laporan akhir.</p>
  <p style="text-align:end"><button class="btn p" id="spN">${R.sp<sec.tasks.length-1?"Lanjut ke "+esc(sec.tasks[R.sp+1].title.split(" (")[0]):"Selesai Speaking"}</button></p></div>`;
 let T=null;const run=s=>{T&&T.stop();T=A.timerCtl($("#spT"),s);T.start()};
 if(task.prep)$("#spP").onclick=()=>run(task.prep);$("#spK").onclick=()=>run(task.talk);
 B.querySelectorAll("[data-sq]").forEach(b=>b.onclick=()=>A.speak("W: "+task.qs[+b.dataset.sq]));
 $("#spN").onclick=()=>{T&&T.stop();if(R.sp<sec.tasks.length-1){R.sp++;A.save();speakView(t,sec)}else nextSection(t,sec)}}

/* ---------- report ---------- */
function report(t){const R=st().ptRun,B=$("#toBox"),ex=t.ex,cr=CRIT[ex];
 const b={};t.sections.forEach(s=>{if(s.type==="rec"){const r=R.res[s.id];b[s.id]=recBand(ex,s.id,r.raw,r.max)}});
 const wSec=t.sections.find(s=>s.type==="write"),sSec=t.sections.find(s=>s.type==="speak");
 const sel=(name)=>`<select data-c="${name}"><option value="">—</option>${cr.scale.map(v=>`<option>${v}</option>`).join("")}</select>`;
 const wc=s=>(String(s||"").trim().match(/\S+/g)||[]).length;
 B.innerHTML=`<div class="card"><h2>Laporan ${esc(t.title)}</h2>
  <div class="grid">${t.sections.filter(s=>s.type==="rec").map(s=>{const r=R.res[s.id];return `<div class="card sc"><p class="small mut" style="margin:0">${esc(s.name)}</p><p class="big">${b[s.id]}</p><p class="small" style="margin:0">${r.raw}/${r.max} benar</p></div>`}).join("")}</div>
  ${wSec&&cr?`<h3 style="margin-top:20px">Writing — nilai dirimu</h3><p class="small mut">Bandingkan tulisanmu dengan kriteria. Jujur lebih berguna daripada optimis. Jika ada skor dari tutor, isi kolom skor tutor saja.</p>
   ${wSec.tasks.map((k,j)=>`<details class="sec" open><summary><h3>${esc(k.title.split(" (")[0])}</h3><span class="small mut">${wc(R.w[j])} kata${wc(R.w[j])<k.min?" · di bawah minimal (kurangi skor Task Achievement)":""}</span></summary><div class="secb"><div class="passage">${esc(R.w[j]||"(kosong)")}</div><div class="crit">${cr.W.map((c,ci)=>`<label>${c}${sel("w"+j+"_"+ci)}</label>`).join("")}</div></div></details>`).join("")}
   <label style="max-width:320px">Skor Writing dari tutor (opsional)<input data-c="wTutor" inputmode="decimal" placeholder="mis. 6.0"></label>`:""}
  ${sSec&&cr?`<h3 style="margin-top:20px">Speaking — nilai rekamanmu</h3><div class="crit">${cr.S.map((c,ci)=>`<label>${c}${sel("s_"+ci)}</label>`).join("")}</div><label style="max-width:320px;margin-top:10px">Skor Speaking dari tutor (opsional)<input data-c="sTutor" inputmode="decimal" placeholder="mis. 6.5"></label>`:""}
  <div class="card overall" id="ovBox"></div>
  <p><button class="btn p" id="saveRes">Simpan hasil</button> <button class="btn" id="revBtn">Lihat pembahasan</button></p><div id="revBox"></div></div>`;
 const val=k=>{const e=B.querySelector(`[data-c="${k}"]`);return e&&e.value!==""?parseFloat(e.value):null};
 const calc=()=>{const o={...b};
  if(wSec&&cr){const tut=val("wTutor");if(tut!=null)o.W=tut;else{const ts=wSec.tasks.map((k,j)=>{const v=cr.W.map((_,ci)=>val("w"+j+"_"+ci));return v.includes(null)?null:Math.floor(v.reduce((a,c)=>a+c,0)/4*2)/2});
   if(!ts.includes(null)){const w=wSec.tasks.map(k=>k.weight||1);o.W=half(ts.reduce((a,c,i)=>a+c*w[i],0)/w.reduce((a,c)=>a+c,0))}}}
  if(sSec&&cr){const tut=val("sTutor");if(tut!=null)o.S=tut;else{const v=cr.S.map((_,ci)=>val("s_"+ci));if(!v.includes(null))o.S=Math.floor(v.reduce((a,c)=>a+c,0)/4*2)/2}}
  const ov=overallTxt(ex,o);
  $("#ovBox").innerHTML=`<p class="small mut" style="margin:0">Prediction score</p><p class="big">${ov.main}</p><p class="small" style="margin:0">${ov.sub}</p><p class="small" style="margin:.4em 0 0">${["L","R","W","S"].filter(k=>o[k]!=null).map(k=>`${({L:"Listening",R:"Reading",W:"Writing",S:"Speaking"})[k]} ${o[k]}`).join(" · ")}</p>${advice(ex,o)}`;
  return {o,ov}};
 B.querySelectorAll("select,input").forEach(e=>e.oninput=calc);calc();
 $("#revBtn").onclick=()=>{$("#revBox").innerHTML=reviewHTML(t,R.ans);$("#revBox").scrollIntoView({behavior:"smooth"})};
 $("#saveRes").onclick=()=>{const {o,ov}=calc();const S=st();S.pt.attempts.push({tid:t.id,ex,n:t.n,d:A.today(),b:o,overall:ov.main,ans:R.ans});S.ptRun=null;window.GAME&&GAME.count("tests");A.touch(100);A.save();
  B.querySelector("#saveRes").outerHTML=`<span class="mark">Tersimpan ✓ — lihat di riwayat Prediction Test & Evaluasi.</span> <button class="btn" id="backHome">Kembali ke daftar tes</button>`;$("#backHome").onclick=show}}
function advice(ex,o){const ks=["L","R","W","S"].filter(k=>o[k]!=null);if(ks.length<2)return"";const lo=ks.sort((x,y)=>o[x]-o[y])[0];
 const nm={L:"Listening",R:"Reading",W:"Writing",S:"Speaking"};return `<p class="small" style="margin:.6em 0 0">Fokus berikutnya: <b>${nm[lo]}</b> — buka menu Ujian → ${nm[lo]} dan latih tipe soal yang paling banyak salah di pembahasan.</p>`}
function reviewHTML(t,ans){return t.sections.filter(s=>s.type==="rec").map(sec=>{const a=ans[sec.id]||{};let n=0;
 return `<h3 style="margin-top:20px">Pembahasan ${esc(sec.name)}</h3>`+sec.parts.map(p=>`<details class="sec"><summary><h3>${esc(p.title)}</h3><span class="small mut">${p.qs.filter((q,i)=>isRight(q,a[n+i+1])).length}/${p.qs.length} benar</span></summary><div class="secb">
  ${p.au?`<details><summary class="small">Transkrip audio</summary><div class="passage">${esc(p.au.split("|").join("\n"))}</div></details>`:""}
  <table class="stack"><thead><tr><th>No</th><th>Soal</th><th>Jawabanmu</th><th>Kunci</th><th>Penjelasan</th></tr></thead><tbody>${p.qs.map(q=>{n++;const ok=isRight(q,a[n]);return `<tr><td>${ok?"✅":"❌"} ${n}</td><td>${esc(q.q)}</td><td>${esc(yourTxt(q,a[n]))}</td><td><b>${esc(rightTxt(q))}</b></td><td class="mut">${esc(q.e||"")}</td></tr>`}).join("")}</tbody></table></div></details>`).join("")}).join("")}
function reviewPage(t,a){if(!t)return;$("#toBox").innerHTML=`<div class="card"><h2>Pembahasan ${esc(t.title)}</h2><p class="small mut">${a.d} · Prediction score ${esc(a.overall)}</p><p><button class="btn" id="bk">← Kembali</button></p>${reviewHTML(t,a.ans)}</div>`;$("#bk").onclick=show;window.scrollTo(0,0)}
function historyHTML(){const S=st();const rows=S.pt.attempts.map((a,i)=>{const t=getT(a.tid);return `<tr><td>${a.d}</td><td>${A.EX[a.ex].short} · Test ${a.n}</td><td>${["L","R","W","S"].filter(k=>a.b[k]!=null).map(k=>k+" "+a.b[k]).join(" · ")}</td><td class="n"><b>${esc(a.overall)}</b></td><td>${t?`<button class="btn" data-rev="${i}" style="min-height:36px;padding:4px 10px">Pembahasan</button>`:""}</td></tr>`}).reverse();
 const sh=S.sheets.map(s=>`<tr><td>${s.d}</td><td>📄 ${esc(s.name)} (${esc(s.tplName)})</td><td>${s.raw}/${s.n} benar</td><td class="n"><b>${esc(s.score)}</b></td><td></td></tr>`).reverse();
 return rows.length+sh.length?`<div class="scroll"><table class="stack"><thead><tr><th>Tanggal</th><th>Tes</th><th>Rincian</th><th>Skor</th><th></th></tr></thead><tbody>${[...rows,...sh].join("")}</tbody></table></div>`:`<p class="mut">Belum ada hasil.</p>`}

/* ---------- LEMBAR JAWABAN (buku latihan sendiri) ---------- */
const TPL=[{id:"ieltsL",name:"IELTS Listening",n:40,min:30},{id:"ieltsR",name:"IELTS Academic Reading",n:40,min:60},{id:"toeicL",name:"TOEIC Listening",n:100,min:45},{id:"toeicR",name:"TOEIC Reading",n:100,min:75},{id:"custom",name:"Lainnya (jumlah bebas)",n:50,min:60}];
const sheetScore=(tpl,raw,n)=>tpl==="ieltsL"?"Band "+tab(T_IL,raw,n):tpl==="ieltsR"?"Band "+tab(T_IR,raw,n):tpl==="toeicL"?toeicL(raw,n)+"/495":tpl==="toeicR"?toeicR(raw,n)+"/495":Math.round(raw/n*100)+"%";
function sheetHome(){const S=st(),B=$("#toBox"),names=Object.keys(S.keys).map(k=>k.split("|")[0]);
 if(S.sheetRun)return sheetRun();
 B.insertAdjacentHTML("beforeend",`<div class="ovw"><div class="card"><h3>Kerjakan tes dari buku latihanmu</h3><ol class="lst"><li>Siapkan buku/PDF tes dan audionya.</li><li>Pilih format & mulai timer di sini.</li><li>Isi jawabanmu di lembar jawaban.</li><li>Masukkan kunci jawaban dari buku (cukup sekali — tersimpan untuk pengerjaan ulang).</li><li>Dapatkan skor & band prediksi.</li></ol>
  <p class="small mut">Cocok untuk buku latihan IELTS/TOEIC milikmu sendiri, cetak maupun PDF.</p></div>
  <form class="card form" id="shForm"><label>Nama tes (mis. "Cambridge 15 – Test 1 Listening")<input id="shName" list="shNames" required><datalist id="shNames">${[...new Set(names)].map(n=>`<option value="${esc(n)}">`).join("")}</datalist></label>
  <label>Format<select id="shTpl">${TPL.map(x=>`<option value="${x.id}">${x.name} (${x.n} soal · ${x.min} mnt)</option>`).join("")}</select></label>
  <div id="shCustom" hidden style="display:grid;gap:10px;grid-template-columns:1fr 1fr"><label>Jumlah soal<input id="shN" type="number" min="1" max="200" value="50"></label><label>Waktu (menit)<input id="shM" type="number" min="1" max="240" value="60"></label></div>
  <button class="btn p">Mulai lembar jawaban</button></form></div>`);
 const tp=$("#shTpl"),cu=$("#shCustom");tp.onchange=()=>cu.hidden=tp.value!=="custom";
 $("#shForm").onsubmit=e=>{e.preventDefault();const tpl=TPL.find(x=>x.id===tp.value);const n=tpl.id==="custom"?clamp(1,200,+$("#shN").value||50):tpl.n,min=tpl.id==="custom"?clamp(1,240,+$("#shM").value||60):tpl.min;
  S.sheetRun={name:$("#shName").value.trim(),tpl:tpl.id,tplName:tpl.name,n,endsAt:Date.now()+min*60000,ans:{}};A.save();show()}}
function sheetRun(){const S=st(),R=S.sheetRun,B=$("#toBox");
 B.insertAdjacentHTML("beforeend",`<div class="tohead"><b>📄 ${esc(R.name)}</b><span class="timer" id="toT"></span><button class="btn p" id="toEnd" data-l="Selesai & masukkan kunci">Selesai & masukkan kunci</button></div>
  <div class="sheet">${Array.from({length:R.n},(_,i)=>`<label class="sc1"><b>${i+1}</b><input data-sh="${i+1}" value="${esc(R.ans[i+1]||"")}" autocomplete="off"></label>`).join("")}</div>
  <p class="small mut">Tulis jawaban persis seperti di buku (huruf, kata, atau angka). Huruf besar/kecil tidak berpengaruh.</p><div id="keyBox"></div>`);
 B.querySelectorAll("[data-sh]").forEach(i=>i.oninput=()=>{R.ans[i.dataset.sh]=i.value;A.save()});
 const fin=()=>{clearInterval(tick);const k=S.keys[R.name+"|"+R.tpl]||[];
  $("#keyBox").innerHTML=`<div class="card" style="margin-top:16px"><h3>Kunci jawaban</h3><p class="small mut">Satu jawaban per baris (atau dipisah koma). Jika ada beberapa jawaban benar, pisahkan dengan "/" — mis. <code>colour/color</code>.</p><textarea id="keyTa" rows="10" style="width:100%">${esc(k.join("\n"))}</textarea><p><button class="btn p" id="grade">Nilai</button></p><div id="shRes"></div></div>`;
  $("#keyBox").scrollIntoView({behavior:"smooth"});
  $("#grade").onclick=()=>{const raw=$("#keyTa").value;const keys=(raw.includes("\n")?raw.split("\n"):raw.split(",")).map(x=>x.trim()).filter((x,i,arr)=>x!==""||i<arr.length-1);
   if(keys.filter(Boolean).length<R.n){$("#shRes").innerHTML=`<p class="mark">Kunci baru ${keys.filter(Boolean).length} dari ${R.n} soal. Lengkapi dulu.</p>`;return}
   let ok=0;const wrong=[];for(let i=1;i<=R.n;i++){const key=keys[i-1]||"";const good=key.split("/").some(k=>A.norm(k)&&A.norm(k)===A.norm(R.ans[i]||""));if(good)ok++;else wrong.push([i,R.ans[i]||"(kosong)",key])}
   const score=sheetScore(R.tpl,ok,R.n);S.keys[R.name+"|"+R.tpl]=keys.slice(0,R.n);S.sheets.push({d:A.today(),name:R.name,tplName:R.tplName,raw:ok,n:R.n,score});S.sheetRun=null;A.touch(60);A.save();
   $("#shRes").innerHTML=`<div class="card overall"><p class="small mut" style="margin:0">Hasil</p><p class="big">${esc(score)}</p><p class="small" style="margin:0">${ok}/${R.n} benar · kunci tersimpan untuk pengerjaan ulang</p></div>
    ${wrong.length?`<h3>Nomor yang salah</h3><div class="scroll"><table class="stack"><thead><tr><th>No</th><th>Jawabanmu</th><th>Kunci</th></tr></thead><tbody>${wrong.map(w=>`<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td><b>${esc(w[2])}</b></td></tr>`).join("")}</tbody></table></div>`:""}<p><button class="btn" id="shBack">Kembali</button></p>`;
   $("#shBack").onclick=show;B.querySelectorAll("[data-sh]").forEach(i=>i.disabled=true);$("#toEnd").remove()}};
 startClock($("#toT"),R.endsAt,fin);endBtn($("#toEnd"),fin)}

window.TRYOUT={show,historyHTML};
if(location.hash==="#tryout")show();
}
