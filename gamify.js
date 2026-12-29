/* =========================================================
   GAME LAYER: level, misi harian, lencana, efek suara, konfeti
   MUSIK FOKUS: piano & pad yang dibuat langsung di browser (Web Audio),
   memakai pola dari komposisi domain publik (Bach, Pachelbel, Satie).
   ========================================================= */
{
const A=window.APP,$=s=>document.querySelector(s),esc=A.esc;
const S=()=>A.state();
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- LEVEL ---------- */
const TITLES=["Pemula","Penjelajah","Pejuang Kosakata","Penakluk Grammar","Pemburu Band","Ahli Strategi","Calon Awardee","Master Akademik","Legenda"];
const need=n=>50*n*(n-1);
const lvl=xp=>{let n=1;while(xp>=need(n+1))n++;return n};
const title=n=>TITLES[Math.min(n,TITLES.length)-1];
function side(){const xp=S().xp||0,n=lvl(xp),a=need(n),b=need(n+1),p=Math.round((xp-a)/(b-a)*100);
 const el=$("#lvlBox");if(el)el.innerHTML=`<div class="lvtop"><span class="lvb">Lv ${n}</span><b>${title(n)}</b></div><div class="lvbar"><i style="width:${p}%"></i></div><span class="small mut">${xp-a}/${b-a} XP ke Level ${n+1}</span>`}

/* ---------- MISI HARIAN & LENCANA ---------- */
function day(){const s=S(),t=A.today();if(!s.today||s.today.d!==t)s.today={d:t,lessons:0,cards:0,tests:0,bonus:false};return s.today}
function count(k,n=1){day()[k]=(day()[k]||0)+n;A.save();quests(true)}
const goalXp=()=>S().goal?Math.max(30,S().goal.min*2):60;
function questList(){const d=day(),x=(S().days||{})[A.today()]||0;
 return [["⚡","Kumpulkan "+goalXp()+" XP hari ini",x,goalXp()],["📘","Selesaikan 2 pelajaran",d.lessons||0,2],["🃏","Ulang 10 flashcard",d.cards||0,10]]}
function quests(check){const q=questList(),done=q.every(x=>x[2]>=x[3]),d=day();
 if(check&&done&&!d.bonus){d.bonus=true;A.save();setTimeout(()=>{A.touch(30);fx("🎯 Semua misi harian selesai! +30 XP bonus");confetti()},300)}
 const el=$("#quests");if(!el)return;
 el.innerHTML=`<div class="qhead"><h3 style="margin:0">Misi harian</h3><span class="small mut">${d.bonus?"Bonus +30 XP didapat ✓":"Selesaikan semua → bonus +30 XP"}</span></div>`+q.map(([ic,t,v,m])=>{const p=Math.min(100,v/m*100);return `<div class="quest ${p>=100?"ok":""}"><span class="qi">${p>=100?"✅":ic}</span><div><b>${t}</b><div class="bar"><i style="width:${p}%"></i></div></div><span class="qn">${Math.min(v,m)}/${m}</span></div>`}).join("")}
const BADGES=[
 ["first","🌱","Langkah pertama","Dapatkan XP pertamamu",s=>s.xp>0],
 ["streak3","🔥","Konsisten 3 hari","Streak 3 hari",s=>s.streak>=3],
 ["streak7","🔥","Seminggu penuh","Streak 7 hari",s=>s.streak>=7],
 ["streak30","🏔️","Sebulan tanpa putus","Streak 30 hari",s=>s.streak>=30],
 ["day100","⚡","Hari produktif","100 XP dalam sehari",s=>Object.values(s.days||{}).some(v=>v>=100)],
 ["les10","📘","Rajin latihan","10 pelajaran selesai",s=>Object.values(s.lessons||{}).reduce((a,b)=>a+b,0)>=10],
 ["les50","📚","Mesin latihan","50 pelajaran selesai",s=>Object.values(s.lessons||{}).reduce((a,b)=>a+b,0)>=50],
 ["cards50","🃏","Kolektor kata","50 kartu pernah diulang",s=>Object.keys(s.fc||{}).length>=50],
 ["fix10","🛠️","Belajar dari salah","10 soal error log dikuasai",s=>(s.errFixed||0)>=10],
 ["pt1","⏱️","Try-out pertama","Selesaikan 1 Prediction Test",s=>((s.pt&&s.pt.attempts)||[]).length>=1],
 ["pt3","🏅","Pejuang try-out","Selesaikan 3 Prediction Test",s=>((s.pt&&s.pt.attempts)||[]).length>=3],
 ["prepost","📈","Terukur","Pre-test & post-test di ujian yang sama",s=>["ielts","toefl","toeic"].some(x=>(s.tests||[]).some(t=>t.k==="pre"&&t.ex===x)&&(s.tests||[]).some(t=>t.k==="post"&&t.ex===x))],
 ["lv5","👑","Level 5","Capai Level 5",s=>lvl(s.xp||0)>=5],
 ["team","🤝","Belajar bareng","Gabung tim belajar",s=>!!(s.squad&&s.squad.joined)]];
function checkBadges(){const s=S();s.badges=s.badges||{};const fresh=BADGES.filter(b=>!s.badges[b[0]]&&b[4](s));
 if(!fresh.length)return;fresh.forEach(b=>s.badges[b[0]]=A.today());A.save();
 fresh.forEach((b,i)=>setTimeout(()=>{fx(`${b[1]} Lencana baru: ${b[2]}`);sfx("badge")},600+i*900));confetti();badges()}
function badges(){const el=$("#badges");if(!el)return;const s=S(),got=s.badges||{};
 el.innerHTML=`<div class="qhead"><h3 style="margin:0">Lencana</h3><span class="small mut">${Object.keys(got).length}/${BADGES.length} terbuka</span></div><div class="bdg">${BADGES.map(b=>`<div class="bd ${got[b[0]]?"on":""}" title="${esc(b[3])}"><span>${got[b[0]]?b[1]:"🔒"}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`).join("")}</div>`}
function home(){quests(false);badges()}

/* ---------- XP hook ---------- */
let lastLv=null;
function onXp(){const n=lvl(S().xp||0);if(lastLv!=null&&n>lastLv){setTimeout(()=>{fx(`⬆️ Naik ke Level ${n} — ${title(n)}!`);sfx("level");confetti()},250)}lastLv=n;side();quests(true);checkBadges()}

/* ---------- toast & confetti ---------- */
function fx(msg){const t=document.createElement("div");t.className="tst big";t.textContent=msg;$("#toast").append(t);setTimeout(()=>t.remove(),2600)}
function confetti(){if(RM)return;const c=["#3d4bf2","#f2541f","#ffd84d","#0f9a63","#7a3df2"],box=document.createElement("div");box.className="confetti";
 for(let i=0;i<70;i++){const p=document.createElement("i");p.style.cssText=`left:${Math.random()*100}%;background:${c[i%5]};animation-delay:${Math.random()*.4}s;animation-duration:${1.6+Math.random()*1.2}s;transform:rotate(${Math.random()*360}deg)`;box.append(p)}
 document.body.append(box);setTimeout(()=>box.remove(),3400)}

/* =========================================================
   AUDIO
   ========================================================= */
const AU=()=>{const s=S();s.audio=s.audio||{track:"bach",vol:35,sfx:true,sfxVol:50};return s.audio};
let bus=null,ctx=null,mG=null,sG=null,duckG=null,verb=null,playing=false,timer=null,nextT=0,step=0,cur=null;
const NOTE={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};
const hz=n=>{const m=n.match(/^([A-G][#b]?)(-?\d)$/);return 440*Math.pow(2,(NOTE[m[1]]+(+m[2]+1)*12-69)/12)};
function init(){if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ctx=new AC();
 mG=ctx.createGain();duckG=ctx.createGain();sG=ctx.createGain();mG.connect(duckG);duckG.connect(ctx.destination);sG.connect(ctx.destination);
 const len=ctx.sampleRate*2.8,buf=ctx.createBuffer(2,len,ctx.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 verb=ctx.createConvolver();verb.buffer=buf;const vg=ctx.createGain();vg.gain.value=.32;verb.connect(vg);vg.connect(mG);vols();return true}
function vols(){if(!ctx)return;const a=AU();mG.gain.setTargetAtTime(Math.pow(a.vol/100,1.6)*.9,ctx.currentTime,.1);sG.gain.setTargetAtTime(a.sfx?Math.pow(a.sfxVol/100,1.4)*.8:0,ctx.currentTime,.05)}
function piano(f,t,dur,vel=.5,out){const g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=Math.min(5200,f*7);
 [[1,"sine",1],[2,"triangle",.18],[3,"sine",.06]].forEach(([m,tp,a])=>{const o=ctx.createOscillator();o.type=tp;o.frequency.value=f*m;const og=ctx.createGain();og.gain.value=a;o.connect(og);og.connect(lp);o.start(t);o.stop(t+dur+.1)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel*.22,t+.008);g.gain.exponentialRampToValueAtTime(vel*.07,t+.35);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
 lp.connect(g);g.connect(bus)}
function pad(f,t,dur,vel=.3){[0,-6,6].forEach(dt=>{const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="sawtooth";o.frequency.value=f;o.detune.value=dt;lp.type="lowpass";lp.frequency.value=900;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel*.028,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(lp);lp.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05)})}

/* ---------- tracks: each returns events for bar i: [note,offsetBeats,durBeats,vel,type] ---------- */
const BACH=[["C4","E4","G4","C5","E5"],["C4","D4","A4","D5","F5"],["B3","D4","G4","D5","F5"],["C4","E4","G4","C5","E5"],["C4","E4","A4","E5","A5"],["C4","D4","F#4","A4","D5"],["B3","D4","G4","D5","G5"],["B3","C4","E4","G4","C5"],["A3","C4","E4","G4","C5"],["D3","A3","D4","F#4","C5"],["G3","B3","D4","G4","B4"],["G3","Bb3","E4","G4","C#5"],["F3","A3","D4","A4","D5"],["F3","Ab3","D4","F4","B4"],["E3","G3","C4","G4","C5"],["E3","F3","A3","C4","F4"],["D3","F3","A3","C4","F4"],["G2","D3","G3","B3","F4"],["C3","E3","G3","C4","E4"]];
const CANON=[["D3",["D4","F#4","A4"],"F#5"],["A2",["C#4","E4","A4"],"E5"],["B2",["D4","F#4","B4"],"D5"],["F#2",["C#4","F#4","A4"],"C#5"],["G2",["D4","G4","B4"],"B4"],["D3",["D4","F#4","A4"],"A4"],["G2",["D4","G4","B4"],"B4"],["A2",["C#4","E4","A4"],"C#5"]];
const SATIE=[["G2",["B3","D4","F#4"]],["D2",["A3","C#4","F#4"]]];
const SAT_MEL=["F#5","A5","G5","F#5","C#5","B4","C#5","D5","A4","","F#4","","F#5","E5","D5","C#5","B4","","A4",""];
const TRACKS={
 bach:{name:"Prelude in C — J.S. Bach (pola arpeggio)",bpm:66,beats:4,bar(i){const c=BACH[i%BACH.length],ev=[];for(let h=0;h<2;h++){const o=h*2;ev.push([c[0],o,2,.55],[c[1],o+.25,1.75,.45]);[2,3,4,2,3,4].forEach((k,j)=>ev.push([c[k],o+.5+j*.25,.9,.4]))}return ev}},
 canon:{name:"Canon in D — Pachelbel (progresi)",bpm:60,beats:4,bar(i){const[b,ch,m]=CANON[i%8],ev=[[b,0,4,.6]];[0,1,2,1,0,1,2,1].forEach((k,j)=>ev.push([ch[k],j*.5,1.2,.32]));if(i>=8)ev.push([m,0,3.6,.5]);return ev}},
 satie:{name:"Gymnopédie — Erik Satie (suasana)",bpm:72,beats:3,bar(i){const[b,ch]=SATIE[i%2],ev=[[b,0,3,.5]];ch.forEach(n=>ev.push([n,1,2,.3]));const m=SAT_MEL[(i-4)%SAT_MEL.length];if(i>=4&&m)ev.push([m,0,2.8,.42]);return ev}},
 ambient:{name:"Ambient fokus (pad lembut)",bpm:40,beats:4,bar(i){const P=[["C3","G3","E4"],["A2","E3","C4"],["F2","C3","A3"],["G2","D3","B3"]][i%4],ev=P.map(n=>[n,0,4.4,.5,"pad"]);const sc=["E5","G5","A5","C6","D5"];if(i%2===0)ev.push([sc[(i*3)%5],1+(i%3),3,.22]);return ev}}};
function sched(){const tr=TRACKS[cur];const spb=60/tr.bpm;
 while(nextT<ctx.currentTime+.6){tr.bar(step).forEach(([n,o,d,v,ty])=>{const t=nextT+o*spb;ty==="pad"?pad(hz(n),t,d*spb,v):piano(hz(n),t,d*spb,v)});nextT+=tr.beats*spb;step++}
 const sp=(window.speechSynthesis&&speechSynthesis.speaking)||window.__duck;duckG.gain.setTargetAtTime(sp?.12:1,ctx.currentTime,.25)}
function play(){if(!init())return false;ctx.resume();bus=ctx.createGain();bus.connect(mG);bus.connect(verb);cur=AU().track;step=0;nextT=ctx.currentTime+.1;clearInterval(timer);timer=setInterval(sched,120);sched();playing=true;ui();return true}
function stop(){clearInterval(timer);playing=false;if(ctx&&bus){const b=bus;b.gain.setTargetAtTime(0,ctx.currentTime,.12);setTimeout(()=>b.disconnect(),1500)}ui()}
function toggle(){playing?stop():play()}
document.addEventListener("visibilitychange",()=>{if(!ctx)return;if(document.hidden&&playing){ctx.suspend()}else if(playing){ctx.resume();nextT=Math.max(nextT,ctx.currentTime+.1)}});

/* ---------- SFX ---------- */
function sfx(kind){const a=AU();if(!a.sfx||!init())return;ctx.resume();const t=ctx.currentTime+.01;
 const tone=(n,o,d,tp="sine",v=.5)=>{const os=ctx.createOscillator(),g=ctx.createGain();os.type=tp;os.frequency.value=hz(n);g.gain.setValueAtTime(0,t+o);g.gain.linearRampToValueAtTime(v*.3,t+o+.01);g.gain.exponentialRampToValueAtTime(.0005,t+o+d);os.connect(g);g.connect(sG);os.start(t+o);os.stop(t+o+d+.05)};
 if(kind==="ok"){tone("E5",0,.18);tone("A5",.09,.3)}
 else if(kind==="bad"){tone("D3",0,.28,"triangle",.6);tone("C#3",.07,.3,"triangle",.5)}
 else if(kind==="level"){["C5","E5","G5","C6"].forEach((n,i)=>tone(n,i*.09,.45))}
 else if(kind==="badge"){tone("G5",0,.2);tone("D6",.1,.4)}
 else if(kind==="tap"){tone("A5",0,.06,"sine",.25)}}

/* ---------- player UI ---------- */
function controls(id){const a=AU();return `<div class="ply" id="${id}">
 <div class="pl1"><button class="btn p plbtn" data-pl="tg">${playing?"⏸ Jeda":"▶ Putar"}</button><select data-pl="tr" aria-label="Pilih musik">${Object.entries(TRACKS).map(([k,t])=>`<option value="${k}" ${k===a.track?"selected":""}>${esc(t.name)}</option>`).join("")}</select></div>
 <label class="rng"><span>🎵 Volume musik</span><output>${a.vol}</output><input type="range" min="0" max="100" value="${a.vol}" data-pl="vol"></label>
 <label class="rng"><span>🔔 Volume efek</span><output>${a.sfxVol}</output><input type="range" min="0" max="100" value="${a.sfxVol}" data-pl="sfxv"></label>
 <label class="tgl"><input type="checkbox" data-pl="sfx" ${a.sfx?"checked":""}> Efek suara jawaban benar/salah & naik level</label>
 <p class="small mut" style="margin:0">Musik dibuat langsung di browser dari pola komposisi domain publik — tanpa iklan, tanpa unduhan. Otomatis mengecil saat audio listening diputar.</p></div>`}
function bind(root){root.querySelectorAll("[data-pl]").forEach(el=>{const k=el.dataset.pl,a=AU();
 if(k==="tg")el.onclick=toggle;
 if(k==="tr")el.onchange=()=>{a.track=el.value;A.save();if(playing){stop();setTimeout(play,250)}};
 if(k==="vol")el.oninput=()=>{a.vol=+el.value;el.previousElementSibling.textContent=el.value;vols();A.save();syncAll()};
 if(k==="sfxv")el.oninput=()=>{a.sfxVol=+el.value;el.previousElementSibling.textContent=el.value;vols();A.save()};
 if(k==="sfxv")el.onchange=()=>sfx("ok");
 if(k==="sfx")el.onchange=()=>{a.sfx=el.checked;vols();A.save()}})}
function syncAll(){document.querySelectorAll(".ply [data-pl=vol]").forEach(el=>{if(document.activeElement!==el){el.value=AU().vol;el.previousElementSibling.textContent=AU().vol}})}
function ui(){document.querySelectorAll("[data-pl=tg]").forEach(b=>b.textContent=playing?"⏸ Jeda":"▶ Putar");const f=$("#mFab");if(f)f.classList.toggle("on",playing)}
function mount(){const fab=document.createElement("button");fab.id="mFab";fab.className="mfab";fab.setAttribute("aria-label","Musik fokus");fab.innerHTML=`<span class="eq"><i></i><i></i><i></i></span>`;
 const pop=document.createElement("div");pop.id="mPop";pop.className="mpop";pop.hidden=true;pop.innerHTML=`<div class="mph"><b>Musik fokus</b><button class="ib" id="mX" aria-label="Tutup">✕</button></div>`+controls("plPop");
 document.body.append(fab,pop);bind(pop);fab.onclick=()=>{pop.hidden=!pop.hidden};$("#mX").onclick=()=>pop.hidden=true}
function settings(el){el.innerHTML=controls("plSet");bind(el)}

window.GAME={side,home,onXp,count,sfx,settings,checkBadges,lvl,title};
mount();lastLv=lvl(S().xp||0);side();if($("#home")&&$("#home").classList.contains("on"))home();setTimeout(checkBadges,1500);
}
