/* =========================================================
   PEMUTAR VIDEO PELAJARAN — presentasi interaktif bernarasi.
   Suara: Claude (dipilih yang paling ramah) bila tersedia; jika tidak, suara perangkat terbaik.
   Interaktif: jeda "Giliranmu" di contoh soal, subtitle menyorot kalimat yang sedang dibacakan.
   ========================================================= */
{
const A=window.APP,$=s=>document.querySelector(s),esc=A.esc,L=window.LESSONS||[];
const S=()=>A.state();
const BY={};L.forEach(l=>BY[l.type]=l.id);window.LESSON_BY=BY;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cur=null,si=0,token=0,paused=false,playing=false,rate=1,mode=null,subOn=true,ttsFail=0,lastErr="",waitAsk=null,score=[0,0];
let tts,ttsReady=false;const AUD=window.LAUD||{};const player=new Audio();player.preload="auto";
const PAL=["#2f6f73","#3b4a6b","#a8603f","#5f8a6b","#6e587a","#b07d2a","#45678c"];
const LG=()=>(S().audio||{}).nlang||"id";const EN=()=>LG()==="en";
const F=(sc,k)=>EN()&&sc[k+"En"]!=null?sc[k+"En"]:sc[k];
const SCENE=`<div class="scene" id="scn"><div class="wall"></div><div class="win"></div><div class="shelf"><i></i><i></i><i></i><i></i><i></i></div><div class="vase l"></div><div class="vase r"></div><div class="desk"></div></div>`;
const VOICES=[["airy","Ramah & ringan (disarankan)"],["rounded","Hangat"],["buttery","Lembut"],["glassy","Jernih"]];
const voice=()=>(S().audio||{}).nvoice||"airy";
const ttsP=(async()=>{try{tts=await claude.use("tts")}catch(e){tts=null}ttsReady=true;
 try{tts&&tts.onLine&&tts.onLine(({id})=>{if(id!=null)hiLine(+id)})}catch(e){}info()})();

/* ---------- maskot orisinal "Lexi" ---------- */
const MASCOT=`<svg viewBox="0 0 120 132" class="lexi" aria-hidden="true">
 <path d="M60 14c4-10 14-12 18-6-6 1-10 5-12 10z" fill="#0f9a63"/><path d="M60 18c-3-9-12-11-16-6 5 1 9 4 10 9z" fill="#12b673"/>
 <ellipse cx="60" cy="74" rx="46" ry="48" fill="#ffd84d" stroke="#161a33" stroke-width="3"/>
 <ellipse cx="38" cy="88" rx="8" ry="5" fill="#ff9e80" opacity=".7"/><ellipse cx="82" cy="88" rx="8" ry="5" fill="#ff9e80" opacity=".7"/>
 <g class="eyes"><circle cx="44" cy="66" r="11" fill="#fff" stroke="#161a33" stroke-width="3"/><circle cx="76" cy="66" r="11" fill="#fff" stroke="#161a33" stroke-width="3"/>
 <circle class="pup" cx="46" cy="67" r="4.5" fill="#161a33"/><circle class="pup" cx="78" cy="67" r="4.5" fill="#161a33"/></g>
 <path d="M55 66h10" stroke="#161a33" stroke-width="3"/>
 <ellipse class="mouth" cx="60" cy="94" rx="9" ry="3" fill="#7a2230"/>
 <path class="smile" d="M48 92q12 12 24 0" fill="none" stroke="#161a33" stroke-width="3" stroke-linecap="round"/>
 <g class="arm"><path d="M98 86q14-6 12-22" stroke="#161a33" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="104" y="38" width="8" height="28" rx="3" fill="#3d4bf2" stroke="#161a33" stroke-width="2.5" transform="rotate(14 108 52)"/></g></svg>`;

/* ---------- pustaka video ---------- */
function show(){if(window.__openLesson){const id=window.__openLesson;window.__openLesson=null;return open(id)}library()}
const VMODS=[{k:"gram",t:"Grammar lengkap",ic:"📘"},{k:"voc",t:"Kosakata & pelafalan",ic:"🔤"},{k:"exam",t:"Skill per ujian",ic:"🎯"},{k:"tpl",t:"Template & strategi",ic:"🧩"}];
const vstate=()=>{const s=S();s.vlib=s.vlib||{m:"gram",ex:"ielts"};return s.vlib};
const modOf=l=>["ielts","toefl","toeic"].includes(l.mod)?"exam":l.mod;
function library(){stopAll();cur=null;const done=S().vl||{},v=vstate();const key=v.m==="exam"?v.ex:v.m;
 const list=L.filter(l=>l.mod===key),seen=list.filter(l=>done[l.id]).length,nx=list.find(l=>!done[l.id]);
 $("#lsBox").innerHTML=`<div class="seg3 v4" id="vMods">${VMODS.map((m,i)=>{const kk=m.k==="exam"?v.ex:m.k,ls=L.filter(l=>m.k==="exam"?modOf(l)==="exam":l.mod===m.k),dn=ls.filter(l=>done[l.id]).length;return `<button data-vm="${m.k}" class="${v.m===m.k?"on":""}"><b>${i+1} · ${m.ic} ${m.t}</b><span>${dn}/${ls.length} video ditonton</span></button>`}).join("")}</div>
 ${v.m==="exam"?`<div class="mrd-ex in">${[["ielts","IELTS"],["toefl","TOEFL"],["toeic","TOEIC"]].map(([e,t])=>`<button data-vx="${e}" class="${e===v.ex?"on":""}">${t}</button>`).join("")}</div>`:""}
 <p class="small mut" style="margin:0 0 12px">Satu video untuk setiap bab di menu Materi, dengan urutan yang sama. ${seen}/${list.length} ditonton${nx?` · berikutnya: <b>Bab ${nx.n}</b>`:" · semua selesai ✓"}</p>
 <div class="grid vgrid">${list.map((l,i)=>{const asks=l.scenes.filter(s=>s.ask).length;return `<button class="card lcard ${nx===l?"nx":""}" data-lopen="${l.id}"><div class="thumb" style="--t:${PAL[i%PAL.length]}"><span class="ttag">Bab ${l.n}</span><b>${esc(EN()&&l.titleEn?l.titleEn:l.title)}</b><div class="tlexi">${MASCOT}</div><span class="tplay">▶</span></div>
  <div class="lmeta"><span>±${l.mins} menit · ${l.scenes.length} slide · ${asks} jeda interaktif</span>${done[l.id]?`<span class="okb">✓ Ditonton${done[l.id].s?` · ${done[l.id].s}`:""}</span>`:nx===l?`<span class="okb nx">Berikutnya</span>`:""}</div></button>`}).join("")}</div>`;
 document.querySelectorAll("[data-lopen]").forEach(b=>b.onclick=()=>open(b.dataset.lopen));
 document.querySelectorAll("[data-vm]").forEach(b=>b.onclick=()=>{vstate().m=b.dataset.vm;A.save();library()});
 document.querySelectorAll("[data-vx]").forEach(b=>b.onclick=()=>{vstate().ex=b.dataset.vx;A.save();library()})}
function quizFor(l){const pool=[];l.qt.forEach(t=>A.ITEMS.filter(it=>it.tid===t&&Array.isArray(it.o)&&!it.au).forEach(it=>pool.push(it)));
 const seen=new Set(),out=[];for(let r=0;out.length<3&&r<10;r++)l.qt.forEach(t=>{const c=pool.filter(it=>it.tid===t&&!seen.has(it));if(c[r]&&out.length<3){seen.add(c[r]);out.push(c[r])}});
 if(out.length<3)A.ITEMS.filter(it=>it.tid==="g-link"&&!seen.has(it)).slice(0,3-out.length).forEach(it=>out.push(it));return out}

/* ---------- pemutar ---------- */
function open(id){const l=L.find(x=>x.id===id);if(!l)return library();stopAll();cur=l;{const v=vstate();v.m=modOf(l);if(v.m==="exam")v.ex=l.mod;A.save()}si=0;paused=false;playing=false;score=[0,0];
 const chs=[];l.scenes.forEach((s,i)=>{const c=F(s,"ch");if(!chs.length||chs[chs.length-1][0]!==c)chs.push([c,i])});
 $("#lsBox").innerHTML=`<p><button class="btn" id="lsBack">← Semua video</button></p>
 <div class="player"><div class="pmain">
  <div class="slide" id="bd">${SCENE}<div class="shead"><span class="chp" id="chp"></span><span class="sno" id="sno"></span></div><div class="art" id="art"></div><div class="bdin" id="bdIn"></div><div class="askbar" id="askb" hidden></div><div class="mascot" id="msc">${MASCOT}</div>
   <div class="cover" id="cov"><span class="ttag light">${esc(EN()&&l.tagEn?l.tagEn:l.tag)}</span><h2>${esc(EN()&&l.titleEn?l.titleEn:l.title)}</h2><p>${EN()?`${l.mins} min · ${chs.length} chapters · ${l.scenes.filter(s=>s.ask).length} interactive pauses`:`${l.mins} menit · ${chs.length} bab · ${l.scenes.filter(s=>s.ask).length} jeda interaktif`}</p><button class="bigplay" id="bigPlay" aria-label="Putar video">▶</button><span class="small">Video akan berhenti sejenak dan memintamu menjawab</span></div></div>
  <div class="sub" id="sub" aria-live="polite"></div>
  <div class="ctl"><button class="btn p" id="pp">▶ Putar</button><button class="btn" id="pv" aria-label="Slide sebelumnya">⏮</button><button class="btn" id="nx" aria-label="Slide berikutnya">⏭</button>
   <div class="seg" id="seg">${l.scenes.map((s,i)=>`<button data-si="${i}" title="${esc(s.ch)}" aria-label="Slide ${i+1}" class="${s.ask?"q":""}"></button>`).join("")}</div>
   <select id="spd" aria-label="Kecepatan">${[0.75,1,1.25,1.5].map(r=>`<option value="${r}" ${r===rate?"selected":""}>${r}×</option>`).join("")}</select>
   <button class="btn" id="cc" aria-pressed="true">CC</button></div>
  <div class="vrow"><span id="vinfo" class="small"></span></div></div>
  <aside class="chs card"><h3>Bab</h3><ol>${chs.map(([c,i])=>`<li><button data-si="${i}">${esc(c)}</button></li>`).join("")}</ol>
   <div class="scorebox" id="scb"></div>
   <h3 style="margin-top:16px">Bahasa narasi</h3><div class="lgsw"><button data-lg="id" class="${LG()==="id"?"on":""}">🇮🇩 Indonesia</button><button data-lg="en" class="${LG()==="en"?"on":""}">🇬🇧 English</button></div>
   <h3 style="margin-top:16px">Narator</h3>
   <div id="vlist" class="vlist"></div>
   <label class="small fl">Sumber suara<select id="vsrc"><option value="auto">Otomatis (rekaman)</option><option value="claude">Suara Claude</option><option value="device">Suara perangkat</option><option value="mute">Tanpa suara</option></select></label></aside></div>
 <div class="quiz" id="lsQuiz" style="margin-top:18px"></div>`;
 $("#lsBack").onclick=library;$("#bigPlay").onclick=start;$("#pp").onclick=()=>playing?togglePause():start();
 $("#pv").onclick=()=>go(Math.max(0,si-1));$("#nx").onclick=()=>go(Math.min(cur.scenes.length-1,si+1));
 document.querySelectorAll("#lsBox [data-si]").forEach(b=>b.onclick=()=>go(+b.dataset.si));
 $("#spd").onchange=e=>{rate=+e.target.value;player.playbackRate=rate;try{tts&&tts.setRate&&tts.setRate(rate)}catch(x){}};
 $("#vsrc").onchange=e=>{mode=e.target.value==="auto"?null:e.target.value;ttsFail=0;lastErr="";info();if(playing)go(si)};
 document.querySelectorAll("[data-lg]").forEach(b=>b.onclick=()=>{const a=S().audio=S().audio||{};if(a.nlang===b.dataset.lg)return;a.nlang=b.dataset.lg;A.save();const was=playing,at=si;open(cur.id);si=at;preview(at);seg();if(was)go(at)});
 $("#cc").onclick=()=>{subOn=!subOn;$("#cc").setAttribute("aria-pressed",subOn);$("#sub").hidden=!subOn};
 preview(0);seg();info();scoreBox();window.scrollTo(0,0)}
function preview(i){$("#bdIn").innerHTML="";let s0=i;while(s0>0&&!cur.scenes[s0].c)s0--;for(let k=s0;k<=i;k++)F(cur.scenes[k],"draw").forEach(e=>$("#bdIn").append(build(e,true)));head(i)}
function head(i){const sc=cur.scenes[i];const chs=[...new Set(cur.scenes.map(x=>x.ch))];$("#bd").style.setProperty("--t2",PAL[(chs.indexOf(sc.ch)+3)%PAL.length]);$("#bd").style.setProperty("--t",PAL[chs.indexOf(sc.ch)%PAL.length]);$("#chp").textContent=F(sc,"ch");$("#sno").textContent=`${i+1} / ${cur.scenes.length}`;$("#bd").classList.toggle("first",i===0);
 const a=$("#art");if(a.textContent!==(sc.art||"")){a.classList.remove("pop");void a.offsetWidth;a.textContent=sc.art||"";a.classList.add("pop")}}
function scoreBox(){const b=$("#scb");if(b)b.innerHTML=score[1]?`<div class="scr"><b>${score[0]}/${score[1]}</b><span>jawaban benar di jeda interaktif</span></div>`:""}
function go(i){const c=$("#cov");if(c)c.remove();unlock();if(!playing){playing=true;paused=false}jump(i)}
async function start(){const c=$("#cov");if(c)c.remove();unlock();playing=true;paused=false;window.GAME&&GAME.sfx("tap");
 if(!ttsReady&&mode!=="device"&&mode!=="mute")await Promise.race([ttsP,new Promise(r=>setTimeout(r,1500))]);info();jump(si)}
function unlock(){try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}}catch(e){}}
function effMode(){if(mode==="mute")return"mute";if(mode==="device")return window.speechSynthesis?"device":"mute";
 if(mode==="claude")return tts?"claude":"mute";if(cur&&AUD[cur.id]&&(!EN()||AUD[cur.id].e)&&!recFail)return"rec";if(tts&&ttsFail<2)return"claude";return window.speechSynthesis?"device":"mute"}
