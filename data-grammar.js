/* Kurikulum grammar & kosakata tambahan — semua soal ditulis orisinal.
   Ditambahkan ke CORE.grammar / CORE.vocab sehingga otomatis muncul di Latihan, error log, dan latihan campuran. */
(function(){
const C=window.CORE;
const G=[
{id:"g-struct",name:"Struktur kalimat & parts of speech",expl:["Kalimat lengkap minimal punya subjek + kata kerja (predikat).","5 pola dasar: S-V · S-V-O · S-V-C · S-V-O-O · S-V-O-C.","Clause = punya subjek + verb. Phrase = tidak punya keduanya.","Simple · compound (dua klausa + and/but/so) · complex (klausa utama + anak kalimat)."],items:[
 {q:"Which of these is a complete sentence?",o:["Because the deadline was moved.","The committee approved the budget.","Approving the budget yesterday.","The budget which the committee approved."],a:1,e:"Hanya opsi ini yang punya subjek (The committee) + verb utama (approved) tanpa kata yang membuatnya jadi anak kalimat."},
 {q:"The new policy ___ employees more flexibility.",o:["giving","to give","gives","given"],a:2,e:"Kalimat butuh verb utama: S + V + O + O → gives."},
 {q:"In 'She made the team stronger', the word 'stronger' is a(n) ___.",o:["object","object complement","adverb","subject"],a:1,e:"Pola S-V-O-C: stronger menerangkan objek (the team)."},
 {q:"Which sentence is COMPLEX?",o:["I studied, and I passed.","I studied hard.","Although I was tired, I studied.","I studied; I passed."],a:2,e:"Complex = klausa utama + anak kalimat (Although I was tired)."}]},
{id:"g-tense2",name:"Tenses lanjutan: perfect continuous & past future",expl:["Present perfect continuous: has/have been + V-ing → durasi sampai sekarang.","Past perfect continuous: had been + V-ing → durasi sebelum titik lampau.","Future continuous: will be + V-ing → sedang berlangsung di titik masa depan.","Past future: would + V1 → 'akan' dilihat dari masa lalu."],items:[
 {q:"She is tired because she ___ for six hours.",o:["has been driving","drove","drives","had driven"],a:0,e:"Durasi dari lampau sampai sekarang, hasilnya terasa sekarang → present perfect continuous."},
 {q:"By the time the manager arrived, we ___ for over an hour.",o:["have waited","had been waiting","were waited","wait"],a:1,e:"Durasi sebelum titik lampau (arrived) → past perfect continuous."},
 {q:"This time next week, I ___ on a beach in Bali.",o:["will lie","will be lying","lie","have lain"],a:1,e:"Sedang berlangsung di titik masa depan → future continuous."},
 {q:"He promised that he ___ the report by Friday.",o:["will send","would send","sends","has sent"],a:1,e:"'Akan' dari sudut pandang masa lalu (promised) → would + V1."},
 {q:"I ___ this company since 2019.",o:["work","am working","have worked","worked"],a:2,e:"Since + titik waktu → present perfect (atau perfect continuous)."},
 {q:"Which verb is NOT normally used in continuous form?",o:["run","believe","write","build"],a:1,e:"Stative verb (believe, know, own, belong, seem) jarang memakai -ing."}]},
{id:"g-noun",name:"Nouns, countable/uncountable & quantifiers",expl:["Countable: bisa dihitung (a book, two books). Uncountable: tidak (information, advice, equipment).","many/few/a few + countable · much/little/a little + uncountable.","Plural tak beraturan: criterion → criteria, phenomenon → phenomena, analysis → analyses.","fewer + countable · less + uncountable."],items:[
 {q:"The consultant gave us some useful ___.",o:["advices","advice","an advice","advise"],a:1,e:"Advice uncountable: tidak pakai -s atau a/an."},
 {q:"There were ___ applicants than we expected.",o:["less","fewer","little","much"],a:1,e:"Applicants countable → fewer."},
 {q:"Only ___ students passed, so the class was almost empty.",o:["a few","few","a little","little"],a:1,e:"Few (tanpa a) = sedikit dan bernada negatif."},
 {q:"The researchers tested several ___.",o:["hypothesis","hypothesises","hypotheses","hypothesi"],a:2,e:"Hypothesis → hypotheses (-is → -es)."},
 {q:"How ___ equipment do we need?",o:["many","much","few","number"],a:1,e:"Equipment uncountable → much."}]},
{id:"g-pron",name:"Pronouns",expl:["Subjek: I, he, they · Objek: me, him, them · Possessive adj: my, his · Possessive pronoun: mine, his · Reflexive: myself.","Setelah preposisi pakai bentuk objek: between you and me.","Everyone, someone, each = tunggal.","its (milik) ≠ it's (it is)."],items:[
 {q:"Please send the files to Ms. Tan or ___.",o:["I","me","myself","mine"],a:1,e:"Setelah preposisi (to) → bentuk objek: me."},
 {q:"The company changed ___ logo last year.",o:["it's","its","their","it"],a:1,e:"Milik benda tunggal → its."},
 {q:"Each of the employees must submit ___ own timesheet.",o:["their","his or her","its","our"],a:1,e:"Each = tunggal; bentuk formal: his or her (their juga umum dalam bahasa sehari-hari)."},
 {q:"The director prepared the presentation ___.",o:["himself","hisself","him","his"],a:0,e:"Reflexive untuk penekanan: himself."}]},
{id:"g-adj",name:"Adjectives & adverbs",expl:["Urutan adjective: opinion – size – age – shape – colour – origin – material – purpose.","-ing = penyebab (boring film) · -ed = perasaan (I'm bored).","Adverb menerangkan verb, adjective, adverb lain (works carefully, extremely useful).","Linking verb (be, seem, look, feel, become) + adjective, bukan adverb."],items:[
 {q:"The lecture was so ___ that half the students fell asleep.",o:["bored","boring","bore","boringly"],a:1,e:"Penyebab rasa bosan → -ing."},
 {q:"She bought a ___ bag.",o:["leather small black","small black leather","black small leather","leather black small"],a:1,e:"Urutan: size (small) – colour (black) – material (leather)."},
 {q:"The team worked ___ to meet the deadline.",o:["efficient","efficiency","efficiently","efficienter"],a:2,e:"Menerangkan verb (worked) → adverb."},
 {q:"The proposal seems ___.",o:["reasonably","reasonable","reason","reasoning"],a:1,e:"Linking verb seem + adjective."}]},
{id:"g-causative",name:"Causative, verb patterns & phrasal verbs",expl:["have sb do · get sb to do · make sb do (paksa) · let sb do (izinkan).","have/get sth done = minta orang lain mengerjakan.","stop/remember/forget/try/regret: arti berubah dengan V-ing vs to V1.","Phrasal verb akademik/kerja: carry out, set up, look into, put off, come up with, point out."],items:[
 {q:"I had the technician ___ the printer.",o:["repair","to repair","repaired","repairing"],a:0,e:"have + orang + V1."},
 {q:"We need to get the contract ___ by Monday.",o:["sign","signing","signed","to sign"],a:2,e:"get + benda + V3 (dikerjakan orang lain)."},
 {q:"He stopped ___ coffee because it kept him awake.",o:["to drink","drinking","drink","drunk"],a:1,e:"stop + V-ing = berhenti melakukan. stop + to V = berhenti untuk melakukan hal lain."},
 {q:"The manager let us ___ early on Friday.",o:["leave","to leave","leaving","left"],a:0,e:"let + orang + V1."},
 {q:"The committee decided to ___ the meeting until next week.",o:["put off","put up","carry out","set up"],a:0,e:"put off = menunda."},
 {q:"Researchers ___ a survey of 2,000 households.",o:["carried out","came across","gave up","turned down"],a:0,e:"carry out a survey/study = melakukan."}]},
{id:"g-nclause",name:"Noun clauses",expl:["Noun clause berfungsi seperti kata benda: subjek, objek, atau setelah preposisi.","Dari pernyataan: that + S + V (I know that she left).","Dari pertanyaan: wh-/if/whether + S + V — urutan kalimat biasa, bukan urutan tanya.","What he said surprised me → noun clause sebagai subjek, verb tunggal."],items:[
 {q:"Could you tell me where ___?",o:["is the station","the station is","does the station","the station"],a:1,e:"Noun clause dari pertanyaan → urutan S + V: the station is."},
 {q:"___ she resigned surprised everyone.",o:["What","That","Which","Because of"],a:1,e:"That + klausa lengkap sebagai subjek."},
 {q:"I'm not sure ___ the shipment will arrive today.",o:["whether","what","that if","which"],a:0,e:"Pertanyaan yes/no → if/whether."},
 {q:"___ the customers want is faster delivery.",o:["That","What","Which","Whether"],a:1,e:"What = the thing that; klausa kehilangan objek (want ___)."}]},
{id:"g-advcl",name:"Adverb clauses (waktu, sebab, kontras, tujuan, hasil)",expl:["Waktu: when, while, as soon as, until, by the time — pakai present untuk masa depan.","Kontras: although/even though + klausa · despite/in spite of + noun/V-ing.","Tujuan: so that + klausa · in order to + V1.","Hasil: so + adj + that · such + (a) adj + noun + that."],items:[
 {q:"I'll call you as soon as I ___ the results.",o:["will get","get","got","would get"],a:1,e:"Klausa waktu untuk masa depan → present simple."},
 {q:"The film was ___ boring that we left early.",o:["such","so","very","too"],a:1,e:"so + adjective + that."},
 {q:"It was ___ difficult exam that few passed.",o:["so","such a","such","a so"],a:1,e:"such + a + adjective + noun + that."},
 {q:"She saved money ___ she could study abroad.",o:["so that","in order to","because of","despite"],a:0,e:"so that + klausa (she could…)."},
 {q:"___ the heavy traffic, he arrived on time.",o:["Although","Despite","Even though","Because"],a:1,e:"Despite + noun phrase."},
 {q:"___ reviewing the data, the analyst found an error.",o:["While","During","Since of","Although of"],a:0,e:"Reduced clause: While + V-ing (subjeknya sama)."}]},
{id:"g-report",name:"Reported speech",expl:["Mundurkan tense satu langkah: is → was · will → would · has done → had done · did → had done.","Pertanyaan → urutan kalimat biasa: She asked where I lived.","Perintah → told/asked + O + to V1.","now → then · today → that day · tomorrow → the next day · here → there."],items:[
 {q:"He said, 'I am busy.' → He said that he ___ busy.",o:["is","was","has been","be"],a:1,e:"am → was."},
 {q:"She asked me, 'Where do you work?' → She asked me where ___.",o:["do I work","I worked","did I work","I work"],a:1,e:"Urutan S + V, tense mundur: I worked."},
 {q:"The manager told us ___ late again.",o:["not be","to not being","not to be","don't be"],a:2,e:"Perintah negatif → told + O + not to V1."},
 {q:"'I will finish it tomorrow,' she said. → She said she would finish it ___.",o:["tomorrow","the next day","yesterday","the day before"],a:1,e:"tomorrow → the next day / the following day."}]},
{id:"g-conj",name:"Conjunctions, correlative & parallelism",expl:["FANBOYS: for, and, nor, but, or, yet, so — menghubungkan dua klausa setara (pakai koma).","Correlative: both…and · either…or · neither…nor · not only…but also.","Parallelism: bentuk kata yang dihubungkan harus sejajar (reading, writing, and speaking).","Conjunctive adverb: ; however, · ; therefore, · ; moreover,"],items:[
 {q:"The job requires both creativity ___ patience.",o:["or","and","but","nor"],a:1,e:"both … and."},
 {q:"Neither the manager ___ the staff were informed.",o:["or","and","nor","but"],a:2,e:"neither … nor. Verb mengikuti subjek terdekat (the staff → were)."},
 {q:"She enjoys reading, writing, and ___.",o:["to paint","paint","painting","painted"],a:2,e:"Parallelism: reading, writing, painting."},
 {q:"The price increased; ___, sales remained strong.",o:["however","because","although","so that"],a:0,e:"; however, menghubungkan dua kalimat lengkap yang berkontras."},
 {q:"Not only ___ late, but he also forgot the documents.",o:["he arrived","did he arrive","he did arrive","arrived he"],a:1,e:"Not only di awal kalimat → inversi: did he arrive."}]},
{id:"g-wish",name:"Wish, if only, unless & preferensi",expl:["wish + past simple = menyesali keadaan sekarang (I wish I knew).","wish + past perfect = menyesali masa lalu (I wish I had studied).","wish + would = ingin orang lain berubah (I wish you would stop).","unless = if … not · provided/as long as = asalkan · I'd rather + V1 · It's time + past."],items:[
 {q:"I wish I ___ more time to prepare for the exam.",o:["have","had","will have","having"],a:1,e:"Keadaan sekarang → wish + past simple."},
 {q:"She wishes she ___ the scholarship last year.",o:["applied for","had applied for","applies for","would apply"],a:1,e:"Masa lalu → wish + past perfect."},
 {q:"You won't pass ___ you practise every day.",o:["if","unless","provided","as long as"],a:1,e:"unless = if … not."},
 {q:"It's time we ___ the project.",o:["start","started","will start","starting"],a:1,e:"It's (high) time + subjek + past simple."}]},
{id:"g-inv",name:"Inversion & struktur khusus",expl:["Negative adverbial di awal → inversi: Never have I… · Rarely does… · Hardly had … when · Not until … did.","Subjunctive: recommend/suggest/insist that + S + V1 (tanpa -s): that he be present.","Elliptical: so do I · neither does she · I can too.","Question tag: positif → tag negatif, dan sebaliknya (She is ready, isn't she?)."],items:[
 {q:"Never ___ such a well-organised event.",o:["I have seen","have I seen","I saw","seen I have"],a:1,e:"Never di awal → inversi: have I seen."},
 {q:"The doctor recommended that he ___ more water.",o:["drinks","drink","drank","to drink"],a:1,e:"Subjunctive: recommend that + S + V1 tanpa -s."},
 {q:"I don't like crowded places, and neither ___ my sister.",o:["does","doesn't","likes","is"],a:0,e:"neither + auxiliary + subjek (positif bentuknya)."},
 {q:"You've finished the report, ___?",o:["haven't you","didn't you","have you","don't you"],a:0,e:"Kalimat positif dengan have → tag negatif: haven't you."},
 {q:"Only after the meeting ___ the problem.",o:["we understood","did we understand","we did understand","understood we"],a:1,e:"Only after … di awal → inversi pada klausa utama."}]},
{id:"g-punct",name:"Tanda baca & kesalahan umum",expl:["Comma splice (dua kalimat disambung koma) → pakai titik, titik koma, atau konjungsi.","Fragment = kalimat tanpa subjek/verb utama.","Koma setelah anak kalimat di awal: When it rains, …","Kesalahan khas: discuss about, more better, informations, I very like, despite of."],items:[
 {q:"Which sentence is punctuated correctly?",o:["The data was clear, we accepted it.","The data was clear; we accepted it.","The data was clear we accepted it.","The data, was clear we accepted it."],a:1,e:"Dua kalimat lengkap → titik koma (atau titik / ', so')."},
 {q:"Choose the correct sentence.",o:["We discussed about the plan.","We discussed the plan.","We discussed on the plan.","We discussed for the plan."],a:1,e:"discuss langsung + objek, tanpa about."},
 {q:"Choose the correct sentence.",o:["This method is more better.","This method is much better.","This method is more good.","This method is best than that."],a:1,e:"better sudah bentuk komparatif; penguat: much/far better."},
 {q:"Choose the correct sentence.",o:["I very like this course.","I like this course very much.","I like very much this course.","I am very like this course."],a:1,e:"very much diletakkan setelah objek."}]}
];
G.forEach(g=>C.grammar.push(g));
const V=[
{id:"v-wfam",name:"Keluarga kata & imbuhan",words:[
 ["decide · decision · decisive · decisively","memutuskan (V · N · Adj · Adv)","The board made a decisive decision."],
 ["analyse · analysis · analytical · analytically","menganalisis","An analytical approach is required."],
 ["economy · economic · economical · economist","ekonomi","Economic growth slowed; buy an economical car."],
 ["compete · competition · competitive · competitor","bersaing","The market is highly competitive."],
 ["un- / in- / im- / il- / ir-","tidak (lawan kata)","unclear · inefficient · impossible · illegal · irrelevant"],
 ["mis-","salah","misunderstand · misinterpret"],
 ["re-","lagi / ulang","reconsider · rebuild"],
 ["over- / under-","terlalu / kurang","overestimate · underpaid"],
 ["inter- / multi-","antar / banyak","international · multinational"],
 ["-ify / -ize / -en","membuat jadi (verb)","simplify · modernize · strengthen"]],items:[
 {q:"The results were ___ and could not be used.",o:["relevant","irrelevant","unrelevant","inrelevant"],a:1,e:"Lawan relevant → irrelevant (ir- sebelum r)."},
 {q:"We need to ___ the process to save time.",o:["simple","simplify","simplicity","simply"],a:1,e:"-ify membentuk verb."},
 {q:"She is a very ___ candidate.",o:["compete","competition","competitive","competitively"],a:2,e:"Sebelum noun (candidate) → adjective."},
 {q:"Many people ___ the instructions and filled in the wrong form.",o:["misunderstood","ununderstood","disunderstood","overunderstood"],a:0,e:"mis- = salah: misunderstand."}]},
{id:"v-confuse",name:"Kata yang sering tertukar",words:[
 ["affect (V) / effect (N)","mempengaruhi / pengaruh","Stress affects sleep; it has a negative effect."],
 ["rise (tanpa objek) / raise (+ objek)","naik / menaikkan","Prices rose. The company raised prices."],
 ["lie (berbaring) / lay (meletakkan)","lie-lay-lain / lay-laid-laid","Lay the files on the desk."],
 ["economic / economical","terkait ekonomi / hemat","economic policy · an economical car"],
 ["advice (N) / advise (V)","saran / menyarankan","I advise you to read the advice."],
 ["principal / principle","utama, kepala sekolah / prinsip","the principal reason · a basic principle"],
 ["fewer / less","countable / uncountable","fewer errors · less time"],
 ["between / among","2 pihak / >2 pihak","between two firms · among the staff"],
 ["borrow / lend","meminjam / meminjamkan","Can you lend me a pen? May I borrow it?"],
 ["say / tell","say sth · tell sb sth","She said it was late. She told me it was late."],
 ["make / do","membuat (hasil) / mengerjakan (aktivitas)","make a decision · do research"],
 ["especially / specially","terutama / khusus untuk","especially in winter · specially designed"]],items:[
 {q:"The new law will ___ thousands of small businesses.",o:["effect","affect","affection","effective"],a:1,e:"Verb = affect."},
 {q:"The government ___ taxes last year.",o:["rose","raised","risen","arose"],a:1,e:"Ada objek (taxes) → raise, past: raised."},
 {q:"Could you ___ me your notes until tomorrow?",o:["borrow","lend","rent","loan of"],a:1,e:"lend = meminjamkan kepada orang."},
 {q:"We need to ___ more research before deciding.",o:["make","do","take","have"],a:1,e:"Kolokasi: do research."},
 {q:"The tasks were divided ___ the five team members.",o:["between","among","along","within"],a:1,e:"Lebih dari dua → among."}]}
];
V.forEach(v=>C.vocab.push(v));
})();
