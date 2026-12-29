/* =========================================================
   MATERI — infografis lengkap bergaya modul (bab 01, 02, ...)
   Semua teks ditulis orisinal. Tipe soal & tips diambil dari EXAMS/CORE.
   ========================================================= */
{
const A=window.APP,$=s=>document.querySelector(s),esc=A.esc,EX=A.EX,CO=A.CO;
const S=()=>A.state();
const BAND={ielts:"#7d1d2b",toefl:"#0a4f4b",toeic:"#3b2080",gram:"#1d3557",voc:"#6b3a12",tpl:"#2f4a3a"};
const NAME={ielts:"IELTS Academic",toefl:"TOEFL iBT 2026",toeic:"TOEIC",gram:"Grammar lengkap",voc:"Kosakata & pelafalan",tpl:"Template & perbandingan"};

/* ---------- blok penyusun ---------- */
const sec=(t,sub,body)=>`<div class="mxs"><h3>${t}${sub?` <small>· ${sub}</small>`:""}</h3>${body}</div>`;
const cards=(xs,cols)=>`<div class="mxc" style="--n:${cols||xs.length}">${xs.map(x=>`<div class="mxk">${x.big?`<div class="bg" ${x.c?`style="color:${x.c}"`:""}>${x.big}</div>`:""}<b>${x.t}</b>${x.pill?`<em>${x.pill}</em>`:""}${x.d?`<p>${x.d}</p>`:""}</div>`).join("")}</div>`;
const warn=h=>`<div class="mxw">${h}</div>`;
const key=h=>`<div class="mxkey">${h}</div>`;
const tip=h=>`<div class="mxt">${h}</div>`;
const fx=rows=>`<div class="mxf">${rows.map(r=>`<div><code style="background:${r[2]||"var(--mxb)"}">${r[0]}</code><p>${r[1]}</p></div>`).join("")}</div>`;
const flow=(xs,dark)=>`<div class="mxflow">${xs.map((x,i)=>`<div class="${dark&&dark.includes(i)?"dk":""}"><small>${x[2]||i+1}</small><b>${x[0]}</b><span>${x[1]}</span></div>`).join('<i>›</i>')}</div>`;
const vs=(a,b)=>`<div class="mxvs">${[a,b].map(x=>`<div><h4 style="color:${x.c||"inherit"}">${x.t}</h4>${x.h}</div>`).join("")}</div>`;
const tbl=(h,rows,cls)=>`<div class="scroll"><table class="mxtb ${cls||""}"><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const chips=(xs,lead)=>`<div class="mxch">${lead?`<b>${lead}</b>`:""}${xs.map((x,i)=>`<span class="${i===0&&lead?"hot":""}">${x}</span>`).join("")}</div>`;
const ul=xs=>`<ul class="mxul">${xs.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const prio=(xs,side)=>`<div class="mxp"><div class="hd"><b>Prioritas belajar</b><span>${side||"kalau waktu terbatas"}</span></div><div class="g">${xs.map((x,i)=>`<div><i>${i+1}</i>${x}</div>`).join("")}</div></div>`;
function types(ex,sid,order){const s=EX[ex].sections.find(x=>x.id===sid);
 return `<div class="mxty">${s.types.map(t=>`<div class="mxk ty"><div class="tyh"><b>${esc(t.name)}</b>${order&&order[t.id]?`<em class="${order[t.id]==="urut"?"ok":"no"}">${order[t.id]==="urut"?"jawaban berurutan":"tidak berurutan"}</em>`:""}</div><p>${esc(t.desc)}</p><div class="tyl">Strategi</div><ol>${t.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`).join("")}</div>`}
function chap(n,title,sub,body,ex){return `<article class="mxch1" id="mx-${ex}-${n}"><header style="--band:${BAND[ex]}"><div class="top"><span>MATERI · ${esc(NAME[ex]).toUpperCase()}</span><span>${n}</span></div><div class="ttl"><b>${n}</b><h2>${title}</h2></div><p>${sub}</p></header><div class="mxbd">${body}</div></article>`}

/* =========================================================
   IELTS
   ========================================================= */
function ielts(){const ex="ielts";const C=[];
C.push(["01","Kenali IELTS","Empat skill, waktu, cara skor dihitung, dan berapa jawaban benar yang dibutuhkan untuk band targetmu.",
 sec("4 Skill dalam Satu Ujian","urutan di hari tes",cards([
  {big:"L",c:"#3d4bf2",t:"Listening",pill:"30 menit",d:"40 soal · 4 part<br>audio diputar <b>sekali</b>"},
  {big:"R",c:"#0f9a63",t:"Reading",pill:"60 menit",d:"40 soal · 3 teks panjang<br>makin sulit ke belakang"},
  {big:"W",c:"#f2541f",t:"Writing",pill:"60 menit",d:"2 tugas<br>Task 1 grafik · Task 2 esai"},
  {big:"S",c:"#7a3df2",t:"Speaking",pill:"11–14 menit",d:"3 part · tatap muka<br>bisa beda hari (±7 hari)"}]))
 +warn("<b>Tidak ada pengurangan nilai.</b> Jawaban salah = 0, bukan minus. Jadi <b>jangan pernah biarkan kosong</b> — tebak kalau terpaksa.")
 +sec("Cara Band Dihitung","skala 0–9",fx([
  ["Band skill","Listening & Reading: jumlah jawaban benar (0–40) diubah ke band. Writing & Speaking: rata-rata 4 kriteria penilaian."],
  ["Overall = (L+R+W+S) ÷ 4","Dibulatkan ke 0,5 terdekat. Akhiran ,25 naik ke ,5 · akhiran ,75 naik ke angka bulat berikutnya.","#0f9a63"],
  ["Contoh","6,5 + 6,0 + 6,0 + 6,5 = 25 ÷ 4 = 6,25 → <b>6,5</b><br>7,0 + 6,5 + 6,5 + 7,0 = 27 ÷ 4 = 6,75 → <b>7,0</b><br>6,0 + 6,0 + 5,5 + 6,0 = 23,5 ÷ 4 = 5,875 → <b>6,0</b>","#f5b301"]]))
 +sec("Berapa Jawaban Benar untuk Band Targetmu?","perkiraan, tiap tes bisa sedikit beda",tbl(["Band","Listening (dari 40)","Academic Reading (dari 40)"],[["8,0","35–36","35–36"],["7,5","32–34","33–34"],["7,0","30–31","30–32"],["6,5","26–29","27–29"],["6,0","23–25","23–26"],["5,5","18–22","19–22"],["5,0","16–17","15–18"]],"hl"))
 +key("Target umum kampus & beasiswa: <b>overall 6,5–7,0</b> dengan minimal <b>6,0 per skill</b>. Artinya kamu cukup benar ±27 dari 40 di Listening dan Reading.")
 +sec("Level CEFR","patokan internasional",tbl(["CEFR","IELTS","Arti praktis"],[["B1","4,0–5,0","Bisa berkomunikasi untuk hal sehari-hari"],["B2","5,5–6,5","Mandiri, bisa kuliah dengan dukungan"],["C1","7,0–8,0","Lancar, siap kuliah penuh dalam bahasa Inggris"],["C2","8,5–9,0","Setara penutur ahli"]]))
 +tip("Tersedia versi kertas dan komputer — isi soal dan tingkat kesulitannya sama. Hasil komputer biasanya keluar lebih cepat.")]);
C.push(["02","Listening","Empat part dari santai ke akademik, aturan menulis jawaban, dan jebakan yang paling sering menjatuhkan nilai.",
 sec("4 Part · 10 soal per part","makin ke belakang makin akademik",flow([
  ["Part 1","Percakapan sehari-hari · 2 orang · mis. pendaftaran, booking","Sosial"],
  ["Part 2","Monolog sehari-hari · info fasilitas, tur, acara","Sosial"],
  ["Part 3","Diskusi akademik · 2–4 orang · tugas kuliah","Akademik"],
  ["Part 4","Kuliah · 1 pembicara · <b>tanpa jeda di tengah</b>","Akademik"]],[3]))
 +sec("Aturan Menulis Jawaban","sering bikin salah padahal dengar benar",fx([
  ["NO MORE THAN TWO WORDS AND/OR A NUMBER","Maksimal 2 kata + 1 angka. “the old bridge” = 3 kata → <b>salah</b> kalau batasnya 2. Cek batas kata tiap kelompok soal."],
  ["Ejaan harus benar","Nama yang dieja di audio (“that's H-A-double-R-Y”) wajib ditulis persis. Salah satu huruf = salah.","#f2541f"],
  ["Angka & tanggal","15th March · March 15 · 15/3 → semua diterima. Hati-hati 13 vs 30, 14 vs 40, 15 vs 50 (tekanan suku kata).","#0f9a63"],
  ["Tunggal vs jamak","Dengar akhiran -s: “tickets” ≠ “ticket”. Lihat juga grammar kalimat soal (a/an → tunggal).","#7a3df2"]]))
 +sec("Strategi 3 Langkah per Kelompok Soal","",flow([["Baca & prediksi","Sebelum audio: garis bawahi kata kunci, tebak jenis jawaban (angka? nama? benda?)"],["Dengar sinyal","Tunggu kata penanda: but, actually, in fact, sorry, I mean — jawaban sering setelahnya"],["Tulis & lanjut","Tulis singkat, jangan terpaku. Ketinggalan satu soal? Langsung fokus soal berikutnya"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"L"))
 +sec("Jebakan Paling Umum","",chips(["Info dikoreksi (“Tuesday — no, Thursday”)","Semua opsi disebut, hanya satu yang benar","Melebihi batas kata","Salah ejaan nama/tempat","Angka belasan vs puluhan","Jamak/tunggal"],"Paling sering"))
 +vs({t:"Versi kertas",c:"#3d4bf2",h:ul(["Tulis di buku soal dulu","<b>+10 menit</b> untuk memindahkan jawaban ke lembar jawaban","Huruf kapital semua aman: tulis jawaban dengan KAPITAL"])},{t:"Versi komputer",c:"#0f9a63",h:ul(["Ketik langsung di layar","Hanya <b>+2 menit</b> untuk cek ulang","Bisa highlight teks soal"])})]);
const ord={"ielts-r-tfng":"urut","ielts-r-ynng":"urut","ielts-r-head":"acak","ielts-r-info":"acak","ielts-r-mc":"urut","ielts-r-sent":"urut","ielts-r-sum":"acak","ielts-r-short":"urut"};
C.push(["03","Reading","Tiga teks panjang dalam 60 menit. Kuasai TFNG, skimming–scanning, dan pembagian waktu.",
 sec("Bagi Waktu 60 Menit","tidak ada waktu tambahan memindahkan jawaban",`<div class="mxbar"><div style="flex:17;background:#0f9a63"><b>Teks 1</b><span>±17 mnt · paling mudah</span></div><div style="flex:20;background:#0b7a75"><b>Teks 2</b><span>±20 mnt</span></div><div style="flex:23;background:#0a4f4b"><b>Teks 3</b><span>±23 mnt · paling sulit</span></div></div>`)
 +sec("True / False / Not Given","tipe paling sering ditanya",`<div class="mxdec"><div class="q">Apakah teks <b>membahas</b> hal ini?</div><div class="br"><div><span class="no">Tidak</span><b class="ng">NOT GIVEN</b><p>Teks diam, tidak ada info</p></div><div><span class="ok">Ya</span><div class="q sm">Infonya <b>sama</b> dengan pernyataan?</div><div class="br2"><div><span class="ok">Sama</span><b class="tr">TRUE</b></div><div><span class="no">Berlawanan</span><b class="fl">FALSE</b></div></div></div></div></div>`)
 +warn("<b>Jangan tertukar:</b> TRUE/FALSE/NOT GIVEN menilai <b>fakta</b> di teks. YES/NO/NOT GIVEN menilai <b>pendapat penulis</b>. Logikanya sama, sumbernya beda.")
 +vs({t:"Skimming · cari gambaran",c:"#0f9a63",h:ul(["Baca judul, kalimat pertama & terakhir tiap paragraf","±2–3 menit per teks","Dipakai untuk: matching headings, ide pokok"])},{t:"Scanning · cari detail",c:"#3d4bf2",h:ul(["Cari nama, angka, tahun, kata berhuruf kapital","Mata bergerak cepat, tidak membaca semua","Dipakai untuk: TFNG, completion, short answer"])})
 +sec("Kunci Utama: Parafrase","soal hampir tidak pernah memakai kata yang sama dengan teks",tbl(["Di soal","Di teks"],[["most people","the majority of the population"],["increased sharply","rose dramatically / soared"],["is not certain","remains unclear / is debatable"],["before 1990","in 1985 / during the 1980s"],["researchers","scientists / academics / the team"]]))
 +sec("Tipe Soal & Strateginya","label hijau = jawaban urut mengikuti teks",types(ex,"R",ord))
 +chips(["Not Given ≠ False","Kata mutlak: all, only, always, never","Kata mirip tapi makna beda","Batas kata di completion","Menghabiskan waktu di 1 soal"],"Jebakan")]);
C.push(["04","Writing","Dua tugas, empat kriteria. Struktur paragraf, bahasa grafik, dan lima tipe esai Task 2.",
 vs({t:"Task 1 · laporan grafik",c:"#3d4bf2",h:ul(["Minimal <b>150 kata</b> · ±20 menit","Bobot <b>⅓</b> nilai Writing","Grafik garis, batang, pie, tabel, proses, peta","Objektif — <b>tanpa opini</b>"])},{t:"Task 2 · esai",c:"#f2541f",h:ul(["Minimal <b>250 kata</b> · ±40 menit","Bobot <b>⅔</b> nilai Writing","Argumen + contoh","Posisi harus jelas dari awal sampai akhir"])})
 +key("Kerjakan <b>Task 2 dulu</b> kalau kamu sering kehabisan waktu — nilainya dua kali Task 1.")
 +sec("4 Kriteria Penilaian","masing-masing 25%",cards([{big:"TA",c:"#3d4bf2",t:"Task Achievement / Response",d:"Menjawab semua bagian soal; T1 ada overview"},{big:"CC",c:"#0f9a63",t:"Coherence & Cohesion",d:"Paragraf rapi, satu ide per paragraf, penghubung tepat"},{big:"LR",c:"#f2541f",t:"Lexical Resource",d:"Kosakata bervariasi & tepat, ejaan benar"},{big:"GRA",c:"#7a3df2",t:"Grammatical Range & Accuracy",d:"Campuran kalimat sederhana & kompleks, sedikit error"}]))
 +sec("Struktur Task 1","4 paragraf · target 160–190 kata",flow([["Intro","Parafrase soal: The chart compares …"],["Overview","<b>WAJIB.</b> 2 ciri terbesar, tanpa angka detail"],["Detail 1","Kelompok data pertama + angka"],["Detail 2","Kelompok data kedua + perbandingan"]],[1]))
 +sec("Bahasa Tren","",tbl(["Arah","Kata kerja","Kata benda","Derajat"],[["↗ naik","rose · increased · grew · climbed","a rise · an increase · growth","sharply · dramatically · steadily"],["↘ turun","fell · dropped · declined · decreased","a fall · a drop · a decline","slightly · gradually · significantly"],["→ stabil","remained stable · levelled off · plateaued","a plateau","—"],["〰 naik-turun","fluctuated","a fluctuation","—"],["▲▼ ekstrem","peaked at · hit a low of","a peak · a low point","—"]]))
 +warn("<b>Jangan tertukar:</b> rose <b>BY</b> 5% = selisihnya 5%. rose <b>TO</b> 5% = posisi akhirnya 5%. Proses → pakai <b>passive</b> (is heated, is then filtered). Peta → was replaced by, was converted into.")
 +sec("5 Tipe Esai Task 2","kenali dari kalimat perintahnya",tbl(["Tipe","Ciri di soal","Isi body"],[["Opinion","To what extent do you agree or disagree?","2 alasan mendukung posisimu"],["Discussion","Discuss both views and give your opinion.","Body 1 pandangan A · Body 2 pandangan B + pendapatmu"],["Adv / Disadv","Do the advantages outweigh the disadvantages?","Kelebihan · kekurangan · mana yang lebih berat"],["Problem–Solution","What are the causes/problems? What solutions…?","Body 1 masalah/penyebab · Body 2 solusi"],["Two-part","Why is this happening? Is it positive?","Jawab pertanyaan 1 · jawab pertanyaan 2"]]))
 +sec("Struktur Task 2","4 paragraf · target 260–300 kata",flow([["Intro","Parafrase topik + posisi (thesis)"],["Body 1","Topic sentence → jelaskan → contoh"],["Body 2","Topic sentence → jelaskan → contoh"],["Kesimpulan","Ulangi posisi, tanpa ide baru"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"W"))
 +chips(["Task 1 tanpa overview","Di bawah batas kata","Opini di Task 1","Template hafalan yang tidak nyambung","Tidak menjawab semua bagian soal"],"Penurun nilai")]);
C.push(["05","Speaking","Wawancara 11–14 menit dengan penguji. Pola jawaban tiap part dan cara mengisi jeda tanpa diam.",
 sec("3 Part","",flow([["Part 1 · 4–5 mnt","Perkenalan & topik sehari-hari: kerja/kuliah, rumah, hobi"],["Part 2 · 3–4 mnt","Cue card: <b>1 menit</b> persiapan, bicara <b>1–2 menit</b>"],["Part 3 · 4–5 mnt","Diskusi abstrak terkait topik Part 2"]],[1]))
 +sec("4 Kriteria Penilaian","masing-masing 25%",cards([{big:"FC",c:"#3d4bf2",t:"Fluency & Coherence",d:"Lancar, sedikit jeda panjang, ide runtut"},{big:"LR",c:"#0f9a63",t:"Lexical Resource",d:"Kosakata variatif, idiom wajar, bisa parafrase"},{big:"GRA",c:"#f2541f",t:"Grammar",d:"Variasi tense & kalimat kompleks"},{big:"P",c:"#7a3df2",t:"Pronunciation",d:"Jelas dipahami, intonasi & tekanan kata"}]))
 +sec("Pola Jawaban","",fx([["Part 1 · A-R-E","<b>A</b>nswer + <b>R</b>eason + <b>E</b>xample, 2–3 kalimat. “Yes, I do. I cook most evenings because it helps me relax — last night I made fried rice.”"],["Part 2 · catatan 1 menit","Tulis 4 kata kunci: <b>apa · kapan/di mana · cerita · kenapa berkesan</b>. Bicara mengikuti urutan poin di kartu.","#f5b301"],["Part 3 · PREP","<b>P</b>oint → <b>R</b>eason → <b>E</b>xample → <b>P</b>oint. Tambahkan perbandingan (in the past vs now) dan spekulasi (it's likely that…).","#7a3df2"]]))
 +sec("Frasa Pengisi Jeda","beli waktu 2–3 detik dengan sopan",chips(["That's an interesting question…","Let me think about that for a second.","I've never really thought about it, but…","What I mean is…","Well, it depends on…"]))
 +sec("Tipe Soal & Strateginya","",types(ex,"S"))
 +tip("Boleh minta penguji mengulang pertanyaan (“Could you repeat the question, please?”). Itu tidak mengurangi nilai.")]);
C.push(["06","Rangkuman & Hari H","Yang wajib dikuasai kalau waktu terbatas, dan checklist sebelum berangkat tes.",
 prio(["Overall = rata-rata 4 skill, dibulatkan ke 0,5","Listening: batas kata, ejaan, dengarkan koreksi","Reading: TRUE vs FALSE vs NOT GIVEN + parafrase","Writing: overview Task 1 · posisi jelas Task 2","Speaking: Answer + Reason + Example, jangan diam"])
 +sec("Checklist Hari H","",`<div class="mxck">${["Kartu identitas sama dengan saat daftar","Tidur cukup, sarapan","Datang ≥30 menit lebih awal","Atur waktu per teks Reading","Jangan biarkan jawaban kosong","Speaking: boleh minta pertanyaan diulang"].map(x=>`<div>✔︎ ${x}</div>`).join("")}</div>`)]);
return C}

/* =========================================================
   TOEFL iBT (format sejak 21 Januari 2026)
   ========================================================= */
function toefl(){const ex="toefl";const C=[];
C.push(["01","Kenali TOEFL 2026","Format baru yang lebih pendek, skala skor 1–6, dan sistem adaptif yang menentukan tingkat kesulitan soalmu.",
 sec("4 Bagian · ±1,5 jam","semua di komputer",cards([
  {big:"R",c:"#0f9a63",t:"Reading",pill:"±30 menit",d:"±50 item · adaptif"},
  {big:"L",c:"#3d4bf2",t:"Listening",pill:"±29 menit",d:"±47 item · adaptif"},
  {big:"W",c:"#f2541f",t:"Writing",pill:"±23 menit",d:"12 item · 3 jenis tugas"},
  {big:"S",c:"#7a3df2",t:"Speaking",pill:"±8 menit",d:"11 item · direkam"}]))
 +warn("<b>Materi lama sudah tidak cocok.</b> Sejak 21 Januari 2026 tidak ada lagi integrated essay dan 3–4 passage panjang. Pastikan buku/latihanmu memakai format 2026.")
 +sec("Cara Kerja Adaptif","Reading & Listening",flow([["Modul 1","Semua peserta dapat tingkat kesulitan sedang"],["Sistem menilai","Performa modul 1 dihitung otomatis"],["Modul 2","Lebih sulit jika modul 1 bagus · lebih mudah jika kurang"]],[2]))
 +key("Konsekuensinya: <b>akurasi di awal sangat penting</b>. Modul 2 yang lebih sulit membuka peluang skor tertinggi — jangan terburu-buru di bagian pertama.")
 +sec("Skala Skor Baru","1–6, kelipatan 0,5",fx([["Skor bagian 1–6","Reading, Listening, Writing, Speaking masing-masing diberi skor 1–6."],["Total = rata-rata 4 bagian","Dibulatkan ke 0,5 terdekat, selaras dengan level CEFR.","#0f9a63"],["Masa transisi 2026–2028","Laporan skor juga mencantumkan skor setara skala lama 0–120.","#f5b301"]]))
 +sec("Setara Level CEFR","",tbl(["CEFR","Skor 1–6","± skala lama 0–120"],[["B1","3–3,5","42–71"],["B2","4–4,5","72–94"],["C1","5–5,5","95–113"],["C2","6","114–120"]],"hl"))
 +tip("Bisa dikerjakan di test center atau <b>Home Edition</b> dari rumah (dengan pengawas online). Isi tesnya sama.")]);
C.push(["02","Reading","Tiga jenis tugas, dari melengkapi kata sampai teks akademik.",
 sec("3 Jenis Tugas","",flow([["Complete the Words","Kata dalam paragraf hilang separuh hurufnya — lengkapi"],["Read in Daily Life","Pengumuman, email, menu, jadwal, iklan"],["Academic Passage","Teks ±200–300 kata setingkat buku kuliah"]]))
 +sec("Strategi Complete the Words","tipe baru, sering bikin kaget",fx([["Baca kalimat utuh dulu","Tentukan kelas kata yang dibutuhkan: noun, verb, adjective, atau adverb."],["Lihat posisi","the ___ → noun · is ___ → adjective · ___ + verb → adverb (-ly).","#0f9a63"],["Ejaan & bentuk","Cek akhiran jamak (-s), tense (-ed), dan ejaan kata akademik umum.","#f2541f"]]))
 +sec("Jenis Pertanyaan Academic Passage","",chips(["Ide pokok","Arti kata sesuai konteks","Detail faktual","Inferensi (yang tersirat)","Tujuan retoris (kenapa penulis menyebut X?)"]))
 +sec("Tipe Soal & Strateginya","",types(ex,"R"))
 +warn("<b>Jangan tertukar:</b> jawaban “benar tapi tidak disebut teks” tetap salah. Pilih yang <b>didukung teks</b>, bukan yang kamu tahu dari pengetahuan umum.")]);
C.push(["03","Listening","Empat jenis tugas: tanggapan singkat, percakapan, pengumuman, kuliah.",
 sec("4 Jenis Tugas","",flow([["Choose a Response","1 kalimat → pilih tanggapan paling wajar"],["Conversation","Percakapan kampus / sehari-hari"],["Announcement","Pengumuman gaya kampus"],["Academic Talk","Potongan kuliah berbagai bidang"]]))
 +sec("Kunci Tiap Tugas","",tbl(["Tugas","Fokus dengar","Jebakan"],[["Choose a Response","Fungsi kalimat: tanya, minta, menawarkan, mengeluh","Opsi yang mengulang kata yang sama tapi tidak nyambung"],["Conversation","Masalah tokoh & solusinya","Detail yang disebut tapi tidak penting"],["Announcement","Apa yang berubah, kapan, siapa yang terdampak","Tanggal/jam lama vs baru"],["Academic Talk","Topik utama, contoh, penekanan dosen","Contoh dianggap sebagai ide pokok"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"L"))
 +tip("Catat singkat dengan simbol: ↑ naik, ↓ turun, → menyebabkan, ≠ berbeda, ex = contoh. Dosen menekankan ide penting dengan: <i>the key point is…, remember that…</i>.")]);
C.push(["04","Writing","Tiga tugas pendek: susun kalimat, tulis email, dan tanggapi diskusi akademik.",
 sec("3 Jenis Tugas","±23 menit total",cards([{big:"1",c:"#3d4bf2",t:"Build a Sentence",d:"Susun kata acak jadi kalimat yang benar dan logis"},{big:"2",c:"#0f9a63",t:"Write an Email",pill:"±7 menit",d:"Tanggapi <b>semua</b> poin yang diminta dengan nada yang tepat"},{big:"3",c:"#f2541f",t:"Academic Discussion",pill:"±10 menit",d:"Tanggapi pertanyaan dosen & dua mahasiswa di forum kelas"}]))
 +sec("Build a Sentence: Urutan Aman","",flow([["Subjek","The professor"],["Kata kerja","has posted"],["Objek","the reading list"],["Keterangan","on the website"]]))
 +warn("<b>Jangan tertukar:</b> dalam pertanyaan tidak langsung, urutannya kembali normal. “Do you know where <b>the library is</b>?” — bukan “where is the library”.")
 +sec("Struktur Email","",flow([["Salam","Dear Professor Lee, / Hi Sam,"],["Tujuan","1 kalimat: kenapa menulis"],["Poin 1–3","Jawab setiap poin yang diminta"],["Penutup","Terima kasih + nama"]]))
 +sec("Struktur Academic Discussion","disarankan ≥100 kata",flow([["Posisi","Jawab pertanyaan dosen langsung"],["Nyambung","Setuju/tidak dengan salah satu mahasiswa, sebut namanya"],["Ide baru","Tambahkan alasan atau contoh yang belum disebut"],["Tutup","1 kalimat ringkasan"]],[2]))
 +sec("Tipe Soal & Strateginya","",types(ex,"W"))]);
C.push(["05","Speaking","Delapan menit, dua jenis tugas. Semua jawaban direkam lalu dinilai.",
 vs({t:"Listen and Repeat",c:"#3d4bf2",h:ul(["Dengar kalimat, ulangi <b>persis</b>","Kalimat makin panjang dan kompleks","Ingat dalam potongan makna (chunk), bukan kata per kata","Tiru intonasi dan tekanan kata"])},{t:"Take an Interview",c:"#7a3df2",h:ul(["Jawab pertanyaan seperti wawancara/survei","Waktu jawab singkat per pertanyaan","Langsung ke poin: jawab → alasan → contoh singkat","Jangan menghafal jawaban panjang"])})
 +sec("Pola Jawaban Interview","",fx([["Jawab langsung","“I'd say yes, mostly because…”"],["Alasan + contoh","Satu alasan kuat + satu contoh pribadi lebih baik dari tiga alasan dangkal.","#0f9a63"],["Tutup rapi","“So overall, that's why I prefer…” — jangan berhenti di tengah kalimat.","#f5b301"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"S"))]);
C.push(["06","Rangkuman & Hari H","Lima hal wajib dan checklist sebelum tes.",
 prio(["Format 2026: skor 1–6, adaptif, tidak ada essay panjang","Akurasi di modul awal Reading & Listening","Complete the Words: kelas kata + ejaan","Email: jawab semua poin · Discussion: ide baru","Speaking: ulangi persis, jawab langsung"])
 +sec("Checklist Hari H","",`<div class="mxck">${["Cek ID sesuai pendaftaran","Home Edition: tes perangkat & ruangan kosong","Headset nyaman","Jangan buru-buru di modul pertama","Ketik email & diskusi lalu sisakan 1 menit cek","Bicara jelas, volume stabil"].map(x=>`<div>✔︎ ${x}</div>`).join("")}</div>`)]);
return C}

/* =========================================================
   TOEIC
   ========================================================= */
function toeic(){const ex="toeic";const C=[];
C.push(["01","Kenali TOEIC","200 soal pilihan ganda dalam konteks dunia kerja. Skor 10–990, tanpa lulus/gagal.",
 sec("Dua Bagian · ±2 jam","",vs({t:"Listening · ±45 menit · 100 soal",c:"#3d4bf2",h:flow([["Part 1","Foto · 6"],["Part 2","Tanya-jawab · 25"],["Part 3","Percakapan · 39"],["Part 4","Monolog · 30"]])},{t:"Reading · 75 menit · 100 soal",c:"#0f9a63",h:flow([["Part 5","Kalimat · 30"],["Part 6","Teks · 16"],["Part 7","Bacaan · 54"]])}))
 +sec("Skala Skor","",fx([["Listening 5–495 + Reading 5–495","Total 10–990. Setiap instansi menentukan skor minimalnya sendiri."],["Patokan umum","550 ≈ B1 · 785 ≈ B2 (target umum perusahaan multinasional) · 945 ≈ C1","#0f9a63"]]))
 +warn("<b>Tidak ada pengurangan nilai.</b> Waktu Reading sering habis — sisakan 1 menit untuk menghitamkan semua soal yang belum terjawab.")
 +sec("Konteks Soal","semua tentang dunia kerja",chips(["Kantor & rapat","Perjalanan dinas","Belanja & layanan pelanggan","Rekrutmen & HR","Pemasaran & penjualan","Gedung & fasilitas"]))
 +tip("TOEIC Speaking & Writing adalah <b>tes terpisah</b> dengan skor masing-masing 0–200. Lihat bab 05.")]);
C.push(["02","Listening","Empat part. Kuncinya: baca soal sebelum audio dan kenali jebakan bunyi.",
 sec("Strategi per Part","",tbl(["Part","Yang dilakukan","Jebakan"],[["1 Foto","Lihat siapa, sedang apa, benda di mana","Kata kerja tidak sesuai aksi · benda ada tapi posisi salah"],["2 Tanya-jawab","Tangkap <b>kata tanya pertama</b> (Who/When/Where/Why/How)","Kata yang bunyinya mirip · jawaban yes/no untuk pertanyaan WH"],["3 Percakapan","Baca 3 soal sebelum audio, cari kata kunci","Info yang disebut tapi untuk orang lain"],["4 Monolog","Tebak jenis talk: pengumuman, pesan suara, tur","Angka/jam yang disebut lebih dari sekali"]]))
 +warn("<b>Part 2:</b> jawaban tidak langsung sering justru <b>benar</b>. “When is the meeting?” → “Let me check the schedule.” ✔︎")
 +sec("Urutan Soal Part 3 & 4","biasanya mengikuti audio",flow([["Soal 1","Umum: topik, tempat, siapa pembicara"],["Soal 2","Detail di tengah"],["Soal 3","Langkah berikutnya: What will … do next?"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"L"))]);
C.push(["03","Reading","75 menit untuk 100 soal. Bagi waktu supaya Part 7 tidak terbengkalai.",
 sec("Bagi Waktu 75 Menit","",`<div class="mxbar"><div style="flex:12;background:#0f9a63"><b>Part 5</b><span>≤12 mnt</span></div><div style="flex:8;background:#0b7a75"><b>Part 6</b><span>≤8 mnt</span></div><div style="flex:55;background:#0a4f4b"><b>Part 7</b><span>±55 mnt · single lalu multiple</span></div></div>`)
 +sec("Part 5: Kenali Jenis Soal dari Opsinya","",tbl(["Opsi terlihat seperti…","Jenis soal","Cara cepat"],[["success · succeed · successful · successfully","Bentuk kata","Lihat posisi: the ___ → noun · be ___ → adj · ___ + verb → adv"],["finish · finished · has finished · will finish","Tense","Cari penanda waktu: since, yesterday, by next week"],["in · on · at · by","Preposisi","Kolokasi: on Monday, in May, at 5 p.m., by Friday (batas)"],["although · despite · because · due to","Konjungsi","+ klausa (S+V) atau + noun?"],["4 kata berbeda arti","Kosakata","Baca seluruh kalimat, cari kolokasi"]]))
 +sec("Akhiran Penanda Kelas Kata","",cards([{big:"N",c:"#3d4bf2",t:"Noun",d:"-tion · -ment · -ness · -ity · -er/-or · -ance"},{big:"V",c:"#0f9a63",t:"Verb",d:"-ize · -ify · -en · -ate"},{big:"Adj",c:"#f2541f",t:"Adjective",d:"-ive · -ous · -able · -al · -ful · -ic"},{big:"Adv",c:"#7a3df2",t:"Adverb",d:"-ly (biasanya) · menerangkan verb/adj"}]))
 +sec("Part 6 & 7","",vs({t:"Part 6 · Text Completion",c:"#0b7a75",h:ul(["4 kekosongan per teks: kata, frasa, atau <b>satu kalimat</b>","Soal kalimat: lihat kalimat sebelum & sesudahnya","Tense harus konsisten dengan seluruh teks"])},{t:"Part 7 · Reading",c:"#0a4f4b",h:ul(["Baca soal dulu, baru cari di teks","Multiple passage: jawaban sering butuh <b>2 teks</b> sekaligus","Tipe NOT true: coret opsi yang ada di teks"])}))
 +sec("Tipe Soal & Strateginya","",types(ex,"R"))]);
C.push(["04","Bahasa Bisnis Inti","Kosakata dan ungkapan yang paling sering muncul di soal TOEIC.",
 sec("Kosakata per Situasi","",tbl(["Situasi","Kata yang sering muncul"],[["Rapat","agenda · postpone · reschedule · minutes · attendee"],["Rekrutmen","applicant · résumé · qualified · position · interview"],["Pemasaran","launch · campaign · promotion · survey · competitor"],["Keuangan","invoice · budget · expense · reimburse · quote"],["Pengiriman","shipment · delivery · warehouse · in stock · back order"],["Fasilitas","maintenance · renovation · relocate · lease · premises"]]))
 +sec("Ungkapan Part 2 & 3","",chips(["I'll look into it.","It's been moved to Thursday.","Didn't you get the memo?","Why don't we…? (= saran)","Would you mind…? → Not at all (= boleh)"]))]);
C.push(["05","TOEIC Speaking & Writing","Tes terpisah untuk perusahaan yang meminta skill produktif. Skor 0–200 per bagian.",
 vs({t:"Speaking · ±20 menit · 11 tugas",c:"#7a3df2",h:ul(["Read a text aloud","Describe a picture","Respond to questions","Respond using information (jadwal, agenda)","Express an opinion"])},{t:"Writing · ±60 menit · 8 tugas",c:"#f2541f",h:ul(["Write a sentence based on a picture (pakai 2 kata yang diberikan)","Respond to a written request (email)","Write an opinion essay"])})
 +sec("Pola Cepat","",fx([["Describe a picture","Tempat → orang utama & aksinya → detail lain → kesan umum."],["Email","Salam → tujuan → jawab semua permintaan → penutup.","#0f9a63"],["Opinion essay","Posisi → 2 alasan + contoh → kesimpulan. Target ±300 kata.","#f2541f"]]))
 +sec("Tipe Soal & Strateginya","",types(ex,"SW"))]);
C.push(["06","Rangkuman & Hari H","Lima hal wajib dan checklist sebelum tes.",
 prio(["Part 2: tangkap kata tanya pertama","Baca soal Part 3 & 4 sebelum audio","Part 5: kenali jenis soal dari opsinya","Bentuk kata dari akhiran","Bagi waktu Reading, jangan ada yang kosong"])
 +sec("Checklist Hari H","",`<div class="mxck">${["ID sesuai pendaftaran","Pensil 2B + penghapus (versi kertas)","Datang lebih awal untuk isi data diri ±30 menit","Part 5 maksimal 12 menit","Isi semua jawaban sebelum waktu habis","Jangan terpaku pada satu soal Listening"].map(x=>`<div>✔︎ ${x}</div>`).join("")}</div>`)]);
return C}

/* =========================================================
   GRAMMAR LENGKAP — 25 bab, sama dengan topik di Latihan & Video
   ========================================================= */
const topic=id=>[...CO.grammar,...CO.vocab].find(x=>x.id===id);
const L=()=>"";
function tenseTbl(rows){return `<div class="scroll"><table class="mxtb tns"><thead><tr><th>Tense</th><th>Rumus (+ / − / ?)</th><th>Dipakai untuk</th><th>Penanda waktu</th><th>Contoh</th></tr></thead><tbody>${rows.map(r=>`<tr><th>${r[0]}</th><td><code class="f">${r[1]}</code><code class="f n">${r[2]}</code><code class="f q">${r[3]}</code></td><td>${r[4]}</td><td><span class="sig">${r[5]}</span></td><td><i>${r[6]}</i></td></tr>`).join("")}</tbody></table></div>`}
function gram(){const ex="gram";const C=[];
 C.push(["01","Parts of Speech & Struktur Kalimat","Delapan jenis kata, lima pola kalimat, phrase vs clause, dan jenis-jenis kalimat.",
  sec("8 Jenis Kata","parts of speech",cards([{big:"N",c:"#3d4bf2",t:"Noun",d:"benda/ide: student, data, growth"},{big:"Pr",c:"#3d4bf2",t:"Pronoun",d:"pengganti noun: she, it, they, which"},{big:"V",c:"#0f9a63",t:"Verb",d:"aksi/keadaan: analyse, is, seem"},{big:"Adj",c:"#f2541f",t:"Adjective",d:"menerangkan noun: rapid, useful"}],4)+cards([{big:"Adv",c:"#7a3df2",t:"Adverb",d:"menerangkan verb/adj: rapidly, very"},{big:"Prep",c:"#0b7a75",t:"Preposition",d:"hubungan: in, on, at, despite"},{big:"Conj",c:"#a8603f",t:"Conjunction",d:"penghubung: and, but, because"},{big:"Det",c:"#45678c",t:"Determiner",d:"penentu: a, the, this, some, many"}],4))
  +sec("5 Pola Kalimat Dasar","",tbl(["Pola","Contoh","Catatan"],[["S + V","Prices <b>rose</b>.","verb intransitif, tanpa objek"],["S + V + O","The team <b>analysed</b> the data.","verb transitif"],["S + V + C","The results <b>seem</b> reliable.","linking verb + adjective/noun"],["S + V + O + O","She <b>sent</b> me the file.","objek tak langsung + langsung"],["S + V + O + C","They <b>elected</b> him chairman.","complement menerangkan objek"]]))
  +vs({t:"Phrase",c:"#3d4bf2",h:ul(["Kelompok kata <b>tanpa</b> subjek + verb lengkap","the rapid growth · in the morning · to finish early","Tidak bisa berdiri sendiri sebagai kalimat"])},{t:"Clause",c:"#0f9a63",h:ul(["Punya <b>subjek + verb</b>","<b>Independent</b>: bisa berdiri sendiri (Sales fell.)","<b>Dependent</b>: diawali because, although, which, that… (because sales fell)"])})
  +sec("4 Jenis Kalimat","variasikan untuk nilai grammar IELTS",flow([["Simple","1 klausa: Sales fell."],["Compound","2 klausa setara: Sales fell, but profit rose."],["Complex","utama + anak: Although sales fell, profit rose."],["Compound-complex","gabungan keduanya"]],[2]))
  +warn("<b>Jangan tertukar:</b> kalimat yang diawali <b>Because / Although / Which</b> tanpa klausa utama adalah <b>fragment</b> (kalimat tidak lengkap) — salah di Writing.")+L("g-struct")]);
 C.push(["02","Word Forms \u00b7 Bentuk Kata","Menentukan noun, verb, adjective, atau adverb dari posisinya di kalimat dan dari akhirannya.",
  sec("Bentuk Kata Ditentukan Posisinya","cara tercepat menjawab soal bentuk kata",tbl(["Posisi","Kelas kata","Contoh"],[["the / a / my / this + ___","Noun","the <b>decision</b> · my <b>success</b>"],["be / seem / become / look + ___","Adjective","is <b>effective</b> · seems <b>reliable</b>"],["___ + noun","Adjective","an <b>effective</b> method"],["___ + verb · ___ + adjective","Adverb","<b>quickly</b> grew · <b>highly</b> effective"],["subjek + ___","Verb","They <b>decided</b>…"],["preposisi + ___","Noun / V-ing","in <b>addition</b> · by <b>working</b>"]],"hl"))
  +sec("Akhiran Penanda Kelas Kata","",cards([{big:"N",c:"#3d4bf2",t:"Noun",d:"-tion · -ment · -ness · -ity · -ance · -er/-or · -ship"},{big:"V",c:"#0f9a63",t:"Verb",d:"-ize/-ise · -ify · -en · -ate"},{big:"Adj",c:"#f2541f",t:"Adjective",d:"-ive · -ous · -able · -al · -ful · -less · -ic"},{big:"Adv",c:"#7a3df2",t:"Adverb",d:"-ly (umumnya dari adjective)"}]))
  +flow([["Baca kalimat","lihat kata sebelum & sesudah blank"],["Tentukan kelas","noun? verb? adjective? adverb?"],["Cek bentuk","jamak, tense, -ed/-ing"],["Pilih jawaban","bukan yang 'terdengar enak'"]],[1])
  +warn("<b>Jangan tertukar:</b> <b>-ed</b> = perasaan (I'm interested) · <b>-ing</b> = penyebab (an interesting talk). Keduanya adjective, tapi artinya beda.")+L("g-form")]);
 C.push(["03","Tenses Inti: Simple, Continuous & Perfect","Empat aspek, lalu present dan past dalam semua bentuknya \u2014 fondasi 16 tenses.",
  sec("Kunci: Pahami 4 Aspek Dulu","rumus jadi mudah ditebak",cards([{big:"S",c:"#3d4bf2",t:"Simple",pill:"V1 / V2 / will V1",d:"fakta, kebiasaan, kejadian selesai"},{big:"C",c:"#0f9a63",t:"Continuous",pill:"be + V-ing",d:"sedang berlangsung pada satu titik"},{big:"P",c:"#f2541f",t:"Perfect",pill:"have + V3",d:"sudah selesai sebelum/sampai titik tertentu"},{big:"PC",c:"#7a3df2",t:"Perfect Continuous",pill:"have been + V-ing",d:"durasi: sudah berlangsung selama…"}]))
  +key("Rumus cepat: <b>waktu</b> ditentukan kata kerja bantu pertama (do/does · did · will · would), <b>aspek</b> ditentukan bentuk di belakangnya (V1 · V-ing · V3 · been V-ing).")
  +sec("Present","sekarang",tenseTbl([
  ["Simple present","S + V1(s/es)","S + do/does not + V1","Do/Does + S + V1?","fakta, kebiasaan, jadwal","always, usually, every day","The library opens at 8."],
  ["Present continuous","S + am/is/are + V-ing","S + am/is/are not + V-ing","Am/Is/Are + S + V-ing?","sedang terjadi, tren, rencana pasti","now, currently, this week","Prices are rising this year."],
  ["Present perfect","S + have/has + V3","S + have/has not + V3","Have/Has + S + V3?","pengalaman, hasil sampai sekarang","since, for, already, yet, ever","Enrolment has doubled since 2010."],
  ["Present perfect continuous","S + have/has been + V-ing","S + have/has not been + V-ing","Have/Has + S + been V-ing?","durasi sampai sekarang","for 3 hours, since morning, lately","I have been studying for two hours."]]))
  +sec("Past","lampau",tenseTbl([
  ["Simple past","S + V2","S + did not + V1","Did + S + V1?","selesai di waktu tertentu","yesterday, in 2015, ago, last year","Sales fell in 2015."],
  ["Past continuous","S + was/were + V-ing","S + was/were not + V-ing","Was/Were + S + V-ing?","sedang berlangsung di titik lampau / disela kejadian lain","while, when, at 8 p.m. yesterday","I was reading when she called."],
  ["Past perfect","S + had + V3","S + had not + V3","Had + S + V3?","lebih dulu dari kejadian lampau lain","before, after, by the time, already","By 2020, the figure had reached 50%."],
  ["Past perfect continuous","S + had been + V-ing","S + had not been + V-ing","Had + S + been V-ing?","durasi sebelum titik lampau","for, before, until","They had been waiting for an hour before the bus came."]]))
  +sec("Kata Kerja Tak Beraturan yang Paling Sering","V1 – V2 – V3",`<div class="mxirr">${[["be","was/were","been"],["become","became","become"],["begin","began","begun"],["bring","brought","brought"],["build","built","built"],["buy","bought","bought"],["choose","chose","chosen"],["come","came","come"],["do","did","done"],["draw","drew","drawn"],["fall","fell","fallen"],["find","found","found"],["give","gave","given"],["go","went","gone"],["grow","grew","grown"],["know","knew","known"],["lead","led","led"],["leave","left","left"],["lose","lost","lost"],["make","made","made"],["meet","met","met"],["pay","paid","paid"],["rise","rose","risen"],["say","said","said"],["see","saw","seen"],["send","sent","sent"],["set","set","set"],["show","showed","shown"],["speak","spoke","spoken"],["spend","spent","spent"],["take","took","taken"],["teach","taught","taught"],["think","thought","thought"],["understand","understood","understood"],["write","wrote","written"],["withdraw","withdrew","withdrawn"]].map(v=>`<span><b>${v[0]}</b>${v[1]} · ${v[2]}</span>`).join("")}</div>`)+L("g-tense")]);
 C.push(["04","Tenses Lanjutan: Future, Past Future & Perfect Continuous","Melengkapi 16 tenses: semua bentuk future, past future, perfect continuous, dan bentuk lain.",
  key("Bab ini melengkapi bab sebelumnya: aspek <b>perfect continuous</b>, semua bentuk <b>future</b>, <b>past future</b>, dan bentuk lain yang sering muncul. Ingat rumus cepat: waktu = kata kerja bantu pertama, aspek = bentuk di belakangnya.")
  +sec("Perfect Continuous","durasi: sudah berlangsung selama…",tbl(["Waktu","Rumus","Contoh"],[["Present","has/have been + V-ing","I <b>have been studying</b> for two hours."],["Past","had been + V-ing","They <b>had been waiting</b> before the bus came."],["Future","will have been + V-ing","By June, I <b>will have been working</b> here for 5 years."]],"hl"))
  +sec("Future","akan datang",tenseTbl([
  ["Simple future","S + will + V1","S + will not (won't) + V1","Will + S + V1?","prediksi, keputusan spontan, janji","tomorrow, next week, soon","Demand will grow."],
  ["Future continuous","S + will be + V-ing","S + will not be + V-ing","Will + S + be V-ing?","sedang berlangsung di titik masa depan","this time tomorrow, at 9 tomorrow","This time next week, I will be flying to London."],
  ["Future perfect","S + will have + V3","S + will not have + V3","Will + S + have V3?","selesai sebelum titik masa depan","by 2030, by the end of","By 2030, it will have increased."],
  ["Future perfect continuous","S + will have been + V-ing","S + will not have been + V-ing","Will + S + have been V-ing?","durasi sampai titik masa depan","for … by …","By June, I will have been working here for five years."]]))
  +sec("Past Future","“akan” dilihat dari masa lalu — sering di reported speech",tenseTbl([
  ["Past future","S + would + V1","S + would not + V1","Would + S + V1?","rencana/janji dari sudut pandang lampau","the next day, the following week","He said he would call me."],
  ["Past future continuous","S + would be + V-ing","S + would not be + V-ing","Would + S + be V-ing?","sedang berlangsung di titik ‘masa depan’ dulu","at that time the next day","She said she would be travelling then."],
  ["Past future perfect","S + would have + V3","S + would not have + V3","Would + S + have V3?","selesai sebelum titik ‘masa depan’ dulu; juga conditional 3","by then","I thought I would have finished by noon."],
  ["Past future perfect continuous","S + would have been + V-ing","S + would not have been + V-ing","Would + S + have been V-ing?","durasi sampai titik ‘masa depan’ dulu","for … by …","By May, he would have been living there for a year."]]))
  +sec("Bentuk Lain yang Wajib Tahu","",fx([["be going to + V1","Rencana yang sudah diputuskan / prediksi berdasarkan bukti: Look at the clouds — it's going to rain."],["Present untuk masa depan","Jadwal tetap: The train leaves at 6. · Klausa waktu: when/as soon as + present (bukan will).","#0f9a63"],["used to + V1","Kebiasaan lampau yang sudah berhenti: I used to live in Solo. ≠ be used to + V-ing (terbiasa).","#f2541f"]]))
  +warn("<b>Stative verbs</b> (know, believe, understand, own, belong, seem, need, prefer, contain) <b>tidak</b> memakai -ing. <s>I am knowing</s> → I know.")+L("g-tense2")]);
 C.push(["05","Subject\u2013Verb Agreement","Subjek tunggal \u2192 verb tunggal. Sepuluh aturan yang sering dijebak di TOEFL dan TOEIC.",
  tbl(["Aturan","Contoh benar"],[
  ["Abaikan frasa di antara subjek & verb","The <b>quality</b> of the products <b>is</b> high."],
  ["each, every, everyone, nobody, either, neither → tunggal","Every student <b>has</b> a locker. · Neither option <b>is</b> ideal."],
  ["A and B → jamak","The manager and the assistant <b>are</b> here."],
  ["either/neither … or/nor → ikut subjek terdekat","Either the teacher or the <b>students are</b> wrong."],
  ["The number of → tunggal · A number of → jamak","The number of cars <b>is</b> rising. · A number of cars <b>are</b> parked."],
  ["Uncountable → tunggal","The information <b>was</b> useful. · Research <b>shows</b>…"],
  ["Gerund / to V sebagai subjek → tunggal","Reading English articles <b>improves</b> vocabulary."],
  ["There is / There are → ikut noun sesudahnya","There <b>are</b> three options. · There <b>is</b> a problem."],
  ["Jumlah uang/waktu/jarak → tunggal","Ten dollars <b>is</b> enough. · Five years <b>is</b> a long time."],
  ["Nama bidang ilmu berakhiran -s → tunggal","Economics <b>is</b> my major. · The news <b>is</b> good."]])
  +warn("<b>Jebakan favorit:</b> verb dibuat berdekatan dengan noun jamak yang <b>bukan subjek</b>. “The list of new employees <s>are</s> <b>is</b> on the desk.” Cari subjek sebenarnya dulu.")+L("g-sva")]);
 C.push(["06","Nouns, Countable/Uncountable & Quantifiers","Benda yang bisa dan tidak bisa dihitung, jamak tak beraturan, dan kata penunjuk jumlah.",
  vs({t:"Countable",c:"#3d4bf2",h:ul(["Bisa dihitung: a report, two reports","Pakai: many, few, a few, a number of, fewer","Tunggal wajib pakai determiner: <s>I need book</s> → I need <b>a</b> book"])},{t:"Uncountable",c:"#f2541f",h:chips(["information","advice","equipment","research","furniture","luggage","knowledge","evidence","feedback","progress","traffic","money"])+ul(["Pakai: much, little, a little, an amount of, less","Tidak pakai a/an & -s: <s>an advice, informations</s>","Hitung dengan: a piece of advice, two items of equipment"])})
  +sec("Kata Penunjuk Jumlah","quantifiers",tbl(["Arti","Countable","Uncountable"],[["banyak","many · a large number of","much · a great deal of · a large amount of"],["sedikit (cukup, positif)","a few","a little"],["sedikit (hampir tidak ada, negatif)","few","little"],["lebih sedikit","fewer","less"],["keduanya","a lot of · lots of · plenty of · some · any · most · all","sama"]]))
  +sec("Jamak Tak Beraturan","sering di teks akademik",`<div class="mxirr">${[["criterion","criteria"],["phenomenon","phenomena"],["analysis","analyses"],["hypothesis","hypotheses"],["crisis","crises"],["datum","data"],["medium","media"],["thesis","theses"],["child","children"],["person","people"],["woman","women"],["tooth","teeth"]].map(v=>`<span><b>${v[0]}</b>→ ${v[1]}</span>`).join("")}</div>`)
  +tip("Kepemilikan: <b>'s</b> untuk orang/organisasi (the company's profit), <b>of</b> untuk benda (the cost of living). Jamak berakhiran s → cukup apostrof: the students' results.")+L("g-noun")]);
 C.push(["07","Articles (a, an, the, \u00d8)","Kapan memakai a, an, the, atau tanpa article sama sekali.",
  sec("Articles","a / an / the / Ø",tbl(["Pakai","Kapan","Contoh"],[["a / an","Benda tunggal countable, pertama kali disebut, tidak spesifik. an sebelum <b>bunyi</b> vokal","a university (/juː/) · an hour (/aʊ/)"],["the","Sudah jelas yang mana, satu-satunya, superlatif, urutan, nama sungai/laut/negara jamak","the report you sent · the sun · the highest · the first · the USA"],["Ø (tanpa)","Benda jamak/uncountable makna umum, nama orang/kota/negara, bahasa, makan","Students need sleep. · in Jakarta · speak English · have lunch"]]))
  +sec("a atau an? Dengarkan Bunyinya","bukan hurufnya",vs({t:"a + bunyi konsonan",c:"#3d4bf2",h:chips(["a university","a European country","a one-way ticket","a useful tool"])},{t:"an + bunyi vokal",c:"#f2541f",h:chips(["an hour","an honest man","an MBA","an umbrella"])}))
  +sec("the vs Tanpa Article untuk Nama","",tbl(["Pakai the","Tanpa article"],[["sungai, laut, gurun: the Nile, the Pacific","danau, gunung tunggal: Lake Toba, Mount Bromo"],["negara jamak/kata umum: the USA, the Philippines","kebanyakan negara & kota: Indonesia, Jogja"],["alat musik: play the piano","olahraga: play football"],["superlatif & urutan: the best, the first","bahasa & mata kuliah: English, economics"]]))
  +warn("<b>Jangan tertukar:</b> benda tunggal countable <b>tidak boleh</b> berdiri sendiri. <s>I need book.</s> → I need <b>a</b> book / <b>the</b> book.")+L("g-art")]);
 C.push(["08","Pronouns","Kata ganti dan kesesuaiannya dengan kata yang digantikan.",
  tbl(["Subjek","Objek","Possessive adj.","Possessive pron.","Reflexive"],[["I","me","my","mine","myself"],["you","you","your","yours","yourself / yourselves"],["he","him","his","his","himself"],["she","her","her","hers","herself"],["it","it","its","—","itself"],["we","us","our","ours","ourselves"],["they","them","their","theirs","themselves"]],"hl")
  +fx([["Setelah preposisi → objek","between you and <b>me</b> · for <b>him</b> and <b>her</b>"],["Pronoun harus jelas merujuk","<s>When Tom met Ali, he was nervous</s> (siapa?) → Tom was nervous when he met Ali.","#f2541f"],["Indefinite pronoun → tunggal","everyone, somebody, nothing, each: Everyone <b>has</b> a role.","#0f9a63"],["Relative pronoun","who (orang) · which (benda) · that · whose · whom — lihat bab 11","#7a3df2"]])
  +warn("<b>Jangan tertukar:</b> <b>its</b> = miliknya (benda) · <b>it's</b> = it is. <b>their</b> = milik mereka · <b>there</b> = di sana · <b>they're</b> = they are.")+L("g-pron")]);
 C.push(["09","Adjectives & Adverbs","Urutan kata sifat, -ed vs -ing, pembentukan dan posisi adverb.",
  sec("Urutan Adjective","OSASCOMP",flow([["Opinion","beautiful"],["Size","large"],["Age","old"],["Shape","round"],["Colour","brown"],["Origin","Javanese"],["Material","wooden"],["Purpose","dining"]])+`<p class="mxeg">a beautiful large old round brown Javanese wooden dining table</p>`)
  +vs({t:"-ing = penyebab",c:"#3d4bf2",h:ul(["The lecture was <b>boring</b>.","an <b>interesting</b> result","a <b>confusing</b> instruction"])},{t:"-ed = perasaan",c:"#f2541f",h:ul(["I was <b>bored</b> during the lecture.","I'm <b>interested</b> in economics.","Students felt <b>confused</b>."])})
  +sec("Adverb","",fx([["Menerangkan verb, adjective, adverb","works <b>carefully</b> · <b>extremely</b> useful · <b>very</b> quickly"],["Bentuk","adj + -ly (quick → quickly) · -y → -ily (easy → easily) · -le → -ly (possible → possibly)","#0f9a63"],["Tak beraturan","good → <b>well</b> · fast → fast · hard → hard (<i>hardly</i> = hampir tidak!) · late → late (<i>lately</i> = akhir-akhir ini)","#f2541f"],["Linking verb + ADJ","be, seem, look, feel, sound, become, remain → The plan <b>sounds good</b> (bukan well)","#7a3df2"]]))+L("g-adj")]);
 C.push(["10","Comparatives & Superlatives","Semua bentuk perbandingan: setara, lebih, paling, kelipatan, dan pola paralel.",
  sec("Perbandingan","comparison",tbl(["Bentuk","Rumus","Contoh"],[["Setara","as + adj + as · not as/so … as","as high as last year"],["Komparatif 1 suku kata","adj-er + than","cheaper than"],["Komparatif ≥2 suku kata","more + adj + than","more efficient than"],["Superlatif","the + adj-est / the most + adj","the cheapest · the most efficient"],["Tak beraturan","good–better–best · bad–worse–worst · far–further–furthest · little–less–least · many/much–more–most",""],["Kelipatan","twice / three times as … as","twice as many students as"],["Paralel","the + komparatif …, the + komparatif","The more you practise, the better you get."],["Penguat","much / far / significantly / slightly + komparatif","far higher · slightly lower"]]))
  +warn("<b>Jangan dobel:</b> <s>more better</s>, <s>most cheapest</s>, <s>more easier</s>.")
  +tip("Untuk grafik IELTS Task 1: <i>significantly higher than</i>, <i>slightly lower than</i>, <i>almost twice as many as</i>, <i>the highest proportion</i>.")+L("g-comp")]);
 C.push(["11","Modals & Hedging","Can, could, may, might, must, should \u2014 fungsi, bentuk lampau, dan bahasa hati-hati.",
  tbl(["Fungsi","Modal","Contoh"],[
  ["Kemampuan","can · could (lampau) · be able to","She can speak three languages."],
  ["Izin","can · could · may","May I leave early?"],
  ["Kewajiban","must (dari pembicara) · have to (aturan luar) · need to","Staff must wear ID cards."],
  ["Saran","should · ought to · had better","You should check the deadline."],
  ["Larangan vs tidak wajib","mustn't = dilarang · don't have to = tidak perlu","You mustn't smoke. · You don't have to come."],
  ["Kemungkinan","may · might · could","Prices may rise next year."],
  ["Deduksi (yakin)","must (pasti ya) · can't (pasti tidak)","He must be tired. · That can't be true."]])
  +sec("Modal + have + V3","menilai masa lalu",fx([["should have + V3","Seharusnya (tapi tidak dilakukan): I should have studied harder."],["must have + V3","Pasti sudah: She must have left — her car is gone.","#0f9a63"],["could / might have + V3","Mungkin sudah / bisa saja: They might have missed the bus.","#f2541f"],["can't have + V3","Tidak mungkin sudah: He can't have finished already.","#7a3df2"]]))
  +key("Rumus tetap: <b>modal + V1</b> tanpa to dan tanpa -s. <s>She can to swim</s> · <s>He musts go</s>.")
  +sec("Hedging untuk Writing Akademik","klaim terukur",chips(["may / might / could","tend to","is likely to","appears to","It could be argued that…","This suggests that…","to some extent"]))+L("g-modal")]);
 C.push(["12","Gerund vs Infinitive","Kapan kata kerja diikuti V-ing, kapan to V1, dan kata kerja yang artinya berubah.",
  vs({t:"Verb + V-ing",c:"#3d4bf2",h:chips(["enjoy","avoid","consider","finish","suggest","recommend","mind","deny","admit","postpone","keep","risk","look forward to","be used to","object to"])},{t:"Verb + to V1",c:"#f2541f",h:chips(["want","decide","plan","agree","hope","need","afford","refuse","manage","promise","offer","expect","fail","tend","aim"])})
  +sec("Arti Berubah: V-ing vs to V1","",tbl(["Verb","+ V-ing","+ to V1"],[["stop","berhenti melakukan: stopped smoking","berhenti untuk: stopped to smoke"],["remember","ingat pernah: remember meeting her","ingat untuk: remember to lock the door"],["forget","lupa pernah","lupa untuk"],["try","mencoba (eksperimen): try restarting it","berusaha: try to finish on time"],["regret","menyesal telah","menyesal harus (memberi kabar buruk): regret to inform"]]))
  +sec("Preposisi + V-ing","selalu",`<p class="mxeg">interested <b>in learning</b> · good <b>at writing</b> · <b>before leaving</b> · <b>instead of waiting</b> · <b>by working</b> hard · look forward <b>to hearing</b> from you</p>`)+L("g-ger")]);
 C.push(["13","Causative & Phrasal Verbs","Menyuruh, membiarkan, meminta orang lain mengerjakan, plus phrasal verb akademik dan kantor.",
  key("Ingat polanya dari kata kerjanya: <b>have / make / let</b> + orang + V1 · <b>get</b> + orang + <b>to</b> V1 · <b>have / get</b> + benda + V3.")
  +sec("Causative","menyuruh / membiarkan",tbl(["Pola","Arti","Contoh"],[["have + orang + V1","menyuruh (tugasnya)","I had the IT staff fix my laptop."],["get + orang + to V1","membujuk","I got my friend to proofread my essay."],["make + orang + V1","memaksa","The manager made us redo the report."],["let + orang + V1","mengizinkan","Let me explain."],["have/get + benda + V3","dikerjakan orang lain","I had my car serviced. · Get the contract signed."],["help + orang + (to) V1","membantu","She helped me (to) prepare."]]))
  +sec("Phrasal Verb Akademik & Kantor","",tbl(["Phrasal verb","Arti","Contoh"],[["carry out","melakukan (riset/tugas)","carry out a survey"],["set up","mendirikan/menyiapkan","set up a company"],["look into","menyelidiki","We'll look into the complaint."],["put off","menunda","put off the meeting"],["come up with","menemukan (ide)","come up with a solution"],["point out","menunjukkan","She pointed out an error."],["deal with","menangani","deal with customer requests"],["run out of","kehabisan","run out of paper"],["take over","mengambil alih","take over the project"],["turn down","menolak","turn down an offer"],["figure out","memahami/menemukan cara","figure out the problem"],["go over","memeriksa ulang","go over the figures"]]))+L("g-causative")]);
 C.push(["14","Passive Voice","be + V3 di semua tense, plus passive dengan modal dan bentuk \u2018It is said that\u2019.",
  tbl(["Tense","Aktif","Pasif"],[["Simple present","They <b>make</b> it.","It <b>is made</b>."],["Present continuous","They <b>are making</b> it.","It <b>is being made</b>."],["Present perfect","They <b>have made</b> it.","It <b>has been made</b>."],["Simple past","They <b>made</b> it.","It <b>was made</b>."],["Past continuous","They <b>were making</b> it.","It <b>was being made</b>."],["Past perfect","They <b>had made</b> it.","It <b>had been made</b>."],["Future","They <b>will make</b> it.","It <b>will be made</b>."],["Future perfect","They <b>will have made</b> it.","It <b>will have been made</b>."],["Modal","They <b>should make</b> it.","It <b>should be made</b>."],["Modal perfect","They <b>should have made</b> it.","It <b>should have been made</b>."]],"hl")
  +sec("Kapan Dipakai","",chips(["Pelaku tidak penting / tidak diketahui","Diagram proses IELTS Task 1","Laporan ilmiah & formal","Fokus pada hasil"]))
  +fx([["It is said / believed / reported that …","It is believed that the policy will work."],["S + is said / believed + to V1 / to have V3","The policy is believed to work. · He is said to have resigned.","#0f9a63"],["Verb intransitif tidak bisa pasif","happen, occur, arrive, rise, exist: <s>The accident was happened</s> → The accident happened.","#f2541f"]])+L("g-pass")]);
 C.push(["15","Conditionals","Zero, first, second, third, mixed, inversi formal, dan kata pengganti if.",
  tbl(["Jenis","If-clause","Main clause","Arti & contoh"],[["Zero","present","present","Fakta: If you heat ice, it melts."],["First","present","will + V1","Mungkin terjadi: If it rains, the event will be cancelled."],["Second","past (were)","would + V1","Khayalan sekarang: If I were rich, I would travel."],["Third","had + V3","would have + V3","Masa lalu yang tidak terjadi: If she had studied, she would have passed."],["Mixed 3→2","had + V3","would + V1","Masa lalu → akibat sekarang: If I had taken the job, I would be in Jakarta now."],["Mixed 2→3","past","would have + V3","Sifat sekarang → akibat lampau: If he were careful, he wouldn't have crashed."]],"hl")
  +sec("Inversi Formal","tanpa if — sering di TOEIC email",fx([["Should + S + V1","Should you need help, please contact us. (= If you should need)"],["Were + S + to V1 / Were + S","Were I in your position, I would accept. (= If I were)","#0f9a63"],["Had + S + V3","Had we known, we would have acted. (= If we had known)","#f2541f"]]))
  +sec("Kata Pengganti If","",tbl(["Kata","Arti","Contoh"],[["unless","jika tidak","Unless you hurry, you'll miss it."],["provided (that) / as long as","asalkan","You can go as long as you finish."],["in case","untuk berjaga-jaga","Take an umbrella in case it rains."],["otherwise","kalau tidak","Hurry, otherwise we'll be late."],["even if","sekalipun","Even if it rains, we'll go."]]))
  +warn("<b>Jangan tertukar:</b> tidak ada <b>will/would</b> di dalam if-clause. <s>If I would have known</s> → If I had known.")+L("g-cond")]);
 C.push(["16","Wish, If Only & Preferensi","Menyatakan penyesalan dan keinginan: wish, if only, would rather, it's time.",
  sec("Wish & If Only","",tbl(["Menyesali","Rumus","Contoh"],[["keadaan sekarang","wish + past","I wish I knew the answer."],["masa lalu","wish + had V3","I wish I had studied harder."],["perilaku orang lain","wish + would V1","I wish you would stop talking."],["preferensi","would rather + V1 · would rather + S + past","I'd rather stay. · I'd rather you stayed."],["sudah waktunya","It's (high) time + S + past","It's time we started."]]))
  +sec("Pola Penyesalan & Keinginan","",fx([["wish / if only + past","menyesali keadaan sekarang: If only I <b>had</b> more time."],["wish + had + V3","menyesali masa lalu: I wish I <b>had applied</b> earlier.","#f2541f"],["wish + would + V1","ingin orang lain berubah: I wish he <b>would</b> listen.","#7a3df2"]]))
  +warn("<b>Jangan tertukar:</b> tidak memakai <b>wish + will</b>. <s>I wish I will pass</s> → I hope I pass / I hope I will pass.")+L("g-wish")]);
 C.push(["17","Relative Clauses","Menerangkan noun dengan who, which, that, whose, whom, where, when \u2014 termasuk bentuk ringkasnya.",
  tbl(["Kata","Untuk","Contoh"],[["who","orang (subjek)","The student who won the prize…"],["whom","orang (objek, formal)","The person whom I interviewed…"],["which","benda/hewan","The report which was published…"],["that","orang/benda (hanya defining)","The method that we used…"],["whose","kepemilikan","The company whose profits fell…"],["where","tempat","The city where I studied…"],["when","waktu","The year when the law changed…"]],"hl")
  +vs({t:"Defining (tanpa koma)",c:"#3d4bf2",h:ul(["Informasi <b>penting</b> untuk menentukan yang mana","The students <b>who passed</b> got certificates. (hanya yang lulus)","Boleh pakai that"])},{t:"Non-defining (pakai koma)",c:"#f2541f",h:ul(["Informasi <b>tambahan</b>","My brother, <b>who lives in Bali</b>, is a chef.","<b>Tidak boleh</b> pakai that"])})
  +sec("Preposisi + whom / which","gaya formal",`<p class="mxeg">The person <b>to whom</b> I spoke… · The topic <b>about which</b> we argued… · <b>most of whom</b>, <b>some of which</b></p>`)
  +sec("Reduced Relative Clause","ringkas, sering di Reading",fx([["Aktif → V-ing","The man <s>who is</s> standing there = The man <b>standing</b> there"],["Pasif → V3","The data <s>which were</s> collected in 2020 = The data <b>collected</b> in 2020","#0f9a63"],["Appositive","Jakarta, <s>which is</s> the capital, … = Jakarta, <b>the capital</b>, …","#f2541f"]]))+L("g-rel")]);
 C.push(["18","Noun Clauses","Klausa yang berfungsi sebagai kata benda: that, wh-, if/whether.",
  sec("Noun Clause","",tbl(["Asal","Penghubung","Contoh"],[["Pernyataan","that","I believe <b>that the plan will work</b>."],["Pertanyaan WH","what, where, why, how, who…","I don't know <b>where she lives</b>."],["Pertanyaan yes/no","if / whether","Ask <b>whether the shop is open</b>."],["Sebagai subjek","That / What / Whether","<b>What he said</b> was true."]]))
  +warn("<b>Urutan kata biasa</b>, bukan urutan tanya: Do you know where <b>the station is</b>? — <s>where is the station</s>.")
  +sec("Posisi Noun Clause","",flow([["Subjek","<b>What he said</b> was true."],["Objek","I know <b>that she left</b>."],["Setelah preposisi","We talked about <b>what to do</b>."],["Complement","The problem is <b>that we lack time</b>."]]))
  +tip("<b>if</b> dan <b>whether</b> sama-sama untuk pertanyaan yes/no, tapi setelah preposisi dan sebelum <i>or not</i> pakai <b>whether</b>: It depends on <b>whether</b> it rains.")+L("g-nclause")]);
 C.push(["19","Reported Speech","Melaporkan ucapan orang lain: mundurkan tense, ubah keterangan, pertanyaan, dan perintah.",
  sec("Reported Speech: Mundurkan Tense","",tbl(["Kalimat langsung","Dilaporkan"],[["present simple: “I <b>work</b> here.”","past: She said she <b>worked</b> there."],["present continuous: “I <b>am leaving</b>.”","past continuous: … she <b>was leaving</b>."],["present perfect / past: “I <b>have finished</b>.” / “I <b>finished</b>.”","past perfect: … she <b>had finished</b>."],["will / can / may","would / could / might"],["must","must / had to"]]))
  +sec("Perubahan Keterangan","",`<div class="mxirr">${[["now","then"],["today","that day"],["tomorrow","the next day"],["yesterday","the day before"],["next week","the following week"],["ago","before"],["here","there"],["this","that"]].map(v=>`<span><b>${v[0]}</b>→ ${v[1]}</span>`).join("")}</div>`)
  +fx([["Pertanyaan","He asked <b>where I lived</b>. · She asked <b>if/whether I was ready</b>."],["Perintah & permintaan","told/asked + O + (not) to V1: The manager told us <b>not to be</b> late.","#0f9a63"],["Reporting verb lain","suggest/deny/admit + V-ing · advise/warn/remind + O + to V1 · explain/claim/insist + that","#f2541f"]])+L("g-report")]);
 C.push(["20","Linking Words & Kata Penghubung Kalimat","Menghubungkan dua kalimat: however, therefore, despite, although \u2014 dan pola grammarnya.",
  sec("Penghubung per Fungsi","pilih sesuai hubungan antar ide",cards([{big:"+",c:"#3d4bf2",t:"Tambahan",d:"In addition · Furthermore · Moreover"},{big:"↔",c:"#f2541f",t:"Kontras",d:"However · Whereas · Although · Despite"},{big:"→",c:"#0f9a63",t:"Sebab-akibat",d:"Because · Due to · Therefore · As a result"},{big:"✓",c:"#7a3df2",t:"Contoh & penutup",d:"For instance · Such as · Overall"}]))
  +sec("Conjunctive Adverbs","menghubungkan dua kalimat lengkap",fx([["; however, / ; nevertheless,","Kontras: Costs rose; however, profits held."],["; therefore, / ; consequently, / ; thus,","Akibat: Demand fell; therefore, prices dropped.","#0f9a63"],["; moreover, / ; furthermore, / ; in addition,","Tambahan","#3d4bf2"],["; for example, / ; for instance,","Contoh","#7a3df2"]]))
  +warn("<b>Jangan tertukar:</b> <b>although / because</b> + S + V · <b>despite / because of / due to</b> + noun. <s>Despite it rained</s> → Despite <b>the rain</b> / Although <b>it rained</b>.")+L("g-link")]);
 C.push(["21","Adverb Clauses","Anak kalimat keterangan: waktu, sebab, kontras, tujuan, hasil \u2014 dan cara meringkasnya.",
  sec("Adverb Clause per Fungsi","",tbl(["Fungsi","+ klausa (S + V)","+ noun / V-ing","Catatan"],[["Waktu","when, while, as soon as, until, before, after, by the time, since","during, before/after + V-ing","masa depan pakai present"],["Sebab","because, since, as","because of, due to, owing to",""],["Kontras","although, even though, though, whereas, while","despite, in spite of","while/whereas = membandingkan dua hal"],["Tujuan","so that, in order that","in order to + V1, so as to + V1",""],["Hasil","so + adj/adv + that · such (a) + adj + noun + that","","so many/much/few/little + noun + that"],["Syarat","if, unless, provided, as long as","in case of","bab 10"]]))
  +sec("Meringkas Adverb Clause","subjeknya harus sama",fx([["While I was studying, I … → While studying, I …","Aktif → V-ing."],["After she had finished, she … → After finishing, she …","Waktu → after/before + V-ing.","#0f9a63"],["Because he was tired, he … → Being tired, he …","Sebab → Being + adj.","#f2541f"]]))+L("g-advcl")]);
 C.push(["22","Conjunctions, Correlative & Parallelism","FANBOYS, pasangan both\u2026and / either\u2026or, dan aturan bentuk sejajar.",
  sec("Coordinating · FANBOYS","dua klausa setara, pakai koma",`<div class="mxirr">${[["For","karena"],["And","dan"],["Nor","dan tidak"],["But","tetapi"],["Or","atau"],["Yet","namun"],["So","jadi"]].map(v=>`<span><b>${v[0]}</b>${v[1]}</span>`).join("")}</div>`)
  +sec("Correlative","berpasangan + paralel",chips(["both … and","either … or","neither … nor","not only … but also","whether … or"]))
  +sec("Paralelisme","bentuk yang dihubungkan harus sama",vs({t:"Salah",c:"#e2483d",h:ul(["She likes reading, writing and <s>to swim</s>.","The job is <s>challenging</s> and <s>it pays well</s> — campur adj & klausa"])},{t:"Benar",c:"#16a34a",h:ul(["She likes reading, writing and <b>swimming</b>.","The job is challenging and <b>well paid</b>."])}))
  +tip("FANBOYS di antara dua kalimat lengkap: pakai koma sebelumnya. <i>Sales fell, <b>but</b> profits rose.</i>")+L("g-conj")]);
 C.push(["23","Prepositions","Waktu, tempat, gerak, dan preposisi yang \u2018menempel\u2019 pada kata tertentu.",
  vs({t:"Waktu",c:"#3d4bf2",h:tbl(["Prep","Untuk","Contoh"],[["at","jam, titik","at 5 p.m., at night, at the weekend (BrE)"],["on","hari, tanggal","on Monday, on 5 May"],["in","bulan, tahun, musim, bagian hari","in May, in 2025, in the morning"],["by","batas paling lambat","by Friday"],["until","sampai (terus berlangsung)","wait until 6"],["for / since","durasi / titik mulai","for 3 years / since 2020"],["during","selama (+ noun)","during the meeting"]])},{t:"Tempat & gerak",c:"#0f9a63",h:tbl(["Prep","Untuk","Contoh"],[["at","titik/lokasi","at the station, at the desk"],["on","permukaan, jalan, lantai","on the table, on the 3rd floor"],["in","di dalam/area","in the room, in Jakarta"],["into / out of","masuk / keluar","walk into the hall"],["across / through","menyeberang / menembus","across the road, through the tunnel"],["between / among","2 / >2","between two, among many"]])})
  +sec("Dependent Prepositions","hafalkan berpasangan",`<div class="mxirr">${[["interested","in"],["responsible","for"],["aware","of"],["capable","of"],["familiar","with"],["satisfied","with"],["similar","to"],["different","from"],["depend","on"],["focus","on"],["consist","of"],["result","in (akibat)"],["result","from (sebab)"],["apply","for (posisi) / to (tempat)"],["comply","with"],["increase","in (jenis) / of (jumlah)"],["reason","for"],["access","to"],["solution","to"],["demand","for"]].map(v=>`<span><b>${v[0]}</b>+ ${v[1]}</span>`).join("")}</div>`)+L("g-prep")]);
 C.push(["24","Inversion & Struktur Khusus","Inversi, subjunctive, elliptical, question tag, dan kalimat penekanan.",
  sec("Inversi","adverbial negatif di awal → kata kerja bantu sebelum subjek",tbl(["Awalan","Contoh"],[["Never / Rarely / Seldom","Never <b>have I</b> seen such growth."],["Hardly / Scarcely … when · No sooner … than","Hardly <b>had we</b> arrived when it rained."],["Not only … but also","Not only <b>did she</b> win, but she also broke the record."],["Only after / Only when / Only by","Only after the test <b>did I</b> relax."],["Not until","Not until 2010 <b>was the law</b> changed."],["Under no circumstances / In no way","Under no circumstances <b>should you</b> share passwords."],["So + adj … that","So successful <b>was the campaign</b> that…"]]))
  +sec("Subjunctive","",fx([["suggest / recommend / insist / demand / require + that + S + V1","The committee recommended that he <b>be</b> promoted. · We suggest that she <b>apply</b> early. (tanpa -s, tanpa to)"],["It is essential / important / vital that + S + V1","It is essential that every student <b>attend</b>.","#0f9a63"]]))
  +sec("Elliptical & Question Tag","",tbl(["Pola","Contoh"],[["Setuju positif","I like it. — <b>So do I.</b> / I do too."],["Setuju negatif","I can't swim. — <b>Neither can I.</b> / I can't either."],["Tag: positif → negatif","She is ready, <b>isn't she</b>? · You finished it, <b>didn't you</b>?"],["Tag: negatif → positif","They haven't left, <b>have they</b>?"],["Khusus","I am late, <b>aren't I</b>? · Let's go, <b>shall we</b>? · Everyone came, <b>didn't they</b>?"]]))
  +sec("Kalimat Penekanan","cleft & emphatic",chips(["It was the price that surprised us.","What we need is more time.","The reason why … is that …","I do agree. (do penekanan)"]))+L("g-inv")]);
 C.push(["25","Tanda Baca & Kesalahan Umum","Kesalahan yang paling sering dibuat pelajar Indonesia di Writing dan Speaking.",
  sec("Tanda Baca","",tbl(["Tanda","Pakai untuk","Contoh"],[["Koma ,","setelah anak kalimat/frasa di awal · sebelum FANBOYS · daftar · non-defining clause","When it rains, … · cheap, fast, and reliable"],["Titik koma ;","dua kalimat lengkap yang berkaitan · sebelum however/therefore","Sales fell; however, profit rose."],["Titik dua :","sebelum daftar/penjelasan, setelah kalimat lengkap","We need three things: time, money, and support."],["Apostrof '","kepemilikan & singkatan","the company's · don't (hindari singkatan di essay formal)"]]))
  +sec("3 Kesalahan Kalimat","",cards([{big:"✂",c:"#e2483d",t:"Fragment",d:"<s>Because the price increased.</s> → tambahkan klausa utama"},{big:",",c:"#f2541f",t:"Comma splice",d:"<s>Prices rose, demand fell.</s> → pakai ; atau , but"},{big:"∞",c:"#7a3df2",t:"Run-on",d:"Dua kalimat tanpa tanda baca → pisahkan"}]))
  +sec("Kesalahan Khas Pelajar Indonesia","",tbl(["Salah","Benar"],[["I very like it.","I really like it. / I like it very much."],["discuss about · emphasize on","discuss · emphasize"],["more better · more easier","better · easier"],["informations · advices · equipments","information · advice · equipment"],["He don't know.","He doesn't know."],["despite of the rain","despite the rain / in spite of the rain"],["I am agree.","I agree."],["Although …, but …","Although …, … (pilih salah satu)"],["The people is…","The people are…"],["I have been there last year.","I went there last year."],["Make sure to don't forget.","Make sure not to forget."],["one of the best student","one of the best students"]],"hl"))+L("g-punct")]);
return C}

/* =========================================================
   KOSAKATA & PELAFALAN — 9 bab, sama dengan set di Latihan
   ========================================================= */
function voc(){const ex="voc";const C=[];
 C.push(["01","Keluarga Kata & Imbuhan","Awalan, akhiran, dan keluarga kata \u2014 kunci menebak arti kata baru.",
  sec("Akhiran Menentukan Kelas Kata","",cards([{big:"N",c:"#3d4bf2",t:"Noun",d:"-tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or, -ist, -ship, -ism"},{big:"V",c:"#0f9a63",t:"Verb",d:"-ize/-ise, -ify, -en, -ate"},{big:"Adj",c:"#f2541f",t:"Adjective",d:"-ive, -ous, -able/-ible, -al, -ful, -less, -ic, -ent/-ant"},{big:"Adv",c:"#7a3df2",t:"Adverb",d:"-ly (umumnya dari adjective)"}]))
  +sec("Awalan","prefix",tbl(["Awalan","Arti","Contoh"],[["un- / in- / im- / il- / ir-","tidak","unclear, inefficient, impossible, illegal, irrelevant"],["dis-","tidak/kebalikan","disagree, disappear"],["mis-","salah","misunderstand, mislead"],["re-","lagi","reconsider, rebuild"],["pre- / post-","sebelum / sesudah","preview, postgraduate"],["over- / under-","terlalu / kurang","overestimate, underpaid"],["inter- / trans-","antar / lintas","international, transport"],["co- / anti-","bersama / anti","cooperate, antibiotic"],["sub- / super-","di bawah / di atas","subway, supervise"],["multi- / mono- / bi-","banyak / satu / dua","multinational, monolingual, bilingual"]]))
  +sec("Keluarga Kata","isi tabel ini di kepalamu untuk tiap kata baru",tbl(["Verb","Noun","Adjective","Adverb"],[["decide","decision","decisive","decisively"],["analyse","analysis","analytical","analytically"],["succeed","success","successful","successfully"],["compete","competition","competitive","competitively"],["produce","product/production","productive","productively"],["differ","difference","different","differently"],["economise","economy","economic / economical","economically"],["vary","variety/variation","various/variable","variously"]],"hl"))
  +warn("<b>Ingat posisi:</b> the ___ → noun · be ___ → adj · ___ + noun → adj · ___ + verb/adj → adverb. Lihat Grammar bab 01.")
  +sec("Contoh Keluarga Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-wfam").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))+L("v-wfam")]);
 C.push(["02","Kata yang Sering Tertukar","Pasangan kata yang mirip bentuk atau artinya.",
  `<div class="mxvoc">${topic("v-confuse").words.map(w=>`<div class="mxk"><b>${esc(w[0])}</b><p>${esc(w[1])}</p><p class="ex">${esc(w[2])}</p></div>`).join("")}</div>`
  +sec("Lainnya","",tbl(["Pasangan","Beda"],[["accept / except","menerima / kecuali"],["lose / loose","kehilangan / longgar"],["complement / compliment","melengkapi / memuji"],["ensure / insure","memastikan / mengasuransikan"],["historic / historical","bersejarah penting / terkait sejarah"],["sensible / sensitive","masuk akal / peka"],["percent / percentage","dengan angka (5 percent) / tanpa angka (a large percentage)"],["number / amount","countable / uncountable"]]))+L("v-confuse")]);
 C.push(["03","Kolokasi Akademik","Pasangan kata yang \u2018biasa bersama\u2019 \u2014 membuat tulisan dan ucapanmu terdengar natural.",
  sec("Make / Do / Take / Have","",tbl(["Kata kerja","Kolokasi"],[["make","a decision · a mistake · progress · an effort · a profit · a suggestion · an appointment"],["do","research · homework · business · damage · a favour · your best"],["take","a test · notes · a break · responsibility · action · part in · place"],["have","a meeting · an impact on · a discussion · difficulty (in) V-ing"],["pay","attention · a visit · a compliment"],["raise","awareness · a question · money · concerns"]]))
  +sec("Kolokasi Akademik","adjective + noun / verb + noun",chips(["significant increase","key factor","major role","widespread use","conduct research","draw a conclusion","reach an agreement","pose a threat","meet a demand","address an issue","raise awareness","play a role in"]))
  +sec("Daftar Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-colloc").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))+L("v-colloc")]);
 C.push(["04","Academic Word List \u2014 Inti","Kata akademik yang paling sering muncul di teks kuliah, Reading, dan Writing.",
  sec("Daftar Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-awl").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))
  +sec("Cara Memakai Kata Akademik","",fx([["Ganti kata sehari-hari","get → obtain · show → indicate · big → significant · help → assist"],["Pakai dalam kolokasi","conduct research · assess the impact · allocate resources","#0f9a63"],["Kenali keluarga katanya","analyse · analysis · analytical · analytically","#f2541f"]]))
  +tip("Target realistis: kuasai 10 kata baru per minggu, masing-masing dengan satu kalimat contoh buatanmu sendiri.")+L("v-awl")]);
 C.push(["05","Linking Words untuk Essay & Speaking","Kata penghubung per fungsi, dengan pola tata bahasanya.",
  tbl(["Fungsi","+ klausa / di awal kalimat","+ noun / V-ing"],[
  ["Tambahan","In addition, Furthermore, Moreover, Also, Besides","in addition to, as well as, besides"],
  ["Kontras","However, Nevertheless, On the other hand, In contrast · although, whereas, while","despite, in spite of, unlike"],
  ["Konsesi","Admittedly, Granted, Even so","regardless of"],
  ["Sebab","because, since, as","because of, due to, owing to, as a result of"],
  ["Akibat","Therefore, Consequently, As a result, Thus, Hence","resulting in, leading to"],
  ["Contoh","For example, For instance, To illustrate","such as, including, like"],
  ["Urutan","First, Second, Then, Next, Finally, Subsequently","after V-ing, before V-ing"],
  ["Penekanan","Indeed, In fact, Notably, Particularly","especially, in particular"],
  ["Penjelasan","In other words, That is to say, Namely",""],
  ["Kesimpulan","In conclusion, Overall, To sum up, In short",""]],"hl")
  +tip("Di Speaking, penghubung yang natural lebih baik dari yang formal: <i>Also, … · But then again, … · So basically, … · The thing is, …</i>")
  +sec("Penghubung Favorit Penguji","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-link").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))+L("v-link")]);
 C.push(["06","Bahasa Grafik & Tren","Kosakata wajib untuk IELTS Writing Task 1: naik, turun, stabil, fluktuasi, puncak.",
  sec("Daftar Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-trend").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))
  +sec("Pola Kalimat Tren","dua cara mengatakan hal yang sama",fx([["Verb + adverb","Sales <b>rose sharply</b> in 2020."],["Adjective + noun","There was <b>a sharp rise</b> in sales in 2020.","#0f9a63"],["by vs to","rose <b>by</b> 10% (selisih) · rose <b>to</b> 50% (posisi akhir)","#f2541f"]]))
  +sec("Derajat Perubahan","dari kecil ke besar",chips(["slightly / slight","gradually / gradual","steadily / steady","considerably / considerable","sharply / sharp","dramatically / dramatic"]))+L("v-trend")]);
 C.push(["07","Business & Office English","Kosakata dunia kerja yang paling sering muncul di TOEIC.",
  sec("Daftar Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-biz").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))
  +sec("Per Situasi","",tbl(["Situasi","Kata yang sering muncul"],[["Rapat","agenda · postpone · reschedule · minutes · attendee"],["Rekrutmen","applicant · résumé · qualified · position · interview"],["Keuangan","invoice · budget · expense · reimburse · quote"],["Pengiriman","shipment · delivery · warehouse · in stock · back order"]]))
  +sec("Ungkapan Umum","",chips(["I'll look into it.","It's been moved to Thursday.","Why don't we…? (= saran)","Would you mind…? → Not at all (= boleh)"]))+L("v-biz")]);
 C.push(["08","Campus Life","Kosakata kehidupan kampus yang sering muncul di TOEFL Listening dan Reading.",
  sec("Daftar Kata","kata · arti · contoh",tbl(["Kata / frasa","Arti","Contoh"],topic("v-campus").words.map(w=>[esc(w[0]),esc(w[1]),"<i>"+esc(w[2]||"")+"</i>"])))
  +sec("Situasi Kampus yang Sering Muncul","",cards([{big:"🗓",c:"#3d4bf2",t:"Akademik",d:"enrol · syllabus · prerequisite · credit · deadline"},{big:"🧑‍🏫",c:"#0f9a63",t:"Dosen",d:"office hours · advisor · extension · feedback"},{big:"🏠",c:"#f2541f",t:"Fasilitas",d:"dormitory · library · lab · cafeteria"}]))+L("v-campus")]);
 C.push(["09","Pelafalan","Akhiran -ed dan -s, tekanan kata, intonasi, dan bunyi sambung.",
  sec("Akhiran -ed","3 bunyi",cards([{big:"/t/",c:"#3d4bf2",t:"setelah bunyi tak bersuara",d:"p, k, f, s, sh, ch: helped, worked, laughed, missed, watched"},{big:"/d/",c:"#0f9a63",t:"setelah bunyi bersuara",d:"vokal, b, g, v, z, l, m, n, r: played, called, lived, planned"},{big:"/ɪd/",c:"#f2541f",t:"setelah t atau d",d:"wanted, needed, decided, started — tambah satu suku kata"}]))
  +sec("Akhiran -s / -es","3 bunyi",cards([{big:"/s/",c:"#3d4bf2",t:"setelah p, t, k, f",d:"books, cats, stops"},{big:"/z/",c:"#0f9a63",t:"setelah bunyi bersuara",d:"dogs, plays, students"},{big:"/ɪz/",c:"#f2541f",t:"setelah s, z, sh, ch, ge",d:"buses, changes, watches — tambah suku kata"}]))
  +sec("Tekanan Kata","word stress",tbl(["Pola","Contoh"],[["Noun/adj 2 suku kata → tekanan depan","REcord, PREsent, OBject, INcrease (n)"],["Verb 2 suku kata → tekanan belakang","reCORD, preSENT, obJECT, inCREASE (v)"],["-tion, -sion, -ic, -ical → tekanan tepat sebelumnya","inforMAtion, deCIsion, ecoNOmic, poLItical"],["-ity, -ogy, -graphy → 3 dari belakang","uniVERsity, techNOlogy, phoTOgraphy"]]))
  +sec("Kata yang Sering Salah Ucap","",tbl(["Kata","Ucapan","Catatan"],[["comfortable","KUMF-tuh-bul","3 suku kata"],["vegetable","VEJ-tuh-bul","3 suku kata"],["Wednesday","WENZ-day","d tidak dibaca"],["island","AI-lund","s tidak dibaca"],["determine","di-TER-min","bukan ‘determain’"],["focus","FOH-kus",""],["develop","di-VEL-up","tekanan suku kedua"],["receipt","ri-SEET","p tidak dibaca"]]))
  +sec("Intonasi","",vs({t:"Turun ↘",c:"#3d4bf2",h:ul(["Pernyataan: I live in Solo. ↘","Pertanyaan WH: Where do you live? ↘","Perintah"])},{t:"Naik ↗",c:"#f2541f",h:ul(["Pertanyaan yes/no: Are you ready? ↗","Daftar (kecuali yang terakhir): red ↗, green ↗, and blue ↘","Ragu / belum selesai bicara"])}))
  +sec("Bunyi Sambung","membantu Listening",chips(["want to → wanna","going to → gonna","did you → didja","an apple → a-napple","next day → nex-day","what do you → whaddaya"]))
  +tip("Cara berlatih mandiri: rekam suaramu membaca satu paragraf, dengarkan ulang, lalu tandai kata yang tekanannya salah.")+L("v-pron")]);
return C}

/* =========================================================
   TEMPLATE & PERBANDINGAN
   ========================================================= */
function tpl(){const ex="tpl";const C=[];
C.push(["01","Template Writing & Speaking","Kerangka siap pakai untuk ketiga ujian.",
 `<div class="mxtpl">${CO.toolkit.map(t=>`<div class="mxk"><b>${esc(t.name)}</b><ol>${t.lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ol></div>`).join("")}</div>`
 +sec("Pola Speaking Universal (PREP)","",flow([["Point","Jawab langsung","P"],["Reason","Karena…","R"],["Example","Misalnya…","E"],["Point","Jadi, singkatnya…","P"]]))
 +tip("Contoh: “I prefer studying in the morning (P) because my mind is fresher (R). For example, I memorise vocabulary twice as fast before 9 a.m. (E). So mornings work best for me (P).”")]);
C.push(["02","Bandingkan 3 Ujian","Pilih ujian yang sesuai tujuanmu.",
 tbl(["Aspek","IELTS Academic","TOEFL iBT (2026)","TOEIC L&R"],CO.compare.map(r=>r.map(esc)))
 +sec("Setara Level","perkiraan",tbl(["CEFR","IELTS","TOEFL iBT","TOEIC L&R"],CO.cefr.map(r=>r.map(esc)),"hl"))
 +prio(["Kuliah UK/Australia/beasiswa → IELTS","Kuliah AS/Kanada → TOEFL (IELTS juga sering diterima)","Kerja / BUMN / perusahaan → TOEIC","Cek syarat resmi kampus atau instansi tujuanmu","Skor umumnya berlaku 2 tahun"],"memilih ujian")]);
return C}

const BUILD={ielts,toefl,toeic,gram,voc,tpl};
const MODS=[
 {k:"gram",ic:"📘",t:"Grammar lengkap",d:"25 bab: dari struktur kalimat, 16 tenses, sampai tanda baca. Dasar untuk semua skill dan semua ujian."},
 {k:"voc",ic:"🔤",t:"Kosakata & pelafalan",d:"9 bab: keluarga kata, kata tertukar, kolokasi, kata akademik, penghubung, grafik, bisnis, kampus, dan pelafalan."},
 {k:"exam",ic:"🎯",t:"Skill per ujian",d:"Format, cara skor dihitung, dan strategi setiap tipe soal. Pilih ujian yang akan kamu ambil.",ex:true},
 {k:"tpl",ic:"🧩",t:"Template & strategi akhir",d:"Kerangka Writing & Speaking siap pakai, plus perbandingan IELTS, TOEFL, dan TOEIC."}];
const EXN=[["ielts","IELTS"],["toefl","TOEFL"],["toeic","TOEIC"]];
const keyOf=m=>m.ex?(S().mat&&S().mat.ex)||(["ielts","toefl","toeic"].includes(S().ex)?S().ex:"ielts"):m.k;
const cache={};const chaps=k=>cache[k]||(cache[k]=BUILD[k]());
const done=(k,n)=>!!((S().matRead||{})[k+"-"+n]);
const cnt=k=>chaps(k).filter(c=>done(k,c[0])).length;
function M(){const st=S();if(!st.mat||typeof st.mat!=="object")st.mat={m:null,c:0,ex:"ielts"};if(st.vtab&&!st.mat.migr){st.mat.migr=1}return st.mat}
function top(){const el=document.getElementById("visual");if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-(innerWidth<=980?72:10),behavior:"auto"})}