let recFail=false;
function info(){const el=$("#vinfo");if(!el)return;const m=effMode(),dv=m==="device"?bestVoice("id"):null;
 el.innerHTML=(m==="rec"?(EN()?"🎙️ Narrator: recorded natural AI voice (English, female)":"🎙️ Narator: rekaman suara AI natural (perempuan)"):m==="claude"?"🔊 Narator: suara Claude":m==="device"?`🔊 Narator: suara perangkat${dv?` (${esc(dv.name)})`:""}`:"🔇 Tanpa suara — ikuti subtitle")+(lastErr?` <span class="warn">· ${esc(lastErr)}</span>`:"");
 const vl=$("#vlist");if(vl&&m==="rec"){vl.innerHTML=`<div class="vopt on"><span class="vsel">🎙️ Narator rekaman</span><button class="btn vprev" data-vp="rec" aria-label="Contoh suara">▶</button></div><p class="small mut" style="margin:4px 0 0">Suara AI neural yang direkam khusus untuk tiap slide, sama untuk semua orang. Ganti sumber suara di bawah bila ingin mencoba yang lain.</p>`;vl.querySelectorAll("[data-vp]").forEach(b=>b.onclick=()=>sample("rec"))}else if(vl){vl.innerHTML=m==="claude"?VOICES.map(([k,t])=>`<div class="vopt ${k===voice()?"on":""}"><button class="vsel" data-v="${k}">${k===voice()?"● ":""}${t}</button><button class="btn vprev" data-vp="${k}" aria-label="Contoh suara ${t}">▶</button></div>`).join("")
  :`<p class="small mut" style="margin:0">${m==="device"?"Suara Claude tidak tersedia di sini, jadi dipakai suara terbaik di perangkatmu. Untuk suara lebih natural, pasang suara 'Google Bahasa Indonesia' atau suara 'Natural/Enhanced' di pengaturan perangkat.":""}</p><button class="btn" data-vp="dev" style="width:100%;margin-top:8px">🔊 Tes suara</button>`;
  vl.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const a=S().audio=S().audio||{};a.nvoice=b.dataset.v;A.save();info();sample(b.dataset.v)});
  vl.querySelectorAll("[data-vp]").forEach(b=>b.onclick=()=>sample(b.dataset.vp))}}
