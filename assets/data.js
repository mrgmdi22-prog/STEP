// بنك الاختبار التشخيصي: أسئلة أصلية من تأليف أ. أحمد بن سالم. a = الإجابة الصحيحة (الأولى في القائمة وتُخلط عند العرض)
window.DIAG = {
 grammar: [
  {t:'tense', q:'By the time we arrived, the movie ____.', o:['had already started','already started','has already started','was already starting']},
  {t:'tense', q:'She ____ in Riyadh since 2019.', o:['has lived','lives','lived','is living']},
  {t:'cond', q:'If I ____ more time, I would learn another language.', o:['had','have','will have','would have']},
  {t:'passive', q:'The report ____ by the manager yesterday.', o:['was written','wrote','has written','is writing']},
  {t:'modal', q:'You ____ park here; it is forbidden.', o:["mustn't","don't have to","needn't",'might not']},
  {t:'relative', q:'The student ____ won the prize is my cousin.', o:['who','which','whose','whom']},
  {t:'prep', q:'He is very good ____ solving problems.', o:['at','in','on','for']},
  {t:'article', q:'She is ____ honest woman.', o:['an','a','the','(no article)']},
  {t:'compare', q:'This exam was ____ than the last one.', o:['more difficult','most difficult','difficulter','the more difficult']},
  {t:'wordform', q:'Her ____ to the team was very valuable.', o:['contribution','contribute','contributing','contributive']},
  {t:'reported', q:'She asked me where ____.', o:['I lived','did I live','do I live','I do live']},
  {t:'agree', q:'The number of students in the class ____ increased.', o:['has','have','are','were']},
  {t:'tense', q:'While I ____ dinner, the lights went out.', o:['was cooking','cooked','have cooked','cook']},
  {t:'cond', q:'If she ____ harder, she would have passed the exam.', o:['had studied','studied','studies','would study']},
  {t:'passive', q:'English ____ in many countries around the world.', o:['is spoken','speaks','is speaking','spoke']},
  {t:'modal', q:'You ____ have told me earlier; now it is too late.', o:['should','must','can','will']},
  {t:'relative', q:'This is the house ____ roof was damaged in the storm.', o:['whose','which','who','that']},
  {t:'prep', q:'She is interested ____ learning Chinese.', o:['in','on','at','about']},
  {t:'article', q:'He plays ____ guitar very well.', o:['the','a','an','(no article)']},
  {t:'compare', q:'Of all the students, Salem is ____.', o:['the tallest','taller','tallest','more tall']},
  {t:'wordform', q:'He answered all the questions ____.', o:['correctly','correct','correction','correctness']},
  {t:'reported', q:'She told me that she ____ the book the day before.', o:['had finished','finishes','has finished','finish']},
  {t:'agree', q:'Neither the teacher nor the students ____ ready for the test.', o:['are','is','was','has']},
  {t:"order", q:"Which sentence has the CORRECT WORD ORDER?", o:["Adam had obviously fallen asleep while sitting on the couch, but when asked about it later, he claimed he was simply meditating.","He claimed he was simply meditating, but when asked about it later, Adam had obviously fallen asleep while sitting on the couch.","Adam had obviously fallen asleep while sitting on the couch, he claimed he was simply meditating, but when asked about it later.","While sitting on the couch, but when asked about it later, he claimed he was simply meditating, Adam had obviously fallen asleep."]},
  {t:"order", q:"Which one of the following sentences has the CORRECT WORD ORDER?", o:["Peru is rated among the top three nations likely to be most affected by climate change in the world.","In the world affected by climate change, Peru likely to be the most top three nations is rated among.","Among the top three nations is most likely Peru rated to be change affected by climate in the world.","Climate change in the world is most likely to be affected by Peru rated among the top three nations"]},
  {t:"conj", q:"Steve's watch was not working properly, ____ he took it to a repair shop.", o:["so","but","because","while"]},
  {t:"conj", q:"The boys' mother told them to finish all of their breakfast, ____ they stuffed their mouths until their plates were empty.", o:["so","however","since","as"]},
  {t:"quest", q:"I do not understand this sentence. What ____?", o:["does this word mean","does mean this word","this word means","means this word"]},
  {t:"quest", q:"I don't know where ____ in this course.", o:["the lectures are given","are given the lectures","are the lectures given","the lectures given are"]},
  {t:"caps", q:"In which sentence is all CAPITALIZATION correct?", o:["Not all Muslims speak Arabic or are from the Middle East: Indonesia and Malaysia are two Asian countries with millions of citizens who practice Islam.","Not all muslims speak Arabic or are from the middle east; Indonesia and Malaysia are two asian countries with millions of Citizens who practice Islam.","Not all Muslims speak Arabic or are from the middle East; Indonesia and Malaysia are two Asian Countries with Millions of citizens who practice Islam.","Not all muslims speak Arabic or are from the Middle East; Indonesia and Malaysia are Two Asian Countries with millions of citizens who practice islam."]},
  {t:"caps", q:"In which sentence is all CAPITALIZATION correct?", o:["Among John's favorite places to travel were Malaysia, Morocco, and any exotic location with a nice, clean beach.","Among John's favorite places to travel were malaysia, morocco, and any exotic location with a nice, clean beach.","Among John's favorite places to travel were Malaysia, Morocco, and any Exotic Location with a nice, clean beach.","Among John's favorite Places to Travel were Malaysia, Morocco, and any exotic location with a nice, clean beach."]},
  {t:"errid", q:"Find the INCORRECT part of the sentence: I don't had enough money to buy a bus ticket, so I'll have to walk to school today.", o:["had","to buy","so","have to"]},
  {t:"errid", q:"Find the INCORRECT part of the sentence: Last night, Alia makes Vietnamese rice pudding with black-eyed peas for dessert.", o:["makes","with","for","dessert"]},
  {t:"punct", q:"In which of the following sentences is all PUNCTUATION correct?", o:["After all the exams are finished, who's going to be the first in the class?","After all, the exams are finished, whos going to be the first in the class.","After all the exams are finished, who's going to be the first in the class.","After all, the exam's are finished, whos' going to be the first in the class?"]},
  {t:"punct", q:"In which sentence is all PUNCTUATION correct?", o:["When I was younger, my father said my hair looked like a rat's nest.","When I was younger my father said my hair looked like a rat's nest.","When I was younger my father said, my hair looked like a rats nest.","When I was younger. My father said my hair looked like a rats' nest."]},
  {t:"pron", q:"A: Is it Rami's turn to start the game? B: No, it isn't. It's ____", o:["yours","you","you're","your"]},
  {t:"pron", q:"I'm sure you will all enjoy ____ in the course Physics 101. The teacher is great.", o:["yourselves","ourselves","yourself","yours"]},
  {t:"gerund", q:"People over forty need ____ regular check-ups at least once a year.", o:["to get","get","getting","that they get"]},
  {t:"gerund", q:"Go outside and ____ the gardener some water. He needs a break.", o:["bring","to bring","bringing","will bring"]},
  {t:"quant", q:"The computer costs so ____ money that the family decided not to buy it.", o:["much","most","more","many"]},
  {t:"quant", q:"I do not like university as ____ as I liked high school.", o:["much","plenty","many","more"]}
 ],
 vocab: [
  {t:'vocab', q:'The company decided to <b>postpone</b> the meeting.', o:['delay','cancel','start','record']},
  {t:'vocab', q:'Water is <b>scarce</b> in the desert.', o:['rare','dirty','expensive','deep']},
  {t:'vocab', q:'He is a <b>reliable</b> friend.', o:['someone you can trust','very rich','always late','very funny']},
  {t:'vocab', q:'The results were <b>significant</b>.', o:['important','unclear','false','old']},
  {t:'vocab', q:'The government tried to <b>mitigate</b> the effects of the flood.', o:['make them less serious','make them worse','predict them','ignore them']},
  {t:'vocab', q:'He was <b>reluctant</b> to answer.', o:['unwilling','eager','able','afraid']},
  {t:'vocab', q:'She gave a <b>concise</b> summary of the story.', o:['short and clear','very long','confusing','funny']},
  {t:'vocab', q:'The new rule will <b>enhance</b> safety.', o:['improve','reduce','test','explain']},
  {t:'vocab', q:'His <b>diligent</b> work impressed the manager.', o:['hard-working','careless','slow','expensive']},
  {t:'vocab', q:'It is <b>essential</b> to arrive on time.', o:['absolutely necessary','possible','boring','unusual']},
  {t:'vocab', q:'The workers tried to <b>conceal</b> the mistake.', o:['hide','repeat','fix quickly','announce']},
  {t:'vocab', q:'The audience was <b>astonished</b> by the news.', o:['very surprised','bored','angry','relaxed']}
 ],
 reading: [
  {p:'Many students believe that staying up late to study is the best way to prepare for an exam. However, researchers have found that sleep plays a key role in memory. During sleep, the brain organizes what we learned during the day and stores it for later. Students who sleep at least seven hours usually remember more than those who study all night. Therefore, experts advise students to review their notes in the evening and then go to bed early.',
   qs:[
    {t:'main', q:'What is the main idea of the passage?', o:['Sleep helps students remember what they study.','Students should never study at night.','Exams are harder in the evening.','The brain is inactive during sleep.']},
    {t:'detail', q:'According to the passage, students who sleep at least seven hours ____.', o:['usually remember more','study for longer','finish exams faster','take fewer notes']},
    {t:'rvocab', q:'In the passage, the word <b>key</b> is closest in meaning to ____.', o:['important','hidden','small','new']}
   ]},
  {p:'Tourism in small mountain villages has grown quickly in recent years. Visitors bring money, and many families now earn extra income by renting rooms. On the other hand, the villagers worry that the growing crowds may damage the environment and change their traditional way of life. Some villages have therefore limited the number of visitors in summer and asked tourists to respect local customs.',
   qs:[
    {t:'detail', q:'What worries the villagers?', o:['Crowds may harm nature and traditions.','There are too few visitors.','Room prices are too low.','Rooms are not available.']},
    {t:'infer', q:'Why have some villages limited visitors in summer?', o:['To protect nature and local culture','To raise room prices','Because of bad weather','Because families have left']},
    {t:'infer', q:"The writer's attitude to tourism is best described as ____.", o:['balanced','strongly opposed','completely positive','uninterested']}
   ]},
  {p:'Reading for pleasure has become less common among teenagers. A recent survey found that only one in five teenagers reads a book for fun every week, compared with almost half twenty years ago. Many say they are too busy with homework and social media. Yet teachers point out that regular reading improves vocabulary, concentration, and writing skills. Some schools have therefore introduced fifteen minutes of silent reading at the start of each day, and early results suggest that students\' test scores are slowly rising.',
   qs:[
    {t:'main', q:'What is the passage mainly about?', o:['The decline of reading for pleasure among teenagers and one possible remedy','Why social media is harmful','How to write better essays','The history of school libraries']},
    {t:'detail', q:'How many teenagers read a book for fun every week today?', o:['About one in five','Almost half','Most of them','Almost none']},
    {t:'infer', q:'What can be inferred about the schools that introduced silent reading?', o:['They believe daily reading can help students','They banned social media','They reduced homework','They closed their libraries']}
   ]}
 ],
 listening: [
  {k:'conv', L:[['A','Hi Sara, are you coming to the study group tomorrow?'],['B',"I'd love to, but I have a dentist appointment at four."],['A',"No problem. We're meeting at five in the library, not at the cafeteria."],['B','Great. Then I can make it. Should I bring anything?'],['A','Just your grammar notebook. And maybe some water.']],
   qs:[
    {t:'detail', q:'Why can Sara come to the meeting?', o:['It starts after her appointment.','The dentist cancelled.','It was moved to the morning.','She is free all day.']},
    {t:'detail', q:'Where will they meet?', o:['In the library','In the cafeteria','In a classroom','At the dentist']},
    {t:'detail', q:'What should Sara bring?', o:['Her grammar notebook','A dictionary','A laptop','Her lunch']}
   ]},
  {k:'lec', L:[['A','Good morning, everyone. This is a reminder about next week. The science fair, which was planned for Tuesday, has been moved to Thursday, because the hall will be used for an exam on Tuesday. Please remember that projects must be submitted by Wednesday afternoon. Students who miss the deadline will lose ten marks.']],
   qs:[
    {t:'detail', q:'When will the science fair be held now?', o:['On Thursday','On Tuesday','On Wednesday','On Monday']},
    {t:'detail', q:'Why was it moved?', o:['The hall will be used for an exam.','The teachers are away.','It is a holiday.','The projects are not ready.']},
    {t:'detail', q:'What happens to students who are late?', o:['They lose ten marks.','They repeat the project.','They leave the fair.','Nothing happens.']}
   ]},
  {k:'conv', L:[['A','Excuse me, does this bus go to the airport?'],['B','No, you need bus forty-two. This one goes to the city center.'],['A','Where can I catch it?'],['B','Across the road, in front of the pharmacy. It comes every twenty minutes.'],['A','Thank you. And how long does the trip take?'],['B','About half an hour, if there is no traffic.']],
   qs:[
    {t:'detail', q:'Which bus goes to the airport?', o:['Number forty-two','The bus the man is standing next to','Number twenty','Any bus']},
    {t:'detail', q:'Where is the bus stop?', o:['Across the road, in front of the pharmacy','Next to the airport','Inside the city center','Behind the station']},
    {t:'detail', q:'How long is the trip when there is no traffic?', o:['About thirty minutes','Twenty minutes','Forty-two minutes','One hour']}
   ]}
 ]
};
// بطاقات القواعد لكل موضوع (شرح أصلي مختصر)
window.TOPICS = {
 tense:{n:'الأزمنة',r:'اربط الزمن بكلمات الإشارة: since / for تعني المضارع التام (has lived)، by the time تعني الماضي التام (had started) للحدث الأسبق، yesterday / ago تعني الماضي البسيط.',e:'She has lived here since 2019. · By the time we arrived, the film had started.'},
 cond:{n:'الجمل الشرطية',r:'غير الواقعي في الحاضر: If + ماضي بسيط، would + مصدر. الممكن: If + مضارع، will + مصدر.',e:'If I had more time, I would travel. · If it rains, we will stay.'},
 passive:{n:'المبني للمجهول',r:'be + التصريف الثالث، ويتبع زمن الجملة: was written / is written / has been written.',e:'The report was written yesterday.'},
 modal:{n:'الأفعال الناقصة',r:'mustn\'t = ممنوع. don\'t have to / needn\'t = ليس لازماً. can / could / may / might درجات من الإمكان.',e:"You mustn't park here. · You don't have to come."},
 relative:{n:'أسماء الموصول',r:'who للشخص، which للشيء، whose للملكية، that للاثنين. بعد الفاعل المحذوف لا نكرر الضمير.',e:'The student who won the prize is my cousin.'},
 prep:{n:'حروف الجر',r:'تُحفظ مع الكلمة: good at، interested in، depend on، afraid of، different from. ادرسها كمجموعات لا كحروف منفردة.',e:'He is good at solving problems.'},
 article:{n:'أدوات التعريف',r:'a قبل الصوت الساكن، an قبل صوت متحرك (an honest، an hour). the لما هو معروف أو فريد.',e:'an honest woman · a university'},
 compare:{n:'المقارنة',r:'الكلمة القصيرة: taller than. الكلمة الطويلة: more difficult than. الأعلى: the tallest / the most difficult.',e:'This exam was more difficult than the last one.'},
 wordform:{n:'اشتقاق الكلمات',r:'انظر موقع الفراغ: بعد صفة الملكية (her / the) نضع اسماً، وبعد الفاعل فعلاً، وقبل الاسم صفة، وبعد الفعل ظرفاً.',e:'Her contribution was valuable.'},
 reported:{n:'الكلام المنقول',r:'في السؤال المنقول يعود ترتيب الجملة خبرياً (فاعل ثم فعل) ويرجع الزمن خطوة إلى الوراء.',e:'She asked me where I lived.'},
 agree:{n:'تطابق الفعل والفاعل',r:'The number of تعني مفرد. A number of تعني جمع. each / every / everyone تعني مفرد.',e:'The number of students has increased.'},
 vocab:{n:'المفردات',r:'تعلّم الكلمة داخل جملة، وخمّن معناها من السياق، وراجعها بعد يوم ثم ثلاثة أيام ثم أسبوع.',e:'postpone = delay · scarce = rare'},
 gerund:{n:"المصدر وصيغة ing",r:"بعد حروف الجر وبعد enjoy / finish / keep / avoid نستعمل ing. وبعد want / need / decide / ask someone نستعمل to + مصدر. وبعد الأفعال الناقصة وlet / make يأتي المصدر بلا to.",e:"enjoy reading · want to go · should eat"},
 quest:{n:"تكوين السؤال والأفعال المساعدة",r:"الفعل المساعد يتبع الزمن: Do / Does للمضارع، Did للماضي، وبعده المصدر. وفي السؤال غير المباشر يعود الترتيب خبرياً (where the lectures are given).",e:"Does she still live here? · Where did you learn it?"},
 conj:{n:"أدوات الربط",r:"because / since للسبب، so للنتيجة، but / although للتناقض، while للتزامن، neither … nor وeither … or وboth … and أزواج ثابتة، in addition للإضافة.",e:"He was tired, so he slept. · He eats neither meat nor fish."},
 pron:{n:"الضمائر",r:"ضمائر الفاعل I / he، والمفعول me / him، وصفات الملكية my / his، والملكية المستقلة mine / his (بلا اسم بعدها)، والانعكاسية myself / themselves. ولا وجود لـ theirselves.",e:"It is mine. · They blamed themselves."},
 quant:{n:"أدوات الكمية",r:"many / a few مع المعدود، much / a little مع غير المعدود، a lot of مع النوعين. any في النفي والسؤال غالباً، وsome في الإثبات.",e:"not much money · a few hours · any parking spaces"},
 order:{n:"ترتيب الكلمات",r:"ابدأ بالجملة الطبيعية: فاعل ثم فعل ثم مفعول ثم مكان ثم زمان. ظروف التكرار (never, always) تأتي قبل الفعل الرئيس. استبعد الخيارات التي تفصل الفعل عن مفعوله.",e:"I never drink Pepsi late at night."},
 errid:{n:"تحديد الخطأ",r:"افحص كل جزء: الزمن مع كلمة الزمن، وتطابق الفعل مع الفاعل، وعدم تكرار الفاعل (My father he)، وصيغة الفعل بعد الأفعال الناقصة.",e:"Last night Alia made … (not makes)"},
 caps:{n:"الحروف الكبيرة",r:"تبدأ بحرف كبير: أول الجملة، وI، وأسماء الأشخاص والأماكن والدول واللغات والجنسيات والأديان، والأيام والشهور. أما الفصول والمواد الدراسية العامة فلا.",e:"Muslims · the Middle East · February · summer"},
 punct:{n:"علامات الترقيم",r:"الفاصلة بعد العبارة الافتتاحية وبين عناصر القائمة، وعلامة الاستفهام تنهي السؤال، والفاصلة العليا للملكية (Ahmad's son) وللاختصار (who's).",e:"After the exams finish, who's going to win?"},
 main:{n:'الفكرة الرئيسة',r:'الفكرة الرئيسة تغطي النص كله لا جزءاً منه. اقرأ أول جملة وآخر جملة ثم استبعد الخيارات الضيقة.',e:''},
 detail:{n:'التفاصيل',r:'ارجع إلى النص وابحث عن الكلمة المفتاحية في السؤال، والإجابة تأتي غالباً بصياغة مختلفة (مرادف).',e:''},
 rvocab:{n:'معنى الكلمة في النص',r:'عوّض الخيار مكان الكلمة في الجملة. المعنى الصحيح هو الذي يبقي الجملة سليمة.',e:''},
 infer:{n:'الاستنتاج',r:'الإجابة لا تُذكر حرفياً. اسأل: ماذا يعني هذا؟ ولا تأخذ خياراً متطرفاً (كل / أبداً) إلا بدليل.',e:''}
};