function mapView(){const m=M();
 const nextMod=MODS.find(x=>cnt(keyOf(x))<chaps(keyOf(x)).length);
 $("#visBox").innerHTML=`<div class="mrd-intro"><b>Cara memakai:</b> baca berurutan dari Modul 1. Buka satu bab, pahami, lalu tekan <i>Selesai &amp; lanjut</i>. Semua soal latihan terpisah di menu Latihan, jadi di sini fokus memahami teori.</div>
 <div class="mrd-map">${MODS.map((x,i)=>{const k=keyOf(x),ch=chaps(k),n=cnt(k),pct=Math.round(n/ch.length*100),first=ch.findIndex(c=>!done(k,c[0]));const isNext=nextMod===x;
  return `<div class="mrd-mod ${isNext?"next":""} ${n===ch.length?"fin":""}"><div class="num">${i+1}</div><div class="mbd"><div class="hd"><span class="ic">${x.ic}</span><div><small>Modul ${i+1}${isNext?" · lanjutkan di sini":n===ch.length?" · selesai ✓":""}</small><h3>${x.t}</h3></div></div><p>${x.d}</p>
  ${x.ex?`<div class="mrd-ex">${EXN.map(([e,t])=>`<button class="${e===k?"on":""}" data-mex="${e}">${t}</button>`).join("")}</div>`:""}
  <div class="mrd-bar"><i style="width:${pct}%"></i></div><div class="ft"><span>${n}/${ch.length} bab dibaca · ${ch.length} bab</span><button class="btn ${isNext?"p":""}" data-mopen="${x.k}" data-mc="${first<0?0:first}">${n===0?"Mulai":n===ch.length?"Baca ulang":"Lanjut bab "+ch[first][0]} →</button></div>
  <details class="mrd-list"><summary>Lihat daftar bab</summary><ol>${ch.map((c,j)=>`<li><a href="#visual" data-mopen="${x.k}" data-mc="${j}">${done(k,c[0])?"✓ ":""}${c[1]}</a></li>`).join("")}</ol></details></div></div>`}).join('<div class="mrd-arrow">↓</div>')}</div>`}