function sample(v){unlock();const txt=EN()?"Hi! I'll be your study buddy today. Let's get started!":"Hai! Aku yang akan menemanimu belajar hari ini. Yuk, mulai!";lastErr="";
 if(v==="rec"&&AUD._fb){player.src=(EN()&&AUD._fbEn?AUD._fbEn:AUD._fb).hello.f;player.playbackRate=1;player.play().catch(e=>{lastErr="Audio gagal diputar ("+e.name+")";info()});return}
 if(v!=="dev"&&tts){tts.speak(txt,{voice:v,language:"id"}).catch(e=>{lastErr="Suara Claude gagal ("+((e&&e.code)||"error")+")";info()});return}
 if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="id-ID";const bv=bestVoice("id");if(bv)u.voice=bv;u.rate=1;u.pitch=1.05;
  u.onerror=ev=>{lastErr="Suara perangkat gagal ("+(ev.error||"error")+")";info()};speechSynthesis.speak(u)}}
function togglePause(){if(waitAsk)return;paused=!paused;$("#pp").textContent=paused?"▶ Lanjut":"⏸ Jeda";$("#msc").classList.toggle("talk",!paused&&!!window.__duck);
 try{if(effMode()==="rec"){paused?player.pause():player.play().catch(()=>{})}else if(effMode()==="claude"){paused?tts.pause():tts.resume()}else if(effMode()==="device"){paused?speechSynthesis.pause():speechSynthesis.resume()}}catch(e){}}
