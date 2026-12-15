// Word Smart Stories: 100 words (101-200) and 12 stories.
// Word line: headword | pos | Bangla meaning | English meaning | synonyms (comma) | example (*form*) | Bangla example
const WS_WORD_LINES = `
Augment|v|বৃদ্ধি করা, বাড়ানো|to make something larger|increase,boost,expand|She took a part-time job to *augment* her income.|সে আয় বাড়ানোর জন্য একটা খণ্ডকালীন কাজ নিল।
Auspicious|adj|শুভ, শুভলক্ষণযুক্ত|promising good luck|favorable,promising,fortunate|Today is an *auspicious* day to start a new business.|নতুন ব্যবসা শুরু করার জন্য আজ একটা শুভ দিন।
Austere|adj|সাদাসিধে, কঠোর|plain and strict|stern,plain,severe|He lives an *austere* life in a tiny room.|সে ছোট একটা ঘরে সাদাসিধে জীবন কাটায়।
Autocratic|adj|স্বৈরাচারী, একনায়কসুলভ|ruling with total power|dictatorial,tyrannical,domineering|Nobody liked the *autocratic* manager who ignored every opinion.|কেউ ওই স্বৈরাচারী ম্যানেজারকে পছন্দ করত না, যে কারও মত শুনত না।
Autonomous|adj|স্বায়ত্তশাসিত, স্বাধীন|self-governing|independent,self-ruling,sovereign|The university is an *autonomous* body.|বিশ্ববিদ্যালয়টি একটি স্বায়ত্তশাসিত প্রতিষ্ঠান।
Avarice|n|অতিরিক্ত অর্থলোভ|extreme greed for wealth|greed,cupidity,covetousness|His *avarice* made him forget his own family.|তার অর্থলোভ তাকে নিজের পরিবারকেও ভুলিয়ে দিল।
Avow|v|প্রকাশ্যে স্বীকার বা ঘোষণা করা|to admit or declare openly|declare,confess,admit|He *avowed* his love for music.|সে গানের প্রতি তার ভালোবাসা প্রকাশ্যে স্বীকার করল।
Avuncular|adj|কাকার মতো স্নেহশীল|kind and friendly like an uncle|kindly,fatherly,genial|The old teacher gave us *avuncular* advice.|বুড়ো শিক্ষক আমাদের কাকার মতো স্নেহে উপদেশ দিলেন।
Awry|adj|এলোমেলো, ভেস্তে যাওয়া|off course or wrong|amiss,askew,wrong|Our plans went *awry* when it rained.|বৃষ্টি হতেই আমাদের পরিকল্পনা ভেস্তে গেল।
Axiom|n|স্বতঃসিদ্ধ সত্য|a rule accepted as true|principle,maxim,truism|"Honesty is the best policy" is an old *axiom*.|"সততাই সর্বোত্তম পন্থা" একটি পুরোনো স্বতঃসিদ্ধ কথা।
Banal|adj|অতি সাধারণ, গতানুগতিক|boring and unoriginal|trite,ordinary,dull|The film had a *banal* story.|সিনেমাটার গল্প ছিল একদম গতানুগতিক।
Bane|n|কষ্ট বা সর্বনাশের মূল কারণ|a cause of trouble|curse,scourge,burden|Mosquitoes are the *bane* of summer evenings.|গ্রীষ্মের সন্ধ্যায় মশাই সবচেয়ে বড় যন্ত্রণা।
Bastion|n|সুরক্ষিত দুর্গ বা শক্ত ঘাঁটি|a strong defended place|stronghold,fortress,citadel|The library is a *bastion* of silence.|লাইব্রেরি নীরবতার এক শক্ত ঘাঁটি।
Beget|v|জন্ম দেওয়া, সৃষ্টি করা|to cause or produce|produce,cause,create|Violence only *begets* more violence.|সহিংসতা শুধু আরও সহিংসতার জন্ম দেয়।
Belabor|v|একই কথা বারবার বাড়িয়ে বলা|to go on about something too long|overdo,harp on,overstate|Please do not *belabor* the point.|দয়া করে একই কথা আর বারবার বলো না।
Beleaguer|v|চারপাশ থেকে ঘেরাও বা উত্ত্যক্ত করা|to surround or trouble constantly|harass,besiege,torment|The minister was *beleaguered* by reporters.|মন্ত্রী সাংবাদিকদের প্রশ্নে ঘেরাও হয়ে গেলেন।
Belie|v|মিথ্যে প্রমাণ করা, বিপরীত দেখানো|to give a false impression of|contradict,disprove,misrepresent|His smile *belied* his sadness.|তার হাসি তার কষ্টকে মিথ্যে প্রমাণ করল।
Belittle|v|ছোট বা তুচ্ছ করা|to make someone seem unimportant|disparage,demean,undervalue|Never *belittle* someone's honest effort.|কারও সৎ চেষ্টাকে কখনো ছোট করো না।
Belligerent|adj|ঝগড়াটে, মারমুখী|hostile and aggressive|aggressive,hostile,combative|The *belligerent* man started shouting.|ঝগড়াটে লোকটা চিৎকার শুরু করল।
Bemused|adj|বিভ্রান্ত, হতবুদ্ধি|puzzled and confused|puzzled,confused,baffled|I felt *bemused* by the strange question.|অদ্ভুত প্রশ্নটা শুনে আমি হতবুদ্ধি হয়ে গেলাম।
Benefactor|n|হিতৈষী দাতা|a person who gives help or money|patron,donor,supporter|A kind *benefactor* paid my tuition fees.|এক সদয় হিতৈষী আমার পড়ার খরচ দিয়ে দিলেন।
Beneficiary|n|সুবিধাভোগী|a person who receives a benefit|recipient,inheritor,payee|She is the *beneficiary* of her uncle's will.|সে তার চাচার উইলের সুবিধাভোগী।
Benevolent|adj|দয়ালু ও পরোপকারী|kind and generous|kind,generous,charitable|My grandmother is a *benevolent* woman.|আমার দাদি খুবই দয়ালু মানুষ।
Benign|adj|ক্ষতিকর নয় এমন, কোমল|harmless or gentle|harmless,gentle,kindly|The doctor said the lump was *benign*.|ডাক্তার বললেন চাকাটা ক্ষতিকর নয়।
Bequest|n|উইলের মাধ্যমে রেখে যাওয়া দান|something left in a will|legacy,inheritance,endowment|He received a small *bequest* from his aunt.|সে তার খালার কাছ থেকে উইলে সামান্য কিছু পেল।
Bereaved|adj|শোকসন্তপ্ত, স্বজনহারা|having lost a loved one|grieving,mourning,sorrowing|The *bereaved* family sat in silence.|শোকাহত পরিবারটি নীরবে বসে রইল।
Beset|v|চারদিক থেকে ঘিরে ধরা, বিপদে ফেলা|to trouble from all sides|plague,trouble,surround|The project was *beset* by delays.|প্রকল্পটা নানা দেরিতে জর্জরিত ছিল।
Blasphemy|n|অবমাননা, পবিত্র কিছুর অসম্মান|disrespect toward something held sacred|sacrilege,irreverence,profanity|The king's guards treated every joke about him as *blasphemy*.|রাজার প্রহরীরা তাকে নিয়ে প্রতিটি রসিকতাকে অবমাননা ভাবত।
Blatant|adj|স্পষ্ট ও নির্লজ্জ|obvious and shameless|obvious,flagrant,shameless|That was a *blatant* lie.|ওটা ছিল নির্লজ্জ মিথ্যে।
Blight|n|ক্ষতিকর রোগ বা অভিশাপ|something that spoils or destroys|plague,curse,ruin|Pollution is a *blight* on our city.|দূষণ আমাদের শহরের জন্য এক অভিশাপ।
Blithe|adj|নির্বিকার, উদ্বেগহীন|carefree and casual|carefree,cheerful,untroubled|She gave a *blithe* wave and walked away.|সে নির্বিকার হাত নেড়ে চলে গেল।
Bourgeois|adj|মধ্যবিত্ত বা বিত্তবান শ্রেণির (প্রায়ই অবজ্ঞায়)|typical of the comfortable middle class|middle-class,conventional,materialistic|He mocked the *bourgeois* love of expensive things.|সে দামি জিনিসের প্রতি বিত্তবান শ্রেণির মোহ নিয়ে ঠাট্টা করল।
Bovine|adj|গরুসংক্রান্ত; ধীর ও জড়|like a cow; slow and dull|cow-like,sluggish,dull|A *bovine* herd crossed the road slowly.|একপাল গরু ধীরে ধীরে রাস্তা পার হলো।
Brevity|n|সংক্ষিপ্ততা|shortness|shortness,conciseness,briefness|The speech was praised for its *brevity*.|বক্তৃতাটা সংক্ষিপ্ত বলে প্রশংসা পেল।
Broach|v|আলোচনার জন্য কোনো বিষয় তোলা|to raise a subject for discussion|raise,introduce,suggest|I will *broach* the subject at dinner.|আমি রাতের খাবারের সময় বিষয়টা তুলব।
Bucolic|adj|গ্রাম্য, পল্লীসুলভ|relating to country life|rural,rustic,pastoral|They enjoyed a *bucolic* holiday in the village.|তারা গ্রামে এক পল্লীসুলভ ছুটি কাটাল।
Bureaucracy|n|আমলাতন্ত্র|a system of strict official rules|red tape,officialdom,administration|Too much *bureaucracy* delays every project.|অতিরিক্ত আমলাতন্ত্র প্রতিটা প্রকল্প দেরি করায়।
Burgeon|v|দ্রুত বেড়ে ওঠা|to grow quickly|flourish,expand,thrive|Small businesses *burgeon* in this area.|এই এলাকায় ছোট ব্যবসা দ্রুত বাড়ছে।
Burlesque|n|প্রহসন, ব্যঙ্গনাট্য|a comic imitation that mocks|parody,spoof,mockery|The play was a *burlesque* of court life.|নাটকটা ছিল দরবারি জীবনের এক প্রহসন।
Cacophony|n|কর্কশ শব্দের হট্টগোল|a harsh mixture of sounds|din,racket,clamor|A *cacophony* of horns filled the street.|রাস্তাজুড়ে হর্নের কর্কশ হট্টগোল।
Cadence|n|সুরের ছন্দ, স্বরের ওঠানামা|the rhythm of speech or music|rhythm,lilt,beat|I love the *cadence* of her voice.|আমি তার কণ্ঠের সুরের ছন্দ ভালোবাসি।
Cajole|v|মিষ্টি কথায় রাজি করানো|to persuade with flattery|coax,persuade,wheedle|He *cajoled* his brother into helping.|সে মিষ্টি কথায় ভাইকে সাহায্য করতে রাজি করাল।
Callow|adj|অনভিজ্ঞ, কাঁচা|young and inexperienced|inexperienced,immature,green|He was a *callow* driver on his first long trip.|প্রথম দূরের সফরে সে ছিল এক কাঁচা চালক।
Candor|n|অকপটতা, স্পষ্টবাদিতা|honest and open speech|honesty,frankness,openness|I appreciate your *candor*.|তোমার অকপটতার আমি প্রশংসা করি।
Capitalism|n|পুঁজিবাদ|an economic system of private ownership|free enterprise,market economy|Many nations adopted *capitalism* after the war.|যুদ্ধের পর অনেক দেশ পুঁজিবাদ গ্রহণ করল।
Capitulate|v|আত্মসমর্পণ করা, হার মানা|to give up or surrender|surrender,yield,submit|The rebels refused to *capitulate*.|বিদ্রোহীরা আত্মসমর্পণ করতে রাজি হলো না।
Capricious|adj|খামখেয়ালি, অস্থিরমতি|changing mood without reason|fickle,whimsical,unpredictable|The weather here is *capricious* in spring.|এখানে বসন্তের আবহাওয়া খামখেয়ালি।
Caricature|n|ব্যঙ্গচিত্র|an exaggerated drawing that mocks|cartoon,parody,satire|The paper printed a *caricature* of the mayor.|পত্রিকাটা মেয়রের একটা ব্যঙ্গচিত্র ছাপল।
Castigate|v|কঠোর ভর্ৎসনা করা|to criticize severely|rebuke,reprimand,scold|The coach *castigated* the team after the loss.|হারের পর কোচ দলকে কঠোর ভর্ৎসনা করলেন।
Catalyst|n|পরিবর্তনের অনুঘটক|something that causes change|spark,stimulus,trigger|The speech was a *catalyst* for reform.|বক্তৃতাটা সংস্কারের অনুঘটক হয়ে উঠল।
Categorical|adj|দ্ব্যর্থহীন, নিঃশর্ত|absolute and clear|absolute,definite,unqualified|She gave a *categorical* denial.|সে সরাসরি দ্ব্যর্থহীন অস্বীকার করল।
Catharsis|n|আবেগের মুক্তি|release of strong emotion|release,purging,relief|Crying gave him a sense of *catharsis*.|কান্না তাকে আবেগের মুক্তি দিল।
Catholic|adj|বিস্তৃত, সর্বজনীন (ছোট c)|wide-ranging in taste or interest|broad,universal,wide-ranging|He has *catholic* tastes in music.|গানে তার রুচি বিস্তৃত।
Caustic|adj|তীব্র ব্যঙ্গাত্মক|bitingly sarcastic|sarcastic,biting,acerbic|Her *caustic* remarks hurt everyone.|তার তীক্ষ্ণ ব্যঙ্গ সবাইকে আঘাত করত।
Celibacy|n|ব্রহ্মচর্য, বিয়ে না করে থাকা|the state of staying unmarried|chastity,abstinence,singleness|He chose *celibacy* to focus on his research.|গবেষণায় মন দিতে সে অবিবাহিত থাকার পথ বেছে নিল।
Censure|v|তীব্র নিন্দা করা|to criticize formally and strongly|condemn,criticize,denounce|The committee *censured* him for the error.|কমিটি ভুলের জন্য তাকে তীব্র নিন্দা করল।
Cerebral|adj|বুদ্ধিনির্ভর, মস্তিষ্কসংক্রান্ত|intellectual rather than emotional|intellectual,thoughtful,analytical|Chess is a *cerebral* game.|দাবা এক বুদ্ধিনির্ভর খেলা।
Chagrin|n|হতাশা মেশানো লজ্জা বা বিরক্তি|annoyance and embarrassment|embarrassment,annoyance,dismay|To his *chagrin*, he missed the bus.|হতাশ হয়ে সে দেখল বাসটা মিস হয়ে গেছে।
Charisma|n|আকর্ষণীয় ব্যক্তিত্ব|a powerful personal charm|charm,magnetism,appeal|The leader's *charisma* drew huge crowds.|নেতার আকর্ষণীয় ব্যক্তিত্ব বিশাল ভিড় টানত।
Charlatan|n|ভণ্ড, হাতুড়ে|a fraud who pretends to have skill|fraud,quack,impostor|The *charlatan* sold fake medicine.|ভণ্ডটা নকল ওষুধ বিক্রি করত।
Chasm|n|গভীর ফাটল, বড় ব্যবধান|a deep gap|gulf,gap,abyss|A wide *chasm* separated their views.|তাদের মতের মধ্যে বিরাট ব্যবধান ছিল।
Chastise|v|বকাঝকা বা শাসন করা|to scold severely|scold,rebuke,reprimand|Mother *chastised* me for lying.|মিথ্যে বলার জন্য মা আমাকে বকলেন।
Chicanery|n|ধূর্ততা, চালাকিপূর্ণ প্রতারণা|clever trickery|trickery,deception,fraud|He won the case through legal *chicanery*.|সে আইনি চালাকি করে মামলা জিতল।
Chimera|n|অলীক কল্পনা|an unrealistic dream|illusion,fantasy,fancy|Getting rich overnight is a *chimera*.|রাতারাতি ধনী হওয়া এক অলীক কল্পনা।
Choleric|adj|রগচটা, বদমেজাজি|easily angered|bad-tempered,irritable,hot-tempered|My *choleric* uncle shouts at everything.|আমার রগচটা চাচা সব কিছুতেই চেঁচান।
Chronic|adj|দীর্ঘস্থায়ী, পুরোনো|lasting a long time|persistent,long-lasting,constant|She suffers from *chronic* back pain.|সে দীর্ঘদিনের কোমরব্যথায় ভুগছে।
Circuitous|adj|ঘুরপথের, প্যাঁচানো|long and indirect|roundabout,indirect,winding|We took a *circuitous* road to the village.|আমরা গ্রামে যেতে ঘুরপথ ধরলাম।
Circumlocution|n|ঘুরিয়ে-পেঁচিয়ে বলা|using too many words to avoid being direct|wordiness,evasion,verbosity|His *circumlocution* hid the simple truth.|তার ঘোরানো কথা সহজ সত্যটা আড়াল করল।
Circumscribe|v|সীমাবদ্ধ করা|to limit strictly|restrict,limit,confine|Strict rules *circumscribe* our freedom.|কড়া নিয়ম আমাদের স্বাধীনতা সীমিত করে।
Circumspect|adj|সতর্ক, বিবেচক|careful about risks|cautious,careful,prudent|Be *circumspect* before you sign any paper.|কোনো কাগজে সই করার আগে সতর্ক হও।
Circumvent|v|আইন বা বাধা এড়িয়ে যাওয়া|to find a way around|bypass,evade,sidestep|They tried to *circumvent* the tax rules.|তারা কর-নিয়ম এড়িয়ে যাওয়ার চেষ্টা করল।
Civil|adj|ভদ্র; নাগরিক সংক্রান্ত|polite and respectful|polite,courteous,well-mannered|Please stay *civil* during the debate.|বিতর্কের সময় ভদ্র থাকুন।
Clemency|n|দয়া, ক্ষমা|mercy toward an offender|mercy,leniency,forgiveness|The judge showed *clemency* to the young thief.|বিচারক তরুণ চোরকে দয়া দেখালেন।
Cliché|n|গতানুগতিক বুলি|an overused phrase or idea|platitude,stereotype,banality|"Time is money" is a *cliché*.|"সময়ই টাকা" একটা গতানুগতিক বুলি।
Clique|n|সংকীর্ণ দল, গোষ্ঠী|a small closed group|coterie,faction,circle|A small *clique* controlled the club.|ছোট একটা চক্র ক্লাবটা নিয়ন্ত্রণ করত।
Coalesce|v|একত্রিত হওয়া, মিলে যাওয়া|to come together as one|merge,unite,combine|Small groups *coalesced* into one movement.|ছোট ছোট দল মিলে একটা আন্দোলন হয়ে উঠল।
Coerce|v|জোর করে বাধ্য করা|to force someone to act|force,compel,pressure|They tried to *coerce* him into signing.|তারা তাকে সই করতে বাধ্য করার চেষ্টা করল।
Cogent|adj|যুক্তিপূর্ণ ও বিশ্বাসযোগ্য|clear and convincing|convincing,persuasive,compelling|She made a *cogent* argument.|সে একটা যুক্তিপূর্ণ বক্তব্য রাখল।
Cognitive|adj|জ্ঞানগত, চিন্তাসংক্রান্ত|relating to thinking and learning|mental,intellectual,perceptual|Reading improves *cognitive* skills.|পড়া চিন্তার দক্ষতা বাড়ায়।
Cognizant|adj|সচেতন, অবগত|aware of something|aware,conscious,informed|I am *cognizant* of the risks.|আমি ঝুঁকিগুলো সম্পর্কে সচেতন।
Coherent|adj|সুসংগত, স্পষ্ট|logical and clear|logical,clear,consistent|His speech was clear and *coherent*.|তার বক্তৃতা ছিল স্পষ্ট ও সুসংগত।
Colloquial|adj|কথ্য ভাষার|used in everyday speech|informal,conversational,casual|"Wanna" is a *colloquial* word.|"Wanna" একটা কথ্য শব্দ।
Collusion|n|গোপন আঁতাত|secret cooperation to cheat|conspiracy,plot,connivance|They worked in *collusion* to cheat.|তারা ঠকানোর জন্য গোপন আঁতাত করেছিল।
Commensurate|adj|সমানুপাতিক, সামঞ্জস্যপূর্ণ|matching in size or degree|proportionate,equivalent,matching|Pay should be *commensurate* with the work.|বেতন কাজের সাথে সামঞ্জস্যপূর্ণ হওয়া উচিত।
Compelling|adj|দারুণ আকর্ষণীয় বা অকাট্য|very convincing or gripping|gripping,persuasive,riveting|The thriller had a *compelling* plot.|থ্রিলারটার গল্প ছিল দারুণ আকর্ষণীয়।
Compendium|n|সংক্ষিপ্ত সারসংগ্রহ|a short collection of information|digest,summary,collection|This book is a *compendium* of folk tales.|বইটা লোককথার একটা সারসংগ্রহ।
Complacent|adj|আত্মতুষ্ট|too satisfied with oneself|smug,self-satisfied,unconcerned|Do not become *complacent* after one win.|একটা জয়ের পর আত্মতুষ্ট হয়ো না।
Complement|v|পরিপূরক হওয়া, পূর্ণ করা|to complete or improve something|complete,enhance,round out|Rice *complements* the curry perfectly.|ভাত তরকারির পুরো পরিপূরক।
Complicity|n|অপরাধে সহযোগিতা|being involved in wrongdoing|involvement,collusion,participation|His *complicity* in the fraud was proven.|প্রতারণায় তার সহযোগিতা প্রমাণ হলো।
Comprehensive|adj|পূর্ণাঙ্গ, বিস্তৃত|complete and covering everything|thorough,complete,extensive|She wrote a *comprehensive* report.|সে একটা পূর্ণাঙ্গ প্রতিবেদন লিখল।
Comprise|v|গঠিত হওয়া, অন্তর্ভুক্ত করা|to be made up of|include,consist of,contain|The team *comprises* eleven players.|দলটা এগারোজন খেলোয়াড় নিয়ে গঠিত।
Conciliatory|adj|মীমাংসামূলক, সন্ধিপ্রিয়|intended to make peace|peaceable,appeasing,placating|He spoke in a *conciliatory* tone.|সে মীমাংসার সুরে কথা বলল।
Concise|adj|সংক্ষিপ্ত অথচ পূর্ণ|short but complete|brief,succinct,compact|Write a *concise* summary.|একটা সংক্ষিপ্ত সারাংশ লেখো।
Concord|n|মিল, সম্প্রীতি|agreement and harmony|harmony,agreement,unity|The two villages lived in *concord*.|দুই গ্রাম সম্প্রীতিতে বাস করত।
Concurrent|adj|সমকালীন, একসাথে ঘটমান|happening at the same time|simultaneous,coinciding,parallel|He held two *concurrent* jobs.|সে একসাথে দুটো কাজ করত।
Condescend|v|নিজেকে বড় ভেবে ছোটদের প্রতি অবজ্ঞা করা|to treat others as inferior|patronize,look down on,stoop|She never *condescends* to her juniors.|সে কখনো জুনিয়রদের ছোট ভেবে কথা বলে না।
Condone|v|অন্যায় মেনে নেওয়া বা ক্ষমার চোখে দেখা|to accept wrong behavior|excuse,overlook,forgive|We cannot *condone* cheating.|আমরা নকল করাকে মেনে নিতে পারি না।
Conducive|adj|সহায়ক, অনুকূল|making something likely to happen|helpful,favorable,beneficial|A quiet room is *conducive* to study.|শান্ত ঘর পড়ার জন্য অনুকূল।
Confluence|n|নদীর মোহনা, মিলনস্থল|a place where rivers meet|junction,meeting,merging|The city grew at the *confluence* of two rivers.|শহরটা দুই নদীর মোহনায় গড়ে উঠেছিল।
Congenial|adj|মনোরম, বন্ধুত্বপূর্ণ|pleasant and friendly|pleasant,friendly,agreeable|We spent a *congenial* evening together.|আমরা একসাথে এক মনোরম সন্ধ্যা কাটালাম।
`;

