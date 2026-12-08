export interface CoreLaw {
  id: string;
  index: string;
  titleZh: string;
  titleEn: string;
  essence: string;
  whyItWorks: string;
  visualDemoType: 'proportion' | 'color-ratio' | 'material' | 'silhouette' | 'lighting' | 'restraint';
  elevatedExample: string;
  clutteredExample: string;
  applications: {
    face: string;
    wardrobe: string;
    accessories: string;
    home: string;
  };
  selfCheck: string;
}

export const CORE_LAWS: CoreLaw[] = [
  {
    id: 'proportion-whitespace',
    index: '01',
    titleZh: '比例与留白',
    titleEn: 'Proportion & Negative Space',
    essence: '高级感的第一秘密不是“填满”，而是“敢于留空并把重心放对”。',
    whyItWorks:
      '人眼在黄金比例（约 3:5 或 3:7）和充足呼吸空间里会产生本能的愉悦与放松；一旦画面、衣服或房间被塞到 90% 以上，大脑瞬间进入“信息过载”，再贵的东西也会显得廉价拥挤。',
    visualDemoType: 'proportion',
    elevatedExample: '上短下长 3:7 切割、锁骨/脚踝适度露肤、客厅留出 35% 空墙与流畅走道',
    clutteredExample: '五五分上下一样长、全身裹死毫无透气口、每面墙都贴满挂画与杂物架',
    applications: {
      face: '面部五官要懂“留白”：眼睛已经化浓了，腮红和口红就做减法；发型头顶蓬松（头包脸）能瞬间优化脸部比例。',
      wardrobe: '黄金三七分：高腰下装或微塞衣角明确腰线；宽松大衣/卫衣配露出脚踝或细肩颈线，制造视觉透气感。',
      accessories: '颈部、耳部、手腕不要同时挂满重饰品；戴了存在感大耳环，脖子就干脆留白。',
      home: '遵循“二八藏露”原则：80% 杂物藏进封闭柜门，只把 20% 真正美的书、器皿和绿植留白陈列。',
    },
    selfCheck: '出门或整理房间后退一步看：最显眼的位置有 30% 以上是干净空白吗？',
  },
  {
    id: 'color-60-30-10',
    index: '02',
    titleZh: '色彩主次（60-30-10 法则）',
    titleEn: 'Color Hierarchy & Temperature',
    essence: '不是颜色越多越时髦，而是“大面积克制底色 + 少量灵魂点缀”。',
    whyItWorks:
      '无论莫奈的油画、顶奢展厅还是最好看的穿搭，都暗合 60% 主底色（稳住情绪）+ 30% 辅助色（建立层次）+ 10% 点睛色（制造记忆点）。此外，全身与全屋的色温（偏暖或偏冷）必须统一，才不会显得“脏”或“打架”。',
    visualDemoType: 'color-ratio',
    elevatedExample: '60% 燕麦米白 + 30% 暖棕羊绒 + 10% 酒红皮包/琥珀耳环（全身≤3色）',
    clutteredExample: '荧光粉上衣 + 亮蓝裤子 + 亮黄鞋 + 碎花包（颜色面积均等、彼此抢戏）',
    applications: {
      face: '先辨肤色冷暖：暖黄皮避开荧光冷粉/死亡芭比紫，选蜜桃杏/焦糖砖红；冷白皮驾驭玫瑰豆沙/冷梅子色极出彩。',
      wardrobe: '全身主色不超过 3 个（黑白灰米藏蓝属于百搭中性基底），用包、鞋、丝巾或袜子承担那 10% 的灵魂亮色。',
      accessories: '暖色系穿搭配香槟金/琥珀/玳瑁；冷色系穿搭配冷银/白金/珍珠，保持色温一致。',
      home: '60% 墙面天花（低饱和暖白/微灰）+ 30% 地板大沙发（原木/亚麻/深灰）+ 10% 抱枕、单椅、台灯与鲜花。',
    },
    selfCheck: '把你的穿搭或房间眯起眼睛看：能一眼分辨出哪一个颜色是绝对主角吗？',
  },
  {
    id: 'material-dialogue',
    index: '03',
    titleZh: '材质对话与触觉层次',
    titleEn: 'Material Contrast & Tactility',
    essence: '哪怕全身只有黑白灰，只要材质有反差，就立刻贵气十倍。',
    whyItWorks:
      '廉价感最大的来源是“单一、轻飘、反光塑料感”。高级审美永远在玩材质的对话：软配硬、哑光配微光泽、粗织配细腻。人眼即使不伸手摸，也能通过面料褶皱和表面反光瞬间判断质感。',
    visualDemoType: 'material',
    elevatedExample: '粗棒针毛衣（软/粗）+ 垂坠真丝/西装裤（滑/挺）+ 哑光牛皮包（硬/韧）',
    clutteredExample: '全身轻薄化纤反光面料、起球软塌 T 恤配反光廉价 PU 皮包',
    applications: {
      face: '面部也要“哑光与光泽”对话：底妆柔雾哑光（显得干净），而在颧骨、鼻尖、唇峰和发丝保留一点健康自然光泽。',
      wardrobe: '同色系穿搭秘诀就是“异材质碰撞”：比如全白穿搭用棉T + 亚麻阔腿裤 + 软皮乐福鞋，层次立刻立体。',
      accessories: '衣服柔软（针织/羊绒）就配利落硬朗金属/皮质表带；衣服硬挺（西装/牛仔）就用温润珍珠/丝巾柔化。',
      home: '空间至少融合 3 种天然材质：温润原木（温度）+ 棉麻羊毛织物（柔软）+ 石材/拉丝金属/玻璃（骨感与呼吸）。',
    },
    selfCheck: '你今天身上的衣服或房间里，有至少两种触感明显不同的好材质在对话吗？',
  },
  {
    id: 'line-silhouette',
    index: '04',
    titleZh: '线条、曲直与量感平衡',
    titleEn: 'Line, Curve vs Straight & Visual Weight',
    essence: '找到自己天生的“直曲线条”和“五官量感”，顺势而为远胜盲目跟风。',
    whyItWorks:
      '美有两种基础几何基因：直线（利落、酷、知性、现代）与曲线（柔和、浪漫、优雅、亲和）。同时人的长相分“大五官浓颜（高量感）”和“清秀淡颜（低量感）”。衣服、发型与配饰的线条必须和本人骨相契合。',
    visualDemoType: 'silhouette',
    elevatedExample: '骨感直线脸配利落风衣与几何耳钉；圆润柔和脸配微卷发与温柔羊绒开衫',
    clutteredExample: '清秀小量感淡颜硬穿夸张铆钉厚重垫肩；硬朗大骨骼硬塞小碎花蕾丝娃娃领',
    applications: {
      face: '直线型脸（下颌清晰、眼型偏长）适合利落微挑眉与大气简约妆；曲线型脸（脸颊圆润、杏眼）适合柔雾弧形眉与轻盈蓬松发。',
      wardrobe: '善用“松紧对比”：上宽下窄、上紧下松、外松内紧（敞开廓形外套露修身内搭），切忌全身松垮像套麻袋。',
      accessories: '小量感五官选精致细链与小巧耳钉；大量感立体五官完全撑得起雕塑感大耳环、粗链条与存在感腕表。',
      home: '空间线条也要有刚柔平衡：方正硬朗的柜体与墙面里，放一张圆润弧形茶几、球形纸灯或垂坠植物，立刻有了松弛感。',
    },
    selfCheck: '镜子里的衣服廓形是在“托举你的精神气”，还是把你整个人压垮/显得局促？',
  },
  {
    id: 'lighting-atmosphere',
    index: '05',
    titleZh: '光影层次与氛围温度',
    titleEn: 'Lighting Layers & Atmosphere',
    essence: '灯光是全世界性价比最高的“美学滤镜”——换盏灯，房间和人都换一个档次。',
    whyItWorks:
      '单一的头顶冷白吸顶灯（6000K+）会消灭所有立体阴影，让昂贵的家具像办公室、让人的黑眼圈和法令纹瞬间放大；而多点位、低色温（2700K–3500K）的漫反射暖光，会给空间和皮肤自带电影级柔焦。',
    visualDemoType: 'lighting',
    elevatedExample: '3000K 暖光洗墙 + 角落落地灯 + 桌面台灯，明暗有层次、像美术馆和精品酒店',
    clutteredExample: '全屋只开一盏 6500K 惨白日光吸顶灯，像医院大厅一样扁平刺眼',
    applications: {
      face: '拍照和日常化妆优先面朝自然窗光（侧顺光最显皮肤细腻）；避免在顶光惨白灯下直拍。',
      wardrobe: '在自然光下试穿选色！很多商场强射灯下好看的荧光/高饱和衣服，走出门到自然光里会显得浮躁。',
      accessories: '微光泽的拉丝金属、淡水珍珠、琥珀和抛光皮具，在暖光下会泛出极迷人的“含蓄高光”。',
      home: '立刻升级房间：关掉刺眼主吸顶灯，加 1 盏 2700K–3000K 纸灯/布艺落地灯 + 1 盏桌面氛围小灯，100元换来十万级氛围。',
    },
    selfCheck: '晚上回到家，你能否只开局部暖光灯，让房间立刻进入温柔松弛的电影模式？',
  },
  {
    id: 'restraint-coherence',
    index: '06',
    titleZh: '呼应、洁净度与克制的减法',
    titleEn: 'Coherence, Cleanliness & Restraint',
    essence: '真正的高级感 = 90% 的“绝对干净整洁” + 10% 的“克制呼应”。',
    whyItWorks:
      '香奈儿说过“出门前照镜子，拿掉最后戴上的那件饰品”。审美跃迁最大的分水岭，是从“怕不够，拼命往身上和家里加东西”，变成“敢做减法，让留下的每一件彼此呼应、一尘不染”。',
    visualDemoType: 'restraint',
    elevatedExample: '衣领平整无毛球、鞋面洁净、皮带与鞋同色呼应、家里电线收纳隐形',
    clutteredExample: '全身大 Logo 堆砌、鞋子发灰起皱、客厅茶几堆满快递盒与缠绕充电线',
    applications: {
      face: '“干净感”碾压一切复杂技巧：整齐的眉毛杂毛、不卡粉的底妆、滋润无死皮的嘴唇、清清爽爽不油腻的发根。',
      wardrobe: '把衣服熨平！哪怕 200 元的纯棉衬衫，熨烫挺括、无猫毛无起球，视觉身价立刻超过皱巴巴的 3000 元大牌。',
      accessories: '学会“首尾呼应”：比如棕色皮带呼应棕色乐福鞋，金色耳钉呼应金色包扣，细节自带秩序感。',
      home: '统一视觉噪声：把五颜六色的洗发水/洗衣液/纸巾盒换进统一素色容器，收起杂乱电源线，家里质感一夜飙升。',
    },
    selfCheck: '出门前做“减一法则”：如果拿掉身上最花哨的 1 件单品，整体是不是更高级了？',
  },
];