function stopAll(){token++;window.__duck=false;if(waitAsk){waitAsk(null);waitAsk=null}try{player.pause()}catch(e){}try{tts&&tts.stop&&tts.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function seg(){document.querySelectorAll("#seg button").forEach((b,i)=>{b.classList.toggle("d",i<si);b.classList.toggle("c",i===si)});
 document.querySelectorAll(".chs [data-si]").forEach(b=>{const i=+b.dataset.si,nx=cur.scenes.findIndex((s,k)=>k>i&&s.ch!==cur.scenes[i].ch);b.classList.toggle("on",si>=i&&(nx<0||si<nx))})}

/* ---------- waktu ---------- */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(ms,my){let t=0;while(t<ms){await sleep(50);if(my!==token)return false;if(!paused)t+=50}return true}
const plain=s=>String(s).replace(/\[\[|\]\]|\{\{|\}\}|~~/g,"");
const words=s=>(s.match(/\S+/g)||[]).length;

/* ---------- elemen slide ---------- */
function marks(t){return esc(t).replace(/\[\[(.+?)\]\]/g,'<mark class="lm hl">$1</mark>').replace(/\{\{(.+?)\}\}/g,'<span class="lm key">$1</span>').replace(/~~(.+?)~~/g,'<s class="lm st">$1</s>')}
function build(el,still){const k=el[0].replace("!",""),d=document.createElement("div");d.className="el e-"+k+(still?" shown":"");
 if(k==="h"||k==="p"||k==="code")d.innerHTML=marks(el[1]);
 else if(k==="li"){const m=String(el[1]).match(/^(\d+\.|⚠)\s*/);d.innerHTML=`<span class="bul ${m&&m[1]==="⚠"?"warn":""}">${m?esc(m[1].replace(".","")):"•"}</span><span>${marks(m?el[1].slice(m[0].length):el[1])}</span>`}
 else if(k==="quote")d.innerHTML=`<span class="qtag">Teks soal</span><span>${marks(el[1])}</span>`;
 else if(k==="card")d.innerHTML=`<b class="c-${el[3]}">${marks(el[1])}</b><span>${marks(el[2])}</span>`,d.classList.add("b-"+el[3]);
 else if(k==="row")d.innerHTML=el[1].map(x=>`<div>${marks(x)}</div>`).join("");
 else if(k==="ans")d.innerHTML=`<span>${marks(el[1])}</span><em class="verdict c-${el[3]} on">${marks(el[2])}</em>`;
 return d}
async function reveal(els,my,est){const box=$("#bdIn"),live=els.filter(e=>!e[0].endsWith("!")).length,gap=live>1?Math.min(6000,Math.max(300,est*1000*.65/live)):300;let first=true;
 for(const el of els){const n=build(el,el[0].endsWith("!")||RM);box.append(n);if(n.classList.contains("shown"))continue;
  if(!first&&!(await wait(gap,my)))return false;first=false;requestAnimationFrame(()=>n.classList.add("shown"))}
 return true}
async function swap(clear,i){const box=$("#bdIn");head(i);if(!clear)return;if(RM||!box.children.length){box.innerHTML="";return}
 box.classList.add("out");await sleep(200);box.innerHTML="";box.classList.remove("out")}

/* ---------- subtitle karaoke ---------- */
function sentences(text){if(EN()){const t=text.replace(/[«»]/g,"");return (t.match(/[^.!?]+[.!?]*/g)||[t]).map(s=>s.trim()).filter(Boolean).map(s=>({t:s,en:true,q:false}))}
 const out=[];text.split(/(«[^»]*»)/).forEach(p=>{if(!p.trim())return;const en=p.startsWith("«");const t=p.replace(/[«»]/g,"").trim();
 (en?[t]:(t.match(/[^.!?]+[.!?]*/g)||[t])).map(s=>s.trim()).filter(Boolean).forEach(s=>out.push({t:s,en,q:en}))});return out}
function subtitle(ss){const el=$("#sub");el.innerHTML=ss.map((s,i)=>`<span data-ln="${i}" class="${s.q?"en":""}">${esc(s.t)}</span>`).join(" ")}
function hiLine(i){document.querySelectorAll("#sub [data-ln]").forEach(s=>{const n=+s.dataset.ln;s.classList.toggle("now",n===i);s.classList.toggle("past",n<i)})}

/* ---------- narasi ---------- */
function bestVoice(lang){if(!window.speechSynthesis)return null;const vs=speechSynthesis.getVoices().filter(v=>v.lang.replace("_","-").toLowerCase().startsWith(lang));
 const sc=v=>(/natural|neural|online/i.test(v.name)?6:0)+(/google/i.test(v.name)?4:0)+(/enhanced|premium|siri/i.test(v.name)?3:0)+(/female|gadis|damayanti|ardi/i.test(v.name)?1:0)-(/compact|espeak/i.test(v.name)?3:0)+(v.localService?0:1);
 return vs.sort((a,b)=>sc(b)-sc(a))[0]||null}
async function claudeSay(ss){const v=voice();try{tts.setRate&&tts.setRate(rate)}catch(e){}
 try{await tts.speak(ss.map((s,i)=>({text:s.t,language:s.en?"en":"id",voice:v,id:String(i)})));return true}
 catch(e){const c=e&&e.code;if(c==="viewer_stopped"||c==="busy")return true;
  try{await tts.speak(ss.map(s=>s.t).join(" "),{voice:v});return true}catch(e2){lastErr="Suara Claude gagal ("+((e2&&e2.code)||c||"error")+"), beralih ke suara perangkat";return false}}}
function deviceSay(ss,my){return new Promise(res=>{try{speechSynthesis.cancel()}catch(e){}
 const idv=EN()?(bestVoice("en-gb")||bestVoice("en")):bestVoice("id"),env=bestVoice("en-gb")||bestVoice("en");let n=0,started=false;
 const guard=setTimeout(res,(words(ss.map(s=>s.t).join(" "))/1.8+6)*1000/rate);
 ss.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p.t);u.lang=p.en||EN()?"en-GB":"id-ID";const vv=p.en?env:idv;if(vv)u.voice=vv;u.rate=rate*(p.en?.92:1);u.pitch=p.en?1:1.05;
  u.onstart=()=>{started=true;hiLine(i)};u.onend=u.onerror=ev=>{if(ev&&ev.error&&!/interrupted|canceled/.test(ev.error)){lastErr="Suara perangkat: "+ev.error;info()}if(++n>=ss.length){clearTimeout(guard);res()}};speechSynthesis.speak(u)});
 setTimeout(()=>{if(my===token&&!started&&!speechSynthesis.speaking){lastErr=speechSynthesis.getVoices().length?"Suara belum terdengar — coba Tes suara":"Perangkat tidak punya suara TTS terpasang";info()}},2500)})}
