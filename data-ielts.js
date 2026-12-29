/* IELTS ACADEMIC — semua soal ditulis orisinal untuk latihan.
   Jenis item: pilihan ganda {q,o,a,e} · isian {q,ans,e} · audio pakai au:"M: ...|W: ..."
   tulisan {kind:"write",w,min,time} · bicara {kind:"speak",s,prep,talk} */
window.EXAMS = window.EXAMS || {};
const P_HEAT = "A. Cities are often several degrees warmer than the surrounding countryside, a phenomenon known as the urban heat island effect. Dark surfaces such as asphalt absorb sunlight during the day and release heat slowly at night.\nB. The consequences go beyond discomfort. Higher night-time temperatures increase energy use for air conditioning and have been linked to a rise in heat-related hospital admissions among elderly residents.\nC. Several cities have experimented with solutions. Painting roofs white can reduce surface temperatures by up to 30°C, while planting street trees provides shade and cools the air through evaporation. Critics, however, note that trees require years to mature and regular maintenance.";
const P_BEE = "Bees pollinate roughly a third of the crops humans eat, yet many wild bee populations are declining. Researchers point to several causes: the loss of flower-rich habitats, the use of certain pesticides, and diseases spread by parasites. In my view, the role of farming policy has been underestimated. Subsidies that reward planting a single crop over huge areas leave bees with food for only a few weeks each year. Some farmers now sow strips of wildflowers along field edges, and early results suggest these strips can double the number of bee species present. Such schemes are inexpensive, and governments should make them a condition of agricultural support.";
const P_SLEEP = "During sleep, the brain does not simply switch off. Studies using brain scans show that the hippocampus, a region involved in memory, replays patterns of activity from the day. This process appears to transfer information to the cortex for long-term storage. In one experiment, students who slept after learning a list of word pairs recalled 20 per cent more the next morning than students who stayed awake for the same period. Interestingly, a short nap of 60 to 90 minutes produced similar benefits, provided it included deep sleep. The findings have led some schools to reconsider early start times for teenagers, whose natural sleep cycle shifts later during adolescence.";
EXAMS.ielts = {
 id:"ielts", name:"IELTS Academic", short:"IELTS", org:"British Council · IDP · Cambridge English",
 score:"Band 0–9 per skill, overall = rata-rata dibulatkan ke 0,5 terdekat",
 time:"±2 jam 45 menit (L 30 · R 60 · W 60 · S 11–14 menit)",
 use:"Kuliah di UK, Australia, Kanada, Eropa; beasiswa (LPDP, Chevening, AAS); registrasi profesi.",
 overview:["Listening, Reading dan Writing dikerjakan berurutan di hari yang sama; Speaking bisa di hari yang sama atau berbeda (±7 hari).","Tersedia versi kertas dan komputer; isi dan tingkat kesulitan sama.","Tidak ada pengurangan nilai untuk jawaban salah — jangan biarkan kosong.","Kampus top & beasiswa umumnya meminta overall 6.5–7.0 dengan minimal 6.0 per skill."],
 sections:[
  {id:"L", skill:"listening", name:"Listening", time:"±30 menit", count:"40 soal · 4 part", desc:"Audio diputar sekali. Part 1: percakapan sehari-hari (mis. pendaftaran). Part 2: monolog sehari-hari (mis. info fasilitas). Part 3: diskusi akademik 2–4 orang. Part 4: kuliah/monolog akademik.",
   types:[
    {id:"ielts-l-form", name:"Form & note completion", desc:"Melengkapi formulir/catatan dengan kata atau angka dari audio (umumnya Part 1). Ejaan harus benar.", tips:["Perhatikan batas kata: ONE WORD AND/OR A NUMBER.","Nama sering dieja huruf per huruf — tulis sambil mendengar.","Angka telepon: 'double five' = 55, 'oh' = 0."],
     items:[
      {au:"W: Good morning, Riverside Sports Centre.|M: Hi, I'd like to join the swimming club.|W: Of course. Can I take your surname?|M: It's Hartley. H, A, R, T, L, E, Y.",q:"Surname: ______",ans:["hartley"],e:"Dieja: H-A-R-T-L-E-Y."},
      {au:"W: And what's the best number to contact you on?|M: It's oh seven seven one four, double five three, two nine oh.",q:"Phone number: ______",ans:["07714553290","07714 553 290","0771 4553 290"],e:"oh = 0, double five = 55 → 07714 553 290."},
      {au:"W: Membership is forty-two pounds a month, but students pay twenty-eight.|M: I'm a student, so that's great.",q:"Monthly fee for this caller: £______",ans:["28","twenty-eight","twenty eight"],e:"Penelepon mahasiswa → £28 (bukan £42)."},
      {au:"W: Classes start on the fourteenth of September, not the first as it says on the website.|M: OK, the fourteenth.",q:"First class: ______ September",ans:["14","14th","fourteenth"],e:"Info dikoreksi: 14th, bukan 1st — jebakan klasik."}]},
    {id:"ielts-l-mc", name:"Multiple choice", desc:"Pilih satu (atau dua) jawaban dari A–C/A–E. Opsi sering memuat kata yang disebut di audio tetapi bukan jawaban.", tips:["Garis bawahi kata kunci di soal sebelum audio mulai.","Semua opsi mungkin disebut — dengarkan mana yang dikonfirmasi.","Waspadai 'but', 'actually', 'in fact'."],
     items:[
      {au:"M: The museum café used to be on the ground floor, but it has now moved to the top floor, next to the roof garden. The ground floor space is now the gift shop.",q:"Where is the café now?",o:["Ground floor","Top floor","Next to the gift shop"],a:1,e:"'has now moved to the top floor'."},
      {au:"W: Most students in our survey said cost was a concern, but the main reason they gave for not using the gym was a lack of time.",q:"What was the main reason students did not use the gym?",o:["Cost","Lack of time","Distance"],a:1,e:"Cost hanya 'a concern'; main reason = lack of time."},
      {au:"M: For this assignment, you won't need to do a presentation. Instead, you'll submit a written report and keep a reflective diary.",q:"What must students submit?",o:["A presentation and a report","A report and a diary","Only a diary"],a:1,e:"Presentasi tidak perlu; report + reflective diary."}]},
    {id:"ielts-l-map", name:"Map / plan labelling", desc:"Mencocokkan lokasi di denah dengan huruf. Di aplikasi ini denah digambarkan dalam teks.", tips:["Orientasikan diri: pintu masuk, utara/selatan, kiri/kanan.","Kenali frasa arah: opposite, next to, at the far end, just past, on the corner."],
     items:[
      {p:"Denah: Pintu masuk di sisi selatan. A = langsung di kiri pintu masuk. B = di ujung lorong utama (utara). C = seberang (opposite) A. D = di sebelah kanan B.",au:"M: As you come in through the main entrance, the reception is immediately on your left, and the library is directly opposite reception.",q:"Library = ?",o:["A","B","C","D"],a:2,e:"Reception = A (kiri pintu), library opposite reception = C."},
      {p:"Denah sama: A kiri pintu, B ujung utara lorong, C seberang A, D kanan B.",au:"M: Walk straight down the main corridor to the far end. The lecture theatre is there, and the computer lab is just to the right of it.",q:"Computer lab = ?",o:["A","B","C","D"],a:3,e:"Ujung lorong = B (lecture theatre), kanannya = D."}]},
    {id:"ielts-l-match", name:"Matching", desc:"Mencocokkan daftar (orang, tempat, pendapat) dengan pilihan A–G.", tips:["Pilihan biasanya diparafrasekan, bukan diucapkan sama persis.","Satu pilihan bisa tidak terpakai."],
     items:[
      {au:"W: For the field trip, Sam will organise transport, and Priya, who's good with numbers, will look after the budget.",q:"Priya's responsibility:",o:["Transport","Budget","Accommodation","Food"],a:1,e:"'look after the budget'."},
      {au:"M: Of the three sites we visited, the coastal one impressed me most because of the variety of birds, although the forest site was easier to reach.",q:"What did the speaker like about the coastal site?",o:["Easy access","Variety of wildlife","Low cost","Quiet atmosphere"],a:1,e:"variety of birds = variety of wildlife (parafrase)."}]},
    {id:"ielts-l-sent", name:"Sentence & summary completion (lecture)", desc:"Melengkapi kalimat/ringkasan dari kuliah (Part 4). Kalimat soal adalah parafrase; kata jawaban diucapkan apa adanya.", tips:["Prediksi jenis kata (noun? adjective?) sebelum audio.","Part 4 tanpa jeda — ikuti urutan soal."],
     items:[
      {au:"M: Early settlers in the region built their homes from mud bricks, because timber was extremely scarce.",q:"Homes were made of mud bricks because ______ was hard to find.",ans:["timber","wood"],e:"timber was extremely scarce."},
      {au:"M: The invention of refrigeration changed diets dramatically, as people could store meat and dairy for weeks rather than days.",q:"Refrigeration allowed people to store meat and ______ for longer.",ans:["dairy","dairy products"],e:"meat and dairy."},
      {au:"M: The researchers concluded that the most important factor in language learning was not age, but motivation.",q:"The key factor in language learning was found to be ______.",ans:["motivation"],e:"not age, but motivation."}]}
   ]},
  {id:"R", skill:"reading", name:"Reading", time:"60 menit", count:"40 soal · 3 teks panjang (total ±2.150–2.750 kata)", desc:"Teks dari buku, jurnal, koran, untuk audiens umum. Tingkat kesulitan naik dari teks 1 ke 3. Tidak ada waktu tambahan untuk memindahkan jawaban (versi kertas).",
   types:[
    {id:"ielts-r-tfng", name:"True / False / Not Given", desc:"Apakah pernyataan sesuai FAKTA dalam teks.", tips:["False = teks mengatakan kebalikannya.","Not Given = teks tidak membahas sama sekali.","Hati-hati kata mutlak: all, always, only."],
     items:[
      {p:P_HEAT,q:"Dark surfaces release heat quickly after sunset.",o:["True","False","Not Given"],a:1,e:"Teks: release heat slowly."},
      {p:P_HEAT,q:"Heat islands have been associated with more hospital visits by older people.",o:["True","False","Not Given"],a:0,e:"Paragraf B: linked to heat-related hospital admissions among elderly."},
      {p:P_HEAT,q:"White roofs are more expensive than street trees.",o:["True","False","Not Given"],a:2,e:"Biaya tidak dibandingkan."},
      {p:P_SLEEP,q:"Teenagers naturally tend to fall asleep later.",o:["True","False","Not Given"],a:0,e:"sleep cycle shifts later during adolescence."}]},
    {id:"ielts-r-ynng", name:"Yes / No / Not Given", desc:"Apakah pernyataan sesuai PENDAPAT/klaim penulis.", tips:["Cari penanda opini: In my view, should, it seems, arguably.","Not Given = penulis tidak menyatakan pendapat tentang itu."],
     items:[
      {p:P_BEE,q:"The writer believes farming policy has received too little attention.",o:["Yes","No","Not Given"],a:0,e:"'the role of farming policy has been underestimated'."},
      {p:P_BEE,q:"The writer thinks wildflower strips are too costly to be practical.",o:["Yes","No","Not Given"],a:1,e:"'Such schemes are inexpensive'."},
      {p:P_BEE,q:"The writer considers pesticides the most serious cause of bee decline.",o:["Yes","No","Not Given"],a:2,e:"Pesticide disebut, tapi tidak dinyatakan paling serius."}]},
    {id:"ielts-r-head", name:"Matching headings", desc:"Memilih judul yang paling tepat untuk tiap paragraf.", tips:["Baca kalimat pertama & terakhir paragraf.","Judul = ide utama, bukan detail kecil.","Kerjakan dulu paragraf yang paling mudah."],
     items:[
      {p:P_HEAT,q:"Best heading for paragraph B:",o:["Why cities are warmer","Effects on health and energy","Proposed remedies","Opposition to tree planting"],a:1,e:"B membahas konsekuensi: energi & kesehatan."},
      {p:P_HEAT,q:"Best heading for paragraph C:",o:["Attempts to cool cities and their limits","A history of urban design","The science of evaporation","Rising energy prices"],a:0,e:"C: solusi + kritik."},
      {p:P_HEAT,q:"Best heading for paragraph A:",o:["Defining the phenomenon","Costs to hospitals","White roofs","Rural lifestyles"],a:0,e:"A memperkenalkan & menjelaskan efek heat island."}]},
    {id:"ielts-r-info", name:"Matching information", desc:"Menemukan paragraf mana yang memuat informasi tertentu (bukan ide utama).", tips:["Satu paragraf bisa dipakai lebih dari sekali (jika diizinkan soal).","Scan sinonim, bukan kata yang sama."],
     items:[
      {p:P_HEAT,q:"Which paragraph mentions a specific temperature reduction?",o:["A","B","C"],a:2,e:"C: up to 30°C."},
      {p:P_HEAT,q:"Which paragraph explains how heat is stored?",o:["A","B","C"],a:0,e:"A: absorb sunlight… release heat slowly."}]},
    {id:"ielts-r-mc", name:"Multiple choice", desc:"Memilih jawaban A–D tentang detail, tujuan, atau sikap penulis.", tips:["Temukan lokasi jawaban dulu, lalu bandingkan setiap opsi.","Opsi yang benar biasanya parafrase."],
     items:[
      {p:P_SLEEP,q:"What does the hippocampus do during sleep?",o:["It shuts down completely","It replays the day's activity","It creates new brain cells","It controls dreaming only"],a:1,e:"replays patterns of activity from the day."},
      {p:P_SLEEP,q:"The nap study suggests that naps are useful if they…",o:["last under 30 minutes","include deep sleep","happen in the morning","follow exercise"],a:1,e:"provided it included deep sleep."},
      {p:P_BEE,q:"According to the passage, single-crop farming harms bees because…",o:["it uses more pesticide","food is available only briefly","it spreads parasites","fields are too small"],a:1,e:"food for only a few weeks each year."}]},
    {id:"ielts-r-sent", name:"Sentence completion", desc:"Melengkapi kalimat dengan kata dari teks (NO MORE THAN TWO WORDS).", tips:["Kata harus diambil persis dari teks.","Periksa grammar kalimat setelah diisi."],
     items:[
      {p:P_SLEEP,q:"Information is moved to the ______ for long-term storage. (ONE WORD)",ans:["cortex"],e:"transfer information to the cortex."},
      {p:P_BEE,q:"Some farmers plant strips of ______ along the edges of fields. (ONE WORD)",ans:["wildflowers"],e:"strips of wildflowers."},
      {p:P_HEAT,q:"Trees cool the air through ______. (ONE WORD)",ans:["evaporation"],e:"cools the air through evaporation."}]},
    {id:"ielts-r-sum", name:"Summary completion", desc:"Melengkapi ringkasan, dari teks atau dari daftar kata.", tips:["Ringkasan biasanya mencakup satu bagian teks saja — temukan bagiannya.","Tentukan jenis kata yang dibutuhkan."],
     items:[
      {p:P_SLEEP,q:"Students who slept after learning remembered ______ per cent more word pairs. (NUMBER)",ans:["20","twenty"],e:"recalled 20 per cent more."},
      {p:P_BEE,q:"Bees pollinate about a ______ of the crops people eat. (ONE WORD)",ans:["third"],e:"roughly a third."}]},
    {id:"ielts-r-short", name:"Short-answer questions", desc:"Menjawab pertanyaan singkat dengan kata dari teks.", tips:["Jawaban biasanya noun/frasa noun.","Patuhi batas kata."],
     items:[
      {p:P_HEAT,q:"What material is given as an example of a dark surface? (ONE WORD)",ans:["asphalt"],e:"Dark surfaces such as asphalt."},
      {p:P_SLEEP,q:"How long was the nap that produced similar benefits? (e.g. 60 to 90 minutes)",ans:["60 to 90 minutes","60-90 minutes","60 to 90"],e:"a short nap of 60 to 90 minutes."}]}
   ]},
  {id:"W", skill:"writing", name:"Writing", time:"60 menit", count:"2 tugas", desc:"Task 1 (≥150 kata, ±20 menit): mendeskripsikan grafik, tabel, diagram proses atau peta. Task 2 (≥250 kata, ±40 menit): esai argumentatif. Kriteria: Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.",
   types:[
    {id:"ielts-w-t1", name:"Task 1 — grafik, tabel, proses, peta", desc:"Laporkan fitur utama dan perbandingan secara objektif. Overview wajib ada.", tips:["Jangan menjelaskan alasan atau opini.","Kelompokkan data, jangan sebut semua angka.","Pakai bahasa tren (lihat Materi Inti)."],
     items:[
      {kind:"write",w:"LINE GRAPH — Households with internet access (%), 2005–2020. Country A: 30 → 55 → 80 → 92. Country B: 55 → 75 → 90 → 97. Country C: 10 → 20 → 38 → 61 (tahun 2005, 2010, 2015, 2020). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",min:150,time:20},
      {kind:"write",w:"BAR CHART — Average weekly hours spent on study by university students, by faculty, 2010 vs 2020. Medicine: 32 → 35. Engineering: 28 → 26. Arts: 18 → 22. Business: 20 → 20. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",min:150,time:20},
      {kind:"write",w:"PROCESS — How recycled glass bottles are produced: 1) bottles collected from households; 2) transported to a sorting plant; 3) sorted by colour; 4) cleaned with water; 5) crushed into small pieces; 6) melted at 1,500°C; 7) moulded into new bottles; 8) delivered to shops. Summarise the information by selecting and reporting the main features.",min:150,time:20},
      {kind:"write",w:"MAPS — A village in 2000 and today. 2000: farmland in the north, a small school in the centre, a forest in the east, one main road. Today: farmland replaced by housing, school expanded with a sports field, half the forest cleared for a car park and supermarket, a second road built to the west. Summarise the main changes.",min:150,time:20}]},
    {id:"ielts-w-t2", name:"Task 2 — esai argumentatif", desc:"Jawab pertanyaan secara lengkap dengan posisi yang jelas, ide dikembangkan dengan contoh.", tips:["Identifikasi tipe soal: opinion, discussion, adv/disadv, problem–solution, two-part.","Rencanakan 5 menit sebelum menulis.","Satu ide utama per paragraf."],
     items:[
      {kind:"write",w:"OPINION — Some people think that universities should only accept students with the highest marks, while others believe they should accept people with low marks if they show potential. To what extent do you agree or disagree that only top students should be admitted?",min:250,time:40},
      {kind:"write",w:"DISCUSSION — Some people believe universities should focus on preparing students for employment, while others think their main role is to develop knowledge for its own sake. Discuss both views and give your own opinion.",min:250,time:40},
      {kind:"write",w:"ADVANTAGES/DISADVANTAGES — More and more students are choosing to study online rather than attend classes in person. Do the advantages of this trend outweigh the disadvantages?",min:250,time:40},
      {kind:"write",w:"PROBLEM–SOLUTION — In many cities, traffic congestion is becoming a serious problem. What are the main causes of this, and what measures could be taken to solve it?",min:250,time:40},
      {kind:"write",w:"TWO-PART — Many young people today spend a large amount of time on social media. Why is this the case? Is this a positive or negative development?",min:250,time:40}]}
   ]},
  {id:"S", skill:"speaking", name:"Speaking", time:"11–14 menit", count:"3 part · tatap muka dengan penguji", desc:"Part 1 (4–5 menit): pertanyaan tentang diri & topik sehari-hari. Part 2 (3–4 menit): cue card, 1 menit persiapan, bicara 1–2 menit. Part 3 (4–5 menit): diskusi abstrak terkait topik Part 2. Kriteria: Fluency & Coherence, Lexical Resource, Grammar, Pronunciation.",
   types:[
    {id:"ielts-s-p1", name:"Part 1 — Introduction & interview", desc:"Jawab natural 2–3 kalimat, beri alasan atau contoh.", tips:["Hindari jawaban satu kata.","Jangan menghafal jawaban — penguji bisa mengenalinya."],
     items:[
      {kind:"speak",s:"Topic: Studies/Work — Do you work or are you a student? What do you like most about it? Would you like to change anything about it? Why?",prep:0,talk:60},
      {kind:"speak",s:"Topic: Hometown — Where is your hometown? What is it famous for? Has it changed much in recent years?",prep:0,talk:60},
      {kind:"speak",s:"Topic: Reading — Do you enjoy reading? What kinds of books did you read as a child? Do you prefer printed books or e-books?",prep:0,talk:60}]},
    {id:"ielts-s-p2", name:"Part 2 — Long turn (cue card)", desc:"Bicara 1–2 menit tentang topik di kartu, mencakup semua poin.", tips:["Tulis kata kunci, bukan kalimat penuh, saat persiapan.","Ceritakan pengalaman nyata — lebih mudah lancar.","Terus bicara sampai penguji menghentikan."],
     items:[
      {kind:"speak",s:"Describe a skill you learned that has been useful in your studies or work. You should say: what it is · how you learned it · how long it took · and explain why it is useful.",prep:60,talk:120},
      {kind:"speak",s:"Describe a time when you had to make an important decision. You should say: what the decision was · when you made it · what you considered · and explain how you felt about the result.",prep:60,talk:120},
      {kind:"speak",s:"Describe a place in your city where people go to relax. You should say: where it is · what people do there · how often you go · and explain why it is popular.",prep:60,talk:120}]},
    {id:"ielts-s-p3", name:"Part 3 — Discussion", desc:"Pertanyaan abstrak; tunjukkan kemampuan berargumen, membandingkan, berspekulasi.", tips:["Pakai generalisasi + contoh: In general… For example…","Pertimbangkan dua sisi."],
     items:[
      {kind:"speak",s:"Skills & education — Which skills will be most important for young people in the future? Should schools teach practical skills such as cooking and managing money? Why?",prep:0,talk:90},
      {kind:"speak",s:"Decisions — Do young people today have more choices than their parents did? Is it better to make important decisions alone or with advice from others?",prep:0,talk:90}]}
   ]}
 ],
 sim:{recTime:20, write:"ielts-w-t2", speak:"ielts-s-p2"}
};
