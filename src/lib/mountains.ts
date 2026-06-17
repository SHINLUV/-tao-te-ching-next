export interface Mountain {
  id: string;
  name: string;
  chineseName: string;
  location: string;
  description: string;
  elevation: string;
  significance: string;
  imageCredit: string;
}

export const mountains: Mountain[] = [
  {
    id: "wudang",
    name: "Wudang Mountains",
    chineseName: "武当山",
    location: "湖北 · 十堰",
    elevation: "1612m",
    description:
      "武当山是道教名山和武当武术的发源地。七十二峰朝大顶的奇特地貌被誉为'亘古无双胜境，天下第一仙山'。明成祖朱棣曾调动三十万军民大修武当，形成了九宫八观三十六庵堂的庞大建筑群。",
    significance:
      "真武大帝的道场，张三丰创立武当太极拳，是道教内丹修炼和太极拳的圣地。",
    imageCredit: "Photo by Zhang Wei",
  },
  {
    id: "qingcheng",
    name: "Mount Qingcheng",
    chineseName: "青城山",
    location: "四川 · 都江堰",
    elevation: "1260m",
    description:
      "青城山群峰环绕，状若城廓，林深树密，四季常青，故名'青城'。全山林木青翠，四季常青，曲径通幽，以'青城天下幽'著称于世。这里是道教的发祥地之一，张道陵曾在此结茅传道，创立了天师道。",
    significance:
      "道教发源地，天师道祖山，张道陵在此创立五斗米道，开启了道教的组织化传承。",
    imageCredit: "Photo by Li Ming",
  },
  {
    id: "longhu",
    name: "Mount Longhu",
    chineseName: "龙虎山",
    location: "江西 · 鹰潭",
    elevation: "247m",
    description:
      "龙虎山因山形似龙虎相斗而得名。这里是道教正一派的祖庭，张道陵第四代孙张盛在此定居传道，迄今已有近两千年的传承。龙虎山的丹霞地貌奇绝，泸溪河流淌其间，洞天福地遍布山间。",
    significance:
      "道教正一派祖庭，历代张天师世居之地，是道教符箓派和斋醮科仪的发源地。",
    imageCredit: "Photo by Wang Xiao",
  },
  {
    id: "qiyun",
    name: "Mount Qiyun",
    chineseName: "齐云山",
    location: "安徽 · 休宁",
    elevation: "585m",
    description:
      "齐云山古称白岳，与黄山南北相望，因'一石插天，与云并齐'而得名。全山有三十六奇峰、七十二怪岩，云雾缭绕，宛若仙境。这里是道教全真派的圣地，月华街上道观林立，被誉为'江南小武当'。",
    significance:
      "道教四大名山之一，全真派的重要道场，以丹霞地貌和道教文化景观闻名。",
    imageCredit: "Photo by Chen Yu",
  },
];