const srcIs=f=>{try{return new URL(player.src,location.href).href===new URL(f,location.href).href}catch(e){return false}};
function loadSrc(f){return new Promise(r=>{if(srcIs(f)&&player.readyState>=1)return r(true);player.src=f;const ok=()=>{cl();r(true)},bad=()=>{cl();r(false)},cl=()=>{player.removeEventListener("loadedmetadata",ok);player.removeEventListener("error",bad)};player.addEventListener("loadedmetadata",ok);player.addEventListener("error",bad);player.load()})}
function recSay(clips,my){return new Promise(async res=>{let base=0;
 for(const c of clips){if(my!==token)break;const seg=c.o!=null;
  const ok=await new Promise(async r=>{let raf,done=false;const fin=v=>{if(done)return;done=true;cancelAnimationFrame(raf);if(my===token){player.onended=null;player.onerror=null;if(seg)player.pause()}r(v)};
   if(seg){if(!(await loadSrc(c.f))){lastErr="Rekaman tidak bisa dimuat";return fin(false)}try{player.currentTime=c.o}catch(e){}}else player.src=c.f;
   player.playbackRate=rate;const o=seg?c.o:0,end=seg?c.o+c.d-0.05:Infinity;
   const tick=()=>{if(my!==token)return fin(true);const t=player.currentTime;if(t>=end)return fin(true);const rel=t-o;let k=0;c.t.forEach((s,j)=>{if(rel>=s-0.05)k=j});hiLine(base+k);raf=requestAnimationFrame(tick)};
   player.onended=()=>fin(true);player.onerror=()=>fin(false);
   const go=(n)=>player.play().then(()=>{raf=requestAnimationFrame(tick)}).catch(e=>{if(my!==token)return fin(true);if(e&&e.name==="AbortError"&&n<2)return setTimeout(()=>go(n+1),120);lastErr="Rekaman tidak bisa diputar ("+e.name+")";fin(false)});go(0)});
  if(!ok){res(false);return}base+=c.t.length}
 res(true)})}