export interface ColorSandboxPreset {
  id: string;
  name: string;
  mood: string;
  base60: { hex: string; label: string };
  secondary30: { hex: string; label: string };
  accent10: { hex: string; label: string };
  outfitFormula: string;
  roomFormula: string;
}

export const COLOR_SANDBOX_PRESETS: ColorSandboxPreset[] = [
  {
    id: 'quiet-oatmeal',
    name: '静奢燕麦 × 焦糖琥珀',
    mood: '温润贵气、极其耐看、四季皆宜',
    base60: { hex: '#EFECE6', label: '60% 燕麦米白' },
    secondary30: { hex: '#8C6D52', label: '30% 驼色羊绒' },
    accent10: { hex: '#6E2623', label: '10% 勃艮第酒红' },
    outfitFormula: '燕麦色羊毛大衣/衬衫 + 暖驼色阔腿西裤 + 酒红色皮包或皮带',
    roomFormula: '暖米白乳胶漆墙面 + 浅胡桃木地板与大沙发 + 酒红丝绒抱枕与暖光台灯',
  },
  {
    id: 'eastern-celadon',
    name: '宋韵宣纸 × 青瓷玄墨',
    mood: '清雅松弛、书卷东方气韵',
    base60: { hex: '#F3EFE4', label: '60% 宣纸素白' },
    secondary30: { hex: '#3B5952', label: '30% 远山黛绿' },
    accent10: { hex: '#B98C46', label: '10% 古铜暖金' },
    outfitFormula: '米白亚麻立领衬衣 + 黛绿垂坠半裙/长裤 + 古铜玉石或珍珠点缀',
    roomFormula: '微暖宣纸白墙 + 哑光深木茶桌与黛青布艺 + 黄铜禅意灯与一枝枯枝/南天竹',
  },
  {
    id: 'intellectual-navy',
    name: '知识分子冷灰 × 午夜藏蓝',
    mood: '清醒理智、利落高级、职场天花板',
    base60: { hex: '#E9EAEC', label: '60% 云雾冷灰' },
    secondary30: { hex: '#1E2A44', label: '30% 午夜藏蓝' },
    accent10: { hex: '#C65A38', label: '10% 爱马仕砖橙' },
    outfitFormula: '高级灰羊绒针织 + 藏蓝利落西裤 + 细框眼镜与一抹砖橙丝巾/皮表带',
    roomFormula: '冷灰微水泥/素墙 + 深蓝布艺沙发与黑胡桃书架 + 一把暖棕皮单椅提亮',
  },
  {
    id: 'french-blush',
    name: '法式奶油 × 丹宁玫瑰',
    mood: '慵懒浪漫、柔软减龄、毫不费力',
    base60: { hex: '#FAF4ED', label: '60% 奶油象牙' },
    secondary30: { hex: '#526D8A', label: '30% 复古水洗蓝' },
    accent10: { hex: '#C97B78', label: '10% 干枯玫瑰粉' },
    outfitFormula: '奶油白法式开衫/真丝衫 + 复古直筒牛仔裤 + 干枯玫瑰唇色与玛丽珍鞋',
    roomFormula: '奶油白石膏线墙面 + 浅木人字拼与雾蓝亚麻窗帘 + 干枯玫瑰鲜花与中古黄铜镜',
  },
  {
    id: 'avant-silver',
    name: '先锋墨黑 × 建筑液态银',
    mood: '冷冽酷感、极简未来、气场全开',
    base60: { hex: '#1B1C1F', label: '60% 哑光炭黑' },
    secondary30: { hex: '#636872', label: '30% 水泥冷灰' },
    accent10: { hex: '#D8DFE8', label: '10% 拉丝液态银' },
    outfitFormula: '哑光炭黑廓形外套 + 烟灰垂感工装/西裤 + 建筑感银饰与厚底皮靴',
    roomFormula: '深灰哑光墙与冷调地毯 + 极简模块黑沙发 + 不锈钢拉丝茶几与线性氛围灯',
  },
];
