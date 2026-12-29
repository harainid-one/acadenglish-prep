/* =========================================================
   MATERI INTI — dipakai bersama untuk IELTS, TOEFL, TOEIC
   Format soal pilihan ganda: {q:"...", o:["A","B","C","D"], a:indeksBenar, e:"penjelasan"}
   Format isian: {q:"... ___ ...", ans:["jawaban1","jawaban2"], e:"..."}
   ========================================================= */
window.CORE = {
grammar: [
 {id:"g-tense", name:"Tenses (12 bentuk waktu)",
  expl:["Present simple: fakta & kebiasaan — Water boils at 100°C.","Present continuous: sedang terjadi / tren sementara — Prices are rising this year.","Present perfect: dari masa lalu sampai sekarang, sering dengan since/for — Enrolment has doubled since 2010.","Past simple: selesai di waktu tertentu — In 2015, sales fell.","Past perfect: lebih dulu dari aksi lampau lain — By 2020, the figure had reached 50%.","Future: will (prediksi), be going to (rencana), future perfect (by 2030, it will have increased).","IELTS Task 1: pakai past simple untuk data lampau, future (is expected/predicted to) untuk proyeksi."],
  items:[
   {q:"By the time the results were published, the researchers ___ the project.",o:["completed","have completed","had completed","complete"],a:2,e:"Past perfect: aksi yang selesai sebelum aksi lampau lain."},
   {q:"The number of international students ___ steadily since 2018.",o:["grows","grew","has grown","is grow"],a:2,e:"Since + titik waktu → present perfect."},
   {q:"According to the forecast, the population ___ 10 million by 2040.",o:["will have reached","has reached","reached","reaches"],a:0,e:"By + waktu depan → future perfect."},
   {q:"In 1990, only 15% of households ___ a computer.",o:["own","owned","have owned","had been owning"],a:1,e:"Waktu lampau spesifik (In 1990) → past simple."}]},
 {id:"g-sva", name:"Subject–verb agreement",
  expl:["Subjek tunggal → verb + s/es; jamak → bentuk dasar.","The number of + plural noun → tunggal (has). A number of + plural noun → jamak (have).","Each / every / either / neither (sendiri) → tunggal.","Neither A nor B / either A or B → ikuti subjek terdekat.","Kata benda tak terhitung (information, research, equipment, advice) → tunggal.","Frasa sisipan tidak mengubah subjek: The quality of the products IS high."],
  items:[
   {q:"The number of students enrolling in online courses ___ risen sharply.",o:["have","has","are","were"],a:1,e:"'The number of' = tunggal."},
   {q:"Neither the manager nor the employees ___ aware of the policy.",o:["was","were","is","has been"],a:1,e:"Subjek terdekat 'employees' → were."},
   {q:"The research on these diseases ___ still in progress.",o:["are","were","is","have been"],a:2,e:"Research = uncountable → is."},
   {q:"Each of the applicants ___ required to submit two references.",o:["are","is","were","have"],a:1,e:"Each of + plural → tetap tunggal."}]},
 {id:"g-art", name:"Articles (a, an, the, Ø)",
  expl:["a/an: benda tunggal terhitung yang baru disebut / tidak spesifik.","an sebelum bunyi vokal: an hour, an MBA, a university.","the: spesifik, sudah disebut, satu-satunya (the sun), superlatif (the highest), the + nomor urut.","Tanpa artikel: benda jamak/umum (Students need sleep), uncountable umum (Education is important).","Grafik: the number of, the proportion of, the percentage of."],
  items:[
   {q:"___ proportion of graduates who found jobs increased slightly.",o:["A","An","The","—"],a:2,e:"Proporsi spesifik dari kelompok tertentu → the."},
   {q:"She is studying for ___ MBA in London.",o:["a","an","the","—"],a:1,e:"MBA dibaca /em-bi-ei/ → bunyi vokal → an."},
   {q:"___ education plays a key role in economic growth.",o:["The","An","A","—"],a:3,e:"Uncountable dalam makna umum → tanpa artikel."}]},
 {id:"g-prep", name:"Prepositions (waktu, tempat, angka, kolokasi)",
  expl:["Waktu: at 9 a.m., on Monday / on 5 May, in May / in 2020 / in the morning.","Angka & tren: rose BY 5% (selisih), rose TO 30% (posisi akhir), stood AT 20%, a rise OF 5%, from 10% to 15%.","Kolokasi umum: interested in, responsible for, depend on, result in (menyebabkan), result from (disebabkan), comply with, in charge of.","Bisnis (TOEIC): on behalf of, in accordance with, prior to, due to, ahead of schedule."],
  items:[
   {q:"Sales increased ___ 12%, from 40 to 52 million units.",o:["at","to","by","of"],a:2,e:"Besar perubahan → by."},
   {q:"Unemployment stood ___ 6% in 2019.",o:["on","at","by","in"],a:1,e:"stand at = berada di angka."},
   {q:"Please submit the forms ___ Friday's meeting.",o:["prior to","prior","before of","ahead"],a:0,e:"prior to = before (formal)."},
   {q:"Poor diet can result ___ serious health problems.",o:["from","of","in","at"],a:2,e:"result in = menyebabkan."}]},
 {id:"g-cond", name:"Conditionals (0, 1, 2, 3, mixed)",
  expl:["Zero: If + present, present — fakta umum.","First: If + present, will + V1 — mungkin terjadi.","Second: If + past, would + V1 — hipotesis sekarang/masa depan.","Third: If + past perfect, would have + V3 — masa lalu yang tidak terjadi.","Inversi formal: Should you need help… / Had the company invested… / Were the government to…"],
  items:[
   {q:"If the government ___ more in research, the economy would grow faster.",o:["invests","invested","will invest","has invested"],a:1,e:"Second conditional."},
   {q:"If the team had tested the software, the error ___ .",o:["would be avoided","would have been avoided","will be avoided","is avoided"],a:1,e:"Third conditional."},
   {q:"___ you have any questions, please contact our office.",o:["If","Should","Would","Had"],a:1,e:"Inversi 'Should you…' = If you… (umum di email TOEIC)."}]},
 {id:"g-pass", name:"Passive voice",
  expl:["be + V3. Fokus pada proses/hasil, bukan pelaku — sangat umum di tulisan akademik dan IELTS process diagram.","Present: is produced; past: was built; perfect: has been approved; modal: must be submitted; continuous: is being renovated.","Pelaku disebut dengan by hanya jika penting.","Impersonal passive: It is believed that… / Prices are expected to rise."],
  items:[
   {q:"First, the raw materials ___ to the factory by truck.",o:["transport","are transported","transporting","have transport"],a:1,e:"Process diagram → present passive."},
   {q:"The new library ___ next spring.",o:["will open by","will be opened","opens by","is open"],a:1,e:"Future passive."},
   {q:"The conference room ___ at the moment, so the meeting is in Room B.",o:["is renovated","is being renovated","renovates","has renovated"],a:1,e:"Sedang berlangsung → present continuous passive."}]},
 {id:"g-rel", name:"Relative clauses & reduced clauses",
  expl:["who (orang), which (benda), that (keduanya, defining), whose (kepemilikan), where (tempat), when (waktu).","Non-defining pakai koma dan tidak boleh 'that': My supervisor, who is Dutch, …","Preposisi + which/whom: the extent to which, the people with whom…","Reduced: The data (which were) collected… / Students (who are) living on campus…"],
  items:[
   {q:"This is the university ___ my supervisor graduated.",o:["which","that","where","whose"],a:2,e:"Tempat + klausa lengkap → where."},
   {q:"The data ___ in the table were collected over five years.",o:["shows","presented","presenting","is presented"],a:1,e:"Reduced passive: (which are) presented."},
   {q:"Researchers studied the extent ___ diet affects sleep.",o:["which","to which","that","in that"],a:1,e:"the extent to which = sejauh mana."}]},
 {id:"g-comp", name:"Comparatives & superlatives",
  expl:["-er/more untuk perbandingan, -est/most untuk superlatif.","Modifikasi: considerably/significantly/slightly higher; far more; twice as high as; three times as many as.","Struktur: the + comparative, the + comparative (The more you practise, the better you get).","Kesetaraan: as … as / not as … as / the same as."],
  items:[
   {q:"Car ownership in City A was ___ that in City B.",o:["twice as high as","twice higher","two times high as","as twice high"],a:0,e:"Pola: twice as + adj + as."},
   {q:"The more vocabulary you learn, ___ you understand.",o:["more","the more","most","the most"],a:1,e:"The + comparative, the + comparative."},
   {q:"Of the three countries, Japan had ___ rate.",o:["lower","the lowest","lowest","the lower"],a:1,e:"Lebih dari dua → superlatif."}]},
 {id:"g-modal", name:"Modals & hedging (bahasa akademik)",
  expl:["Kewajiban: must, have to, be required to. Saran: should, ought to.","Kemungkinan / hedging: may, might, could, is likely to, tends to, appears to — membuat klaim akademik lebih hati-hati.","Deduksi lampau: must have, might have, can't have + V3.","Contoh hedging: This may suggest that… / It could be argued that…"],
  items:[
   {q:"Which sentence is most appropriate (hedged) for an academic essay?",o:["This proves everyone is lazy.","This may indicate that some people are less active.","This is 100% true.","Everybody knows this."],a:1,e:"Hedging: may indicate, some people."},
   {q:"The lights are off; the staff ___ gone home already.",o:["must have","must","should","can"],a:0,e:"Deduksi kuat masa lampau → must have + V3."},
   {q:"All visitors ___ sign in at reception.",o:["are required to","requiring","require to","are require"],a:0,e:"be required to = wajib."}]},
 {id:"g-ger", name:"Gerund vs infinitive",
  expl:["+ gerund: avoid, consider, enjoy, finish, suggest, recommend, look forward to, be used to.","+ to-infinitive: aim, decide, plan, agree, refuse, expect, afford, hope.","Beda makna: stop to do (berhenti untuk) vs stop doing (berhenti melakukan); remember to do vs remember doing.","Setelah preposisi selalu gerund: interested in joining."],
  items:[
   {q:"We look forward to ___ from you.",o:["hear","hearing","heard","be heard"],a:1,e:"look forward to + V-ing (to = preposisi)."},
   {q:"The company decided ___ its operations to Asia.",o:["expanding","to expand","expand","expanded"],a:1,e:"decide + to-infinitive."},
   {q:"The consultant recommended ___ the project for a month.",o:["to delay","delaying","delay","delayed"],a:1,e:"recommend + V-ing."}]},
 {id:"g-link", name:"Conjunctions & linking words",
  expl:["Kontras: however, nevertheless, whereas, while, although (+clause), despite/in spite of (+noun/V-ing).","Sebab-akibat: because (+clause), because of / due to (+noun), therefore, consequently, as a result.","Tambahan: moreover, furthermore, in addition, not only… but also.","Contoh & urutan: for instance, such as, firstly, subsequently, finally. Penutup: in conclusion, overall."],
  items:[
   {q:"___ the high cost, many families still choose private schools.",o:["Although","Despite","Because","However"],a:1,e:"Despite + noun phrase."},
   {q:"The trains were delayed ___ heavy snow.",o:["because","due to","therefore","although"],a:1,e:"due to + noun."},
   {q:"Prices rose in Europe, ___ they fell in Asia.",o:["whereas","despite","because of","moreover"],a:0,e:"whereas menghubungkan dua klausa yang kontras."}]},
 {id:"g-form", name:"Word forms (parts of speech)",
  expl:["Akhiran noun: -tion, -ment, -ness, -ity, -ance/-ence. Adjective: -ive, -ous, -able, -al, -ful. Adverb: -ly. Verb: -ize, -en, -ify.","Posisi: artikel/possessive + (adj) + NOUN; be + ADJ; verb + ADV atau ADV + adj.","Sangat sering di TOEIC Part 5: pilih bentuk kata yang tepat dari satu akar."],
  items:[
   {q:"Prices ___ dramatically between 2010 and 2015.",o:["fluctuation","fluctuated","fluctuating","fluctuate"],a:1,e:"Butuh kata kerja past."},
   {q:"The new system has made the process far more ___ .",o:["efficiency","efficiently","efficient","efficiencies"],a:2,e:"more + adjective."},
   {q:"Ms. Tan responded ___ to every customer complaint.",o:["prompt","promptly","promptness","prompted"],a:1,e:"Menerangkan kata kerja → adverb."},
   {q:"The ___ of the new branch is scheduled for May.",o:["open","opened","opening","openly"],a:2,e:"Setelah 'The' butuh noun → opening."}]}
],
vocab: [
 {id:"v-awl", name:"Academic Word List — inti",
  words:[["analyse","menganalisis","We analysed survey data from 500 students."],["approach","pendekatan","A new approach to teaching maths."],["assess","menilai","Essays are assessed on four criteria."],["significant","signifikan/berarti","A significant increase in costs."],["consequently","akibatnya","Funding was cut; consequently, staff left."],["derive","berasal/memperoleh","Many words derive from Latin."],["evidence","bukti","There is little evidence for this claim."],["factor","faktor","Cost is a key factor."],["interpret","menafsirkan","Results can be interpreted differently."],["substantial","besar, cukup banyak","A substantial amount of time."],["sufficient","cukup","Sufficient sleep improves memory."],["hypothesis","hipotesis","The study tested a hypothesis."],["implement","menerapkan","The policy was implemented in 2019."],["infer","menyimpulkan","What can we infer from the data?"],["scarce","langka","Water is scarce in the region."],["abundant","melimpah","Abundant natural resources."]],
  items:[
   {q:"Closest meaning: 'a substantial increase'",o:["slight","considerable","temporary","sudden"],a:1,e:"substantial = considerable."},
   {q:"'Consequently' is closest to…",o:["however","therefore","moreover","meanwhile"],a:1,e:"consequently = as a result."},
   {q:"The opposite of 'scarce' is…",o:["rare","abundant","limited","expensive"],a:1,e:"scarce ↔ abundant."},
   {q:"The study aims to ___ the effects of sleep on memory.",o:["investigate","invest","invent","invite"],a:0,e:"investigate the effects = meneliti."}]},
 {id:"v-trend", name:"Bahasa grafik & tren (IELTS Task 1)",
  words:[["rise / increase / grow / climb","naik","Sales rose to 40%."],["fall / decline / drop / decrease","turun","Exports declined sharply."],["fluctuate","naik-turun","Prices fluctuated around $5."],["remain stable / level off / plateau","stabil","The rate levelled off at 10%."],["peak / reach a peak","mencapai puncak","Visitors peaked in July."],["hit a low / bottom out","titik terendah","Demand hit a low in 2009."],["dramatically / sharply","tajam","rose dramatically"],["steadily / gradually","bertahap","grew steadily"],["slightly / marginally","sedikit","fell slightly"],["account for / make up","merupakan (porsi)","Coal accounted for 40% of energy."],["approximately / roughly / just over","sekitar / sedikit di atas","just over a quarter"]],
  items:[
   {q:"Which describes a small change?",o:["dramatically","marginally","sharply","steeply"],a:1,e:"marginally = sedikit."},
   {q:"Tourist numbers ___ in August before falling again.",o:["peaked","plateau","bottom","levelled"],a:0,e:"peak = mencapai puncak."},
   {q:"Oil ___ for 35% of total energy consumption.",o:["accounted","consisted","made","took"],a:0,e:"account for = merupakan porsi."}]},
 {id:"v-link", name:"Linking words untuk essay & speaking",
  words:[["In addition / Furthermore","selain itu",""],["However / Nevertheless","namun",""],["Whereas / While","sedangkan",""],["As a result / Consequently","akibatnya",""],["For instance / For example","sebagai contoh",""],["In contrast","sebaliknya",""],["On the one hand… on the other hand…","di satu sisi… di sisi lain…",""],["To sum up / In conclusion","kesimpulannya",""]],
  items:[{q:"Pick the best linker: 'Cities offer jobs. ___, rural areas offer a lower cost of living.'",o:["Therefore","In contrast","For instance","As a result"],a:1,e:"Dua hal berlawanan → In contrast."}]},
 {id:"v-biz", name:"Business & office English (TOEIC)",
  words:[["invoice","tagihan","Please find the attached invoice."],["deadline","tenggat","The deadline has been extended."],["reimburse","mengganti biaya","Travel expenses will be reimbursed."],["itinerary","jadwal perjalanan","Your itinerary is attached."],["quote / estimate","penawaran harga","Could you send a quote?"],["shipment","pengiriman","The shipment was delayed."],["merger","penggabungan perusahaan","The merger was announced."],["applicant","pelamar","Applicants must have experience."],["inventory","persediaan","We are taking inventory."],["refund","pengembalian uang","You are eligible for a full refund."],["venue","tempat acara","The venue holds 300 guests."],["complimentary","gratis (sebagai layanan)","Complimentary breakfast is included."]],
  items:[
   {q:"Please find the ___ invoice.",o:["attached","attaching","attach","attachment"],a:0,e:"Frasa standar email bisnis."},
   {q:"'Complimentary' in 'complimentary parking' means…",o:["expensive","free of charge","limited","nearby"],a:1,e:"complimentary = gratis."},
   {q:"Employees will be ___ for travel expenses.",o:["refunded","reimbursed","returned","repaid back"],a:1,e:"reimburse expenses = mengganti biaya."}]},
 {id:"v-campus", name:"Campus life (TOEFL)",
  words:[["syllabus","rencana perkuliahan",""],["prerequisite","mata kuliah syarat",""],["office hours","jam konsultasi dosen",""],["registrar","bagian registrasi akademik",""],["extension","perpanjangan waktu",""],["transcript","transkrip nilai",""],["dorm / residence hall","asrama",""],["teaching assistant (TA)","asisten dosen",""],["drop / add a course","batal / tambah mata kuliah",""],["peer review","penilaian sesama",""]],
  items:[{q:"A course you must pass before taking another is a…",o:["syllabus","prerequisite","transcript","seminar"],a:1,e:"prerequisite = syarat."},{q:"Where would a student go to request an official transcript?",o:["The registrar's office","The dining hall","The gym","The bookstore"],a:0,e:"Registrar mengurus dokumen akademik."}]},
 {id:"v-colloc", name:"Kolokasi akademik",
  words:[["conduct research","melakukan penelitian",""],["raise awareness","meningkatkan kesadaran",""],["pose a threat","menimbulkan ancaman",""],["play a key role","berperan penting",""],["meet demand","memenuhi permintaan",""],["draw a conclusion","menarik kesimpulan",""],["have an impact on","berdampak pada",""],["address an issue","menangani masalah",""],["make progress","membuat kemajuan",""],["take measures","mengambil langkah",""]],
  items:[{q:"Governments must ___ measures to reduce pollution.",o:["do","make","take","put"],a:2,e:"take measures."},{q:"Scientists ___ research on climate change.",o:["make","conduct","do up","perform out"],a:1,e:"conduct research."},{q:"Campaigns can help ___ awareness of mental health.",o:["rise","raise","grow","lift up"],a:1,e:"raise (transitif) awareness."}]}
],
toolkit: [
 {name:"Template IELTS Writing Task 1", lines:["Paragraf 1 — Parafrase soal: The line graph illustrates/compares … between … and …","Paragraf 2 — Overview (WAJIB): Overall, it is clear that … (2 tren/ciri terbesar, tanpa angka detail).","Paragraf 3 — Detail kelompok 1 dengan angka + perbandingan.","Paragraf 4 — Detail kelompok 2 dengan angka + perbandingan.","Process: Overall, there are X stages, beginning with … and ending with … ; pakai passive + sequencers (first, then, after that, finally).","Map: Overall, the area became more developed / residential …; pakai was replaced by, was converted into, to the north of.","Target 160–190 kata, 20 menit. Jangan beri opini."]},
 {name:"Template IELTS Writing Task 2", lines:["Intro (2 kalimat): parafrase topik + thesis (jawab langsung pertanyaannya).","Body 1: topic sentence → penjelasan → contoh → hubungkan ke pertanyaan.","Body 2: sama, ide kedua (atau pandangan lawan untuk discussion).","Conclusion: ulangi posisi dengan kata berbeda, tanpa ide baru.","Tipe: Opinion (agree/disagree), Discussion (discuss both views + opinion), Advantages/Disadvantages, Problem–Solution, Two-part question.","Target 260–300 kata, 40 menit. Task 2 bernilai 2× Task 1."]},
 {name:"Template TOEFL Write an Email", lines:["Salam sesuai penerima (Dear Professor Lee, / Hi Sam,).","Kalimat 1: tujuan email.","Isi: tanggapi SEMUA poin yang diminta soal (biasanya 3), masing-masing 1–2 kalimat.","Penutup: ucapan terima kasih / permintaan tindak lanjut + nama.","±100–150 kata, nada sesuai situasi (sopan-formal ke dosen, santai ke teman)."]},
 {name:"Template TOEFL Academic Discussion", lines:["Baca pertanyaan dosen + dua pendapat mahasiswa.","Kalimat 1: posisi kamu dengan jelas.","Tambahkan alasan BARU (jangan hanya mengulang pendapat mahasiswa lain) + contoh konkret.","Boleh menanggapi satu mahasiswa: While Kelly makes a good point about…, I believe…","±100–130 kata dalam ±10 menit."]},
 {name:"Template TOEIC Email & Opinion Essay", lines:["Email (S&W): jawab 2–3 tugas yang diminta (mis. 2 pertanyaan + 1 saran) dengan nada bisnis sopan.","Opinion essay: posisi → 2 alasan + contoh → kesimpulan, ±300 kata dalam 30 menit.","Frasa: I am writing to inquire about… / I would appreciate it if… / Please do not hesitate to contact me."]},
 {name:"Toolkit Speaking (semua ujian)", lines:["Struktur jawaban: jawaban langsung → alasan → contoh → kesimpulan singkat (PREP).","Membeli waktu: That's an interesting question. / Let me think about that for a moment.","IELTS Part 2: catat 4 poin di cue card + satu cerita; bicara penuh 2 menit.","IELTS Part 3: jawab abstrak & umum: In my country, people tend to… / One reason might be…","TOEFL Listen and Repeat: dengarkan pola tekanan & intonasi, ulangi kata per kata.","TOEFL Interview: jawab 2–4 kalimat per pertanyaan, natural dan spesifik.","Penilaian umum: fluency & coherence, vocabulary, grammar range & accuracy, pronunciation."]},
 {name:"Strategi Listening & Reading", lines:["Baca soal sebelum audio; tebak jenis jawaban (angka, nama, tempat).","Waspadai distraktor: info yang dikoreksi pembicara (not Tuesday — Thursday).","Ejaan dihitung di IELTS: tulis jawaban sesuai batas kata (NO MORE THAN TWO WORDS).","Skimming untuk ide pokok, scanning untuk angka/nama, baca detail hanya di bagian relevan.","T/F/NG: False = bertentangan dengan teks; Not Given = tidak dibahas.","TOEIC: kerjakan Part 5 cepat (±20 detik/soal) supaya cukup waktu untuk Part 7."]}
],
compare: [
 ["Penyelenggara","British Council, IDP, Cambridge","ETS","ETS"],
 ["Fokus","Akademik (kuliah, beasiswa, migrasi)","Akademik, kampus (terutama AS)","Bahasa kerja/bisnis"],
 ["Skill","L, R, W, S","R, L, W, S","L & R (S&W tes terpisah)"],
 ["Durasi","±2 jam 45 menit","±1,5–2 jam","±2 jam (+30 mnt data diri)"],
 ["Skor","Band 0–9 (kelipatan 0,5)","1–6 per bagian & total (CEFR) + skor 0–120 selama masa transisi 2026–2028","10–990 (L 5–495, R 5–495)"],
 ["Format","Kertas atau komputer; Speaking tatap muka","Komputer, Reading & Listening adaptif","Kertas atau komputer, 200 pilihan ganda"],
 ["Masa berlaku umum","2 tahun","2 tahun","2 tahun"]
],
cefr: [
 ["B1","4.0–5.0","3–3.5 (± 42–71)","550–780"],
 ["B2","5.5–6.5","4–4.5 (± 72–94)","785–940"],
 ["C1","7.0–8.0","5–5.5 (± 95–113)","945+"],
 ["C2","8.5–9.0","6 (± 114–120)","—"]
]
};