async function speak(text,my,clips){const ss=sentences(text);subtitle(ss);let m=effMode();if(m==="rec"&&!clips)m=tts?"claude":window.speechSynthesis?"device":"mute";window.__duck=m!=="mute";$("#msc")&&$("#msc").classList.toggle("talk",m!=="mute");
 if(m==="rec"){const ok=await recSay(clips,my);if(!ok&&my===token){recFail=true;info();const m2=effMode();if(m2==="claude")await claudeSay(ss);else if(m2==="device")await deviceSay(ss,my)}}
 else if(m==="claude"){hiLine(0);const ok=await claudeSay(ss);if(!ok&&my===token){ttsFail++;info();if(effMode()==="device")await deviceSay(ss,my)}}
 else if(m==="device")await deviceSay(ss,my);
 else{for(let i=0;i<ss.length;i++){hiLine(i);if(!(await wait(words(ss[i].t)/2.5*1000/rate,my)))break}}
 if(my===token){window.__duck=false;$("#msc")&&$("#msc").classList.remove("talk");hiLine(ss.length)}}

/* ---------- jeda interaktif ---------- */
function ask(sc,my){return new Promise(res=>{const bar=$("#askb");$("#msc").className="mascot think";
 bar.innerHTML=`<span class="atag">Giliranmu ✋</span><div class="aopts">${sc.ask.o.map((o,i)=>`<button class="aopt" data-a="${i}">${esc(o)}</button>`).join("")}</div><button class="askip" data-a="-1">Lewati</button>`;
 bar.hidden=false;$("#bd").classList.add("asking");requestAnimationFrame(()=>bar.classList.add("on"));const pp=$("#pp");pp.textContent="✋ Menunggu jawabanmu";pp.disabled=true;
 waitAsk=v=>{waitAsk=null;pp.disabled=false;pp.textContent="⏸ Jeda";res(v)};
 bar.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{if(my!==token||!waitAsk)return;const v=+b.dataset.a;
  bar.querySelectorAll(".aopt").forEach((x,i)=>{x.disabled=true;if(i===sc.ask.a)x.classList.add("right");else if(i===v)x.classList.add("wrong")});
  waitAsk&&waitAsk(v)})})}

