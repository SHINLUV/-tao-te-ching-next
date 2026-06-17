export interface Chapter {
  id: number;
  chineseTitle: string;
  chinese: string;
  english: string;
  interpretation: string;
  tags: string[];
  category: "宇宙之道" | "修身之德" | "治国之道" | "处世智慧" | "生命哲学";
}

export const categories = [
  "宇宙之道",
  "修身之德",
  "治国之道",
  "处世智慧",
  "生命哲学",
] as const;

export const chapters: Chapter[] = [
  {
    id: 1,
    chineseTitle: "众妙之门",
    chinese: "道可道，非常道；名可名，非常名。无名天地之始，有名万物之母。故常无欲，以观其妙；常有欲，以观其徼。此两者同出而异名，同谓之玄。玄之又玄，众妙之门。",
    english:
      "The Tao that can be told is not the eternal Tao. The name that can be named is not the eternal name. The nameless is the beginning of heaven and earth. The named is the mother of ten thousand things. Ever desireless, one can see the mystery. Ever desiring, one can see the manifestations. These two spring from the same source but differ in name; this appears as darkness. Darkness within darkness. The gate to all mystery.",
    interpretation:
      "道是宇宙的本源和终极规律，无法用语言完全描述。保持空无的心态，才能看见事物背后的奥秘；带着欲望去看，只能看到表面。玄是深远幽微之意，探索道的极致，便是打开一切奥妙的门。",
    tags: ["道", "无", "有", "玄"],
    category: "宇宙之道",
  },
  {
    id: 2,
    chineseTitle: "天下皆知美",
    chinese:
      "天下皆知美之为美，斯恶已；皆知善之为善，斯不善已。故有无相生，难易相成，长短相形，高下相倾，音声相和，前后相随。是以圣人处无为之事，行不言之教。万物作焉而不辞，生而不有，为而不恃，功成而弗居。夫唯弗居，是以不去。",
    english:
      "When everyone in the world knows beauty as beauty, ugliness arises. When everyone knows good as good, evil arises. Being and non-being produce each other. Difficult and easy complement each other. Long and short define each other. High and low rest upon each other. Voice and sound harmonize each other. Front and back follow each other. Therefore the sage manages affairs without action and spreads teachings without words. All things arise, and he does not turn away from them. He produces them but does not take possession of them.",
    interpretation:
      "一切对立都是相互依存的——美与丑、善与恶、有与无。圣人明白这个道理，所以不强求，不妄为，顺应自然。越是执着于拥有，越容易失去；越是不居功，功绩反而长存。",
    tags: ["对立统一", "无为", "圣人"],
    category: "处世智慧",
  },
  {
    id: 3,
    chineseTitle: "不见可欲",
    chinese:
      "不尚贤，使民不争；不贵难得之货，使民不为盗；不见可欲，使民心不乱。是以圣人之治，虚其心，实其腹，弱其志，强其骨。常使民无知无欲，使夫智者不敢为也。为无为，则无不治。",
    english:
      "Do not exalt the worthy, and people will not compete. Do not value rare treasures, and people will not steal. Do not display objects of desire, and people's hearts will not be disturbed. Therefore the sage governs by emptying their hearts, filling their bellies, weakening their ambitions, and strengthening their bones. If the people lack knowledge and desire, the clever ones will not dare to act. Practice non-action, and nothing will not be in order.",
    interpretation:
      "老子主张减少外在诱惑，让民心回归淳朴。这并非愚民政策，而是让人不被欲望奴役。治理的最高境界是让一切自然运转，不强行干预。",
    tags: ["治国", "无为", "欲望"],
    category: "治国之道",
  },
  {
    id: 4,
    chineseTitle: "渊兮似万物之宗",
    chinese:
      "道冲，而用之或不盈。渊兮，似万物之宗。挫其锐，解其纷，和其光，同其尘。湛兮，似或存。吾不知谁之子，象帝之先。",
    english:
      "The Tao is empty, yet when used it never becomes exhausted. Deep, it seems like the ancestor of all things. It blunts sharpness, unties tangles, softens brightness, and settles dust. Profound, it seems to exist. I do not know whose son it is. It appears to have preceded the Divine.",
    interpretation:
      "道是空虚的，但它的作用无穷无尽。它包容一切，消解尖锐、化解纷争、调和光明、融入尘埃。道比一切神祇都古老，是先于天地的存在。",
    tags: ["道", "虚空", "本源"],
    category: "宇宙之道",
  },
  {
    id: 5,
    chineseTitle: "天地不仁",
    chinese:
      "天地不仁，以万物为刍狗；圣人不仁，以百姓为刍狗。天地之间，其犹橐籥乎？虚而不屈，动而愈出。多言数穷，不如守中。",
    english:
      "Heaven and earth are not benevolent; they treat all things as straw dogs. The sage is not benevolent; he treats all people as straw dogs. The space between heaven and earth is like a bellows — empty yet inexhaustible, the more it moves the more it produces. Many words lead to exhaustion; better to hold fast to the center.",
    interpretation:
      "天地没有偏爱，对万物一视同仁。这种'不仁'其实是大公。像风箱一样，虚空才能永不停歇地运作。话说太多反而穷尽，守住内心才是根本。",
    tags: ["天地", "守中", "虚空"],
    category: "宇宙之道",
  },
  {
    id: 6,
    chineseTitle: "谷神不死",
    chinese:
      "谷神不死，是谓玄牝。玄牝之门，是谓天地根。绵绵若存，用之不勤。",
    english:
      "The valley spirit never dies; it is called the mysterious female. The gate of the mysterious female is the root of heaven and earth. Endlessly it flows, seemingly existing, yet its use is never exhausted.",
    interpretation:
      "谷神（虚空之神）永生不死，它是一切生命的根源，就像女性的生育力一样神秘而伟大。它是天地之根，绵绵不绝地滋养万物，永远用不尽。",
    tags: ["道", "虚空", "女性", "本源"],
    category: "宇宙之道",
  },
  {
    id: 7,
    chineseTitle: "天长地久",
    chinese:
      "天长地久。天地所以能长且久者，以其不自生，故能长生。是以圣人后其身而身先，外其身而身存。非以其无私邪？故能成其私。",
    english:
      "Heaven is eternal and earth everlasting. They can be eternal and everlasting because they do not exist for themselves, thus they can endure. Therefore the sage puts himself last and finds himself first; puts himself outside and remains preserved. Is it not because he is selfless that he achieves his own fulfillment?",
    interpretation:
      "天地不为自己而生，所以能长生。圣人也是如此——越是无私，反而越能成就自己。这看似矛盾，其实揭示了利他与利己的辩证统一。",
    tags: ["无私", "圣人", "天地"],
    category: "修身之德",
  },
  {
    id: 8,
    chineseTitle: "上善若水",
    chinese:
      "上善若水。水善利万物而不争，处众人之所恶，故几于道。居善地，心善渊，与善仁，言善信，政善治，事善能，动善时。夫唯不争，故无尤。",
    english:
      "The highest good is like water. Water gives life to the ten thousand things and does not strive. It flows in places men reject and so is like the Tao. In dwelling, be close to the land. In meditation, go deep in the heart. In dealing with others, be gentle and kind. In speech, be true. In ruling, be just. In business, be competent. In action, watch the timing. No fight: no blame.",
    interpretation:
      "水是最接近'道'的东西——滋养万物却不争功，甘居低位却力量无穷。做人要像水：善择地、心胸深广、待人以仁、说话诚信、为政清明、做事高效、把握时机。不争，便无烦恼。",
    tags: ["水", "善", "不争"],
    category: "修身之德",
  },
  {
    id: 9,
    chineseTitle: "功遂身退",
    chinese:
      "持而盈之，不如其已。揣而锐之，不可长保。金玉满堂，莫之能守。富贵而骄，自遗其咎。功遂身退，天之道。",
    english:
      "Better to stop short than fill to the brim. A blade too sharpened will not last long. A hall full of gold and jade cannot be guarded. Wealth and pride bring downfall. When the work is done, retreat — this is the Tao of Heaven.",
    interpretation:
      "凡事不可太满，水满则溢，月满则亏。最锋利的刀反而容易折断，最富有的人反而难以守住财富。功成身退，不贪恋地位和功劳，才符合天道。",
    tags: ["知止", "功成身退", "天道"],
    category: "处世智慧",
  },
  {
    id: 10,
    chineseTitle: "载营魄抱一",
    chinese:
      "载营魄抱一，能无离乎？专气致柔，能如婴儿乎？涤除玄览，能无疵乎？爱民治国，能无为乎？天门开阖，能为雌乎？明白四达，能无知乎？生之畜之，生而不有，为而不恃，长而不宰，是谓玄德。",
    english:
      "Can you hold body and soul in one embrace and never let them part? Can you concentrate your vital energy and become as soft as a newborn baby? Can you cleanse your inner vision until you see nothing but light? Can you love the people and govern the state without cleverness? Can you play the role of the female in the opening and closing of heaven's gate? Can you understand all and penetrate all without using the mind? Giving birth and nourishing, making without possessing, acting without taking credit, leading without dominating — this is the mysterious virtue.",
    interpretation:
      "老子提出了一系列深刻的追问：身心能否合一？能否回到婴儿般的柔软？能否治理国家而不妄为？最后指出最高的品德——生育滋养万物而不占有、不居功、不主宰，这就是'玄德'。",
    tags: ["抱一", "玄德", "内观"],
    category: "修身之德",
  },
  {
    id: 11,
    chineseTitle: "三十辐共一毂",
    chinese:
      "三十辐共一毂，当其无，有车之用。埏埴以为器，当其无，有器之用。凿户牖以为室，当其无，有室之用。故有之以为利，无之以为用。",
    english:
      "Thirty spokes share the wheel's hub; it is the center hole that makes it useful. Shape clay into a vessel; it is the space within that makes it useful. Cut doors and windows for a room; it is the holes which make it useful. Therefore profit comes from what is there; usefulness from what is not there.",
    interpretation:
      "这是老子最著名的'有无'辩证观。车轮中间的空洞让车轮有用，碗的中空让它能盛物，房间的空旷让人能居住。'有'提供便利，'无'才真正发挥作用。",
    tags: ["有无", "虚空", "道"],
    category: "宇宙之道",
  },
  {
    id: 12,
    chineseTitle: "五色令人目盲",
    chinese:
      "五色令人目盲，五音令人耳聋，五味令人口爽，驰骋畋猎令人心发狂，难得之货令人行妨。是以圣人为腹不为目，故去彼取此。",
    english:
      "The five colors blind the eye. The five tones deafen the ear. The five flavors dull the taste. Racing and hunting madden the mind. Rare goods hinder action. Therefore the sage is for the belly, not for the eye. He rejects that and takes this.",
    interpretation:
      "过度的感官刺激反而会麻痹感官——太多颜色眼花缭乱，太多声音听而不闻，太多味道食之无味。圣人追求简单的温饱而非奢侈的享受。今天的信息爆炸时代，这句话尤为深刻。",
    tags: ["节欲", "简单", "现代生活"],
    category: "修身之德",
  },
  {
    id: 13,
    chineseTitle: "宠辱若惊",
    chinese:
      "宠辱若惊，贵大患若身。何谓宠辱若惊？宠为下，得之若惊，失之若惊，是谓宠辱若惊。何谓贵大患若身？吾所以有大患者，为吾有身，及吾无身，吾有何患？故贵以身为天下，若可寄天下；爱以身为天下，若可托天下。",
    english:
      "Favor and disgrace seem alarming. Honor and great troubles are like the body. Why are favor and disgrace alarming? Favor is lowly; gaining it is alarming, losing it is alarming — this is what is meant by favor and disgrace seem alarming. Why is honor like the body? The reason I have great trouble is that I have a body; if I had no body, what trouble could I have? Therefore he who values the world as his body can be entrusted with the world.",
    interpretation:
      "无论受宠还是受辱，都是令人不安的——因为这都是外在的评价。如果我们不把自己看得太重，哪来的大患？一个人如果能像珍惜自己的身体一样珍惜天下，才可以把天下托付给他。",
    tags: ["宠辱", "自我", "身心"],
    category: "修身之德",
  },
  {
    id: 14,
    chineseTitle: "视之不见名曰夷",
    chinese:
      "视之不见名曰夷，听之不闻名曰希，抟之不得名曰微。此三者不可致诘，故混而为一。其上不皦，其下不昧，绳绳不可名，复归于无物。是谓无状之状，无物之象，是谓惚恍。迎之不见其首，随之不见其后。执古之道，以御今之有。能知古始，是谓道纪。",
    english:
      "Looked at but not seen — it is called invisible. Listened to but not heard — it is called inaudible. Grasped at but not held — it is called intangible. These three elude investigation, so they blend into one. Its rising brings no light, its setting no darkness. Endless, unnameable, it returns to nothingness. This is called the form of the formless, the image of the imageless. This is called the vague and elusive. Meet it and you do not see its face; follow it and you do not see its back. Hold fast to the ancient Tao to manage the present. To know the ancient beginning is the essence of the Tao.",
    interpretation:
      "道超越了感官——看不见、听不到、摸不着。它不是明亮也不是黑暗，没有形状却包含一切形状，没有形象却包含一切形象。掌握永恒的道，就能处理好当下的一切事务。",
    tags: ["道", "无形", "古今"],
    category: "宇宙之道",
  },
  {
    id: 15,
    chineseTitle: "古之善为道者",
    chinese:
      "古之善为道者，微妙玄通，深不可识。夫唯不可识，故强为之容：豫兮若冬涉川，犹兮若畏四邻，俨兮其若客，涣兮若冰之将释，敦兮其若朴，旷兮其若谷，混兮其若浊。孰能浊以静之徐清？孰能安以动之徐生？保此道者不欲盈。夫唯不盈，故能蔽而新成。",
    english:
      "The ancient masters of the Tao were subtle, mysterious, profound, responsive. Their depth is beyond understanding. Because they are beyond understanding, all I can do is describe their appearance: watchful, like men crossing a winter stream; alert, like men aware of danger; courteous, like visiting guests; yielding, like ice about to melt; simple, like uncarved blocks of wood; hollow, like caves; opaque, like muddy pools. Who can wait quietly while the mud settles? Who can remain still until the moment of action? Those who follow the Tao do not seek to be full. Because they do not seek to be full, they can be worn and yet newly made.",
    interpretation:
      "古时候善于修道的人，深不可测。老子用了七个比喻来描述他们的境界——谨慎如冬涉河、警觉如防邻、庄重如做客、洒脱如冰融、敦厚如原木、空阔如山谷、混融如浊水。保持不满，才能不断更新。",
    tags: ["修道", "境界", "不盈"],
    category: "修身之德",
  },
  {
    id: 16,
    chineseTitle: "致虚极守静笃",
    chinese:
      "致虚极，守静笃。万物并作，吾以观复。夫物芸芸，各复归其根。归根曰静，是谓复命。复命曰常，知常曰明。不知常，妄作凶。知常容，容乃公，公乃王，王乃天，天乃道，道乃久，没身不殆。",
    english:
      "Attain the utmost emptiness. Maintain the deepest stillness. All things arise together; I watch their return. All things flourish, each returning to its root. Returning to the root is stillness; it is called returning to destiny. Returning to destiny is called the eternal. Knowing the eternal is called enlightenment. Not knowing the eternal leads to disaster. Knowing the eternal leads to acceptance; acceptance leads to impartiality; impartiality leads to kingliness; kingliness leads to heaven; heaven leads to Tao; Tao leads to endurance. To the end of one's days, one will meet no danger.",
    interpretation:
      "虚静是道的入口——让心灵空到极致、静到深处，才能观察万物循环往复的规律。万物终归要回到本源（根），这叫'复命'。懂得这个规律，就能包容一切，进而达到天人合一。",
    tags: ["虚静", "复命", "归根"],
    category: "宇宙之道",
  },
  {
    id: 17,
    chineseTitle: "太上不知有之",
    chinese:
      "太上，不知有之；其次，亲而誉之；其次，畏之；其次，侮之。信不足焉，有不信焉。悠兮其贵言。功成事遂，百姓皆谓我自然。",
    english:
      "The highest ruler — the people do not know he exists. The next best — they love and praise him. The next — they fear him. The next — they despise him. When trust is insufficient, there is no trust. Hesitant, he values his words. When the work is done and the task accomplished, the people all say: 'We did it ourselves.'",
    interpretation:
      "最高明的领导者，人民甚至不知道他的存在。等事情做成了，人民说'我们本来就是这样的'。这是无为而治的最高境界——不是不作为，而是让一切自然而然地发生。",
    tags: ["无为", "领导力", "自然"],
    category: "治国之道",
  },
  {
    id: 18,
    chineseTitle: "大道废有仁义",
    chinese:
      "大道废，有仁义；智慧出，有大伪；六亲不和，有孝慈；国家昏乱，有忠臣。",
    english:
      "When the great Tao is forgotten, kindness and morality arise. When wisdom and intelligence are born, great hypocrisy follows. When the six relationships are not in harmony, filial piety and parental love appear. When the country is in chaos, loyal ministers appear.",
    interpretation:
      "老子看到了表象与本质的辩证关系——当人们开始强调仁义时，恰恰说明大道已经丧失了。孝慈被提倡时，说明家庭关系出了问题。忠臣被表彰时，说明国家已经乱了。最理想的状态是根本不需要这些概念。",
    tags: ["大道", "辩证", "仁义"],
    category: "治国之道",
  },
  {
    id: 19,
    chineseTitle: "绝圣弃智",
    chinese:
      "绝圣弃智，民利百倍；绝仁弃义，民复孝慈；绝巧弃利，盗贼无有。此三者以为文不足，故令有所属：见素抱朴，少私寡欲，绝学无忧。",
    english:
      "Give up sainthood, renounce wisdom, and people will profit a hundredfold. Give up kindness, renounce morality, and people will recover filial piety. Give up ingenuity, renounce profit, and thieves will disappear. These three are outward forms and are not enough. Therefore let people hold to these: manifest plainness, embrace simplicity, reduce selfishness, decrease desires. Abandon learning and you will be free from worry.",
    interpretation:
      "老子并非真的要抛弃一切美德，而是说当人们刻意追求'圣''智''仁''义'这些外在标签时，反而会失去本真。回归朴素、减少欲望、保持简单，才是根本。",
    tags: ["素朴", "少私寡欲", "本真"],
    category: "修身之德",
  },
  {
    id: 20,
    chineseTitle: "绝学无忧",
    chinese:
      "绝学无忧。唯之与阿，相去几何？善之与恶，相去若何？人之所畏，不可不畏。荒兮其未央哉！众人熙熙，如享太牢，如春登台。我独泊兮其未兆，如婴儿之未孩。儽儽兮若无所归。众人皆有余，而我独若遗。我愚人之心也哉！沌沌兮！俗人昭昭，我独昏昏；俗人察察，我独闷闷。澹兮其若海，飂兮若无止。众人皆有以，而我独顽且鄙。我独异于人，而贵食母。",
    english:
      "Give up learning, and put an end to your troubles. Between 'yes' and 'no', what is the difference? Between good and evil, how much difference is there? What others fear, I cannot but fear. How vast and limitless! Everyone is merry, as if feasting on a great sacrifice, as if ascending a terrace in spring. I alone am still, giving no sign, like an infant who has not yet smiled. Weary, like one with no home to return to. Everyone has more than enough; I alone seem to be in want. I have the heart of a fool! So muddled and confused! The ordinary are bright and clear; I alone am dim and dull. The ordinary are sharp and discerning; I alone am dull and confused. Calm like the sea, drifting like one with no stopping place. Everyone has a purpose; I alone am stubborn and rustic. I alone am different from others, for I treasure the nurturing mother.",
    interpretation:
      "这是一段极为个人化的独白。老子说'我愚人之心'——世俗之人精明、忙碌、目标明确，而修道之人却显得迟钝、无所归属。但正是这种'愚'和'独异于人'，才是回归大道本源（食母）的状态。",
    tags: ["独异于人", "愚人之心", "道"],
    category: "修身之德",
  },
  {
    id: 21,
    chineseTitle: "孔德之容惟道是从",
    chinese:
      "孔德之容，惟道是从。道之为物，惟恍惟惚。惚兮恍兮，其中有象；恍兮惚兮，其中有物；窈兮冥兮，其中有精。其精甚真，其中有信。自古及今，其名不去，以阅众甫。吾何以知众甫之状哉？以此。",
    english:
      "The greatest virtue is to follow the Tao and the Tao alone. The Tao as a thing is vague and elusive. Elusive and vague, within it are images. Vague and elusive, within it are things. Dark and dim, within it is essence. This essence is very real; within it is truth. From ancient times to the present, its name has never vanished, so we may observe the origins of all things. How do I know the origin of all things? By this.",
    interpretation:
      "大德（最高的品德）就是完全依道而行。道虽然恍恍惚惚、似有似无，但其中包含着真实、精微的东西。从古到今，'道'这个名从来没有消失过——因为道确实是真实存在的，是一切万物的本源。",
    tags: ["孔德", "恍惚", "本源"],
    category: "宇宙之道",
  },
  {
    id: 22,
    chineseTitle: "曲则全",
    chinese:
      "曲则全，枉则直，洼则盈，敝则新，少则得，多则惑。是以圣人抱一为天下式。不自见故明，不自是故彰，不自伐故有功，不自矜故长。夫唯不争，故天下莫能与之争。古之所谓曲则全者，岂虚言哉！诚全而归之。",
    english:
      "Bend and you shall be whole. Yield and you shall be straight. Be empty and you shall be filled. Be worn and you shall be renewed. Have little and you shall gain. Have much and you shall be confused. Therefore the sage embraces the One and becomes the model for the world. He does not show himself, so he is seen clearly. He does not assert himself, so he is distinguished. He does not boast, so he receives credit. He does not exalt himself, so he endures. Because he does not compete, no one in the world can compete with him. The old saying 'Bend and you shall be whole' is not an empty phrase. Truly, wholeness comes through yielding.",
    interpretation:
      "曲而能全、弯而能直、低洼反而充盈、旧了才能更新——老子的辩证思维在这里展现得淋漓尽致。不自我表现反而彰显，不自以为是反而受人认可，不争功反而有功劳。最后归结到'不争'——不争的人，天下没有人能与他争。",
    tags: ["不争", "辩证", "抱一"],
    category: "处世智慧",
  },
  {
    id: 23,
    chineseTitle: "希言自然",
    chinese:
      "希言自然。故飘风不终朝，骤雨不终日。孰为此者？天地。天地尚不能久，而况于人乎？故从事于道者，同于道；德者，同于德；失者，同于失。同于道者，道亦乐得之；同于德者，德亦乐得之；同于失者，失亦乐得之。信不足焉，有不信焉。",
    english:
      "To speak rarely is natural. A whirlwind does not last all morning. A rainstorm does not last all day. Who makes these? Heaven and earth. If heaven and earth cannot make things last forever, how much less can man? Therefore those who pursue the Tao identify with the Tao. Those who pursue virtue identify with virtue. Those who pursue loss identify with loss. Those who identify with Tao — Tao welcomes them. Those who identify with virtue — virtue welcomes them. Those who identify with loss — loss welcomes them. When trust is insufficient, there is no trust.",
    interpretation:
      "自然之道是安静的、少言的。狂风暴雨都不能持续很久，更何况人事呢？你追求什么，就会成为什么——求道者得道，求德者得德，求失者得失。这是同气相求的古老智慧。",
    tags: ["自然", "希言", "同气相求"],
    category: "宇宙之道",
  },
  {
    id: 24,
    chineseTitle: "企者不立",
    chinese:
      "企者不立，跨者不行。自见者不明，自是者不彰，自伐者无功，自矜者不长。其在道也，曰余食赘行。物或恶之，故有道者不处。",
    english:
      "He who stands on tiptoe does not stand firmly. He who strides cannot go far. He who shows himself is not seen clearly. He who asserts himself is not distinguished. He who boasts receives no credit. He who exalts himself does not endure. Judged by the Tao, these are like leftover food or surplus actions. All things detest them, so one who possesses the Tao does not dwell on them.",
    interpretation:
      "踮着脚尖站不了太久，大步走也走不了太远——急功近利、自我炫耀都是违背自然的，在修道者看来就像剩饭和赘肉一样多余。真正有道的人不做这些。",
    tags: ["自然", "自见", "道"],
    category: "修身之德",
  },
  {
    id: 25,
    chineseTitle: "有物混成",
    chinese:
      "有物混成，先天地生。寂兮寥兮，独立而不改，周行而不殆，可以为天下母。吾不知其名，字之曰道，强为之名曰大。大曰逝，逝曰远，远曰反。故道大，天大，地大，人亦大。域中有四大，而人居其一焉。人法地，地法天，天法道，道法自然。",
    english:
      "There was something formless and perfect before the universe was born. Serene, empty, solitary, unchanging, infinite, eternally present — it is the mother of the universe. I do not know its name, so I call it Tao. Forced to describe it, I call it great. Being great, it flows. It flows far away. Having gone far, it returns. Therefore the Tao is great; heaven is great; earth is great; the human being is also great. Within the realm, there are four greatnesses, and the human being is one of them. Man follows earth. Earth follows heaven. Heaven follows Tao. Tao follows what is natural.",
    interpretation:
      "这是道德经中最核心的本体论篇章。道是先天地而生的混成之物，寂静寥廓、独立不变、周行不息。老子给它起名叫'道'，勉强描述为'大'。最重要的是最后一句——人法地，地法天，天法道，道法自然。\
\
四个层次层层递进：人学习大地（承载万物、厚德载物）→ 大地学习天（生生不息、天行健）→ 天学习道（无为而治、运化万物）→ 道学习自然（道本身就是自然，'法自然'即道以自身为法）。所以'自然'是最高法则。",
    tags: ["道", "自然", "四大", "本体论"],
    category: "宇宙之道",
  },
  {
    id: 26,
    chineseTitle: "重为轻根",
    chinese:
      "重为轻根，静为躁君。是以君子终日行不离辎重。虽有荣观，燕处超然。奈何万乘之主，而以身轻天下？轻则失根，躁则失君。",
    english:
      "The heavy is the root of the light. Stillness is the master of restlessness. Therefore the sage travels all day without leaving his baggage cart. Though there are beautiful sights to see, he remains calm and detached. Why would a lord of ten thousand chariots act lightly before the world? To be light is to lose one's root. To be restless is to lose one's mastery.",
    interpretation:
      "稳重是轻浮的根本，安静是躁动的主宰。一个有智慧的人不会因为美景就忘乎所以。'轻则失根，躁则失君'——轻浮就会失去根基，急躁就会丧失主导权。在今天这个快节奏时代，这八个字尤为珍贵。",
    tags: ["稳重", "静", "根"],
    category: "修身之德",
  },
  {
    id: 27,
    chineseTitle: "善行无辙迹",
    chinese:
      "善行无辙迹，善言无瑕谪，善数不用筹策，善闭无关楗而不可开，善结无绳约而不可解。是以圣人常善救人，故无弃人；常善救物，故无弃物。是谓袭明。故善人者，不善人之师；不善人者，善人之资。不贵其师，不爱其资，虽智大迷，是谓要妙。",
    english:
      "A good traveler leaves no tracks. A good speaker makes no mistakes. A good counter needs no abacus. A good lock needs no key yet cannot be opened. A good knot needs no rope yet cannot be untied. Therefore the sage is always good at saving people, so no one is abandoned. He is good at saving things, so nothing is wasted. This is called following the light. The good man is the teacher of the bad man; the bad man is the material for the good man. He who does not value his teacher or love his material, though he may be clever, is greatly confused. This is the essential secret.",
    interpretation:
      "最高的善行是无形无迹的——就像最好的锁不需要钥匙、最好的结不需要绳子。圣人善于拯救每一个人、利用每一件东西，没有什么是被抛弃的。善人可以给不善的人当老师，不善的人也可以给善人当镜子。",
    tags: ["善", "无迹", "袭明", "教育"],
    category: "处世智慧",
  },
  {
    id: 28,
    chineseTitle: "知其雄守其雌",
    chinese:
      "知其雄，守其雌，为天下溪。为天下溪，常德不离，复归于婴儿。知其白，守其黑，为天下式。为天下式，常德不忒，复归于无极。知其荣，守其辱，为天下谷。为天下谷，常德乃足，复归于朴。朴散则为器，圣人用之则为官长。故大制不割。",
    english:
      "Know the male, but keep to the female: become the valley of the world. Being the valley of the world, eternal virtue will never leave you, and you will return to the state of infancy. Know the white, but keep to the black: become the model for the world. Being the model for the world, eternal virtue will never err, and you will return to the limitless. Know honor, but keep to humility: become the valley of the world. Being the valley of the world, eternal virtue will be sufficient, and you will return to the uncarved block. When the uncarved block is cut up, it becomes vessels. The sage uses them and becomes the chief of ministers. Therefore the great carpenter does not cut.",
    interpretation:
      `三次重复同一结构——知其（A），守其（B），为天下（C）。知道强者的力量但安守弱者的位置，知道光明但接受黑暗，知道荣耀但甘居卑微。三句话指向同一个核心：以柔克刚、以下为基、以退为进。`,
    tags: ["雌雄", "黑白", "荣辱", "朴"],
    category: "修身之德",
  },
  {
    id: 29,
    chineseTitle: "将欲取天下",
    chinese:
      "将欲取天下而为之，吾见其不得已。天下神器，不可为也，不可执也。为者败之，执者失之。故物或行或随，或嘘或吹，或强或羸，或载或隳。是以圣人去甚，去奢，去泰。",
    english:
      "If anyone wants to take the world and manipulate it, I see that he will not succeed. The world is a sacred vessel; it cannot be manipulated. Those who manipulate it will ruin it. Those who grasp it will lose it. Among things, some go forward, some follow; some are warm, some are cold; some are strong, some are weak; some rise, some fall. Therefore the sage avoids excess, avoids extravagance, avoids arrogance.",
    interpretation:
      "天下是一个神圣的存在，不能去强行控制和占有。越想控制就越容易失败，越想抓住就越容易失去。万物各有其自然状态，圣人只是去除极端、去除奢侈、去除过度——简单说就是'不过分'。",
    tags: ["无为", "去甚", "天下"],
    category: "治国之道",
  },
  {
    id: 30,
    chineseTitle: "以道佐人主",
    chinese:
      "以道佐人主者，不以兵强天下，其事好还。师之所处，荆棘生焉。大军之后，必有凶年。善有果而已，不敢以取强。果而勿矜，果而勿伐，果而勿骄，果而不得已，果而勿强。物壮则老，是谓不道，不道早已。",
    english:
      "He who assists the ruler with the Tao does not dominate the world with force. Such actions tend to rebound. Wherever armies march, thorns and brambles grow. After a great war, bad years will follow. A good commander achieves the result and stops; he does not dare to seize dominance. Achieve the result but do not boast; achieve the result but do not brag; achieve the result but do not be arrogant; achieve the result only when there is no choice; achieve the result but do not dominate. Things become strong and then grow old. This is called going against the Tao. What goes against the Tao comes to an early end.",
    interpretation:
      "用武力称霸天下必然会遭到报应。战争过后，荆棘丛生、灾荒接踵而至。真正好的将军达到目的就会收手，不会继续逞强。'物壮则老'——凡事到了鼎盛就开始走向衰老，这是背离道的规律，背离道就会早亡。",
    tags: ["反战", "知止", "不道"],
    category: "治国之道",
  },
  {
    id: 31,
    chineseTitle: "兵者不祥之器",
    chinese:
      "夫佳兵者，不祥之器，物或恶之，故有道者不处。君子居则贵左，用兵则贵右。兵者不祥之器，非君子之器，不得已而用之，恬淡为上。胜而不美，而美之者，是乐杀人。夫乐杀人者，则不可以得志于天下矣。吉事尚左，凶事尚右。偏将军居左，上将军居右，言以丧礼处之。杀人之众，以悲哀泣之，战胜以丧礼处之。",
    english:
      "Fine weapons are instruments of ill omen. All beings detest them, so one who follows the Tao does not dwell on them. In peaceful times, the left side is honored; in war, the right side is honored. Weapons are instruments of ill omen, not the instruments of the noble person. When their use is unavoidable, calm restraint is best. Do not glorify victory. To glorify victory is to delight in killing. One who delights in killing cannot achieve his purpose in the world. Joyful occasions honor the left; mournful occasions honor the right. The lieutenant stands on the left; the commander stands on the right — this means they are in the place of a funeral. When many people are killed, we should grieve with sorrow. Even victory should be treated as a funeral.",
    interpretation:
      "这是道德经中最明确的反战宣言。兵器是不祥之物，就算不得已使用，也要淡然处之。打了胜仗不应该庆祝，而应该以丧礼的态度来对待——因为战争意味着大量生命的逝去。这种对生命的敬畏和人道主义精神，在2500年前就如此深刻。",
    tags: ["反战", "不祥之器", "丧礼"],
    category: "治国之道",
  },
  {
    id: 32,
    chineseTitle: "道常无名",
    chinese:
      "道常无名，朴虽小，天下莫能臣也。侯王若能守之，万物将自宾。天地相合，以降甘露，民莫之令而自均。始制有名，名亦既有，夫亦将知止。知止可以不殆。譬道之在天下，犹川谷之于江海。",
    english:
      "The Tao is eternally nameless. Though the uncarved block is small, no one in the world can subjugate it. If lords and kings could hold to it, all things would submit to them of their own accord. Heaven and earth unite to rain down sweet dew; without being commanded, people distribute it equally. When institutions are created, names arise. Once names exist, know when to stop. Knowing when to stop, you avoid danger. The Tao's presence in the world is like valley streams flowing into rivers and seas.",
    interpretation:
      "道是没有名字的，就像未经雕琢的原木——虽然看起来微不足道，但天下没有任何东西能让它臣服。万物的运行就像天地降下甘露，自然而然地均匀分布，不需要人为的指令。'知止不殆'——知道在什么时候停止，就能避免危险。所有的河流最终都流向大海，这就是道的运行方式。",
    tags: ["无名", "朴", "知止"],
    category: "宇宙之道",
  },
  {
    id: 33,
    chineseTitle: "知人者智",
    chinese:
      "知人者智，自知者明。胜人者有力，自胜者强。知足者富，强行者有志。不失其所者久，死而不亡者寿。",
    english:
      "Knowing others is intelligence; knowing yourself is true wisdom. Mastering others is strength; mastering yourself is true power. He who knows he has enough is truly rich. He who persists is a person of purpose. He who does not lose his center endures. He who dies yet is not forgotten lives forever.",
    interpretation:
      "四组对比，层层递进：了解别人是聪明，了解自己才是智慧；战胜别人是力量，战胜自己才是强大；知足的人才是真正富有；不丢失本心的人才能长久，身死而精神不灭才是真正的长寿。",
    tags: ["自知", "自胜", "知足", "不朽"],
    category: "修身之德",
  },
  {
    id: 34,
    chineseTitle: "大道泛兮",
    chinese:
      "大道泛兮，其可左右。万物恃之而生而不辞，功成不名有。衣养万物而不为主，常无欲，可名于小；万物归焉而不为主，可名为大。以其终不自为大，故能成其大。",
    english:
      "The great Tao flows everywhere, both to the left and to the right. All things depend on it for life, and it does not deny them. When its work is accomplished, it claims no credit. It clothes and nourishes all things but does not act as their master. Always without desire, it can be called small. All things return to it, yet it does not act as their master; it can be called great. Because it never claims greatness, its greatness is achieved.",
    interpretation:
      "大道像洪水一样泛滥四方，万物靠它生长它却不推辞，功成之后也不居功。它养育万物却不主宰万物——从无私无欲的角度看它是'小'的，从万物归附的角度看它又是'大'的。正因为它始终不认为自己伟大，所以才成就了真正的伟大。",
    tags: ["大道", "不为主", "成其大"],
    category: "宇宙之道",
  },
  {
    id: 35,
    chineseTitle: "执大象天下往",
    chinese:
      "执大象，天下往。往而不害，安平太。乐与饵，过客止。道之出口，淡乎其无味，视之不足见，听之不足闻，用之不足既。",
    english:
      "Hold fast to the great image, and the world will come to you. Coming without harm, they will find peace, calm, and ease. Music and food make passing guests stop. But the Tao, when spoken, is bland and flavorless. Look at it, it cannot be seen. Listen to it, it cannot be heard. Use it, and it can never be exhausted.",
    interpretation:
      "掌握大道的人，天下都会来归附。音乐和美食能让过客驻足，但这些快乐是短暂的。道则相反——它说起来淡然无味，看不见听不到，但用起来却无穷无尽。真正的美好不是刺激感官的，而是长久的、平淡的、无穷的。",
    tags: ["大象", "无味", "无穷"],
    category: "宇宙之道",
  },
  {
    id: 36,
    chineseTitle: "将欲歙之必固张之",
    chinese:
      "将欲歙之，必固张之；将欲弱之，必固强之；将欲废之，必固兴之；将欲夺之，必固与之。是谓微明。柔弱胜刚强。鱼不可脱于渊，国之利器不可以示人。",
    english:
      "If you want to shrink something, you must first let it expand. If you want to weaken something, you must first let it become strong. If you want to abolish something, you must first let it flourish. If you want to take something away, you must first give it. This is called the subtle light. The soft and weak overcomes the hard and strong. Fish should not be taken from the deep water. The sharp tools of the state should not be shown to the people.",
    interpretation:
      "这是老子最受争议的一章——看似在讲权谋和策略，其实讲的是事物发展的辩证法。任何事物发展到极致都会走向反面。柔能克刚，鱼不能离开深渊，国家利器（权谋手段）不该炫耀于人。核心思想是：看待事物要看到其对立面的运动规律。",
    tags: ["微明", "柔弱胜刚强", "辩证"],
    category: "治国之道",
  },
  {
    id: 37,
    chineseTitle: "道常无为而无不为",
    chinese:
      "道常无为而无不为。侯王若能守之，万物将自化。化而欲作，吾将镇之以无名之朴。无名之朴，夫亦将无欲。不欲以静，天下将自定。",
    english:
      "The Tao never does anything, yet through it all things are done. If lords and kings could hold to it, all things would transform themselves. If after transformation they desired to act, I would restrain them with the nameless uncarved block. The nameless uncarved block is but freedom from desire. Without desire but still, the world will settle itself at peace.",
    interpretation:
      "这是整个道德经的核心命题——道常无为而无不为。'无为'不是什么都不做，而是不妄为、不强为。如果君主能守住无为之道，万物自然化解、天下自然安定。当欲望升起时，用'无名之朴'（道本身）来镇住它。无欲+静=天下自定。",
    tags: ["无为", "无不为", "自化", "自定"],
    category: "宇宙之道",
  },
  {
    id: 38,
    chineseTitle: "上德不德",
    chinese:
      "上德不德，是以有德；下德不失德，是以无德。上德无为而无以为；下德为之而有以为。上仁为之而无以为；上义为之而有以为。上礼为之而莫之应，则攘臂而扔之。故失道而后德，失德而后仁，失仁而后义，失义而后礼。夫礼者，忠信之薄而乱之首。前识者，道之华而愚之始。是以大丈夫处其厚，不居其薄；处其实，不居其华。故去彼取此。",
    english:
      "Superior virtue is not conscious of itself as virtue, thus it truly is virtue. Inferior virtue never lets go of virtue, thus it is not virtue. Superior virtue takes no action and has no ulterior motive. Inferior virtue takes action and has ulterior motives. Superior benevolence takes action but has no ulterior motive. Superior righteousness takes action and has ulterior motives. Superior propriety takes action, and when no one responds, it rolls up its sleeves and forces compliance. Therefore when Tao is lost, virtue arises. When virtue is lost, benevolence arises. When benevolence is lost, righteousness arises. When righteousness is lost, propriety arises. Propriety is a thin veil of loyalty and sincerity, and the beginning of disorder. Foreknowledge is the flower of Tao and the beginning of foolishness. Therefore the great person dwells in the thick, not the thin; dwells in the fruit, not the flower. Thus he rejects that and takes this.",
    interpretation:
      "老子描述了道德退化的轨迹：道→德→仁→义→礼。越是强调外在规范，说明内在品质越是流失。最高尚的品德不需要刻意表现，自然而然地存在。当社会开始强调'礼'的时候，恰恰说明忠信已经淡薄、混乱已经开始。大丈夫要立身于敦厚，不居于浅薄。",
    tags: ["上德", "道德退化", "礼"],
    category: "修身之德",
  },
  {
    id: 39,
    chineseTitle: "昔之得一者",
    chinese:
      "昔之得一者：天得一以清，地得一以宁，神得一以灵，谷得一以盈，万物得一以生，侯王得一以为天下正。其致之也，天无以清将恐裂，地无以宁将恐废，神无以灵将恐歇，谷无以盈将恐竭，万物无以生将恐灭，侯王无以正将恐蹶。故贵以贱为本，高以下为基。是以侯王自称孤、寡、不谷。此非以贱为本邪？非乎？故致誉无誉。是故不欲琭琭如玉，珞珞如石。",
    english:
      "Those who attained the One: Heaven attained the One and became clear. Earth attained the One and became stable. The gods attained the One and became divine. The valley attained the One and became full. The ten thousand things attained the One and came to life. Lords and kings attained the One and became the standard for the world. Conversely: If heaven were not clear, it would crack. If earth were not stable, it would crumble. If gods were not divine, they would fade away. If the valley were not full, it would dry up. If the ten thousand things did not have life, they would perish. If lords and kings were not the standard, they would fall. Therefore the noble takes the humble as its root; the high takes the low as its foundation. Thus lords and kings call themselves 'the orphan,' 'the lonely,' 'the unworthy.' Is this not taking the humble as the root? Is it not? Therefore the greatest praise requires no praise. Do not desire to be like the tinkling jade, but like the dull stone.",
    interpretation:
      "'一'就是道。天地万物因为得到道而能够正常运转——天清、地宁、神灵、谷盈、万物生。失去了道，一切都会崩坏。最珍贵的玉反而需要朴实无华的石头来衬托。高处的基础是低处——连帝王都自称孤、寡、不谷，以表明以贱为本的道理。",
    tags: ["一", "得道", "贵贱"],
    category: "宇宙之道",
  },
  {
    id: 40,
    chineseTitle: "反者道之动",
    chinese:
      "反者道之动，弱者道之用。天下万物生于有，有生于无。",
    english:
      "Returning is the movement of the Tao. Yielding is the way of the Tao. All things in the world are born from being. Being is born from non-being.",
    interpretation:
      "这三句话是道德经最浓缩的精华——道的运动规律是'反'（循环往复、物极必反），道的作用方式是'弱'（柔弱不见、潜移默化）。天下万物产生于'有'，而'有'产生于'无'。短短14个字概括了老子思想的核心框架。",
    tags: ["反者道之动", "弱者道之用", "有无"],
    category: "宇宙之道",
  },
  {
    id: 41,
    chineseTitle: "上士闻道",
    chinese:
      "上士闻道，勤而行之；中士闻道，若存若亡；下士闻道，大笑之。不笑不足以为道。故建言有之：明道若昧，进道若退，夷道若颣。上德若谷，大白若辱，广德若不足，建德若偷，质真若渝。大方无隅，大器晚成，大音希声，大象无形。道隐无名。夫唯道，善贷且成。",
    english:
      "The superior student hears the Tao and practices it diligently. The average student hears the Tao and practices it sometimes and sometimes not. The inferior student hears the Tao and laughs loudly at it. If he did not laugh, it would not be the Tao. Therefore the proverb says: The bright path seems dim. The path that goes forward seems to lead backward. The smooth path seems rough. The highest virtue seems like a valley. The purest white seems stained. The greatest virtue seems insufficient. The strongest virtue seems frail. The most genuine seems false. The largest square has no corners. The greatest vessel is the last to be completed. The greatest music has the faintest sound. The greatest image has no form. The Tao is hidden and nameless. Yet only the Tao can give and fulfill.",
    interpretation:
      "下士听说道后大笑——不笑反而说明不是真正的道。道呈现出来的样子和它的本质常常是相反的：光明大道看起来暗昧，前进看起来像后退，平坦看起来像崎岖。'大音希声、大象无形'——真正伟大的东西往往不张扬。道虽然隐藏无名，但只有它才能善始善终、成就一切。",
    tags: ["上士", "大音希声", "大象无形"],
    category: "修身之德",
  },
  {
    id: 42,
    chineseTitle: "道生一",
    chinese:
      "道生一，一生二，二生三，三生万物。万物负阴而抱阳，冲气以为和。人之所恶，唯孤寡不谷，而王公以为称。故物或损之而益，或益之而损。人之所教，我亦教之。强梁者不得其死，吾将以为教父。",
    english:
      "The Tao gives birth to One. One gives birth to Two. Two gives birth to Three. Three gives birth to the ten thousand things. All things carry Yin yet embrace Yang. They blend their vital breaths to achieve harmony. What people hate is to be orphaned, lonely, unworthy — yet kings and princes call themselves by these names. Sometimes things are increased by being diminished; sometimes diminished by being increased. What others teach, I teach too. The violent and strong do not die a natural death. This shall be the father of my teaching.",
    interpretation:
      "这是道德经中最著名的宇宙生成论——道 → 一（混沌未分）→ 二（阴阳对立）→ 三（阴阳+和气）→ 万物。万物都包含着阴阳两面，通过'冲气'（阴阳交融）达到和谐。最后老子用'损之而益、益之而损'的辩证观来说明：看似失去反而得到，看似得到反而失去。",
    tags: ["道生一", "阴阳", "宇宙生成"],
    category: "宇宙之道",
  },
  {
    id: 43,
    chineseTitle: "天下之至柔",
    chinese:
      "天下之至柔，驰骋天下之至坚。无有入无间，吾是以知无为之有益。不言之教，无为之益，天下希及之。",
    english:
      "The softest thing in the world overcomes the hardest thing in the world. That without substance enters where there is no space. Therefore I know the benefit of non-action. The teaching without words, the benefit of non-action — few in the world can attain this.",
    interpretation:
      "天下最柔软的东西（比如水），可以穿透天下最坚硬的东西（比如岩石）。无形的东西能够进入没有缝隙的地方。'无为之益'——不强行作为的好处，是天下很少有人能达到的境界。",
    tags: ["至柔", "无为", "不言之教"],
    category: "宇宙之道",
  },
  {
    id: 44,
    chineseTitle: "名与身孰亲",
    chinese:
      "名与身孰亲？身与货孰多？得与亡孰病？甚爱必大费，多藏必厚亡。知足不辱，知止不殆，可以长久。",
    english:
      "Fame or your life — which is dearer? Your life or your wealth — which is more valuable? Gain or loss — which is more painful? Excessive love leads to great expense. Hoarding leads to heavy loss. He who knows enough will not be disgraced. He who knows when to stop will not be in danger. Thus one can long endure.",
    interpretation:
      "名与身、身与货、得与亡——三组追问直指人心。过于追求一样东西反而会付出巨大代价，积攒太多反而会遭遇重大损失。知道满足，就不会受到羞辱；知道适可而止，就不会遭遇危险。这样的人生才能长久。",
    tags: ["知足", "知止", "名身"],
    category: "修身之德",
  },
  {
    id: 45,
    chineseTitle: "大成若缺",
    chinese:
      "大成若缺，其用不弊。大盈若冲，其用不穷。大直若屈，大巧若拙，大辩若讷。躁胜寒，静胜热。清静为天下正。",
    english:
      "Great accomplishment seems incomplete, but its use never fails. Great fullness seems empty, but its use is inexhaustible. Great straightness seems crooked. Great skill seems clumsy. Great eloquence seems inarticulate. Movement overcomes cold. Stillness overcomes heat. Purity and stillness are the standard of the world.",
    interpretation:
      "最高境界的东西往往看起来是它的反面——最大的成就看起来有缺陷（因为还在不断成长）、最满的东西看起来是空虚的（因为可以不断充实）、最直的看起来弯弯曲曲、最灵巧的看似笨拙。'清静为天下正'——清净无为才是天下的正道。",
    tags: ["大成若缺", "大巧若拙", "清静"],
    category: "处世智慧",
  },
  {
    id: 46,
    chineseTitle: "天下有道",
    chinese:
      "天下有道，却走马以粪。天下无道，戎马生于郊。祸莫大于不知足，咎莫大于欲得。故知足之足，常足矣。",
    english:
      "When the world has the Tao, racehorses are used to haul manure. When the world lacks the Tao, warhorses are bred on the border. There is no greater disaster than not knowing what is enough. There is no greater fault than wanting to acquire more. Therefore the satisfaction of knowing enough is lasting satisfaction.",
    interpretation:
      "天下有道的太平时代，战马都用来耕田；天下无道的乱世，连母马都要上战场在野外生产。最大的祸害是不知足，最大的过错是贪得无厌。'知足之足，常足矣'——懂得满足的这种满足，是永恒的满足。",
    tags: ["知足", "天下有道", "战争与和平"],
    category: "治国之道",
  },
  {
    id: 47,
    chineseTitle: "不出户知天下",
    chinese:
      "不出户，知天下；不窥牖，见天道。其出弥远，其知弥少。是以圣人不行而知，不见而名，不为而成。",
    english:
      "Without going out the door, know the world. Without looking out the window, see the Tao of heaven. The farther you go, the less you know. Therefore the sage knows without traveling, names without seeing, and accomplishes without acting.",
    interpretation:
      "不出门就能知道天下事——不是靠神通，而是靠内观和悟道。走得越远，感官信息越多，反而离本质越远。圣人静观其变，通过洞察万物运行的规律，不需要亲历就能知晓。这强调的是一种直觉和内省的认知方式。",
    tags: ["内观", "知天下", "不行而知"],
    category: "修身之德",
  },
  {
    id: 48,
    chineseTitle: "为学日益",
    chinese:
      "为学日益，为道日损。损之又损，以至于无为。无为而无不为。取天下常以无事，及其有事，不足以取天下。",
    english:
      "In the pursuit of learning, every day something is acquired. In the pursuit of Tao, every day something is dropped. Less and less is done until non-action is achieved. When nothing is done, nothing is left undone. The world is ruled by letting things take their course. It cannot be ruled by interfering.",
    interpretation:
      "做学问是加法——每天增加知识；修道是减法——每天减少欲望、偏见、执着。减到不能再减，就达到了'无为'的境界。无为之后反而'无不为'——一切自然完成。治理天下靠的是不干扰，如果总是干预，就不配治理天下。",
    tags: ["为学", "为道", "损", "无为"],
    category: "修身之德",
  },
  {
    id: 49,
    chineseTitle: "圣人无常心",
    chinese:
      "圣人无常心，以百姓心为心。善者吾善之，不善者吾亦善之，德善。信者吾信之，不信者吾亦信之，德信。圣人在天下，歙歙为天下浑其心。百姓皆注其耳目，圣人皆孩之。",
    english:
      "The sage has no fixed mind. He takes the mind of the people as his mind. I am good to those who are good. I am also good to those who are not good. This is the goodness of virtue. I trust those who are trustworthy. I also trust those who are not trustworthy. This is the trust of virtue. The sage, in the world, draws in his mind and merges it with the world. People fix their eyes and ears on him; the sage treats them all as his children.",
    interpretation:
      "圣人没有固定不变的自己的想法，以老百姓的心为心。对善人善良，对不善的人也善良——这才能真正感化人。对诚信的人诚信，对不诚信的人也诚信——这才能建立起真正的信任。圣人混同天下，把所有人都当做孩子一样对待。",
    tags: ["圣人", "百姓心", "德善"],
    category: "治国之道",
  },
  {
    id: 50,
    chineseTitle: "出生入死",
    chinese:
      "出生入死。生之徒十有三，死之徒十有三，人之生动之死地亦十有三。夫何故？以其生生之厚。盖闻善摄生者，陆行不遇兕虎，入军不被甲兵。兕无所投其角，虎无所措其爪，兵无所容其刃。夫何故？以其无死地。",
    english:
      "Coming into life, entering into death. The companions of life are three in ten. The companions of death are three in ten. Those who hasten from life to death are also three in ten. Why is this? Because of their excessive striving for life. It is said that one who is skilled at preserving life travels on land without encountering rhinos or tigers and enters battle without being touched by weapons. The rhino finds no place to thrust its horn. The tiger finds no place to sink its claws. The weapon finds no place to receive its blade. Why is this? Because he has no place of death.",
    interpretation:
      "每个人都在'出生入死'的过程中。十分之三的人自然长寿，十分之三的人早亡，另有十分之三的人本来可以长寿但因为过度养护自己反而加速死亡——太在意生命的人反而活不长。真正善于养生的人不把自己置于危险的境地，所以反而能够完好无损。",
    tags: ["生死", "摄生", "无死地"],
    category: "生命哲学",
  },
  {
    id: 51,
    chineseTitle: "道生之德畜之",
    chinese:
      "道生之，德畜之，物形之，势成之。是以万物莫不尊道而贵德。道之尊，德之贵，夫莫之命而常自然。故道生之，德畜之，长之育之，成之熟之，养之覆之。生而不有，为而不恃，长而不宰。是谓玄德。",
    english:
      "The Tao gives birth to them. Virtue nourishes them. Matter gives them form. Circumstances complete them. Therefore all things honor the Tao and value virtue. The Tao is honored and virtue is valued without anyone's command — it is always natural. Thus the Tao gives birth, virtue nourishes, they grow and develop, they mature and ripen, they nurture and protect. Giving birth without possessing, acting without taking credit, growing without dominating — this is called the mysterious virtue.",
    interpretation:
      "万物诞生的四个条件：道生（赋予生命）、德畜（滋养培育）、物形（赋予形态）、势成（环境造就）。道和德的高贵在于从不命令万物却一切自然而成。最后再次强调玄德——生养而不占有、作为而不居功、成长而不主宰。",
    tags: ["道生德畜", "玄德", "自然"],
    category: "宇宙之道",
  },
  {
    id: 52,
    chineseTitle: "天下有始",
    chinese:
      "天下有始，以为天下母。既得其母，以知其子。既知其子，复守其母，没身不殆。塞其兑，闭其门，终身不勤。开其兑，济其事，终身不救。见小曰明，守柔曰强。用其光，复归其明，无遗身殃。是为习常。",
    english:
      "The world has a beginning, which is the mother of the world. Having known the mother, you can know her children. Having known the children, hold on to the mother, and to the end of your life you will meet no danger. Block the openings, shut the doors, and to the end of your life you will not toil. Open the openings, meddle with affairs, and to the end of your life you will not be saved. Seeing the small is called enlightenment. Preserving the soft is called strength. Use the light, but return to enlightenment, and you will avoid disasters. This is following the eternal.",
    interpretation:
      "天下有一个开端（道），它是万物的母亲。知道了母亲就能了解孩子，了解了孩子更要守住母亲。关闭感官的通道、不忙于琐事，才能终身不劳苦。能看到微小的事物叫做'明'，能保持柔弱的叫做'强'。",
    tags: ["天下母", "见小曰明", "习常"],
    category: "修身之德",
  },
  {
    id: 53,
    chineseTitle: "使我介然有知",
    chinese:
      "使我介然有知，行于大道，唯施是畏。大道甚夷，而民好径。朝甚除，田甚芜，仓甚虚。服文彩，带利剑，厌饮食，财货有余。是谓盗夸。非道也哉！",
    english:
      "If I had even a little knowledge, I would walk on the great Tao. My only fear would be to stray from it. The great Tao is very smooth, but people love the bypaths. The court is very corrupt. The fields are very weedy. The granaries are very empty. Yet they wear elegant clothes, carry sharp swords, are satiated with food and drink, and have surplus wealth. This is called boasting of robbery. This is not the Tao!",
    interpretation:
      "大道本来是平坦的，但人们喜欢走捷径（小径）。当权者穿着华丽的衣服、佩戴利剑、吃腻了美食、财富有余，而百姓的田地荒芜、粮仓空虚——老子痛斥这是'盗夸'（强盗头子）。这是老子社会批判最激烈的一章。",
    tags: ["大道", "盗夸", "社会批判"],
    category: "治国之道",
  },
  {
    id: 54,
    chineseTitle: "善建者不拔",
    chinese:
      "善建者不拔，善抱者不脱，子孙以祭祀不辍。修之于身，其德乃真；修之于家，其德乃余；修之于乡，其德乃长；修之于邦，其德乃丰；修之于天下，其德乃普。故以身观身，以家观家，以乡观乡，以邦观邦，以天下观天下。吾何以知天下然哉？以此。",
    english:
      "What is well planted cannot be uprooted. What is well embraced cannot slip away. Your descendants will carry on the ancestral sacrifice without end. Cultivate it in yourself, and virtue will be genuine. Cultivate it in the family, and virtue will be abundant. Cultivate it in the village, and virtue will be lasting. Cultivate it in the state, and virtue will be prosperous. Cultivate it in the world, and virtue will be universal. Therefore look at yourself through yourself. Look at the family through the family. Look at the village through the village. Look at the state through the state. Look at the world through the world. How do I know that the world is like this? By this.",
    interpretation:
      "修道的路径从自身开始，逐层扩展——修身→齐家→化乡→治国→平天下。每一层的标准不同，但根本都是道和德。观察事物要从事物本身出发，而不是用外在的标准。这章和《大学》的修身齐家治国平天下的思想相通。",
    tags: ["修身", "齐家", "治国", "观"],
    category: "治国之道",
  },
  {
    id: 55,
    chineseTitle: "含德之厚比于赤子",
    chinese:
      "含德之厚，比于赤子。毒虫不螫，猛兽不据，攫鸟不搏。骨弱筋柔而握固。未知牝牡之合而朘作，精之至也。终日号而不嗄，和之至也。知和曰常，知常曰明。益生曰祥，心使气曰强。物壮则老，谓之不道，不道早已。",
    english:
      "One who is filled with profound virtue is like a newborn baby. Poisonous insects will not sting him. Fierce beasts will not seize him. Birds of prey will not strike him. His bones are weak and his sinews soft, yet his grip is firm. He does not know the union of male and female, yet his organ is aroused — his essence is at its height. He cries all day without becoming hoarse — his harmony is perfect. To know harmony is the eternal. To know the eternal is enlightenment. To strive for increase of life is ominous. To let the heart control the breath is to force things. When things reach their prime, they begin to age — this is going against the Tao. What goes against the Tao comes to an early end.",
    interpretation:
      "德行深厚的人像赤子（初生婴儿）——柔弱却有力量、无知却有智慧。婴儿不主动伤害什么，所以也不会被伤害。这是一种浑然天成的状态。但要注意，若刻意去追求这种状态（益生、心使气），反而会走向反面。'物壮则老'再次出现——过度强盛就是衰老的开始。",
    tags: ["赤子", "含德", "和", "常"],
    category: "修身之德",
  },
  {
    id: 56,
    chineseTitle: "知者不言",
    chinese:
      "知者不言，言者不知。塞其兑，闭其门，挫其锐，解其纷，和其光，同其尘，是谓玄同。故不可得而亲，不可得而疏；不可得而利，不可得而害；不可得而贵，不可得而贱。故为天下贵。",
    english:
      "Those who know do not talk. Those who talk do not know. Block the openings, shut the doors. Blunt the sharpness, untie the tangles. Soften the brightness, settle the dust. This is called the mysterious unity. Thus one cannot be brought close, nor can one be alienated. One cannot be benefited, nor can one be harmed. One cannot be honored, nor can one be degraded. Therefore one is the most valued in the world.",
    interpretation:
      "'知者不言，言者不知'——真正明白的人不说太多，说太多的人不明白。这个'玄同'的境界是人超越了亲疏、利害、贵贱这些二元对立，达到了一种不可被外界左右的境界。这样的人才真正自由。",
    tags: ["知者不言", "玄同", "超越"],
    category: "修身之德",
  },
  {
    id: 57,
    chineseTitle: "以正治国以奇用兵",
    chinese:
      "以正治国，以奇用兵，以无事取天下。吾何以知其然哉？以此：天下多忌讳，而民弥贫；民多利器，国家滋昏；人多技巧，奇物滋起；法令滋彰，盗贼多有。故圣人云：我无为而民自化，我好静而民自正，我无事而民自富，我无欲而民自朴。",
    english:
      "Govern the state with correctness. Wage war with surprise tactics. Win the world by not interfering. How do I know this? By this: The more prohibitions there are, the poorer the people become. The more sharp weapons the people have, the more confused the state becomes. The more clever and skillful people are, the more strange things appear. The more laws and commands are issued, the more thieves and robbers there are. Therefore the sage says: I take no action and the people transform themselves. I love stillness and the people correct themselves. I do not interfere and the people enrich themselves. I have no desires and the people become simple on their own.",
    interpretation:
      "治国用'正'（正道），用兵用'奇'（奇谋），得天下用'无事'（不折腾）。越是禁忌多，人民越穷；越是技巧多，奇怪的东西越多；越是法令严密，盗贼反而越多。这是典型的'越管制越失序'的逻辑。圣人的做法是：我无为、我好静、我无事、我无欲，人民自然变好。",
    tags: ["治国", "无为", "无事"],
    category: "治国之道",
  },
  {
    id: 58,
    chineseTitle: "其政闷闷",
    chinese:
      "其政闷闷，其民淳淳；其政察察，其民缺缺。祸兮福之所倚，福兮祸之所伏。孰知其极？其无正也。正复为奇，善复为妖。人之迷，其日固久。是以圣人方而不割，廉而不刿，直而不肆，光而不耀。",
    english:
      "When the government is muddled and confused, the people are simple and sincere. When the government is sharp and discerning, the people are cunning and deceitful. Disaster is what fortune depends upon. Fortune is where disaster hides. Who knows their limit? There is no absolute norm. The normal becomes the strange. Good becomes monstrous. People have been confused about this for a long time. Therefore the sage is square but does not cut, has sharp edges but does not pierce, is straight but not rigid, shines but does not dazzle.",
    interpretation:
      "'祸兮福之所倚，福兮祸之所伏'——这是道德经最广为流传的句子之一。灾祸紧挨着幸福，幸福中潜伏着灾祸。没有什么是绝对的好坏。所以圣人方正但不割人、有棱角但不伤人、直率但不放肆、光明但不刺眼。",
    tags: ["祸福相依", "辩证", "圣人"],
    category: "处世智慧",
  },
  {
    id: 59,
    chineseTitle: "治人事天莫若啬",
    chinese:
      "治人事天，莫若啬。夫唯啬，是谓早服。早服谓之重积德。重积德则无不克。无不克则莫知其极。莫知其极，可以有国。有国之母，可以长久。是谓深根固柢，长生久视之道。",
    english:
      "In governing people and serving heaven, there is nothing better than frugality. Only by frugality can one be prepared early. Being prepared early means accumulating virtue heavily. Accumulating virtue heavily means there is nothing that cannot be overcome. When nothing cannot be overcome, no one knows your limit. When no one knows your limit, you can possess the state. Possessing the mother of the state, you can long endure. This is called having deep roots and a firm foundation — the Tao of long life and lasting vision.",
    interpretation:
      "'啬'不是吝啬，而是节用、爱惜、积蓄——治理人事和顺应天道最好的方法就是珍惜和节约。这只是为了早做准备、积累德行。积德深厚了就无往不胜，无往不胜了就不可限量。这是'深根固柢、长生久视'的大道。",
    tags: ["啬", "积德", "深根固柢"],
    category: "治国之道",
  },
  {
    id: 60,
    chineseTitle: "治大国若烹小鲜",
    chinese:
      "治大国若烹小鲜。以道莅天下，其鬼不神。非其鬼不神，其神不伤人。非其神不伤人，圣人亦不伤人。夫两不相伤，故德交归焉。",
    english:
      "Ruling a large country is like cooking a small fish. When the Tao is used to rule the world, ghosts lose their power. Not that ghosts lose their power, but their power does not harm people. Not only do their powers not harm people, but the sage does not harm people either. Neither harming the other, virtue flows and returns to both.",
    interpretation:
      "最著名的治理比喻——'治大国若烹小鲜'。煎小鱼不能频繁翻动，否则鱼肉就碎了。治理大国也一样，不能频繁折腾折腾。以道治理天下，连所谓的邪恶力量（鬼）都失去了作用——不是它们没有力量了，而是它们伤害不了人。圣人不伤害人，邪恶力量也不伤害人，德就体现在所有人身上。",
    tags: ["治大国若烹小鲜", "不折腾", "德"],
    category: "治国之道",
  },
  {
    id: 61,
    chineseTitle: "大邦者下流",
    chinese:
      "大邦者下流，天下之牝，天下之交也。牝常以静胜牡，以静为下。故大邦以下小邦，则取小邦；小邦以下大邦，则取大邦。故或下以取，或下而取。大邦不过欲兼畜人，小邦不过欲入事人。夫两者各得其所欲，大者宜为下。",
    english:
      "A large state is like the low-lying river delta — the female of the world, the converging point of the world. The female always overcomes the male by stillness. By stillness, she is below. Therefore the large state, by placing itself below the small state, wins the small state. The small state, by placing itself below the large state, wins the large state. Thus some lower themselves to win; others are low and win. The large state only wants to gather and protect people; the small state only wants to join and serve people. For both to get what they want, the large one should be below.",
    interpretation:
      "大国应该像江河的下游（大海），处于最低的位置，所有的水流都汇聚到这里。女性以静制动、以下取胜。大国对效果放低姿态就能取得小国的信任，小国对大国谦卑就能获得大国的庇护。最关键的是最后一句——大国应该处于下位。这是老子的国际关系智慧：强者应该更谦卑。",
    tags: ["大国", "下流", "牝", "国际关系"],
    category: "治国之道",
  },
  {
    id: 62,
    chineseTitle: "道者万物之奥",
    chinese:
      "道者，万物之奥，善人之宝，不善人之所保。美言可以市尊，美行可以加人。人之不善，何弃之有？故立天子，置三公，虽有拱璧以先驷马，不如坐进此道。古之所以贵此道者何？不曰求以得，有罪以免邪？故为天下贵。",
    english:
      "The Tao is the hidden treasure of all things. It is the good man's treasure and the bad man's refuge. Beautiful words can buy honor. Beautiful deeds can raise one above others. But if a person is not good, why should he be abandoned? Therefore when the emperor is enthroned and the three ministers appointed, rather than presenting jade disks followed by teams of horses, sit still and offer the Tao. Why did the ancients value the Tao so much? Was it not said: those who seek will find, and those who have done wrong will be forgiven? Therefore the Tao is the treasure of the world.",
    interpretation:
      "'道'不仅是善人的宝物，也是不善之人的庇护所——因为道包容一切，不善之人也有修道和改变的机会。华丽的言辞和隆重的仪式，都不如静下心来修道。古人为什么重视道？因为寻找道的人会有收获，犯过错的人也会被道宽恕。道是天下最珍贵的东西。",
    tags: ["道", "万物之奥", "包容"],
    category: "宇宙之道",
  },
  {
    id: 63,
    chineseTitle: "为无为事无事",
    chinese:
      "为无为，事无事，味无味。大小多少，报怨以德。图难于其易，为大于其细。天下难事必作于易，天下大事必作于细。是以圣人终不为大，故能成其大。夫轻诺必寡信，多易必多难。是以圣人犹难之，故终无难矣。",
    english:
      "Act without action. Manage without meddling. Taste without tasting. Great or small, many or few — repay hatred with virtue. Deal with the difficult while it is still easy. Handle the great while it is still small. The most difficult things in the world must be done while they are still easy. The greatest things in the world must be done while they are still small. Therefore the sage never does great things, which is why he can accomplish them. Those who make promises lightly seldom keep their word. Those who take things too lightly will meet with much difficulty. Therefore the sage regards things as difficult, and so he never has difficulties.",
    interpretation:
      "以无为的态度去作为，以无事的方式去做事。'报怨以德'——用德来回应怨恨。'天下难事必作于易，天下大事必作于细'——大事难事要从容易处、细微处开始。圣人不自以为在做大事，反而能成就大事。轻诺则寡信，把事情看得太容易反而会遇到许多困难。",
    tags: ["无为", "报怨以德", "大事必作于细"],
    category: "处世智慧",
  },
  {
    id: 64,
    chineseTitle: "其安易持",
    chinese:
      "其安易持，其未兆易谋，其脆易泮，其微易散。为之于未有，治之于未乱。合抱之木，生于毫末；九层之台，起于累土；千里之行，始于足下。为者败之，执者失之。是以圣人无为故无败，无执故无失。民之从事，常于几成而败之。慎终如始，则无败事。是以圣人欲不欲，不贵难得之货；学不学，复众人之所过。以辅万物之自然而不敢为。",
    english:
      "What is at rest is easy to hold. What has not yet given a sign is easy to plan for. What is fragile is easy to break. What is tiny is easy to scatter. Deal with things before they arise. Manage affairs before they become chaotic. A tree as big as a man's embrace grows from a tiny shoot. A terrace nine stories high rises from a pile of earth. A journey of a thousand miles begins with a single step. Those who act will fail. Those who grasp will lose. Therefore the sage takes no action and does not fail. He grasps nothing and loses nothing. When people handle affairs, they often fail just before completion. If one is as careful at the end as at the beginning, there will be no failure. Therefore the sage desires to have no desires, does not value rare treasures. He learns to unlearn, returns to what the masses have passed by. He helps all things follow their natural course, but dares not to interfere.",
    interpretation:
      "这一章包含三个千古名句：'合抱之木，生于毫末'（参天大树生于细小的萌芽）、'九层之台，起于累土'、'千里之行，始于足下'。核心思想是事物从萌芽到壮大的过程，要在事情还没发生时就开始行动。最难的往往在接近完成时失败——'慎终如始，则无败事'。",
    tags: ["千里之行始于足下", "合抱之木", "慎终如始"],
    category: "处世智慧",
  },
  {
    id: 65,
    chineseTitle: "古之善为道者",
    chinese:
      "古之善为道者，非以明民，将以愚之。民之难治，以其智多。故以智治国，国之贼；不以智治国，国之福。知此两者亦稽式。常知稽式，是谓玄德。玄德深矣远矣，与物反矣，然后乃至大顺。",
    english:
      "Those of old who were adept at the Tao did not use it to enlighten the people, but to keep them simple. People are difficult to govern because they have too much cleverness. Therefore to govern the state with cleverness is a crime against the state. Not to govern the state with cleverness is a blessing to the state. To know these two is also a model. Always knowing the model — this is called the mysterious virtue. The mysterious virtue is deep and far-reaching. It leads things back, and then they arrive at complete harmony.",
    interpretation:
      "这章容易引起误解——'愚之'不是愚民政策，而是让人民回归淳朴、减少机巧之心。老子认为人民之所以难以治理，是因为计谋和机巧太多。用智巧来治理国家是国家的祸害，不用智巧才是国家的福祉。明白这个规律就是'玄德'。",
    tags: ["愚民", "玄德", "大顺"],
    category: "治国之道",
  },
  {
    id: 66,
    chineseTitle: "江海所以能为百谷王者",
    chinese:
      "江海所以能为百谷王者，以其善下之，故能为百谷王。是以欲上民，必以言下之；欲先民，必以身后之。是以圣人处上而民不重，处前而民不害。是以天下乐推而不厌。以其不争，故天下莫能与之争。",
    english:
      "The rivers and seas can be kings of the hundred valleys because they are good at staying below them. Thus they can be kings of the hundred valleys. Therefore if you want to be above the people, you must speak as if you are below them. If you want to lead the people, you must place yourself behind them. Therefore the sage is above, but the people do not feel the weight. He is in front, but the people do not feel harmed. Therefore the world joyfully supports him and never wearies of him. Because he does not compete, no one in the world can compete with him.",
    interpretation:
      "江海因为甘居低位所以能成为百川之王——这是'以下为上'的经典比喻。想要高居人上就要言词谦下，想要走在人前就要先退到人后。圣人在上位，人民不觉得有负担；圣人在前面，人民不觉得有妨碍。核心还是'不争'——不争的人，天下没有人能与他争。",
    tags: ["善下", "不争", "江海"],
    category: "治国之道",
  },
  {
    id: 67,
    chineseTitle: "我有三宝",
    chinese:
      "天下皆谓我道大，似不肖。夫唯大，故似不肖。若肖，久矣其细也夫。我有三宝，持而保之：一曰慈，二曰俭，三曰不敢为天下先。慈故能勇，俭故能广，不敢为天下先故能成器长。今舍慈且勇，舍俭且广，舍后且先，死矣！夫慈，以战则胜，以守则固。天将救之，以慈卫之。",
    english:
      "Everyone in the world says my Tao is great, but it seems unlike anything else. Only because it is great does it seem unlike anything else. If it were like something else, it would have become small long ago. I have three treasures that I hold and protect: The first is compassion. The second is frugality. The third is not daring to be ahead of the world. With compassion, one can be brave. With frugality, one can be generous. Not daring to be ahead of the world, one can become the leader of all things. Now, if one abandons compassion but tries to be brave, abandons frugality but tries to be generous, abandons staying behind but tries to lead — that leads to death! With compassion, in attack you will win; in defense you will be solid. When heaven is about to save someone, it protects them with compassion.",
    interpretation:
      "老子自述三宝：慈（慈爱之心）、俭（节俭朴素）、不敢为天下先（谦让不争先）。这是老子'道'的三个核心品质在人身上的体现。其中'慈'是根本——有了慈爱，才能生出真正的勇气、才能无私奉献。最后一句把慈上升到天道的层面——上天要救一个人，就会用慈爱来保护他。",
    tags: ["三宝", "慈", "俭", "不敢为天下先"],
    category: "修身之德",
  },
  {
    id: 68,
    chineseTitle: "善为士者不武",
    chinese:
      "善为士者不武，善战者不怒，善胜敌者不与，善用人者为之下。是谓不争之德，是谓用人之力，是谓配天古之极。",
    english:
      "A good warrior does not use force. A good fighter does not give way to anger. A good winner of victory does not confront the enemy. A good employer of people places himself below them. This is called the virtue of non-contention. This is called using the strength of others. This is called matching the ancient ultimate — heaven.",
    interpretation:
      "四个'善……者不……'的排比：善于做将帅的不逞勇武、善于作战的不轻易发怒、善于胜敌的不与敌人正面交锋、善于用人的对人谦下。这就是'不争之德'——不与人争反而能发挥他人的力量。这和天道是一致的。",
    tags: ["不武", "不怒", "不争之德"],
    category: "处世智慧",
  },
  {
    id: 69,
    chineseTitle: "用兵有言",
    chinese:
      "用兵有言：吾不敢为主而为客，不敢进寸而退尺。是谓行无行，攘无臂，执无兵，扔无敌。祸莫大于轻敌，轻敌几丧吾宝。故抗兵相若，哀者胜矣。",
    english:
      "There is a saying among strategists: I dare not be the host, but rather the guest. I dare not advance an inch, but rather retreat a foot. This is called marching without marching, stretching out without arms, grasping without weapons, throwing without an enemy. There is no greater disaster than underestimating the enemy. Underestimating the enemy nearly caused me to lose my three treasures. Therefore when two well-matched armies oppose each other, the one with sorrow will win.",
    interpretation:
      "老子继续发挥他的军事哲学：不敢主动出击，宁可退守；不敢前进一寸，宁可后退一尺。表面上是被动的，其实是最高明的战术——无形之兵、无臂之臂、无兵之兵。最大的灾祸是轻敌。最后一句'哀者胜矣'——怀着悲悯之心的一方会胜利，因为慈爱能激发最大的战斗力。",
    tags: ["用兵", "哀者胜", "不为主"],
    category: "治国之道",
  },
  {
    id: 70,
    chineseTitle: "吾言甚易知",
    chinese:
      "吾言甚易知，甚易行。天下莫能知，莫能行。言有宗，事有君。夫唯无知，是以不我知。知我者希，则我者贵。是以圣人被褐怀玉。",
    english:
      "My words are very easy to understand and very easy to practice. Yet no one in the world can understand them and no one can practice them. My words have an ancestor; my deeds have a lord. Only because people do not know this, they do not know me. Those who know me are rare; those who follow me are precious. Therefore the sage wears rough clothing but carries jade in his heart.",
    interpretation:
      "老子发出孤独的感叹——我说的话其实很容易理解、很容易实践，但天下人就是不明白、不去做。他说的话有来源（宗），做的事有主宰（君）。太少了了解他、太少了追随他。最后一句'被褐怀玉'成为成语——身穿粗布衣服，怀中揣着美玉。真正的价值不显露在外。",
    tags: ["孤独", "被褐怀玉", "知我者希"],
    category: "修身之德",
  },
  {
    id: 71,
    chineseTitle: "知不知上",
    chinese:
      "知不知，上；不知知，病。夫唯病病，是以不病。圣人不病，以其病病，是以不病。",
    english:
      "Knowing that you do not know is the highest. Not knowing but thinking you know is a sickness. Only by recognizing the sickness as sickness can one be free from sickness. The sage is free from sickness because he recognizes the sickness as sickness. Therefore he is free from sickness.",
    interpretation:
      "知道自己不知道——这是最高的智慧。不知道自己不知道，却以为自己知道——这是毛病。圣人没有这个毛病，因为他认识到自己的无知，所以他不犯这个错误。这就是苏格拉底式的智慧：我唯一知道的就是我一无所知。",
    tags: ["知不知", "自知", "智慧"],
    category: "修身之德",
  },
  {
    id: 72,
    chineseTitle: "民不畏威则大威至",
    chinese:
      "民不畏威，则大威至。无狎其所居，无厌其所生。夫唯不厌，是以不厌。是以圣人自知不自见，自爱不自贵。故去彼取此。",
    english:
      "When the people no longer fear the ruler's power, then great power will come. Do not meddle with their dwellings. Do not oppress their livelihoods. Only by not oppressing them will they not be oppressed. Therefore the sage knows himself but does not show himself. He loves himself but does not exalt himself. Thus he rejects that and takes this.",
    interpretation:
      "当人民不再害怕统治者的威权时，真正的大威（更大的动乱）就要来了。不要干扰百姓的安居环境，不要压榨他们的生存空间。你不压迫他们，他们就不会厌弃你。圣人有自知之明但不自我表现，爱惜自己但不自以为了不起。",
    tags: ["民不畏威", "自知", "自爱"],
    category: "治国之道",
  },
  {
    id: 73,
    chineseTitle: "勇于敢则杀",
    chinese:
      "勇于敢则杀，勇于不敢则活。此两者，或利或害。天之所恶，孰知其故？是以圣人犹难之。天之道，不争而善胜，不言而善应，不召而自来，繟然而善谋。天网恢恢，疏而不失。",
    english:
      "Courage in daring leads to death. Courage in not daring leads to life. These two — one brings benefit, one brings harm. Who knows the reason for what heaven detests? Even the sage finds this difficult. The Tao of heaven does not contend yet is good at winning, does not speak yet is good at responding, is not called yet comes on its own, is calm yet good at planning. The net of heaven is vast and wide. Its meshes are wide, but nothing slips through.",
    interpretation:
      "勇敢到无所顾忌（胆大妄为）的人会死，勇敢到有所不敢的人才能活——两种勇，一种有害，一种有利。天的规律是：不争而善胜、不言而善应、不召而自来。最后一句'天网恢恢，疏而不失'是千古名句——天道像一张大网，网眼虽然稀疏，但没有谁能逃脱它的法则。",
    tags: ["勇于不敢", "天网恢恢", "天之道"],
    category: "生命哲学",
  },
  {
    id: 74,
    chineseTitle: "民不畏死",
    chinese:
      "民不畏死，奈何以死惧之？若使民常畏死，而为奇者，吾得执而杀之，孰敢？常有司杀者杀。夫代司杀者杀，是谓代大匠斫。夫代大匠斫者，希有不伤其手矣。",
    english:
      "When the people do not fear death, what is the use of threatening them with death? If the people always feared death, and I could seize those who do evil and kill them — who would dare? There is always an executioner who kills. To substitute for the executioner in killing is like substituting for the master carpenter in chopping wood. Those who substitute for the master carpenter rarely avoid hurting their own hands.",
    interpretation:
      "当老百姓不怕死的时候，用死刑来威胁他们还有什么用？如果人民怕死，把那些为非作歹的人抓来杀掉，看看谁还敢？但老子马上指出——处决人应该由专门的执行者（司杀者/天道），而不是任何个人代替天道来杀人。代替天道杀人，就像代替木匠大师去砍木头，很少有不伤到自己手的。",
    tags: ["民不畏死", "死刑", "天道"],
    category: "治国之道",
  },
  {
    id: 75,
    chineseTitle: "民之饥",
    chinese:
      "民之饥，以其上食税之多，是以饥。民之难治，以其上之有为，是以难治。民之轻死，以其上求生之厚，是以轻死。夫唯无以生为者，是贤于贵生。",
    english:
      "The people are hungry because their rulers consume too much in taxes. Therefore they are hungry. The people are difficult to govern because their rulers meddle in affairs. Therefore they are difficult to govern. The people regard death lightly because their rulers are obsessed with life. Therefore they regard death lightly. Only those who do not make a business out of living are wiser than those who value life excessively.",
    interpretation:
      "人民为什么会饿？因为上面抽税太重。人民为什么难以治理？因为上面管得太多了。人民为什么不怕死？因为上面追求安逸享受太过度了（逼得人民活不下去）。最后一个深刻的洞察——越是不刻意追求生活享受的人，越是胜过那些过分看重生活的人。",
    tags: ["苛政", "民生", "贵生"],
    category: "治国之道",
  },
  {
    id: 76,
    chineseTitle: "人之生也柔弱",
    chinese:
      "人之生也柔弱，其死也坚强。万物草木之生也柔脆，其死也枯槁。故坚强者死之徒，柔弱者生之徒。是以兵强则灭，木强则折。强大处下，柔弱处上。",
    english:
      "When a person is born, he is soft and weak. When he dies, he is hard and stiff. When the ten thousand things and plants and trees are alive, they are soft and tender. When they die, they are dry and brittle. Therefore hardness and stiffness are companions of death. Softness and gentleness are companions of life. Therefore an army that is too rigid will be defeated. A tree that is too hard will be broken. The hard and strong will fall. The soft and weak will rise.",
    interpretation:
      "人活着的时候身体是柔软的，死后就僵硬了。草木活着的时候柔软，死后枯槁坚硬。所以'坚强者死之徒，柔弱者生之徒'——强硬是死的属性，柔软是生的属性。军队太强硬了就会失败，树木太坚硬就会被折断。强大的反而处于下方，柔弱的反而处于上方。这是老子'贵柔'思想的生动论证。",
    tags: ["柔弱", "坚强", "生死"],
    category: "生命哲学",
  },
  {
    id: 77,
    chineseTitle: "天之道其犹张弓与",
    chinese:
      "天之道，其犹张弓与？高者抑之，下者举之；有余者损之，不足者补之。天之道，损有余而补不足。人之道则不然，损不足以奉有余。孰能有余以奉天下？唯有道者。是以圣人为而不恃，功成而不处，其不欲见贤。",
    english:
      "The Tao of heaven — is it not like drawing a bow? What is high, it presses down. What is low, it lifts up. What has too much, it takes away from. What does not have enough, it adds to. The Tao of heaven takes from those who have too much and gives to those who do not have enough. The way of man is just the opposite — it takes from those who do not have enough to give to those who already have too much. Who can have a surplus and give it to the world? Only one who follows the Tao. Therefore the sage acts without relying on anything, accomplishes without dwelling on it, and has no desire to display his virtue.",
    interpretation:
      "天道就像拉弓——高了就压低一点，低了就抬高一点，拉得太满就松一点，拉得不够就紧一点。天道是'损有余而补不足'（减少多余的来补充不足的）。但人类社会却相反——'损不足以奉有余'（穷人补贴富人）。这是老子对当时社会不公的最深刻批判。谁能把多余的拿来给天下人？只有得道之人。",
    tags: ["天道", "损有余而补不足", "公义"],
    category: "宇宙之道",
  },
  {
    id: 78,
    chineseTitle: "天下莫柔弱于水",
    chinese:
      "天下莫柔弱于水，而攻坚强者莫之能胜，以其无以易之。弱之胜强，柔之胜刚，天下莫不知，莫能行。是以圣人云：受国之垢，是谓社稷主；受国不祥，是为天下王。正言若反。",
    english:
      "Nothing in the world is softer and weaker than water. Yet for attacking the hard and strong, nothing can surpass it. Nothing can take its place. That the weak overcomes the strong, that the soft overcomes the hard — everyone in the world knows this, yet no one can practice it. Therefore the sage says: He who takes upon himself the country's disgrace is the lord of the state. He who takes upon himself the country's misfortune is the king of the world. True words seem paradoxical.",
    interpretation:
      "水墨系列的终极原型——天下没有任何东西比水更柔弱，但要攻克坚硬的东西，没有能胜过水的（水滴石穿）。弱胜强、柔克刚，这个道理天下人都知道，却没有人能做到。能承受国家的屈辱，才能做社稷之主；能承担国家的灾难，才能做天下之王。'正言若反'——真正的道理往往听起来像反话。",
    tags: ["水", "柔弱胜刚强", "正言若反"],
    category: "宇宙之道",
  },
  {
    id: 79,
    chineseTitle: "和大怨必有余怨",
    chinese:
      "和大怨，必有余怨，安可以为善？是以圣人执左契而不责于人。有德司契，无德司彻。天道无亲，常与善人。",
    english:
      "When great hatred is reconciled, some hatred will remain. How can this be considered good? Therefore the sage keeps the left half of the contract but does not demand payment from others. Those with virtue tend to the contract. Those without virtue tend to the exaction. The Tao of heaven has no favorites. It is always with the good person.",
    interpretation:
      "调解了大怨后一定会留下残余的怨气，这怎么能算好呢？最好是从一开始就不产生怨恨。圣人就像持有借据但不追讨的人——有德的人宽厚待人，无德的人才斤斤计较。'天道无亲，常与善人'——天道没有偏爱，但永远站在善良的人一边。",
    tags: ["和怨", "天道无亲", "善人"],
    category: "处世智慧",
  },
  {
    id: 80,
    chineseTitle: "小国寡民",
    chinese:
      "小国寡民。使有什伯之器而不用，使民重死而不远徙。虽有舟舆，无所乘之；虽有甲兵，无所陈之。使民复结绳而用之。甘其食，美其服，安其居，乐其俗。邻国相望，鸡犬之声相闻，民至老死不相往来。",
    english:
      "Let there be a small country with few people. Though they have machines that can work ten to a hundred times faster, they do not use them. Though the people take death seriously, they do not travel far. Though they have boats and carriages, no one rides in them. Though they have armor and weapons, no one displays them. Let the people return to tying knots and using them. Let them enjoy their food, be beautiful in their clothing, be satisfied with their homes, and take pleasure in their customs. Neighboring countries may look across at one another, their chickens and dogs may be heard — yet the people will grow old and die without visiting one another.",
    interpretation:
      "这是老子描绘的理想社会（乌托邦）——小国寡民，人民有各种器具但不需要用、有船有车但不需要坐、有铠甲兵器但没有地方陈列。人民回到结绳记事的简单状态，满足于自己的生活——'甘其食、美其服、安其居、乐其俗'。邻国之间鸡犬之声响相互听见，但人民一辈子不需要互相往来——因为各自都满足于自己的生活。",
    tags: ["小国寡民", "理想社会", "甘食美服"],
    category: "治国之道",
  },
  {
    id: 81,
    chineseTitle: "信言不美",
    chinese:
      "信言不美，美言不信。善者不辩，辩者不善。知者不博，博者不知。圣人不积，既以为人己愈有，既以与人己愈多。天之道，利而不害；圣人之道，为而不争。",
    english:
      "True words are not beautiful. Beautiful words are not true. The good do not argue. Those who argue are not good. The wise are not learned. The learned are not wise. The sage does not hoard. The more he does for others, the more he has. The more he gives to others, the greater his abundance. The Tao of heaven benefits and does not harm. The Tao of the sage acts and does not contend.",
    interpretation:
      "道德经终章，三组辩证收尾：真话不好听、好话不真实；善良的人不争辩、争辩的人不善良；真知的人不广博、广博的人不真知。圣人不断给予他人，自己反而更加富有。最后两句是全书的终极总结——天道是'利而不害'，圣人之道是'为而不争'。利他而不伤害人，作为而不与人争。",
    tags: ["信言不美", "利而不害", "为而不争"],
    category: "处世智慧",
  },
];

export function getChapterById(id: number): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}

export function getRandomChapter(): Chapter {
  return chapters[Math.floor(Math.random() * chapters.length)];
}

export function getChaptersByCategory(category: string): Chapter[] {
  return chapters.filter((c) => c.category === category);
}

export function searchChapters(query: string): Chapter[] {
  const q = query.toLowerCase();
  return chapters.filter(
    (c) =>
      c.chinese.includes(q) ||
      c.english.toLowerCase().includes(q) ||
      c.interpretation.includes(q) ||
      c.tags.some((t) => t.includes(q)) ||
      c.chineseTitle.includes(q)
  );
}