// Story text: {headword|form} marks a target word (form is optional when it equals the headword).
const WS_STORIES = [
  { id: "s1", kind: "core", title: "The Hostel Letter", genre: "Romance",
    words: "auspicious augment austere autocratic autonomous avarice avow avuncular awry axiom",
    en: "On an {auspicious} Friday, Nila began tutoring children to {augment} her small allowance. Her hostel life was {austere}, and the {autocratic} warden controlled every hour of it. Still, Kaka, the {avuncular} canteen owner, secretly carried notes between her and Sabbir. Everything went {awry} the day the warden caught one. Nila felt no {avarice} for money or fame; she only wanted to be {autonomous} in matters of her own heart. So she chose to {avow} the truth. The warden read the note in silence, then smiled sadly. \"It is an old {axiom},\" he said. \"Honest love finds a way. My wife used to say it.\"",
    bn: "এক শুভ শুক্রবারে নীলা ছোট বাচ্চাদের পড়াতে শুরু করল, হাতখরচ একটু বাড়ানোর জন্য। হোস্টেলের জীবন ছিল কঠোর আর সাদাসিধে, আর স্বৈরাচারী ওয়ার্ডেন প্রতিটা ঘণ্টা নিজের হাতে চালাতেন। তবু ক্যান্টিনের মালিক কাকার মতো স্নেহশীল কাকা গোপনে তার আর সাব্বিরের মধ্যে চিঠি আনা-নেওয়া করতেন। যেদিন ওয়ার্ডেন একটা চিঠি ধরে ফেললেন, সব এলোমেলো হয়ে গেল। নীলার টাকা বা নামের কোনো লোভ ছিল না, সে শুধু নিজের মনের ব্যাপারে স্বাধীন হতে চেয়েছিল। তাই সে সত্যিটা স্বীকার করে নিল। ওয়ার্ডেন নীরবে চিঠিটা পড়লেন, তারপর বিষণ্ণ হেসে বললেন, \"এটা এক পুরোনো স্বতঃসিদ্ধ কথা। সত্যিকারের ভালোবাসা পথ খুঁজে নেয়। আমার স্ত্রী বলত।\"" },
  { id: "s2", kind: "core", title: "Handprint in the Dust", genre: "Ghost",
    words: "banal bane bastion beget belabor beleaguer belie belittle belligerent bemused",
    en: "The old school library was a {bastion} of silence, and Rafi found it {banal} until the night he stayed late. A {belligerent} whisper filled the room: \"Leave my book!\" Rafi was {bemused}, then terrified. In the morning he told his friends the story again and again, {belabor|belaboring} every detail, but they began to {belittle} him. \"Exam stress has {beleaguer|beleaguered} your mind,\" they laughed. Yet the dust on the shelf {belie|belied} their words: a small handprint lay on it. Fear will {beget} more fear, and curiosity was the {bane} of his peace. That night, Rafi went back.",
    bn: "পুরোনো স্কুলের লাইব্রেরি ছিল নীরবতার এক দুর্গ, রাফির কাছে সেটা একঘেয়ে, যতদিন না সে এক রাতে দেরি করে থাকল। ঘরজুড়ে ঝগড়াটে এক ফিসফিস: \"আমার বই ছেড়ে দাও!\" রাফি প্রথমে হতবুদ্ধি, তারপর আতঙ্কিত। সকালে সে বন্ধুদের কাছে ঘটনাটা খুঁটিনাটিসহ বারবার বলল, কিন্তু তারা তাকে তুচ্ছ করতে লাগল। \"পরীক্ষার চাপে তোর মাথা ঘেরাও হয়ে আছে,\" হেসে বলল তারা। অথচ তাকের ধুলোয় একটা ছোট হাতের ছাপ তাদের কথা মিথ্যে প্রমাণ করল। ভয় আরও ভয়ের জন্ম দেয়, আর কৌতূহল ছিল তার শান্তির সর্বনাশ। সে রাতে রাফি আবার ফিরে গেল।" },
  { id: "s3", kind: "core", title: "Nani's Last Gift", genre: "Emotional",
    words: "benefactor beneficiary benevolent benign bequest bereaved beset blasphemy blatant blight",
    en: "After the flood, a {blight} settled on our village. Nani, a {benevolent} woman, still shared her last rice with strangers. The landlord, a {blatant} crook, called every complaint against him {blasphemy}, and soon we were {beset} by debts. When Nani died, we were {bereaved} and broke. Then a letter came: a {benefactor}, whom Nani had once fed, had left a {bequest} in her name. I, her only {beneficiary}, expected gold. Inside was a small tin box and a note: \"Be {benign} to the hungry, as she was.\" The next week, I opened a tiny kitchen.",
    bn: "বন্যার পর আমাদের গ্রামের ওপর যেন এক অভিশাপ নেমে এল। দয়ালু নানি তবু নিজের শেষ ভাতটুকু অচেনা মানুষের সাথেও ভাগ করে খেতেন। জমিদার ছিল এক নির্লজ্জ ঠগ; তার বিরুদ্ধে যেকোনো অভিযোগকেই সে অবমাননা বলত, আর আমরা দেনার জালে জড়িয়ে পড়লাম। নানি মারা গেলে আমরা শোকাহত আর নিঃস্ব। তারপর এল এক চিঠি: নানি একদিন যাকে খাইয়েছিলেন, সেই এক হিতৈষী তাঁর নামে কিছু রেখে গেছেন। তাঁর একমাত্র সুবিধাভোগী হিসেবে আমি ভেবেছিলাম সোনা পাব। ভেতরে ছিল ছোট এক টিনের বাক্স আর একটা চিরকুট: \"ক্ষুধার্তদের প্রতি কোমল হয়ো, নানির মতো।\" পরের সপ্তাহে আমি একটা ছোট রান্নাঘর খুললাম।" },
  { id: "s4", kind: "core", title: "Where Is the Wi-Fi?", genre: "Comedy",
    words: "blithe bourgeois bovine brevity broach bucolic bureaucracy burgeon burlesque cacophony",
    en: "Tonmoy, a {bourgeois} city boy, arrived in the {bucolic} village with a {blithe} smile. He {broach|broached} the matter with the chairman in {brevity}: \"Where is the Wi-Fi?\" The reply was a {cacophony} of roosters at four in the morning, and a {bovine} visitor who sat calmly at his door. The chairman's office, with its {bureaucracy}, was a {burlesque} of its own: one form was needed to see another form. Yet slowly his love for the place began to {burgeon}. Two years later he had not left, and his Wi-Fi was named \"Polli\".",
    bn: "শহুরে বুর্জোয়া ছেলে তন্ময় নিশ্চিন্ত হাসি নিয়ে গ্রামে এল। সে চেয়ারম্যানের কাছে সংক্ষেপে প্রশ্নটা তুলল: \"ওয়াইফাই কোথায়?\" জবাবে ভোর চারটায় মোরগের হট্টগোল তাকে জাগিয়ে দিল, আর একটা গরু শান্ত ভঙ্গিতে তার দরজায় এসে বসে রইল। চেয়ারম্যানের অফিসের আমলাতন্ত্র ছিল নিজেই এক প্রহসন: একটা ফর্ম দেখতে আরেকটা ফর্ম লাগে। তবু ধীরে ধীরে জায়গাটার প্রতি তন্ময়ের ভালোবাসা বাড়তে লাগল। দুই বছর পরও সে যায়নি, আর তার ওয়াইফাইয়ের নাম ছিল \"পল্লী\"।" },
  { id: "s5", kind: "core", title: "Debate Night", genre: "Campus",
    words: "cadence cajole callow candor capitalism capitulate capricious caricature castigate catalyst",
    en: "Sumi was a {callow} first-year when she joined the debate club. Her coach {castigate|castigated} every mistake, and the seniors drew a {caricature} of her on the board. On debate night the topic was {capitalism}, and her rival spoke with a smooth {cadence}. Sumi felt {capricious} nerves: brave one second, shaking the next. A friend tried to {cajole} her into quitting, but she refused to {capitulate}. Speaking with {candor} about her father's tiny shop, she silenced the hall. That one speech became the {catalyst} of her whole life.",
    bn: "সুমি যখন বিতর্ক ক্লাবে যোগ দিল, তখন সে একদম কাঁচা প্রথমবর্ষের ছাত্রী। কোচ প্রতিটা ভুলে কড়া বকা দিতেন, আর সিনিয়ররা বোর্ডে তার একটা ব্যঙ্গচিত্র এঁকে রাখল। বিতর্কের রাতে বিষয় ছিল পুঁজিবাদ, আর তার প্রতিপক্ষ বলছিল মসৃণ সুরেলা ছন্দে। সুমির মনে খামখেয়ালি ভয়: এক মুহূর্তে সাহসী, পরের মুহূর্তে কাঁপছে। এক বন্ধু তাকে মিষ্টি কথায় ছেড়ে দিতে রাজি করাতে চাইল, কিন্তু সে হার মানতে চাইল না। বাবার ছোট দোকানের কথা অকপটে বলে সে পুরো হল চুপ করিয়ে দিল। ওই একটা বক্তৃতাই হলো তার পুরো জীবনের অনুঘটক।" },
  { id: "r1", kind: "review", title: "The Last Over", genre: "Sports",
    words: "callow bucolic beset cajole beleaguer belie blatant capitulate catalyst avow",
    en: "Rubel was a {callow} bowler from a {bucolic} village, and his team was {beset} by injuries before the final. The coach had to {cajole} him into bowling the last over. Reporters {beleaguer|beleaguered} him with questions, and his shaking hands {belie|belied} his brave smile. The rival captain's {blatant} sledging made him want to {capitulate}, but he looked at the crowd and held on. He took two wickets, and that over became the {catalyst} of his career. \"I {avow} it now,\" he said later. \"Fear was my only opponent.\"",
    bn: "রুবেল ছিল এক গ্রামের কাঁচা বোলার, আর ফাইনালের আগে ইনজুরিতে তার দল বিপর্যস্ত। কোচকে মিষ্টি কথায় তাকে শেষ ওভার করতে রাজি করাতে হলো। সাংবাদিকরা প্রশ্নে তাকে ঘিরে ধরল, আর কাঁপা হাত তার সাহসী হাসিকে মিথ্যে প্রমাণ করল। বিপক্ষ অধিনায়কের নির্লজ্জ খোঁচায় তার হার মানতে ইচ্ছে হলো, কিন্তু সে দর্শকদের দিকে তাকিয়ে টিকে রইল। সে দুই উইকেট নিল, আর ওই ওভারই হলো তার ক্যারিয়ারের অনুঘটক। \"এখন আমি স্বীকার করছি,\" সে পরে বলল, \"ভয়ই ছিল আমার একমাত্র প্রতিপক্ষ।\"" },
  { id: "s6", kind: "core", title: "The Healer", genre: "Mystery",
    words: "charisma celibacy categorical cerebral catholic charlatan caustic censure chagrin catharsis",
    en: "The village was in awe of Baba Zakir, a man of great {charisma}. He boasted that his life of {celibacy} proved his purity, and gave a {categorical} promise: his herbs would cure anyone. Karim, a {cerebral} young doctor with {catholic} reading in medicine and chemistry, saw a {charlatan}. His {caustic} remarks earned him the village's {censure}, and, to his {chagrin}, nobody listened. Then a child fell ill after taking the herbs. When the lab proved they were only sugar, the whole village wept in a bitter {catharsis}.",
    bn: "গ্রামের মানুষ বাবা জাকিরের অসাধারণ ব্যক্তিত্বে মুগ্ধ ছিল। সে গর্ব করে বলত তার ব্রহ্মচর্যই তার পবিত্রতার প্রমাণ, আর দ্ব্যর্থহীন কণ্ঠে প্রতিশ্রুতি দিত, তার গাছগাছড়ায় যে কেউ সুস্থ হবে। করিম, মেধাবী তরুণ ডাক্তার, ওষুধ আর রসায়নে যার পড়াশোনার পরিধি ছিল বিস্তৃত, বুঝল লোকটা এক ভণ্ড। তার তীক্ষ্ণ ব্যঙ্গের কারণে গ্রাম তাকেই নিন্দা করল, আর তার হতাশায় কেউ কথা শুনল না। তারপর ওই ওষুধ খেয়ে এক শিশু অসুস্থ হলো। পরীক্ষাগারে প্রমাণ হলো ওগুলো শুধু চিনি। পুরো গ্রাম তিক্ত আবেগের মুক্তিতে কেঁদে ফেলল।" },
  { id: "s7", kind: "core", title: "The Brothers' Land", genre: "Family",
    words: "chasm chastise chicanery chimera choleric chronic circuitous circumlocution circumscribe circumspect",
    en: "A wide {chasm} divided Baba and his {choleric} brother after Dada died. Baba was too {circumspect} to {chastise} him in public, so the brother's {chicanery} went unchallenged. Baba's {chronic} cough grew worse as the case took a {circuitous} road through every court. The lawyer's {circumlocution} tried to {circumscribe} the truth, but Baba's last letter was clear: land is only a {chimera}; family is the real property. Years later, the brothers met beside Baba's grave, and the gap finally closed.",
    bn: "দাদা মারা যাওয়ার পর বাবা আর তার রগচটা ভাইয়ের মাঝে এক গভীর ফাটল তৈরি হলো। বাবা এতটাই সতর্ক ছিলেন যে প্রকাশ্যে ভাইকে বকাঝকা করেননি, তাই ভাইয়ের ধূর্ততা কেউ ঠেকাল না। মামলা ঘুরপথে প্রতিটা আদালত পেরোতে পেরোতে বাবার দীর্ঘদিনের কাশি আরও বাড়ল। উকিলের ঘুরিয়ে-পেঁচিয়ে কথা সত্যকে সীমাবদ্ধ করতে চাইল, কিন্তু বাবার শেষ চিঠি ছিল স্পষ্ট: জমি এক অলীক কল্পনা মাত্র, আসল সম্পদ পরিবার। বহু বছর পর ভাইয়েরা বাবার কবরের পাশে দাঁড়াল, আর ফাটলটা অবশেষে বুজে গেল।" },
  { id: "s8", kind: "core", title: "Freshers' Fight", genre: "Campus",
    words: "circumvent civil clemency cliché clique coalesce coerce cogent cognitive cognizant",
    en: "A powerful {clique} ruled the hostel and tried to {coerce} every fresher into paying \"protection money\". Tania, {cognizant} of her rights, refused. The seniors tried to {circumvent} the hostel rules, but she stayed {civil} and calm. She offered the bullies no {clemency}, and she used no {cliché} slogans, only {cogent} facts, which she placed before the provost. Scattered freshers began to {coalesce} behind her, and the clique's rule collapsed within a week. Years later, as a {cognitive} scientist, Tania studied why crowds follow bullies.",
    bn: "এক ক্ষমতাধর চক্র হোস্টেল চালাত আর প্রতিটি নবীনকে জোর করে \"নিরাপত্তার টাকা\" দিতে বাধ্য করতে চাইত। তানিয়া নিজের অধিকার সম্পর্কে সচেতন, তাই সে রাজি হলো না। সিনিয়ররা হোস্টেলের নিয়ম এড়িয়ে যেতে চাইল, কিন্তু সে ভদ্র আর শান্ত রইল। সে জবরদস্তিকারীদের কোনো দয়া দেখাল না, গতানুগতিক স্লোগানও দিল না; শুধু যুক্তিপূর্ণ তথ্য প্রভোস্টের সামনে রাখল। ছড়িয়ে থাকা নবীনরা তার পেছনে একজোট হতে লাগল, আর এক সপ্তাহেই চক্রের রাজত্ব ভেঙে পড়ল। বহু বছর পর জ্ঞানবিজ্ঞানের গবেষক হিসেবে তানিয়া খুঁজল, কেন ভিড় জবরদস্তিকারীদের পিছু নেয়।" },
  { id: "s9", kind: "core", title: "The Leaked Paper", genre: "Crime",
    words: "coherent colloquial collusion commensurate compelling compendium complacent complement complicity comprehensive",
    en: "Two days before the board exam, the question paper leaked. Inspector Rina gathered {comprehensive} evidence. The principal's explanation sounded {coherent}, but one {colloquial} slip, \"we sorted it out, bhai\", gave him away. The printer and a clerk had worked in {collusion}, and the principal's {complicity} showed in the cash, never {commensurate} with his salary. He had grown {complacent}, sure that nobody was looking. Rina placed a thick {compendium} of bank slips on his table; the slips and his own lies seemed to {complement} each other. The proof was {compelling}, and he finally bowed his head.",
    bn: "বোর্ড পরীক্ষার দুদিন আগে প্রশ্নপত্র ফাঁস হয়ে গেল। ইন্সপেক্টর রিনা পূর্ণাঙ্গ প্রমাণ জোগাড় করলেন। অধ্যক্ষের ব্যাখ্যা প্রথমে সুসংগত শোনাচ্ছিল, কিন্তু কথ্য ভাষার একটা ভুলে, \"সব মিটিয়ে নিয়েছি, ভাই\", তিনি ধরা পড়ে গেলেন। প্রেসের কর্মী আর এক কেরানি গোপন আঁতাত করেছিল, আর অধ্যক্ষের সহযোগিতা ধরা পড়ল তাঁর বেতনের সাথে একেবারে অসামঞ্জস্যপূর্ণ নগদ টাকায়। তিনি আত্মতুষ্ট হয়ে গিয়েছিলেন, ভেবেছিলেন কেউ দেখছে না। রিনা তাঁর টেবিলে ব্যাংক স্লিপের মোটা সংকলন রাখলেন; স্লিপগুলো আর তাঁর নিজের মিথ্যা যেন একে অপরের পরিপূরক হয়ে গেল। প্রমাণ ছিল অকাট্য, আর অবশেষে তিনি মাথা নিচু করলেন।" },
  { id: "s10", kind: "core", title: "Two Rivers", genre: "Hope",
    words: "comprise conciliatory concise concord concurrent condescend condone conducive confluence congenial",
    en: "Our village stood at the {confluence} of two rivers, and our family lived in {concord} until money tore us apart. Bhaiya took two {concurrent} jobs, then fell in with bad friends and began to steal. Baba never {condescend|condescended} to anyone, and he could not {condone} theft, yet that night his voice turned {conciliatory}. His words were {concise}: \"Come home.\" Our house was {congenial} and quiet, a place {conducive} to starting again. By winter, the family {comprise|comprised} four people once more.",
    bn: "আমাদের গ্রাম দুই নদীর মোহনায় দাঁড়িয়ে ছিল, আর আমাদের পরিবার সম্প্রীতিতেই ছিল, যতদিন না টাকা আমাদের আলাদা করে দিল। ভাইয়া একসাথে দুটো কাজ নিল, তারপর খারাপ বন্ধুদের সঙ্গে জুটে চুরি শুরু করল। বাবা কাউকে কখনো ছোট ভাবেননি, চুরিকেও মেনে নিতে পারতেন না, তবু সেই রাতে তাঁর গলা নরম হয়ে এল। তাঁর কথা ছিল সংক্ষিপ্ত: \"ঘরে ফিরে আয়।\" আমাদের বাড়িটা ছিল শান্ত আর আপন, নতুন করে শুরু করার উপযোগী। শীত আসতে আসতে আমরা আবার চারজন হলাম।" },
  { id: "r2", kind: "review", title: "The Missing Files", genre: "Thriller",
    words: "circumspect circumvent coerce cogent cognizant collusion complacent complicity condone conducive",
    en: "Mitu, a young auditor, was {cognizant} of every risk when she opened the bank's files. Her boss had grown {complacent}, sure nobody would notice how the rules were {circumvent|circumvented}. Mitu stayed {circumspect} and copied the files at night. She found {collusion} between two managers, and her boss's {complicity} was clear. When they tried to {coerce} her into silence, she answered with {cogent} proof. \"I will not {condone} this,\" she said. The office was no longer {conducive} to lies.",
    bn: "তরুণ অডিটর মিতু ব্যাংকের ফাইল খোলার সময় প্রতিটা ঝুঁকি সম্পর্কে সচেতন ছিল। তার বস আত্মতুষ্ট হয়ে গিয়েছিলেন, ভেবেছিলেন কেউ টেরই পাবে না নিয়মগুলো কীভাবে এড়িয়ে যাওয়া হয়েছে। মিতু সতর্ক রইল আর রাতে ফাইলগুলো কপি করল। সে দুই ম্যানেজারের গোপন আঁতাত খুঁজে পেল, আর বসের সহযোগিতাও স্পষ্ট হলো। তারা যখন জোর করে তাকে চুপ করাতে চাইল, সে যুক্তিপূর্ণ প্রমাণ দিয়ে জবাব দিল। \"আমি এটা মেনে নেব না,\" সে বলল। অফিসটা আর মিথ্যার জন্য উপযোগী রইল না।" }
];
// Order shown on the shelf: five stories, a review story, five stories, a review story.
const WS_ORDER = ["s1", "s2", "s3", "s4", "s5", "r1", "s6", "s7", "s8", "s9", "s10", "r2"];