/* ---------- jalannya slide ---------- */
function jump(i){stopAll();const my=token;si=i;paused=false;$("#pp").textContent="⏸ Jeda";$("#pp").disabled=false;hideAsk();
 const box=$("#bdIn");box.innerHTML="";let s0=i;while(s0>0&&!cur.scenes[s0].c)s0--;
 for(let k=s0;k<i;k++){F(cur.scenes[k],"draw").forEach(e=>box.append(build(e,true)));(F(cur.scenes[k],"after")||[]).forEach(e=>box.append(build(e,true)))}
 seg();run(i,my,false)}
function hideAsk(){const b=$("#askb");const bd=$("#bd");if(bd)bd.classList.remove("asking");if(b){b.classList.remove("on");b.hidden=true;b.innerHTML=""}}
async function run(i,my,clear){const sc=cur.scenes[i];$("#msc").className="mascot "+(sc.mood||"");hideAsk();
 await swap(clear,i);if(my!==token)return;
 const est=Math.max(4,words(F(sc,"say"))/2.5)/rate;
 const A2=AUD[cur.id]||null,E2=EN(),clip=A2&&(E2?(A2.e||[])[i]:A2.s[i]);const sp=speak(F(sc,"say"),my,clip?[clip]:null);
 if(!(await reveal(F(sc,"draw"),my,est))||my!==token)return;
 await sp;if(my!==token)return;
 if(sc.ask){const v=await ask(sc,my);if(my!==token||v===null)return;
  const ok=v===sc.ask.a;if(v>=0){score[1]++;if(ok){score[0]++;A.touch(5)}scoreBox()}
  window.GAME&&GAME.sfx(v<0?"tap":ok?"ok":"bad");$("#msc").className="mascot "+(ok?"happy":"");
  await wait(500,my);if(my!==token)return;
  const fbk=v<0?"skip":ok?"ok":"bad",fbT=(E2?{skip:"Okay, let's look at the explanation. ",ok:"Yes, that's right! ",bad:"Hmm, not quite. That's okay. "}:{skip:"Oke, kita lihat pembahasannya. ",ok:"Yes, betul! ",bad:"Hmm, belum tepat. Nggak apa-apa. "})[fbk];
  const FB=E2?AUD._fbEn:AUD._fb,C2=A2&&(E2?(A2.e2||{})[i]:A2.s2[i]);
  const sp2=speak(fbT+(F(sc,"say2")||""),my,FB&&C2?[FB[fbk],C2]:null);
  await reveal(F(sc,"after")||[],my,4);await sp2;if(my!==token)return}
 if(!(await wait(700,my)))return;
 if(i<cur.scenes.length-1){si=i+1;seg();run(si,my,!!cur.scenes[si].c)}else finish()}
