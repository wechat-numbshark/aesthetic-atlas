export interface QuizOption {
  label: string;
  desc: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  hint: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'face-line',
    question: '1. 照镜子看你的面部轮廓与五官线条，更接近哪种感觉？',
    hint: '决定你天生契合的“曲直与量感”基因',
    options: [
      {
        label: '轮廓清晰利落、骨骼感较强或偏清冷感',
        desc: '适合直线剪裁、结构感配饰与清醒克制的配色',
        scores: { 'architectural-minimal': 3, 'avant-cyber': 2, 'quiet-luxury': 2 },
      },
      {
        label: '脸颊线条柔和圆润、眼神温润亲和',
        desc: '适合柔软面料、微卷蓬松发与低饱和温柔配色',
        scores: { 'french-romantic': 3, 'japanese-cozy': 3, 'artful-dopamine': 1 },
      },
      {
        label: '清秀耐看的淡颜气质、面部留白舒展',
        desc: '适合东方留白、干净自然感与轻盈材质',
        scores: { 'eastern-zen': 3, 'japanese-cozy': 2, 'quiet-luxury': 2 },
      },
      {
        label: '五官立体度高、眉眼浓密有存在感（浓颜）',
        desc: '完全撑得起浓郁对比色、戏剧光影与大气单品',
        scores: { 'retro-cinematic': 3, 'quiet-luxury': 2, 'artful-dopamine': 2 },
      },
    ],
  },
  {
    id: 'color-vibe',
    question: '2. 走进一家买手店或美术馆，哪组颜色最让你本能地停下脚步？',
    hint: '直觉偏爱的色彩往往最接近你的精神气质',
    options: [
      {
        label: '燕麦米白、暖驼焦糖、深棕与一抹酒红',
        desc: '温润经典、沉稳贵气，永远不过时',
        scores: { 'quiet-luxury': 3, 'retro-cinematic': 2 },
      },
      {
        label: '宣纸素白、青瓷灰绿、远山黛青与徽墨黑',
        desc: '宁静雅致、清风徐来的东方书卷气',
        scores: { 'eastern-zen': 3, 'japanese-cozy': 2 },
      },
      {
        label: '纯白、水泥冷灰、午夜藏蓝、哑光黑与冷银',
        desc: '冷静理性、干脆锋利的现代建筑秩序',
        scores: { 'architectural-minimal': 3, 'avant-cyber': 3 },
      },
      {
        label: '奶油粉彩、复古丹宁蓝，或番茄红/克莱因蓝等鲜活明快色',
        desc: '温柔浪漫或明快鲜活，有情绪感染力',
        scores: { 'french-romantic': 3, 'artful-dopamine': 3, 'japanese-cozy': 1 },
      },
    ],
  },
  {
    id: 'wardrobe-feel',
    question: '3. 穿上一套“让你最自信、最想出门”的衣服时，它给你的感受是？',
    hint: '穿衣不仅是给别人看，更是身体与精神的铠甲',
    options: [
      {
        label: '体面、精良、垂坠有质感，让人一眼觉得我很靠谱讲究',
        desc: '偏爱羊绒、真丝、挺括西裤与极简好皮具',
        scores: { 'quiet-luxury': 3, 'architectural-minimal': 2 },
      },
      {
        label: '松弛、舒服、透气无束缚，像被微风和阳光包裹',
        desc: '偏爱棉麻、水洗纯棉、软糯针织与轻盈步履',
        scores: { 'japanese-cozy': 3, 'eastern-zen': 3 },
      },
      {
        label: '迷人、浪漫、带点电影主角般的复古故事感',
        desc: '偏爱恰到好处的曲线、卷发、皮衣或法式开衫',
        scores: { 'french-romantic': 3, 'retro-cinematic': 3 },
      },
      {
        label: '独特、酷、有辨识度，拒绝和路人撞衫',
        desc: '偏爱解构机能廓形、金属细节或艺术感撞色',
        scores: { 'avant-cyber': 3, 'artful-dopamine': 3 },
      },
    ],
  },
  {
    id: 'dream-room',
    question: '4. 结束忙碌的一天推开家门，你最渴望看到的房间画面是？',
    hint: '房间是个人审美最诚实的镜子',
    options: [
      {
        label: '暖白石膏线、橡木地板、洞石茶几与精品酒店般的柔和暖灯',
        desc: '优雅克制、秩序井然的静奢庇护所',
        scores: { 'quiet-luxury': 3, 'french-romantic': 2 },
      },
      {
        label: '阳光穿过木百叶与素麻纱帘，原木茶桌旁一枝绿植和温润陶器',
        desc: '清幽治愈、充满自然呼吸感的生活角落',
        scores: { 'eastern-zen': 3, 'japanese-cozy': 3 },
      },
      {
        label: '大平墙微水泥、极简隐藏收纳、线性洗墙灯与利落铝金属书桌',
        desc: '零杂物干扰、像现代美术馆或极客工作室',
        scores: { 'architectural-minimal': 3, 'avant-cyber': 3 },
      },
      {
        label: '黑胶唱片暖光角落，或满是色彩艺术画、波浪镜与手作器皿的创意屋',
        desc: '浓郁有故事感，或者鲜活充满艺术灵感',
        scores: { 'retro-cinematic': 3, 'artful-dopamine': 3 },
      },
    ],
  },
  {
    id: 'accessory-taste',
    question: '5. 如果只允许你长期佩戴 1 件随身饰品，你会选哪一件？',
    hint: '配饰直击你的细节审美密码',
    options: [
      {
        label: '简约方形皮带腕表或低饱和 18K 素金耳圈',
        desc: '经典不炫耀，越看越耐看',
        scores: { 'quiet-luxury': 3, 'french-romantic': 2 },
      },
      {
        label: '温润玉石平安扣/细镯，或轻盈复古圆框眼镜',
        desc: '含蓄温润，自带书卷气与生活温度',
        scores: { 'eastern-zen': 3, 'japanese-cozy': 2, 'architectural-minimal': 1 },
      },
      {
        label: '拉丝纯银/钛金属雕塑戒指，或金属框极简耳机/墨镜',
        desc: '冷冽利落，瞬间拉升现代酷感',
        scores: { 'avant-cyber': 3, 'architectural-minimal': 3 },
      },
      {
        label: '复古厚重古金大耳环/茶片墨镜，或设计师手作彩釉趣味饰品',
        desc: '有鲜明记忆点，一眼就能记住你的风格',
        scores: { 'retro-cinematic': 3, 'artful-dopamine': 3 },
      },
    ],
  },
  {
    id: 'first-impression',
    question: '6. 你最希望别人认识你之后，脱口而出形容你的关键词是？',
    hint: '审美最终服务于你想成为的自己',
    options: [
      {
        label: '“好高级、好讲究、很有品味与分寸感”',
        desc: '长期主义的沉稳贵气',
        scores: { 'quiet-luxury': 3, 'architectural-minimal': 2 },
      },
      {
        label: '“好干净、好温柔、待在他/她身边特别舒服放松”',
        desc: '润物细无声的松弛与治愈力',
        scores: { 'japanese-cozy': 3, 'eastern-zen': 3, 'french-romantic': 2 },
      },
      {
        label: '“好有气质、自带电影氛围和迷人故事感”',
        desc: '耐人寻味的浪漫与戏剧张力',
        scores: { 'retro-cinematic': 3, 'french-romantic': 2 },
      },
      {
        label: '“好酷、好有想法、审美太先锋/太有趣了！”',
        desc: '独树一帜的创造力与锋芒',
        scores: { 'avant-cyber': 3, 'artful-dopamine': 3 },
      },
    ],
  },
];

