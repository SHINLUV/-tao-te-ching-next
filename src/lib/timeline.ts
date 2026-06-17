export interface TimelineEvent {
  year: string;
  title: string;
  chineseTitle: string;
  description: string;
  stage: "birth" | "career" | "writing" | "departure" | "legacy";
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: "约公元前571年",
    title: "Birth of Lao Tzu",
    chineseTitle: "老子诞生",
    description:
      "老子出生于春秋时期楚国的苦县（今河南鹿邑），姓李名耳，字聃。据传出生时就满头白发，故被称为'老子'（老，即年长之意）。",
    stage: "birth",
  },
  {
    year: "约公元前550年",
    title: "Zhou Dynasty Librarian",
    chineseTitle: "周守藏室之史",
    description:
      "老子在周朝担任守藏室之史——相当于今天的国家图书馆馆长兼档案馆馆长。这个位置让他有机会遍览上古文献和典籍，深刻理解古代圣王的治国之道和天地运行的规律。",
    stage: "career",
  },
  {
    year: "约公元前518年",
    title: "Meeting with Confucius",
    chineseTitle: "孔子问礼于老子",
    description:
      "年轻时的孔子（约35岁）长途跋涉来到周都洛阳向老子请教礼的问题。老子说：'子所言者，其人与骨皆已朽矣，独其言在耳。'劝孔子去掉骄气和多欲。孔子回去后对弟子感叹：'鸟，吾知其能飞；鱼，吾知其能游；兽，吾知其能走……至于龙，吾不能知其乘风云而上天。吾今日见老子，其犹龙邪！'",
    stage: "career",
  },
  {
    year: "约公元前500年",
    title: "Decline of Zhou",
    chineseTitle: "周室衰微",
    description:
      "周王室日渐衰微，诸侯争霸，礼崩乐坏。老子看到天下大乱的根源在于人心远离了大道，决定辞官归隐。",
    stage: "departure",
  },
  {
    year: "约公元前485年",
    title: "Departure at Hangu Pass",
    chineseTitle: "老子出关 / 函谷关著书",
    description:
      "老子骑青牛西行至函谷关（今河南灵宝），关令尹喜善观天象，望见紫气东来，知有圣人将至，便在关口迎接。尹喜请求老子著书传世，老子遂写下五千余言，分为上下两篇——上篇论'道'、下篇论'德'。书成后，老子西出函谷关，'莫知其所终'。这就是《道德经》的由来。",
    stage: "writing",
  },
  {
    year: "约公元前480年",
    title: "Into the West, Never to Return",
    chineseTitle: "西出关，不知所终",
    description:
      "老子西出函谷关后，再也没有人知道他的下落。有人说他去了印度传道（化胡为佛），有人说他在终南山隐居，有人说他西行至昆仑山。'莫知其所终'四个字，成为中国文化史上最浪漫、最神秘的结尾。",
    stage: "departure",
  },
  {
    year: "公元前3世纪起",
    title: "Commentaries & Interpretations",
    chineseTitle: "注疏解释传统",
    description:
      "法家韩非子最早作《解老》《喻老》两篇，是现存最早的《道德经》注解。此后两千多年间，历代学者不断注疏——《河上公章句》、王弼《老子注》、苏辙《老子解》、憨山《老子道德经解》……形成了中国哲学史上最悠久的注释传统。",
    stage: "legacy",
  },
  {
    year: "公元7世纪",
    title: "Daoism as State Religion",
    chineseTitle: "道教成为国教",
    description:
      "唐朝皇帝李渊自称是老子的后代，尊封老子为'太上玄元皇帝'，将道教正式列入科举考试（道举）。武则天虽然崇佛，但唐玄宗再度推崇道教，亲注《道德经》。",
    stage: "legacy",
  },
  {
    year: "16世纪起",
    title: "Translation to the West",
    chineseTitle: "走向世界",
    description:
      "十六世纪，《道德经》由耶稣会传教士首次翻译成拉丁文传入欧洲。此后被翻译成英文、法文、德文、俄文等数十种语言。托尔斯泰、荣格、卡夫卡、海德格尔等西方文化巨匠都深受影响。",
    stage: "legacy",
  },
  {
    year: "今日",
    title: "Global Legacy",
    chineseTitle: "全球影响力",
    description:
      "《道德经》是仅次于《圣经》的被翻译最多的经典著作。全球发行量超过数亿册。在硅谷、在华尔街、在北京的茶室、在巴黎的书店——道德经的智慧继续影响着亿万人的生活。",
    stage: "legacy",
  },
];