function finish(){playing=false;$("#pp").textContent="↺ Ulang";$("#msc").className="mascot happy";hideAsk();
 const s=S();s.vl=s.vl||{};const first=!s.vl[cur.id];s.vl[cur.id]={d:A.today(),s:score[1]?`${score[0]}/${score[1]} benar`:""};A.save();if(first)A.touch(25);
 const q=$("#lsQuiz"),qs=quizFor(cur),nxt=L[L.indexOf(cur)+1],same=nxt&&nxt.mod===cur.mod;
 q.innerHTML=`<div class="card"><h3>Kuis singkat: ${esc(cur.title)}</h3><p class="mut">${score[1]?`Di jeda interaktif kamu benar ${score[0]} dari ${score[1]}. `:""}Uji pemahamanmu dengan ${qs.length} soal.</p><p style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p" id="qGo">Mulai kuis</button>${same?`<button class="btn" id="qNx">Lanjut video Bab ${nxt.n} →</button>`:""}<button class="btn" id="qMat">Baca materi bab ini</button></p></div>`;
 const goNext=()=>{if(same)open(nxt.id)},goMat=()=>{const st=S();const ex=["ielts","toefl","toeic"].includes(cur.mod);st.mat=Object.assign(st.mat&&typeof st.mat==="object"?st.mat:{},{m:ex?"exam":cur.mod,c:(+cur.n)-1});if(ex){st.mat.ex=cur.mod;st.ex=cur.mod}A.save();location.hash="visual"};
 if(same)$("#qNx").onclick=goNext;$("#qMat").onclick=goMat;
 $("#qGo").onclick=()=>A.quiz(q,qs.map(x=>({...x,tname:x.tname||"Kuis video"})),{title:"Kuis",feedback:true,noNav:true,end:sc=>A.touch(sc*10),
  onDone:()=>{const p=document.createElement("p");p.style.cssText="display:flex;gap:8px;flex-wrap:wrap";p.innerHTML=(same?`<button class="btn p">Lanjut video Bab ${nxt.n} →</button>`:"")+`<button class="btn">Semua video</button>`;q.append(p);
   if(same)p.children[0].onclick=goNext;p.lastChild.onclick=library}});
 q.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"})}

document.addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(!b)return;e.preventDefault();window.__openLesson=b.dataset.lesson;if(location.hash!=="#lessons")location.hash="lessons";else show()});
window.addEventListener("hashchange",()=>{if(location.hash!=="#lessons"&&cur)stopAll()});
document.addEventListener("keydown",e=>{if(!cur||!$("#lessons").classList.contains("on")||/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName))return;
 if(waitAsk&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`#askb [data-a="${+e.key-1}"]`);if(b)b.click();return}
 if(e.key===" "){e.preventDefault();playing?togglePause():start()}else if(e.key==="ArrowRight")go(Math.min(cur.scenes.length-1,si+1));else if(e.key==="ArrowLeft")go(Math.max(0,si-1))});
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{if(cur)info()}}catch(e){}
window.LES={show,open};
if(location.hash==="#lessons")show();
}