export interface TrainingWeek {
  week: number;
  title: string;
  goal: string;
  tasks: {
    id: string;
    dayRange: string;
    title: string;
    detail: string;
  }[];
}

export const TRAINING_PLAN: TrainingWeek[] = [
  {
    week: 1,
    title: '第 1 周：视觉清零与减法启动',
    goal: '在学会“加分”之前，先把生活和外表中 80% 的“扣分噪声”清零。',
    tasks: [
      {
        id: 'w1-1',
        dayRange: 'Day 1–2',
        title: '完成个人风格诊断 + 锁定你的 5 色核心色盘',
        detail: '选出 1 个主风格系列 + 1 个副风格系列，把对应的 5 个 HEX 色盘截图设为备忘录置顶，未来购物先对色卡。',
      },
      {
        id: 'w1-2',
        dayRange: 'Day 3–4',
        title: '衣柜“去旧留精”大清理',
        detail: '把领口松垮变形、严重起球、买来一年没穿过、廉价大印花的衣服收出主力区，只留下合身且质感好的单品。',
      },
      {
        id: 'w1-3',
        dayRange: 'Day 5–6',
        title: '房间“1 平方米视觉清零”与灯光升级',
        detail: '先只改造书桌和床头：藏起杂乱电线、收掉彩色塑料杂物、换上一盏 2700K–3000K 暖光台灯/落地灯。',
      },
      {
        id: 'w1-4',
        dayRange: 'Day 7',
        title: '玄关洁净巡检角落地',
        detail: '备好粘毛滚筒、擦鞋湿巾、挂烫机和修眉刀——从今天起，衣服熨平、鞋面干净、眉形清爽成为出厂设置。',
      },
    ],
  },
  {
    week: 2,
    title: '第 2 周：刻意练眼（建立审美品味肌肉）',
    goal: '审美不是天赋，是“高密度看顶级好东西 + 拆解为什么好看”练出来的直觉。',
    tasks: [
      {
        id: 'w2-1',
        dayRange: 'Day 8–9',
        title: '建立专属“审美灵感板”（30 张封顶法则）',
        detail: '在手机建 3 个相册：《理想穿搭》《理想房间》《心动光影》。每天精选 3 张真正高级的图，超过 30 张就淘汰最弱的。',
      },
      {
        id: 'w2-2',
        dayRange: 'Day 10–11',
        title: '每天 10 分钟“6 公理拆解法”练眼',
        detail: '挑 1 张电影剧照或顶级杂志大片，强制自己说出：它的 60-30-10 主色是什么？留白在哪？有哪两种材质在对话？光源从哪来？',
      },
      {
        id: 'w2-3',
        dayRange: 'Day 12–13',
        title: '逛一次高品质实体空间（美术馆 / 买手店 / 精品家居店）',
        detail: '不一定要买！用手去摸真羊绒、重磅纯棉、实木和粗陶的触感，记住“好材质在自然光下长什么样”，大脑从此自带防廉价雷达。',
      },
      {
        id: 'w2-4',
        dayRange: 'Day 14',
        title: '对照 Aesthetic Atlas 艺术史图谱找跨界灵感',
        detail: '把莫奈、宋代水墨、洛可可、包豪斯、王家卫的配色直接套进自己的一套穿搭或房间角落，打通艺术与生活的任督二脉。',
      },
    ],
  },
  {
    week: 3,
    title: '第 3 周：个人形象系统精准落地',
    goal: '从头到脚打造 3 套“闭眼穿都极度高级”的个人招牌公式。',
    tasks: [
      {
        id: 'w3-1',
        dayRange: 'Day 15–16',
        title: '优化发型轮廓 + 确定专属日常妆容/仪容模板',
        detail: '重点解决头顶蓬松度（头包脸）与发尾顺滑度；确定 5 分钟就能完成的干净日常妆容或男士清爽理容流程。',
      },
      {
        id: 'w3-2',
        dayRange: 'Day 17–18',
        title: '用现有衣服拼出 3 套“招牌万能公式”并拍照存档',
        detail: '严格套用「全身≤3色 + 上短下长/松紧对比 + 材质碰撞」，用全身镜拍下 3 套最顺眼的搭配存进手机，彻底告别出门纠结。',
      },
      {
        id: 'w3-3',
        dayRange: 'Day 19–20',
        title: '精准补齐 1–2 件高质感灵魂配饰',
        detail: '按你的主风格系列，精选 1 件天天能戴的质感配饰（如素金/银耳饰、极简腕表、修脸眼镜、好皮带或挺括素色包）。',
      },
      {
        id: 'w3-4',
        dayRange: 'Day 21',
        title: '体态与镜前自检打卡',
        detail: '坚持靠墙站立 5 分钟 + 开肩拉伸，注意走路沉肩抬头、不探颈；选定一支低调干净的日常贴肤气味。',
      },
    ],
  },
  {
    week: 4,
    title: '第 4 周：生活空间焕新与长期审美习惯',
    goal: '让美好的环境和器物每天滋养你，把高级审美变成无需费力的生活方式。',
    tasks: [
      {
        id: 'w4-1',
        dayRange: 'Day 22–24',
        title: '升级卧室/客厅最大视觉面积（床品 + 窗帘/地毯）',
        detail: '换一套低饱和纯色好面料床品，或在客厅铺一块契合主风格色盘的素色地毯，瞬间统一 60% 空间基调。',
      },
      {
        id: 'w4-2',
        dayRange: 'Day 25–26',
        title: '打造家里 1 个“最爱的心灵角落”',
        detail: '哪怕只有 1 ㎡：一把舒服的椅子 + 一盏暖光落地灯 + 一盆舒展绿植 + 一只你真正喜欢的手工杯子，每天在此阅读/喝茶 15 分钟。',
      },
      {
        id: 'w4-3',
        dayRange: 'Day 27–28',
        title: '替换 5 件每天高频触碰的廉价日用品',
        detail: '比如喝水杯、漱口杯、纸巾盒、手机壳、拖鞋——换成素雅、顺手、无花哨广告字的好质感器物，幸福感极高。',
      },
      {
        id: 'w4-4',
        dayRange: 'Day 29–30',
        title: '复盘你的 30 天前后对比，建立“只买心动 9 分物”原则',
        detail: '回头对比第 1 天的房间与穿搭照！从此购物坚持：凡是不符合自己色盘、质感打折或只有 7 分满意的东西，一律不买。',
      },
    ],
  },
];