function chapterView(){const m=M();const mod=MODS.find(x=>x.k===m.m);const k=keyOf(mod),ch=chaps(k);let c=Math.max(0,Math.min(m.c|0,ch.length-1));m.c=c;const cur=ch[c],mi=MODS.indexOf(mod)+1;
 const side=ch.map((x,j)=>`<a href="#visual" class="${j===c?"on":""} ${done(k,x[0])?"ok":""}" data-mc2="${j}"><b>${done(k,x[0])&&j!==c?"✓":x[0]}</b><span>${x[1]}</span></a>`).join("");
 const prev=c>0?`<button class="btn" data-mc2="${c-1}">← Bab ${ch[c-1][0]}</button>`:`<button class="btn" data-mback>← Peta kurikulum</button>`;
 const last=c===ch.length-1,nextMod=MODS[mi];
 const nxt=last?`<button class="btn p" data-mfin>${nextMod?"Selesai modul ✓ · lanjut Modul "+(mi+1):"Selesai semua modul 🎉"}</button>`:`<button class="btn p" data-mnext>Selesai &amp; lanjut → Bab ${ch[c+1][0]}</button>`;
 $("#visBox").innerHTML=`<div class="mrd-top"><button class="mrd-back" data-mback>← Peta kurikulum</button><div class="crumb">Modul ${mi} · <b>${mod.t}${mod.ex?" · "+NAME[k]:""}</b></div>${(window.LESSONS||[]).some(l=>l.id==="v-"+k+"-"+cur[0])?`<button class="btn vbtn" data-lesson="v-${k}-${cur[0]}">▶ Video bab ini</button>`:""}<div class="pg">Bab ${c+1} dari ${ch.length}</div></div>
 ${mod.ex?`<div class="mrd-ex in">${EXN.map(([e,t])=>`<button class="${e===k?"on":""}" data-mex2="${e}">${t}</button>`).join("")}</div>`:""}
 <div class="mrd-wrap"><aside class="mrd-side"><details ${innerWidth>980?"open":""}><summary>Daftar bab · ${cnt(k)}/${ch.length} dibaca</summary><nav>${side}</nav></details></aside>
 <div class="mrd-main">${chap(cur[0],cur[1],cur[2],cur[3],k)}<div class="mrd-nav">${prev}${nxt}</div></div></div>`}

