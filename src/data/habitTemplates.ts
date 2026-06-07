export interface HabitTemplate {
  id: string;
  name: string;
  icon: string;
  description: string;
  
  why: string;
  existingHabits: string;
  executionTime: string;
  location: string;
  habitStacking: string;
  environmentCue: string;
  
  temptationBinding: string;
  relatedGroup: string;
  motivationRitual: string;
  
  twoMinuteVersion: string;
  environmentPrep: string;
  maxResistance: string;
  reduceResistance: string;
  decisiveMoment: string;
  automationTools: string;
  
  immediateReward: string;
  trackingMethod: string;
  recoveryPlan: string;
  avoidMissingTwice: string;
  
  targetDays: number;
  color: string;
}

export const habitTemplates: HabitTemplate[] = [
  {
    id: 'reading',
    name: '阅读 10 分钟',
    icon: '📚',
    description: '每天阅读10分钟，积累知识',
    why: '阅读可以增长知识、开阔视野、提升思维能力，每天坚持一点，长期下来会有巨大收获。',
    existingHabits: '早餐后、睡前',
    executionTime: '早上起床后、睡前',
    location: '书桌、沙发、床头',
    habitStacking: '喝完咖啡后，开始阅读',
    environmentCue: '把书放在床头，一躺下就看到',
    temptationBinding: '阅读时搭配喜欢的茶或咖啡',
    relatedGroup: '加入读书社群，和书友一起打卡',
    motivationRitual: '泡一杯好茶，打开阅读灯，营造氛围',
    twoMinuteVersion: '只读两页书',
    environmentPrep: '提前把书翻到上次读到的地方',
    maxResistance: '太累不想动、觉得时间不够',
    reduceResistance: '设定计时器只看10分钟，到时间可以停止',
    decisiveMoment: '闹钟响起时，立刻拿起书',
    automationTools: '手机定时提醒、阅读APP计时',
    immediateReward: '读完后可以刷5分钟手机放松',
    trackingMethod: '记录阅读页数和时间',
    recoveryPlan: '如果中断一天，第二天继续，不要自责',
    avoidMissingTwice: '设置双重提醒，早晚各一次',
    targetDays: 30,
    color: '#34d399'
  },
  {
    id: 'exercise',
    name: '每日运动',
    icon: '💪',
    description: '每天运动，保持健康活力',
    why: '运动可以增强体质、释放压力、提升精力，让身体和精神都保持最佳状态。',
    existingHabits: '下班后、早上',
    executionTime: '早上起床后、晚上下班后',
    location: '健身房、公园、家里',
    habitStacking: '换好运动服后，立刻出门',
    environmentCue: '把运动鞋放在门口显眼位置',
    temptationBinding: '运动后可以看一集喜欢的剧',
    relatedGroup: '加入运动小组，互相监督',
    motivationRitual: '穿上最喜欢的运动服，听动感的音乐',
    twoMinuteVersion: '做10个开合跳',
    environmentPrep: '提前准备好运动装备',
    maxResistance: '太累不想动、天气不好',
    reduceResistance: '哪怕只运动5分钟也可以',
    decisiveMoment: '下班回到家，立刻换运动服',
    automationTools: '运动APP记录、智能手表提醒',
    immediateReward: '运动后洗个热水澡',
    trackingMethod: '记录运动时长和类型',
    recoveryPlan: '休息一天后继续，不要放弃',
    avoidMissingTwice: '找一个运动伙伴互相督促',
    targetDays: 30,
    color: '#22d3ee'
  },
  {
    id: 'review',
    name: '每日复盘',
    icon: '✍️',
    description: '每天回顾总结，持续改进',
    why: '复盘可以帮助反思当天的得失，积累经验教训，让每天都比昨天更好。',
    existingHabits: '睡前',
    executionTime: '晚上睡前',
    location: '书桌、床头',
    habitStacking: '刷完牙后，开始写复盘',
    environmentCue: '把笔记本放在枕边',
    temptationBinding: '写完复盘可以看会儿书',
    relatedGroup: '加入复盘社群分享',
    motivationRitual: '点一盏小灯，营造安静的氛围',
    twoMinuteVersion: '只写三件今天做得好的事',
    environmentPrep: '提前准备好笔记本和笔',
    maxResistance: '太累不想思考、觉得没必要',
    reduceResistance: '只写一句话总结',
    decisiveMoment: '关闭手机后，打开笔记本',
    automationTools: '笔记APP、复盘模板',
    immediateReward: '写完后可以安心入睡',
    trackingMethod: '记录每天的复盘内容',
    recoveryPlan: '忘记一天没关系，明天继续',
    avoidMissingTwice: '设置睡前定时提醒',
    targetDays: 30,
    color: '#a78bfa'
  },
  {
    id: 'sleep',
    name: '早睡',
    icon: '🌙',
    description: '养成早睡习惯，保证充足睡眠',
    why: '充足的睡眠是健康的基础，早睡能让身体更好地修复，第二天更有精力。',
    existingHabits: '睡前放松',
    executionTime: '晚上11点前',
    location: '卧室',
    habitStacking: '放下手机后，准备睡觉',
    environmentCue: '设定固定的睡前时间',
    temptationBinding: '早睡第二天可以早起享受早餐',
    relatedGroup: '加入早睡打卡群',
    motivationRitual: '洗个热水澡，听舒缓的音乐',
    twoMinuteVersion: '只是躺在床上闭眼休息',
    environmentPrep: '提前准备好睡衣',
    maxResistance: '手机太吸引人、不想放下',
    reduceResistance: '先放下手机5分钟',
    decisiveMoment: '闹钟响起时，立刻放下手机',
    automationTools: '手机定时锁屏、睡眠APP',
    immediateReward: '第二天精神饱满',
    trackingMethod: '记录入睡时间和睡眠时长',
    recoveryPlan: '偶尔晚睡没关系，调整回来',
    avoidMissingTwice: '设置手机自动睡眠模式',
    targetDays: 30,
    color: '#fbbf24'
  },
  {
    id: 'learning',
    name: '学习技能',
    icon: '🎯',
    description: '每天学习一项新技能',
    why: '持续学习是个人成长的关键，每天进步一点点，终将成为更好的自己。',
    existingHabits: '下班后、周末',
    executionTime: '晚上下班后',
    location: '书桌、咖啡馆',
    habitStacking: '吃完晚饭后，开始学习',
    environmentCue: '把学习资料放在显眼位置',
    temptationBinding: '学会一个知识点后奖励自己',
    relatedGroup: '加入学习小组，互相交流',
    motivationRitual: '泡杯咖啡，打开学习笔记',
    twoMinuteVersion: '只看一个短视频教程',
    environmentPrep: '提前准备好学习资料',
    maxResistance: '觉得太难、没时间',
    reduceResistance: '只学习一个小知识点',
    decisiveMoment: '吃完饭，立刻打开学习资料',
    automationTools: '学习APP、在线课程平台',
    immediateReward: '完成学习后看一集喜欢的节目',
    trackingMethod: '记录学习时长和内容',
    recoveryPlan: '状态不好时可以休息',
    avoidMissingTwice: '设置学习目标和奖励机制',
    targetDays: 30,
    color: '#fb923c'
  },
  {
    id: 'meditation',
    name: '冥想放松',
    icon: '🧘',
    description: '每天冥想，放松身心',
    why: '冥想可以帮助放松身心、减轻压力、提升专注力，让内心更加平静。',
    existingHabits: '早上、睡前',
    executionTime: '早上起床后、睡前',
    location: '安静的房间',
    habitStacking: '做完拉伸后，开始冥想',
    environmentCue: '设置冥想专用的坐垫',
    temptationBinding: '冥想后可以享受一杯茶',
    relatedGroup: '加入冥想社群',
    motivationRitual: '点燃香薰，播放白噪音',
    twoMinuteVersion: '闭眼深呼吸10次',
    environmentPrep: '提前准备好冥想空间',
    maxResistance: '觉得无聊、静不下心',
    reduceResistance: '从2分钟开始',
    decisiveMoment: '坐下来，闭上眼睛',
    automationTools: '冥想APP、计时器',
    immediateReward: '冥想后的平静感',
    trackingMethod: '记录冥想时长',
    recoveryPlan: '中断几天没关系，随时可以重新开始',
    avoidMissingTwice: '设置固定的冥想时间',
    targetDays: 30,
    color: '#ec4899'
  }
];
