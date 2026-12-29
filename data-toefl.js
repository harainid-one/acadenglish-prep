/* TOEFL iBT — format baru mulai 21 Januari 2026 (ETS). Soal orisinal untuk latihan. */
window.EXAMS = window.EXAMS || {};
const T_ACAD = "Coral reefs cover less than one per cent of the ocean floor, yet they support roughly a quarter of all marine species. This apparent paradox is explained by the close partnership between corals and microscopic algae living inside their tissues. The algae produce sugars through photosynthesis and share them with the coral, which in turn provides shelter and nutrients. When water temperatures rise even slightly above normal for several weeks, corals expel the algae, losing both their colour and their main food source — a process called bleaching. Bleached corals are not dead, but unless conditions improve they may starve. Some scientists are now breeding heat-tolerant corals in laboratories, hoping to replant damaged reefs, although critics argue that this treats the symptom rather than the cause.";
EXAMS.toefl = {
 id:"toefl", name:"TOEFL iBT (format 2026)", short:"TOEFL", org:"ETS (Educational Testing Service)",
 score:"Skala 1–6 per bagian & total (selaras CEFR, kelipatan 0,5). Selama transisi 2026–2028 juga dilaporkan skor setara 0–120.",
 time:"±1,5 jam (Reading ±30 · Listening ±29 · Writing ±23 · Speaking ±8 menit)",
 use:"Kampus di AS & Kanada, banyak kampus Eropa/Asia, beasiswa Fulbright, dll.",
 overview:["Sejak 21 Januari 2026 format berubah: lebih pendek, tugas baru, skala skor 1–6.","Reading & Listening multistage adaptive: tingkat kesulitan menyesuaikan performa di tengah bagian.","Seluruhnya di komputer (di test center atau Home Edition).","Materi persiapan sebelum 2026 (mis. integrated essay lama, 3–4 passage panjang) sudah tidak sesuai format."],
 sections:[
  {id:"R", skill:"reading", name:"Reading", time:"±30 menit", count:"±50 item · adaptif", desc:"Tiga jenis tugas: Complete the Words, Read in Daily Life, Read an Academic Passage.",
   types:[
    {id:"toefl-r-cw", name:"Complete the Words", desc:"Paragraf akademik pendek dengan beberapa kata yang separuh hurufnya hilang; lengkapi hurufnya. Menguji kosakata, ejaan dan pemahaman konteks.", tips:["Baca kalimat utuh dulu untuk menebak makna.","Perhatikan grammar: plural, tense, bentuk kata.","Ketik huruf yang hilang saja atau kata lengkapnya — aplikasi menerima keduanya."],
     items:[
      {q:"Plants use energy from sun___ to make their own food. (sunlight)",ans:["light","sunlight"],e:"sunlight."},
      {q:"The experiment was repea___ three times to confirm the results.",ans:["ted","repeated"],e:"was repeated (passive)."},
      {q:"Many anim___ migrate long distances each year.",ans:["als","animals"],e:"Many + plural → animals."},
      {q:"Economists study how societies distrib___ limited resources.",ans:["ute","distribute"],e:"how societies distribute."},
      {q:"The museum's collec___ includes over 10,000 objects.",ans:["tion","collection"],e:"noun setelah possessive → collection."}]},
    {id:"toefl-r-daily", name:"Read in Daily Life", desc:"Teks sehari-hari di kampus/kehidupan: pengumuman, email, menu, jadwal, pesan singkat, iklan.", tips:["Cari tujuan teks (purpose) dan detail praktis: waktu, tempat, syarat.","Pertanyaan inferensi: apa yang paling mungkin dilakukan pembaca?"],
     items:[
      {p:"NOTICE — Science Library. Due to flooring repairs, the second floor will be closed from 3 to 7 March. Study rooms on that floor can be booked in the Main Library during this period. Printers on the first floor remain available.",q:"What is the main purpose of the notice?",o:["To advertise new study rooms","To inform users of a temporary closure","To announce a new printing fee","To change library opening hours"],a:1,e:"Lantai 2 ditutup sementara."},
      {p:"NOTICE — Science Library. Due to flooring repairs, the second floor will be closed from 3 to 7 March. Study rooms on that floor can be booked in the Main Library during this period. Printers on the first floor remain available.",q:"A student who usually books a second-floor study room should…",o:["wait until April","book a room at the Main Library","use the first-floor printers","contact the flooring company"],a:1,e:"can be booked in the Main Library."},
      {p:"Hi Jordan — the study group is moving from Tuesday to Wednesday this week because Ana has a lab. Same time (6 p.m.), but we'll meet in the café instead of Room 12 since the room's taken. Bring your chapter 4 notes! — Mei",q:"What has NOT changed about the study group?",o:["The day","The location","The time","The materials"],a:2,e:"Same time (6 p.m.)."},
      {p:"Campus Bike Share — Students ride free for the first 30 minutes. After that, $1 per 15 minutes. Bikes must be returned to any official dock; bikes left elsewhere incur a $10 fee.",q:"How much does a 60-minute ride cost if returned to a dock?",o:["Free","$1","$2","$10"],a:2,e:"30 menit gratis + 30 menit = 2 × $1 = $2."}]},
    {id:"toefl-r-acad", name:"Read an Academic Passage", desc:"Teks akademik setingkat buku kuliah (±200–300 kata) dengan soal ide pokok, kosakata, detail, inferensi, dan tujuan retoris.", tips:["Skim satu kali untuk struktur, lalu cari jawaban per soal.","Soal kosakata: pilih makna sesuai konteks, bukan makna umum."],
     items:[
      {p:T_ACAD,q:"What is the passage mainly about?",o:["The history of reef tourism","How a partnership sustains reefs and how heat disrupts it","Why algae are harmful to corals","Methods of measuring ocean temperature"],a:1,e:"Inti: simbiosis koral-alga & bleaching."},
      {p:T_ACAD,q:"The word 'paradox' is closest in meaning to…",o:["a seeming contradiction","a scientific law","a serious danger","a long journey"],a:0,e:"Kecil tapi mendukung banyak spesies → tampak kontradiktif."},
      {p:T_ACAD,q:"According to the passage, what happens during bleaching?",o:["Corals die immediately","Corals expel the algae","Algae grow faster","Water becomes cooler"],a:1,e:"corals expel the algae."},
      {p:T_ACAD,q:"What can be inferred about the critics mentioned?",o:["They oppose all scientific research","They think rising temperatures must be addressed","They believe bleaching is harmless","They breed corals themselves"],a:1,e:"'treats the symptom rather than the cause' → penyebab (panas) harus diatasi."}]}
   ]},
  {id:"L", skill:"listening", name:"Listening", time:"±29 menit", count:"±47 item · adaptif", desc:"Empat jenis tugas: Listen and Choose a Response, Listen to a Conversation, Listen to an Announcement, Listen to an Academic Talk.",
   types:[
    {id:"toefl-l-resp", name:"Listen and Choose a Response", desc:"Dengar satu kalimat/pertanyaan singkat, pilih tanggapan paling tepat.", tips:["Fokus pada fungsi: meminta, menawarkan, mengeluh, menyarankan.","Jawaban benar sering tidak langsung (indirect)."],
     items:[
      {au:"W: Do you know if the bookstore is open on Sundays?",q:"Best response:",o:["I bought two books.","I think it closes at noon on weekends.","Yes, it's on the corner.","It's my favourite subject."],a:1,e:"Menjawab soal jam buka."},
      {au:"M: Would you mind if I borrowed your lecture notes?",q:"Best response:",o:["Not at all — here you go.","Yes, it was a great lecture.","I'm minding the notes.","The lecture is at nine."],a:0,e:"Would you mind…? → Not at all = boleh."},
      {au:"W: I can't believe the assignment is due tomorrow!",q:"Best response:",o:["Me neither — I thought it was next week.","Tomorrow is Thursday.","I'll believe it later.","The assignment was easy last year."],a:0,e:"Menanggapi rasa terkejut."},
      {au:"M: Why don't we meet at the library instead of the café?",q:"Best response:",o:["Because I'm hungry.","Good idea — it'll be quieter.","The café is open.","I don't meet people."],a:1,e:"Why don't we…? = saran."}]},
    {id:"toefl-l-conv", name:"Listen to a Conversation", desc:"Percakapan di kampus atau kehidupan sehari-hari (mahasiswa–staf, sesama teman).", tips:["Tangkap masalah utama & solusi yang disepakati.","Perhatikan nada (setuju, ragu, terkejut)."],
     items:[
      {au:"M: Hi, I'd like to drop my statistics course.|W: The deadline to drop without a grade was last Friday, but you can still withdraw. You'll get a W on your transcript.|M: Will that affect my GPA?|W: No, a W doesn't count toward your GPA.",q:"Why does the student talk to the woman?",o:["To register for statistics","To leave a course","To change his GPA","To request a transcript"],a:1,e:"drop my statistics course."},
      {au:"M: Hi, I'd like to drop my statistics course.|W: The deadline to drop without a grade was last Friday, but you can still withdraw. You'll get a W on your transcript.|M: Will that affect my GPA?|W: No, a W doesn't count toward your GPA.",q:"What does the woman say about a W?",o:["It lowers the GPA","It is not included in the GPA","It cannot appear on a transcript","It requires a fee"],a:1,e:"doesn't count toward your GPA."},
      {au:"W: Are you going to the career fair?|M: I wasn't planning to — I'm only a sophomore.|W: Actually, lots of companies offer summer internships for second-year students.|M: Really? Then maybe I'll update my résumé tonight.",q:"What will the man probably do?",o:["Skip the fair","Prepare his résumé","Apply to graduate school","Call a company"],a:1,e:"update my résumé tonight."}]},
    {id:"toefl-l-ann", name:"Listen to an Announcement", desc:"Pengumuman gaya kampus (perubahan jadwal, acara, aturan).", tips:["Catat apa yang berubah, kapan, dan apa yang harus dilakukan pendengar."],
     items:[
      {au:"W: Attention students: because of the storm warning, all classes after 3 p.m. today are cancelled. The library will stay open until 6, and shuttle buses will run every ten minutes until 5.",q:"What is cancelled?",o:["All classes today","Classes after 3 p.m.","The shuttle service","Library hours"],a:1,e:"classes after 3 p.m."},
      {au:"W: Attention students: because of the storm warning, all classes after 3 p.m. today are cancelled. The library will stay open until 6, and shuttle buses will run every ten minutes until 5.",q:"Until when do shuttle buses run?",o:["3 p.m.","5 p.m.","6 p.m.","All night"],a:1,e:"until 5."}]},
    {id:"toefl-l-talk", name:"Listen to an Academic Talk", desc:"Potongan kuliah (biologi, sejarah, psikologi, bisnis, dll.).", tips:["Catat topik, contoh, dan hubungan sebab–akibat.","Pertanyaan 'Why does the professor mention X?' → fungsi contoh."],
     items:[
      {au:"M: Today let's look at the anchoring effect. When people estimate a value, they're heavily influenced by the first number they see. For example, in one study, shoppers who saw a sign saying 'limit twelve per customer' bought about twice as many cans of soup as those who saw no limit.",q:"What is the talk mainly about?",o:["Soup marketing laws","A bias in how people estimate","How shops set prices","Customer loyalty"],a:1,e:"anchoring effect = bias estimasi."},
      {au:"M: Today let's look at the anchoring effect. When people estimate a value, they're heavily influenced by the first number they see. For example, in one study, shoppers who saw a sign saying 'limit twelve per customer' bought about twice as many cans of soup as those who saw no limit.",q:"Why does the professor mention the soup study?",o:["To illustrate the anchoring effect","To criticise supermarkets","To compare two brands","To explain inflation"],a:0,e:"For example → ilustrasi konsep."},
      {au:"W: Many people assume deserts are always hot, but the defining feature of a desert is low precipitation — less than 250 millimetres a year. By that definition, Antarctica is actually the largest desert on Earth.",q:"According to the speaker, what defines a desert?",o:["High temperature","Sand dunes","Low rainfall","Lack of animals"],a:2,e:"low precipitation."}]}
   ]},
  {id:"W", skill:"writing", name:"Writing", time:"±23 menit", count:"12 item", desc:"Tiga jenis tugas: Build a Sentence, Write an Email, Write for an Academic Discussion.",
   types:[
    {id:"toefl-w-build", name:"Build a Sentence", desc:"Susun kata/frasa acak menjadi kalimat yang benar secara grammar dan logis (konteks percakapan kampus).", tips:["Cari subjek dan kata kerja utama dulu.","Pertanyaan: auxiliary sebelum subjek.","Ketuk kata sesuai urutan; ketuk lagi untuk membatalkan."],
     items:[
      {kind:"order",ctx:"Friend: Are you coming to the review session?",words:["I","have","to","finish","my","lab","report","first"],ans:"I have to finish my lab report first",e:"S + have to + V1 + object + adverb."},
      {kind:"order",ctx:"Professor: Any questions about the essay?",words:["could","you","explain","the","grading","criteria","again"],ans:"could you explain the grading criteria again",e:"Pertanyaan sopan: could + you + V1."},
      {kind:"order",ctx:"Classmate: Where did you find that article?",words:["it","was","recommended","by","our","teaching","assistant"],ans:"it was recommended by our teaching assistant",e:"Passive: was + V3 + by."},
      {kind:"order",ctx:"Roommate: Why are you up so early?",words:["the","bus","to","campus","leaves","at","seven"],ans:"the bus to campus leaves at seven",e:"Subjek frasa 'the bus to campus' + leaves."}]},
    {id:"toefl-w-email", name:"Write an Email", desc:"Tulis email sesuai situasi (±7 menit), menanggapi semua poin yang diminta, dengan nada yang tepat.", tips:["Tanggapi ketiga poin yang diminta.","Sesuaikan formalitas dengan penerima."],
     items:[
      {kind:"write",w:"You missed an important class because you were sick. Write an email to your professor. In your email: explain why you missed the class · ask what you need to do to catch up · request a short meeting during office hours.",min:100,time:7},
      {kind:"write",w:"Your friend is visiting your city next month and asked for advice. Write an email to your friend. In your email: suggest a place to stay · recommend two things to do · explain how to get around the city.",min:100,time:7}]},
    {id:"toefl-w-disc", name:"Write for an Academic Discussion", desc:"Dosen memberi pertanyaan di forum online kelas; dua mahasiswa sudah menjawab. Tulis kontribusimu (±10 menit).", tips:["Nyatakan posisi di kalimat pertama.","Tambahkan ide baru + contoh, bukan sekadar mengulang."],
     items:[
      {kind:"write",w:"Professor Rivera (Urban Studies): Cities are deciding how to spend limited budgets. Should they invest more in public transport or in building wider roads? — Kenji: Public transport, because it reduces pollution and traffic. — Laura: Roads, because most people still prefer driving and buses are often slow. Write a response that contributes to the discussion.",min:100,time:10},
      {kind:"write",w:"Professor Osei (Education): Some universities now allow students to replace final exams with long-term projects. Is this a good idea? — Amira: Yes, projects show real understanding. — Tom: No, exams are fairer because everyone does the same task. Write a response that contributes to the discussion.",min:100,time:10}]}
   ]},
  {id:"S", skill:"speaking", name:"Speaking", time:"±8 menit", count:"11 item", desc:"Dua jenis tugas: Listen and Repeat (ulangi kalimat yang didengar) dan Take an Interview (jawab pertanyaan seperti wawancara). Direkam dan dinilai.",
   types:[
    {id:"toefl-s-repeat", name:"Listen and Repeat", desc:"Dengar kalimat, lalu ulangi persis sama. Kalimat makin panjang dan kompleks.", tips:["Dengarkan kelompok kata (chunks), bukan kata per kata.","Tiru tekanan & intonasi.","Putar, ulangi keras-keras, lalu cek teksnya."],
     items:[
      {kind:"repeat",au:"The library opens at eight on weekdays."},
      {kind:"repeat",au:"Please remember to bring your student ID to the exam."},
      {kind:"repeat",au:"If you have questions about the assignment, visit me during office hours."},
      {kind:"repeat",au:"The orientation session for new students will be held in the main auditorium on Friday morning."},
      {kind:"repeat",au:"Researchers found that students who studied in short sessions remembered more than those who studied for hours at a time."}]},
    {id:"toefl-s-int", name:"Take an Interview", desc:"Jawab beberapa pertanyaan lisan seperti wawancara (mis. survei kampus). Waktu jawab singkat per pertanyaan.", tips:["Jawab langsung + satu alasan + satu contoh.","Bicara natural, tidak perlu terlalu formal."],
     items:[
      {kind:"speak",s:"Campus survey interview: (1) How do you usually get to campus, and why? (2) What could the university do to make commuting easier? (3) Would you support a fee to fund more shuttle buses? Explain.",prep:0,talk:45},
      {kind:"speak",s:"Study habits interview: (1) Where do you prefer to study? (2) Do you study better alone or in groups? Why? (3) What advice would you give a new student about managing time?",prep:0,talk:45}]}
   ]}
 ],
 sim:{recTime:18, write:"toefl-w-disc", speak:"toefl-s-int"}
};