function show(){const m=M();if(m.m&&!MODS.some(x=>x.k===m.m))m.m=null;if(m.m)chapterView();else mapView();const st=S();st.readMat=1;A.save()}
function go(fn){fn();A.save();show();top()}
function mark(){const m=M(),mod=MODS.find(x=>x.k===m.m),k=keyOf(mod),cur=chaps(k)[m.c];const st=S();st.matRead=st.matRead||{};st.matRead[k+"-"+cur[0]]=1}

document.addEventListener("click",e=>{if(!e.target.closest("#visual"))return;const m=M(),q=s=>e.target.closest(s);let b;
 if(b=q("[data-mopen]")){e.preventDefault();return go(()=>{m.m=b.dataset.mopen;m.c=+b.dataset.mc||0})}
 if(b=q("[data-mc2]")){e.preventDefault();return go(()=>{m.c=+b.dataset.mc2})}
 if(q("[data-mback]"))return go(()=>{m.m=null});
 if(q("[data-mnext]"))return go(()=>{mark();m.c++});
 if(q("[data-mfin]"))return go(()=>{mark();const i=MODS.findIndex(x=>x.k===m.m);const n=MODS[i+1];if(n){m.m=n.k;const k=keyOf(n);const f=chaps(k).findIndex(c=>!done(k,c[0]));m.c=f<0?0:f}else m.m=null});
 if(b=q("[data-mex]")){m.ex=b.dataset.mex;S().ex=m.ex;A.save();return show()}
 if(b=q("[data-mex2]")){return go(()=>{m.ex=b.dataset.mex2;S().ex=m.ex;m.c=0})}
 const j=q("[data-mjump]");if(j){e.preventDefault()}});

window.VISUAL={show};
if(location.hash==="#visual")show();
}
