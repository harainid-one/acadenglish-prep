/* IELTS ACADEMIC — PREDICTION TEST 2 (Level Dasar). Semua teks & soal orisinal. */
window.PT = window.PT || {ielts:[],toefl:[],toeic:[]};
(function(){
const HEAD=["i","ii","iii","iv","v","vi","vii","viii"];
const BOX=["A purpose","B dialogue","C possession","D tell","E sell","F funding","G visitors","H silence"];
const PPL=["A Maister","B Larson","C the theme-park researchers"];
const SRC=["A very useful","B out of date","C too difficult","D not relevant"];
const STAGE=["A jazz","B folk","C rock","D classical","E electronic"];
PT.ielts.push({
id:"ielts-pt2", ex:"ielts", n:2, level:"Dasar", title:"IELTS Prediction Test 2",
sections:[
{id:"L", name:"Listening", minutes:30, type:"rec", parts:[
 {title:"Part 1", instr:"Questions 1–10. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", note:"LAKESIDE CABINS — Booking notes",
  au:"M: Lakeside Cabins, good morning.|W: Hello, I'd like to book a cabin for August.|M: Of course. Could I have your name?|W: Sarah Okafor. That's O, K, A, F, O, R.|M: Thank you. How many people will be staying?|W: It was going to be two adults, but my sister's coming too, so three adults.|M: Three adults. And when would you like to arrive?|W: The twelfth of August. Actually, no — my flight has changed, so make that the fourteenth.|M: The fourteenth. And how many nights?|W: Five nights, please.|M: We have two cabins free. The Pine cabin is cheaper but it only has one bedroom. The Cedar cabin has two bedrooms.|W: We'll need two bedrooms, so the Cedar, please.|M: The Cedar is normally ninety-five pounds a night, but in August it's a hundred and ten.|W: That's fine.|M: Would you like breakfast included?|W: No, thanks, but we'd like to hire bikes for the week.|M: No problem. Parking is free, but you need to display a permit. You can collect it from the office when you arrive.|W: OK.|M: Check-in is from three p.m. Reception closes at eight, so if you arrive later, your key will be in a lockbox by the door, and we'll text you the code.|W: Great. How do I pay?|M: We take a deposit of twenty per cent now, and you can pay that by bank transfer. The rest is paid on arrival.",
  qs:[
   {q:"Surname: ______",ans:["okafor"]},
   {q:"Number of adults: ______",ans:["3","three"],e:"Awalnya 2, lalu adiknya ikut → 3."},
   {q:"Arrival date: ______ August",ans:["14","14th","fourteenth"],e:"12 dikoreksi menjadi 14."},
   {q:"Number of nights: ______",ans:["5","five"]},
   {q:"Cabin: the ______ cabin",ans:["cedar"],e:"Butuh 2 kamar → Cedar."},
   {q:"Price per night in August: £______",ans:["110"],e:"95 adalah harga normal; Agustus 110."},
   {q:"Extra: ______ hire",ans:["bike","bikes","bicycle","bicycles"]},
   {q:"Collect a parking ______ from the office",ans:["permit"]},
   {q:"After 8 p.m. the key is in a ______",ans:["lockbox","lock box","lock-box"]},
   {q:"Deposit paid by bank ______",ans:["transfer"]}]},
 {title:"Part 2", instr:"Questions 11–16: Choose the correct letter, A, B or C. Questions 17–20: Which type of music will be on each stage? Choose A–E.",
  au:"W: Hello and welcome to Community Radio. I'm here to tell you about this year's Riverside Festival. The festival used to take place in August, but after two very wet years, it has moved to July.|W: Tickets are on sale now. You can buy them at the gate on the day, and there's a discount for groups of ten or more, but the biggest saving is if you buy online before the end of May with our early-bird offer.|W: So what's new? The children's zone is back, as always, and the food market returns with over forty stalls. The completely new attraction this year is a silent disco, where you dance with wireless headphones.|W: Getting there. Car parking near the site is very limited, and the train station is three kilometres away, so we strongly recommend the free park-and-ride bus from the stadium.|W: A few rules. Dogs on leads are welcome, and you can bring umbrellas, but no glass bottles are allowed anywhere on site.|W: Last year, the profits went to local schools. This year, every penny will go to the river clean-up project.|W: Now, the music. The Main Stage will feature rock bands all weekend. The Riverside Tent, which used to host jazz, will now be dedicated to folk music. Jazz has moved to the Garden Stage, which is much more relaxed. And in the Old Mill, there will be classical concerts by the city orchestra. There's no electronic music stage this year.",
  qs:[
   {q:"The festival now takes place in",o:["June","July","August"],a:1,e:"Dulu Agustus, pindah ke Juli."},
   {q:"The cheapest way to buy tickets is",o:["online before the end of May","at the gate","as part of a group"],a:0},
   {q:"What is new this year?",o:["a food market","a silent disco","a children's zone"],a:1},
   {q:"The speaker recommends travelling by",o:["park-and-ride bus","car","train"],a:0},
   {q:"Which item is NOT allowed?",o:["dogs on leads","glass bottles","umbrellas"],a:1},
   {q:"This year's profits will go to",o:["a hospital","local schools","a river clean-up project"],a:2,e:"Sekolah = tahun lalu."},
   {h:"Questions 17–20 · Choose A–E",q:"Main Stage",o:STAGE,a:2},
   {q:"Riverside Tent",o:STAGE,a:1,e:"Dulu jazz, sekarang folk."},
   {q:"Garden Stage",o:STAGE,a:0},
   {q:"Old Mill",o:STAGE,a:3}]},
 {title:"Part 3", instr:"Questions 21–24: Choose the correct letter, A, B or C. Questions 25–30: What do the students say about each source? Choose A–D.",
  au:"M: Lena, shall we go through the plan for our presentation on fair trade coffee?|W: Sure. I'm glad we picked this topic. Ever since I visited that coffee farm in Colombia last summer, I've wanted to look into it properly.|M: Our first outline was a problem, though.|W: Yes, we tried to cover every fair trade product — chocolate, tea, bananas, everything. It was far too broad.|M: So let's focus on one group. I think small farmers rather than consumers or supermarkets.|W: Agreed. How should we open? I thought about a video clip.|M: Videos often fail in that room. What about starting with a question to the audience — how much do they think a farmer earns from one cup?|W: Perfect. Now, sources. The government report has lots of figures, but they're from 2009.|M: So it's out of date. The documentary, though, was really useful — those interviews with farmers are exactly what we need.|W: What did you think of the journal article in Economics Review?|M: Honestly, too technical. I couldn't follow the mathematics at all.|W: Me neither. And the company website?|M: It's mostly about their marketing. Not relevant for us.|W: The chapter in the university textbook gave useful background, though.|M: Definitely. And the news blog?|W: It was written years ago, before the new pricing rules, so it's out of date as well.",
  qs:[
   {q:"Why did Lena want to study this topic?",o:["She had visited a coffee farm.","It was easy to research.","Their tutor recommended it."],a:0},
   {q:"What was wrong with their first outline?",o:["It was too long.","It was too broad.","It was too technical."],a:1},
   {q:"They decide to focus on",o:["consumers.","small farmers.","supermarkets."],a:1},
   {q:"They will begin the presentation with",o:["a video clip.","a question to the audience.","a set of statistics."],a:1},
   {h:"Questions 25–30 · Choose A–D",q:"government report",o:SRC,a:1},
   {q:"documentary",o:SRC,a:0},
   {q:"journal article",o:SRC,a:2},
   {q:"company website",o:SRC,a:3},
   {q:"textbook chapter",o:SRC,a:0},
   {q:"news blog",o:SRC,a:1}]},
 {title:"Part 4", instr:"Questions 31–40. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", note:"How animals sleep",
  au:"W: Today we're looking at how different animals sleep. Let's begin with dolphins. Dolphins rest one half of the brain at a time, while the other half stays awake. This allows them to keep watch for predators, and it also means they remember to come to the surface to breathe, because for dolphins, breathing is not automatic.|W: Giraffes sleep remarkably little — often less than two hours a day — and frequently while standing. Lying down makes them vulnerable, because getting up again takes time.|W: Perhaps the most surprising case is the frigate bird, which can sleep while flying during ocean journeys lasting weeks. Scientists confirmed this by attaching small recording devices to the birds' heads to measure brain activity.|W: Body size matters too. Elephants in the wild sleep only about two hours a night, whereas the little brown bat may sleep up to twenty hours a day.|W: Why do animals sleep at all? One leading theory is that sleep helps clear waste from the brain that builds up while we are awake. And sleep may be very ancient: even jellyfish, which have no brain at all, show sleep-like behaviour at night.",
  qs:[
   {q:"Dolphins rest one half of the ______ at a time",ans:["brain"]},
   {q:"This helps them watch for ______",ans:["predators"]},
   {q:"They must remember to come up to ______",ans:["breathe"]},
   {q:"Giraffes avoid lying down because it makes them ______",ans:["vulnerable"]},
   {q:"Frigate birds can sleep while ______",ans:["flying"]},
   {q:"Devices were attached to the birds' ______",ans:["heads","head"]},
   {q:"Wild elephants sleep about ______ hours a night",ans:["2","two"]},
   {q:"Brown bats may sleep up to ______ hours a day",ans:["20","twenty"]},
   {q:"Sleep may clear ______ from the brain",ans:["waste"]},
   {q:"Jellyfish show sleep-like ______",ans:["behaviour","behavior"]}]}
]},
{id:"R", name:"Reading", minutes:60, type:"rec", parts:[
 {title:"Passage 1", instr:"Questions 1–6: TRUE / FALSE / NOT GIVEN. Questions 7–13: Complete the notes. Write ONE WORD AND/OR A NUMBER from the passage.",
  p:"THE STORY OF CHOCOLATE\n\nThe cacao tree, from whose seeds chocolate is made, originated in the rainforests of the upper Amazon. However, it was in Mesoamerica — present-day Mexico and Central America — that people first turned cacao into a drink. Archaeologists have found traces of cacao in pottery from about 1900 BCE, and by the time of the Maya, cacao was so valued that its beans were used as a form of currency. According to one Spanish record, a rabbit could be bought for ten beans.\n\nThe Mesoamerican drink bore little resemblance to modern hot chocolate. It was bitter, often flavoured with chilli, and served cold with a thick layer of foam, produced by pouring the liquid from a height between two vessels. Among the Aztecs, it was largely reserved for nobles, warriors and merchants, partly because cacao could not be grown in the dry highlands around their capital and had to be brought in from elsewhere.\n\nSpanish colonists brought cacao to Europe in the sixteenth century. At first, Europeans found the drink unpleasant, but once it was sweetened with sugar and flavoured with cinnamon and vanilla, it became fashionable at the Spanish court. For several decades Spain kept the drink largely to itself, but by the mid-1600s chocolate houses had opened in London and Paris. Like coffee houses, they became places where people met to discuss business and politics.\n\nChocolate remained a drink until the nineteenth century. In 1828, the Dutch chemist Coenraad van Houten patented a press that removed much of the fat, known as cocoa butter, from roasted beans, leaving a powder that mixed more easily with water. The powder was also treated with alkaline salts to reduce its bitterness. Ironically, the cocoa butter that had been removed became the key to solid chocolate: in 1847, the British firm J. S. Fry & Sons combined it with cocoa powder and sugar to create a paste that could be moulded into bars.\n\nTwo further innovations came from Switzerland. In 1875, Daniel Peter used condensed milk, developed by his neighbour Henri Nestlé, to produce the first milk chocolate. Four years later, Rodolphe Lindt invented conching, a process in which chocolate is stirred for hours or even days, giving it a smooth texture that melts on the tongue.\n\nToday, around 70 per cent of the world's cacao is grown in West Africa, mostly on small family farms. Many of these farmers earn very little, and the industry has faced criticism over low prices and the use of child labour. Several certification schemes now aim to guarantee fairer payments, although researchers disagree about how much difference they make.",
  qs:[
   {q:"Cacao trees first grew in Mesoamerica.",o:["TRUE","FALSE","NOT GIVEN"],a:1,e:"originated in the upper Amazon."},
   {q:"The Maya used cacao beans as money.",o:["TRUE","FALSE","NOT GIVEN"],a:0},
   {q:"The Aztecs usually drank chocolate hot.",o:["TRUE","FALSE","NOT GIVEN"],a:1,e:"served cold."},
   {q:"The Aztecs had to obtain cacao from other regions.",o:["TRUE","FALSE","NOT GIVEN"],a:0,e:"had to be brought in from elsewhere."},
   {q:"Europeans enjoyed chocolate from the first time they tasted it.",o:["TRUE","FALSE","NOT GIVEN"],a:1},
   {q:"London's chocolate houses were more popular than its coffee houses.",o:["TRUE","FALSE","NOT GIVEN"],a:2},
   {h:"Questions 7–13 · Notes",q:"Van Houten's press removed cocoa ______",ans:["butter"]},
   {q:"Alkaline salts reduced the powder's ______",ans:["bitterness"]},
   {q:"Fry's paste could be moulded into ______",ans:["bars"]},
   {q:"Daniel Peter used condensed ______",ans:["milk"]},
   {q:"Lindt's stirring process: ______",ans:["conching"]},
   {q:"This gives chocolate a smooth ______",ans:["texture"]},
   {q:"About ______ per cent of cacao comes from West Africa",ans:["70","seventy"]}]},
 {title:"Passage 2", instr:"Questions 14–18: Which paragraph (A–F) contains the information? Questions 19–22: Match each statement with the correct person or group, A–C. Questions 23–26: Complete the sentences with NO MORE THAN TWO WORDS from the passage.",
  p:"THE PSYCHOLOGY OF QUEUING\n\nA  Few everyday experiences generate as much frustration as waiting in line. People in developed countries spend a substantial part of their lives queuing, whether at supermarkets, airports or on hold on the telephone. Yet research shows that the length of a wait is only partly responsible for how people feel about it.\n\nB  In an influential essay, the management researcher David Maister argued that occupied time feels shorter than unoccupied time. This is why lifts often have mirrors beside them and why restaurants hand out menus to customers who are waiting for a table. Maister also observed that anxiety makes waits seem longer, and that uncertain waits feel longer than known, finite ones.\n\nC  A well-known example comes from an airport in Houston. Passengers complained about waiting for their baggage, even though the wait was only about eight minutes. Hiring more staff reduced the wait but not the complaints. The solution was to move the arrival gates further from the baggage hall, so that passengers spent most of those minutes walking. Complaints dropped almost to zero.\n\nD  Fairness matters as much as speed. The engineer Richard Larson, who has studied queues for decades, found that people are deeply upset when someone who arrived after them is served first. For this reason, many banks and post offices have replaced multiple lines with a single 'serpentine' queue that feeds several counters. Although the single line looks longer, customers know they will be served in order, and satisfaction tends to rise.\n\nE  Technology has introduced new approaches. Some theme parks now give visitors a timed return slot, allowing them to enjoy other attractions instead of standing in line. Researchers at one park found that visitors with these virtual tickets spent more money on food and souvenirs, which suggests that reducing physical waiting benefits businesses as well as customers.\n\nF  Not all waiting is unwelcome, however. Some marketing studies suggest that customers value products more after waiting for them, particularly if the wait builds anticipation. Popular restaurants that refuse reservations may, intentionally or not, be making their food seem more desirable.",
  qs:[
   {q:"an example of a problem solved by making people walk",o:["A","B","C","D","E","F"],a:2},
   {q:"the idea that waiting can make something seem more valuable",o:["A","B","C","D","E","F"],a:5},
   {q:"a reason for replacing several lines with one",o:["A","B","C","D","E","F"],a:3},
   {q:"a reference to how much time people spend queuing",o:["A","B","C","D","E","F"],a:0},
   {q:"a financial benefit of virtual queues",o:["A","B","C","D","E","F"],a:4},
   {h:"Questions 19–22 · A Maister · B Larson · C the theme-park researchers",q:"People are upset when others are served before them unfairly.",o:PPL,a:1},
   {q:"Waits without a clear end feel longer.",o:PPL,a:0},
   {q:"Visitors spent more when they were not standing in line.",o:PPL,a:2},
   {q:"Having something to do makes waiting feel shorter.",o:PPL,a:0},
   {h:"Questions 23–26 · NO MORE THAN TWO WORDS",q:"Restaurants give waiting customers ______ to keep them occupied.",ans:["menus"]},
   {q:"In Houston, hiring more ______ did not reduce complaints.",ans:["staff"]},
   {q:"A single line feeding several counters is called a ______ queue.",ans:["serpentine"]},
   {q:"Some theme parks offer visitors a timed ______.",ans:["return slot"]}]},
 {title:"Passage 3", instr:"Questions 27–31: Choose A, B, C or D. Questions 32–36: YES / NO / NOT GIVEN. Questions 37–40: Complete the summary using the list of words A–H.",
  p:"WHO SHOULD KEEP THE TREASURES OF THE PAST?\n\nFor more than two centuries, the great museums of Europe and North America have displayed objects taken from other parts of the world. Some were purchased legitimately; others were removed during military campaigns or under colonial rule, when the people who made or owned them had little power to refuse. In recent years, demands for the return — or restitution — of such objects have grown louder, and several institutions have begun to respond.\n\nThe arguments against restitution are familiar. Large 'universal' museums claim that they allow visitors to compare cultures side by side, something no national museum can offer. They also point to their expertise in conservation and argue that objects might be at risk in countries with fewer resources. Finally, some warn that returning one object will open the floodgates, emptying galleries of their most important collections.\n\nI find these arguments increasingly unconvincing. The idea of the universal museum is attractive, but it is difficult to defend when most of the world's population cannot afford to travel to London, Paris or New York to see their own heritage. The conservation argument, meanwhile, often relies on outdated assumptions: many of the countries requesting returns now have modern museums with highly trained staff. Nigeria, for example, has developed new facilities intended to house returned bronzes.\n\nThe 'floodgates' argument deserves more attention, but even here the evidence is weak. When institutions have returned objects, the result has rarely been empty galleries. Instead, restitution has often led to new partnerships: loans, joint exhibitions and research collaborations that benefit both sides. Some German museums that returned items to Namibia, for instance, now work with Namibian historians on exhibitions.\n\nThat is not to say that every claim is straightforward. Ownership can be genuinely unclear when an object passed through many hands, or when the community that created it no longer exists in its original form. In such cases, careful research into an object's history — known as provenance research — is essential, and it is expensive and slow. Governments should fund this work properly rather than leaving it to individual museums.\n\nUltimately, the debate is not only about objects but about who has the right to tell the story of a culture. A museum that returns an object does not lose its purpose. It gains the opportunity to become a place of dialogue rather than possession.",
  qs:[
   {q:"According to paragraph 1, some objects were taken when their owners",o:["agreed to sell them freely.","could not easily refuse.","had already left the area.","asked museums to protect them."],a:1},
   {q:"Supporters of 'universal' museums say these museums",o:["are cheaper to visit.","let visitors compare cultures.","employ more staff.","are older than national museums."],a:1},
   {q:"The writer's main objection to the universal museum idea is that",o:["such museums have too few objects.","most people cannot travel to see their own heritage there.","the buildings are poorly designed.","they focus only on art."],a:1},
   {q:"The writer mentions Nigeria to show that",o:["the conservation argument is outdated.","the floodgates argument is correct.","ownership is often unclear.","museums should buy more objects."],a:0},
   {q:"According to the writer, returning objects has often led to",o:["empty galleries.","new partnerships.","legal disputes.","higher ticket prices."],a:1},
   {h:"Questions 32–36 · YES / NO / NOT GIVEN",q:"All objects in Western museums were obtained illegally.",o:["YES","NO","NOT GIVEN"],a:1,e:"Some were purchased legitimately."},
   {q:"The 'floodgates' argument is supported by strong evidence.",o:["YES","NO","NOT GIVEN"],a:1,e:"the evidence is weak."},
   {q:"The ownership of some objects is genuinely difficult to establish.",o:["YES","NO","NOT GIVEN"],a:0},
   {q:"Governments should pay for provenance research.",o:["YES","NO","NOT GIVEN"],a:0},
   {q:"Visitor numbers fell at museums that returned objects.",o:["YES","NO","NOT GIVEN"],a:2},
   {h:"Questions 37–40 · Summary (A–H)",q:"The debate is about who has the right to ______ a culture's story.",o:BOX,a:3},
   {q:"A museum that returns an object does not lose its ______.",o:BOX,a:0},
   {q:"It can become a place of ______ …",o:BOX,a:1},
   {q:"… rather than ______.",o:BOX,a:2}]}
]},
{id:"W", name:"Writing", minutes:60, type:"write", tasks:[
 {title:"Task 1 (±20 menit · ≥150 kata)", min:150, weight:1,
  w:"The table shows the average number of minutes per day that teenagers in one country spent on five activities in 2010 and 2025.\n\nActivity — 2010 — 2025\nSocial media — 45 — 160\nHomework — 70 — 65\nSport and exercise — 60 — 35\nReading for pleasure — 30 — 15\nWatching television — 120 — 40\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words."},
 {title:"Task 2 (±40 menit · ≥250 kata)", min:250, weight:2,
  w:"In many large cities, young people find it increasingly difficult to afford a place to live.\n\nWhat are the causes of this problem, and what measures could governments take to solve it?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words."}]},
{id:"S", name:"Speaking", type:"speak", tasks:[
 {title:"Part 1 (4–5 menit)", talk:270, qs:["Let's talk about food. What kind of food do you enjoy most?","Do you prefer eating at home or eating out?","Has your diet changed in recent years?","How often do you use your mobile phone?","What do you mainly use it for?","What do you usually do at the weekend?","Did you do the same things at the weekend when you were a child?"]},
 {title:"Part 2 (persiapan 1 menit · bicara 2 menit)", prep:60, talk:120, s:"Describe a book you read that you found useful.\nYou should say:\n• what the book was\n• when you read it\n• what it was about\nand explain why you found it useful."},
 {title:"Part 3 (4–5 menit)", talk:270, qs:["Do people in your country read as much as they used to?","What are the advantages of e-books compared with printed books?","Should parents encourage children to read? How?","Will libraries still be important in the future?","Is it better to learn from books or from videos?"]}]}
]});
})();
