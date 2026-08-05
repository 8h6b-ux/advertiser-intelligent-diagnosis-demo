const opportunities = [
  {
    id: "budget",
    category: "预算承接",
    icon: "clock-3",
    title: "调整高效晚间时段预算分配",
    description: "近 7 天有 4 天在 19:00 前预算耗尽，18:00–22:00 ROI 为 3.2，高于目标 2.8。",
    confidence: "高置信",
    confidenceClass: "confidence-high",
    signals: ["预计增量高", "确认后执行", "总预算不增加"],
    metrics: [
      ["新增转化", "+5–8 / 周", "is-blue"],
      ["ROI 变化", "+0.1～+0.3", "is-green"],
      ["操作成本", "低", ""]
    ],
    primary: "查看方案",
    secondary: "忽略 7 天",
    tertiary: "暂不处理",
    executionMode: "confirm",
    recordType: "预算调整"
  },
  {
    id: "keywords",
    category: "定向覆盖",
    icon: "search",
    title: "补充高相关关键词，扩大有效覆盖",
    description: "24 个高相关搜索词尚未被稳定覆盖，可优先生成关键词草稿并开启 1 个计划自动定向。",
    confidence: "中置信",
    confidenceClass: "confidence-medium",
    signals: ["覆盖缺口明显", "需草稿审核", "可批量勾选"],
    metrics: [
      ["有效触达", "2,800–3,600", "is-blue"],
      ["新增转化", "+4–7 / 周", "is-blue"],
      ["执行方式", "生成草稿", ""]
    ],
    primary: "查看词包",
    secondary: "忽略 7 天",
    tertiary: "暂不处理",
    executionMode: "draft",
    recordType: "关键词草稿"
  },
  {
    id: "creative",
    category: "创意质量",
    icon: "sparkles",
    title: "低点击素材占用展现，生成 3 个替换草稿",
    description: "近 7 日有 44% 展现来自低点击素材，项目 CTR 较自身近 30 天基准下降 18%。",
    confidence: "低风险草稿",
    confidenceClass: "confidence-low",
    signals: ["本账户结果", "仅草稿", "授权卖点生成"],
    metrics: [
      ["CTR 改善", "+6%～+11%", "is-green"],
      ["新增素材", "3 个标题", ""] ,
      ["审核影响", "需审核", "is-amber"]
    ],
    primary: "查看草稿",
    secondary: "不再提示",
    tertiary: "暂不处理",
    executionMode: "draft",
    recordType: "创意草稿"
  },
  {
    id: "negative",
    category: "定向过滤",
    icon: "circle-slash-2",
    title: "移除 2 个业务冲突否词",
    description: "“在线报考”和“技能证书”与主营业务高度相关，但被账户级否词拦截。",
    confidence: "高置信",
    confidenceClass: "confidence-high",
    signals: ["冲突已确认", "可直接执行", "支持撤销"],
    metrics: [
      ["释放触达", "680–920 / 周", "is-blue"],
      ["预计新增转化", "+2–3 / 周", "is-blue"],
      ["操作成本", "低", ""]
    ],
    primary: "查看方案",
    secondary: "忽略 7 天",
    tertiary: "暂不处理",
    executionMode: "direct",
    recordType: "否词调整"
  }
];

const dimensions = {
  targeting: {
    name: "定向覆盖",
    icon: "radar",
    title: "项目定向覆盖",
    description: "按项目评估关键词、地域、时段、人群及自动定向设置。",
    bars: [],
    insight: "",
    actions: []
  },
  bid: {
    name: "竞价表现",
    icon: "badge-dollar-sign",
    title: "项目竞价表现",
    description: "依据项目自身历史结果判断当前状态，不将未展现直接归因于出价。",
    bars: [],
    insight: "",
    actions: []
  },
  budget: {
    name: "预算承接",
    icon: "wallet-cards",
    title: "预算撞线与分时效率",
    description: "识别预算耗尽时段，并优先在总预算不变的情况下重新分配。",
    bars: [
      ["高效时段承接", 62, 88, "62%"],
      ["日预算稳定", 71, 86, "71%"],
      ["低效时段占比", 58, 77, "偏高"],
      ["目标 ROI 达成", 94, 90, "3.2"]
    ],
    insight: "近 7 天有 4 天在高效晚间时段前耗尽预算。先重分配 400 元，无需增加日预算。",
    actions: ["budget"]
  },
  creative: {
    name: "创意质量",
    icon: "images",
    title: "项目创意表现",
    description: "先观察点击与转化结果，再从问题素材暴露和审核状态定位可执行动作。",
    bars: [],
    insight: "",
    actions: []
  },
  conversion: {
    name: "转化承接",
    icon: "mouse-pointer-click",
    title: "项目转化结果",
    description: "分析已经产生的转化量、设备来源和广告主回访打标结果。",
    bars: [],
    insight: "",
    actions: []
  }
};

const bidProjects = {
  career: {
    name: "职业资格课",
    shortName: "职业资格",
    goal: "转化目标",
    strategy: "目标 CPA",
    impressionActual: "8,400",
    impressionEstimated: "12,000",
    impressionRate: "70%",
    targetLabel: "目标 CPA",
    targetValue: "¥95",
    targetBaseline: "¥92",
    targetMethod: "目标 CPA 为近 7 日广告主在当前项目实际生效的目标 CPA，按生效时长加权平均；近 30 日基准使用相同口径计算。",
    goalMeta: "目标 CPA ¥95",
    guardrailMeta: "CPA 护栏 ≤ ¥105",
    actualLabel: "实际 CPA",
    actualValue: "¥88",
    actualBaseline: "¥96",
    actualMethod: "实际 CPA = 消耗 ÷ 归因转化量。近 7 日与近 30 日采用相同转化目标、归因窗口和去重口径。",
    attainment: "0.93",
    attainmentBaseline: "1.04",
    attainmentFormula: "实际 CPA ÷ 目标 CPA",
    volumeAttainment: 70,
    efficiencyAttainment: 108,
    status: "成本达标 · 量级欠达成",
    statusClass: "is-opportunity",
    diagnosis: "展现率低于平台预估，但 CPA 仍优于目标。定向、预算与审核状态稳定，具备小范围放宽目标的验证空间。",
    actionTitle: "放宽目标 CPA 进行小流量验证",
    adjustment: "目标 CPA ¥95 → ¥100",
    experiment: "仅作用于 20% 流量，观察 7 天；CPA 高于 ¥105 或 ROI 下降超过 10% 时停止。",
    funnel: [
      ["展现", "8,400", "近 30 日基准 12,000"],
      ["CTR", "7.2%", "近 30 日基准 7.8%"],
      ["CVR", "6.9%", "近 30 日基准 6.5%"]
    ],
    bubble: { x: 28, y: 67, size: 48 }
  },
  skills: {
    name: "技能提升课",
    shortName: "技能提升",
    goal: "点击目标",
    strategy: "目标点击成本",
    impressionActual: "10,600",
    impressionEstimated: "13,200",
    impressionRate: "80%",
    targetLabel: "目标点击成本",
    targetValue: "¥6.20",
    targetBaseline: "¥6.40",
    targetMethod: "目标点击成本为近 7 日广告主在当前项目实际生效的目标值，按生效时长加权平均；近 30 日基准使用相同口径计算。",
    goalMeta: "目标点击成本 ¥6.20",
    guardrailMeta: "点击成本护栏 ≤ ¥6.80",
    actualLabel: "实际 ACP",
    actualValue: "¥7.10",
    actualBaseline: "¥6.60",
    actualMethod: "实际 ACP = 消耗 ÷ 有效点击量。近 7 日与近 30 日均过滤无效点击，并使用相同统计范围。",
    attainment: "1.15",
    attainmentBaseline: "1.03",
    attainmentFormula: "实际 ACP ÷ 目标点击成本",
    volumeAttainment: 92,
    efficiencyAttainment: 87,
    status: "点击成本偏高",
    statusClass: "is-risk",
    diagnosis: "展现率接近平台预估，但实际点击成本高于目标。当前不适合提高竞价强度，应先收紧目标并检查素材点击表现。",
    actionTitle: "收紧点击成本目标",
    adjustment: "目标点击成本 ¥6.20 → ¥5.90",
    experiment: "先作用于高消费计划，观察 7 天；点击量下降超过 15% 时恢复原目标。",
    funnel: [
      ["展现", "10,600", "近 30 日基准 13,200"],
      ["CTR", "5.8%", "近 30 日基准 6.7%"],
      ["CVR", "4.4%", "近 30 日基准 4.8%"]
    ],
    bubble: { x: 46, y: 36, size: 54 }
  },
  education: {
    name: "学历提升课",
    shortName: "学历提升",
    goal: "ROI 目标",
    strategy: "目标 ROI",
    impressionActual: "15,300",
    impressionEstimated: "16,600",
    impressionRate: "92%",
    targetLabel: "目标 ROI",
    targetValue: "3.0",
    targetBaseline: "2.9",
    targetMethod: "目标 ROI 为近 7 日广告主在当前项目实际生效的目标 ROI，按生效时长加权平均；近 30 日基准使用相同口径计算。",
    goalMeta: "目标 ROI 3.0",
    guardrailMeta: "ROI 护栏 ≥ 2.8",
    actualLabel: "实际 ROI",
    actualValue: "3.4",
    actualBaseline: "3.1",
    actualMethod: "实际 ROI = 归因转化价值 ÷ 消耗。近 7 日与近 30 日采用相同归因窗口、价值回传和去重口径。",
    attainment: "0.88",
    attainmentBaseline: "0.94",
    attainmentFormula: "目标 ROI ÷ 实际 ROI",
    volumeAttainment: 105,
    efficiencyAttainment: 113,
    status: "量级与效果双达标",
    statusClass: "is-healthy",
    diagnosis: "展现、量级和 ROI 均处于健康区间，当前无需调整竞价目标，继续观察流量结构变化。",
    actionTitle: "保持当前 ROI 目标",
    adjustment: "目标 ROI 保持 3.0",
    experiment: "不调整竞价设置，继续观察 7 天；当展现率低于 80% 或 ROI 低于 2.8 时重新诊断。",
    funnel: [
      ["展现", "15,300", "近 30 日基准 16,600"],
      ["CTR", "8.1%", "近 30 日基准 7.8%"],
      ["CVR", "7.4%", "近 30 日基准 7.0%"]
    ],
    bubble: { x: 72, y: 73, size: 62 }
  }
};

const bidFunnelMethods = {
  CTR: "CTR = 近 7 日有效点击量 ÷ 展现量；近 30 日基准使用相同项目、定向范围和无效点击过滤口径计算。",
  CVR: "CVR = 近 7 日优化目标对应的归因转化量 ÷ 有效点击量；近 30 日基准使用相同转化目标、归因窗口和去重口径计算。"
};

const targetingMetricDefinitions = [
  {
    key: "keywords",
    label: "有效词覆盖率",
    numeratorLabel: "当前可覆盖",
    denominatorLabel: "全部有效机会",
    method: "分子：近 7 日当前关键词及定向匹配模式可覆盖的有效搜索机会量；分母：当前项目全部有效搜索机会量。全部有效机会由本账户近 90 日搜索词、已转化词、业务内容及平台语义词库合并去重后，按近 30 日预计搜索量加权。历史基准为该项目近 30 日逐日覆盖率的加权平均。"
  },
  {
    key: "region",
    label: "可服务地域覆盖率",
    numeratorLabel: "当前已投放",
    denominatorLabel: "候选可服务地域",
    method: "分子：近 7 日项目已投放且属于候选可服务集合的地域数；分母：候选可服务地域总数。候选集合由业务服务知识库与本账户近 90 日有效转化地域合并，并排除广告主声明不可服务、资质受限和无履约能力的地域。历史基准为该项目近 30 日覆盖率均值。"
  },
  {
    key: "time",
    label: "有效时段覆盖率",
    numeratorLabel: "当前设置覆盖",
    denominatorLabel: "候选有效时段",
    method: "分子：近 7 日项目实际设置与候选有效时段重合的分钟数；分母：候选有效时段总分钟数。候选时段由业务时段知识库与本账户近 30 日分时搜索、咨询和转化结果共同识别，按 30 分钟切片；历史基准为该项目近 30 日覆盖率均值。"
  },
  {
    key: "audience",
    label: "人群覆盖率",
    numeratorLabel: "当前可触达",
    denominatorLabel: "候选人群机会",
    method: "分子：近 7 日当前人群设置可触达的候选高转化人群机会量；分母：全部候选高转化人群机会量。候选人群由本账户近 90 日有效转化人群与业务人群知识库合并，排除不适用及合规受限人群后，按近 30 日预计有效流量加权；历史基准为该项目近 30 日加权覆盖率。"
  },
  {
    key: "auto",
    label: "自动定向覆盖率",
    numeratorLabel: "已开启",
    denominatorLabel: "可开启有效单元",
    method: "分子：近 7 日已开启自动定向的有效投放单元数；分母：当前项目具备开启条件的全部有效投放单元数。暂停、审核中和不支持该能力的单元不进入分母；历史基准为近 30 日每日有效单元覆盖率均值。该指标只反映定向匹配配置，不代表投放效果。"
  }
];

const targetingProjects = {
  career: {
    name: "职业资格课",
    status: "关键词与匹配待优化",
    statusClass: "is-opportunity",
    values: { keywords: 68, region: 74, time: 100, audience: 82, auto: 54 },
    baselines: { keywords: 65, region: 74, time: 100, audience: 80, auto: 62 },
    fractions: {
      keywords: ["6,800 次", "10,000 次"],
      region: ["14 个", "19 个"],
      time: ["900 分钟", "900 分钟"],
      audience: ["7,000 次", "8,500 次"],
      auto: ["7 个单元", "13 个单元"]
    },
    wordMix: { longTail: 62, core: 38 },
    details: {
      region: { total: 19, covered: 14, coveredCopy: "北京、天津等 14 个城市", uncovered: ["石家庄", "唐山", "太原", "合肥", "南昌"] },
      time: { effectiveStart: 8, effectiveEnd: 23, coveredStart: 8, coveredEnd: 23, totalMinutes: 900, coveredMinutes: 900, missing: "无未覆盖时段" },
      audience: { covered: ["25–34 岁求职人群", "近 30 日咨询人群", "职业技能兴趣人群"], uncovered: ["证书搜索高意向人群", "网站回访未转化人群"] }
    },
    diagnosis: "长尾词占已覆盖有效机会的 62%，其中 12 个扩展词组的 CTR 与 CVR 分别低于核心词 18% 和 12%。高转化长尾词仍应保留。",
    actionTitle: "收紧低质长尾词扩张范围",
    adjustment: "12 个宽泛匹配词组改为短语匹配，保留 8 个高转化长尾词",
    evidence: [
      "有效词覆盖率为 68%，已覆盖词中长尾词占 62%、核心词占 38%",
      "12 个扩展词组 CTR 低于核心词 18%，CVR 低于核心词 12%",
      "8 个长尾词 CPA 优于项目目标，建议继续保留"
    ],
    experiment: "先生成匹配模式草稿，作用于 20% 流量；有效触达下降超过 15% 时恢复原设置。"
  },
  skills: {
    name: "技能提升课",
    status: "时段覆盖不足",
    statusClass: "is-risk",
    values: { keywords: 78, region: 88, time: 88, audience: 91, auto: 100 },
    baselines: { keywords: 73, region: 86, time: 100, audience: 90, auto: 100 },
    fractions: {
      keywords: ["7,800 次", "10,000 次"],
      region: ["22 个", "25 个"],
      time: ["840 分钟", "960 分钟"],
      audience: ["9,100 次", "10,000 次"],
      auto: ["12 个单元", "12 个单元"]
    },
    wordMix: { longTail: 45, core: 55 },
    details: {
      region: { total: 25, covered: 22, coveredCopy: "北京、上海等 22 个城市", uncovered: ["昆明", "南宁", "贵阳"] },
      time: { effectiveStart: 7, effectiveEnd: 23, coveredStart: 9, coveredEnd: 23, totalMinutes: 960, coveredMinutes: 840, missing: "07:00–09:00" },
      audience: { covered: ["技能进阶人群", "课程咨询人群", "在职学习兴趣人群"], uncovered: ["跨职业转型高意向人群"] }
    },
    diagnosis: "候选有效时段为 07:00–23:00，当前项目仅覆盖其中 840 / 960 分钟，缺口集中在 07:00–09:00。建议以小预算验证早间需求。",
    actionTitle: "增加早间有效时段试投",
    adjustment: "新增 07:00–09:00，设置 10% 预算上限",
    evidence: [
      "当前项目有效时段覆盖率为 88%，较近 30 日历史基准低 12pp",
      "候选有效时段共 960 分钟，当前设置覆盖 840 分钟，未覆盖 07:00–09:00",
      "本账户同业务项目早间时段 CPA 处于当前项目护栏内"
    ],
    experiment: "新增时段仅使用 10% 日预算，观察 7 天；CPA 高于目标 10% 时停止。"
  },
  education: {
    name: "学历提升课",
    status: "地域与人群待扩展",
    statusClass: "is-opportunity",
    values: { keywords: 84, region: 69, time: 93, audience: 76, auto: 60 },
    baselines: { keywords: 82, region: 62, time: 90, audience: 81, auto: 50 },
    fractions: {
      keywords: ["8,400 次", "10,000 次"],
      region: ["11 个", "16 个"],
      time: ["840 分钟", "900 分钟"],
      audience: ["7,600 次", "10,000 次"],
      auto: ["6 个单元", "10 个单元"]
    },
    wordMix: { longTail: 57, core: 43 },
    details: {
      region: { total: 16, covered: 11, coveredCopy: "北京、武汉等 11 个城市", uncovered: ["苏州", "佛山", "东莞", "泉州", "厦门"] },
      time: { effectiveStart: 8, effectiveEnd: 23, coveredStart: 8, coveredEnd: 22, totalMinutes: 900, coveredMinutes: 840, missing: "22:00–23:00" },
      audience: { covered: ["学历咨询人群", "院校搜索人群", "成人学习兴趣人群"], uncovered: ["近 30 日表单未提交人群", "相似高转化人群"] }
    },
    diagnosis: "当前有 5 个候选可服务地域和 2 个候选高转化人群尚未覆盖；其中 2 个地域和 1 个人群具备本账户历史转化证据，可优先小流量验证。",
    actionTitle: "新增地域与高转化人群试投",
    adjustment: "新增 2 个候选地域和 1 个高转化人群包",
    evidence: [
      "可服务地域覆盖率为 69%，16 个候选可服务地域中已覆盖 11 个",
      "5 个未覆盖地域中，苏州与佛山曾在本账户同业务项目产生 23 个有效转化",
      "2 个候选高转化人群尚未覆盖，建议先验证近 30 日表单未提交人群"
    ],
    experiment: "地域和人群分别建立试验组，单组预算不超过 10%；7 天后按 CPA 与有效线索率决定是否保留。"
  }
};

const budgetMetricDefinitions = [
  {
    key: "utilization",
    label: "预算利用率",
    method: "近 7 日正常投放日实际消耗合计 ÷ 有效日预算合计。暂停、审核中、余额不足等异常日期不进入计算；日内调额日期单独标记，结果可超过 100%。"
  },
  {
    key: "online",
    label: "预算时段承接率",
    method: "计划投放时段内预算仍然可用的分钟数 ÷ 计划投放分钟数。仅统计因预算耗尽造成的下线，手动暂停、审核或余额不足不归入预算原因。"
  },
  {
    key: "efficient",
    label: "高效时段承接率",
    method: "计划投放时段内预算已覆盖的高效时段分钟数 ÷ 应覆盖高效时段分钟数。高效时段由业务时段知识库与本账户历史分时表现共同识别；未配置的高效时段转入定向诊断。"
  }
];

const budgetProjects = {
  career: {
    name: "职业资格课",
    status: "高效时段承接不足",
    statusClass: "is-risk",
    values: { utilization: 98, online: 70, efficient: 33 },
    baselines: { utilization: 91, online: 88, efficient: 82 },
    dailyUtilization: [92, 101, 99, 97, 100, 96, 101],
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    schedule: { plannedStart: 8, plannedEnd: 23, budgetEnd: 20, efficientStart: 19, efficientEnd: 22 },
    scheduleNote: "近 7 日典型撞线日 · 20:00 预算耗尽",
    diagnosis: "近 7 日有 4 天在 19:00–22:00 高效时段结束前耗尽预算。优先将普通时段预算移至晚间，总预算暂不增加。",
    actionTitle: "将普通时段预算移至晚间高效时段",
    adjustment: "09:00–12:00 -¥400；19:00–22:00 +¥400",
    evidence: [
      "近 7 日预算利用率为 98%，其中 4 天出现预算撞线",
      "典型撞线时间为 20:00，高效时段 19:00–22:00 仅承接 33%",
      "晚间高效时段近 30 日 CPA 为 ¥92，处于项目 CPA 护栏 ¥105 内"
    ],
    experiment: "日总预算保持 ¥3,600 不变，先观察 7 天；CPA 高于 ¥105 或晚间有效线索率下降 10% 时恢复原分配。"
  },
  skills: {
    name: "技能提升课",
    status: "预算不是当前瓶颈",
    statusClass: "is-healthy",
    values: { utilization: 37, online: 100, efficient: 100 },
    baselines: { utilization: 65, online: 98, efficient: 95 },
    dailyUtilization: [42, 35, 39, 31, 36, 40, 36],
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    schedule: { plannedStart: 9, plannedEnd: 23, budgetEnd: 23, efficientStart: 20, efficientEnd: 23 },
    scheduleNote: "近 7 日典型投放日 · 预算全时段可用",
    diagnosis: "预算利用率仅为 37%，但计划时段和高效时段均完整承接。当前没有增加预算的必要，应转查定向覆盖、竞价和创意点击表现。",
    actionTitle: "保持当前预算并转查流量获取",
    adjustment: "预算设置保持不变；生成定向、竞价与创意联合检查任务",
    evidence: [
      "近 7 日预算利用率为 37%，较近 30 日基准低 28pp",
      "预算时段承接率和高效时段承接率均为 100%",
      "近 7 日未发生预算撞线，剩余预算并未限制投放时长"
    ],
    experiment: "不修改预算，先完成上游诊断；仅当流量恢复且预算利用率连续 3 天超过 90% 时重新评估。"
  },
  education: {
    name: "学历提升课",
    status: "持续超预算待核查",
    statusClass: "is-risk",
    values: { utilization: 112, online: 100, efficient: 100 },
    baselines: { utilization: 99, online: 100, efficient: 96 },
    dailyUtilization: [108, 115, 111, 106, 117, 112, 115],
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    schedule: { plannedStart: 8, plannedEnd: 22, budgetEnd: 22, efficientStart: 18, efficientEnd: 22 },
    scheduleNote: "近 7 日典型投放日 · 时段完整但消耗持续超预算",
    diagnosis: "近 7 日平均预算利用率为 112%，且有 5 天超过 110%。在调整预算前，应先核查共享预算调度、日内调额记录和预算执行状态。",
    actionTitle: "发起预算执行异常核查",
    adjustment: "保持当前预算不变；生成共享预算与日内调额核查单",
    evidence: [
      "近 7 日平均预算利用率为 112%，较近 30 日基准高 13pp",
      "7 天中有 5 天预算利用率超过 110%",
      "计划时段与高效时段均完整承接，当前问题不是预算过早耗尽"
    ],
    experiment: "核查完成前不自动调整预算；若确认属于正常共享调度，则补充规则说明，否则转人工客服处理。"
  }
};

const creativeMetricDefinitions = [
  {
    key: "ctr",
    label: "点击率（CTR）",
    method: "CTR = 近 7 日有效点击量 ÷ 展现量。无效点击不进入分子；近 30 日基准使用相同项目、投放范围和过滤口径计算。"
  },
  {
    key: "cvr",
    label: "转化率（CVR）",
    method: "CVR = 近 7 日优化目标对应的归因转化量 ÷ 有效点击量。近 30 日基准使用相同转化目标、归因窗口和去重口径计算。"
  },
  {
    key: "approval",
    label: "审核通过率",
    method: "审核通过率 = 近 30 日审核通过素材数 ÷ 已完成审核素材数。待审核和主动撤回素材不进入分母，重复提交按每次审核结果计数。"
  }
];

const creativeDiagnosticDefinitions = {
  lowCtrExposure: {
    label: "低点击素材展现占比",
    method: "近 7 日低点击素材展现量 ÷ 项目总展现量。低点击素材需累计至少 1,000 次展现，且 CTR 比项目近 30 日基准低 10% 以上。该指标用于定位哪些素材正在占用展现，不评价素材语义质量。"
  },
  highClickLowConversion: {
    label: "高点击低转化素材点击占比",
    method: "近 7 日来自高点击低转化素材的有效点击量 ÷ 项目有效点击量。高点击低转化素材指 CTR 不低于项目近 30 日基准、但 CVR 比基准低 10% 以上，且累计至少 100 次有效点击的素材。"
  },
  topExposure: {
    label: "主力 3 素材展现集中度",
    method: "近 7 日展现量最高的 3 个素材展现量之和 ÷ 项目总展现量。集中度仅用于判断少数素材是否承载了大部分流量，不直接等同于素材疲劳。"
  }
};

const creativeProjects = {
  career: {
    name: "职业资格课",
    status: "低点击素材暴露偏高",
    statusClass: "is-risk",
    values: { ctr: 5.8, cvr: 5.1, approval: 92 },
    baselines: { ctr: 7.1, cvr: 5.8, approval: 89 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyCtr: [6.4, 6.1, 5.9, 5.7, 5.6, 5.4, 5.5],
    dailyCvr: [5.6, 5.4, 5.3, 5.0, 4.9, 4.8, 4.7],
    diagnostics: { lowCtrExposure: 44, highClickLowConversion: 27, topExposure: 71 },
    review: { approved: 23, rejected: 2, pending: 1, reasons: ["绝对化表述 1 条", "资质信息缺失 1 条"] },
    issueRows: [
      ["低点击主力素材", "3 个", "展现占比 44%", "CTR 4.2%", "is-risk"],
      ["高点击低转化素材", "2 个", "点击占比 27%", "CVR 3.7%", "is-warning"],
      ["稳定素材", "4 个", "展现占比 56%", "CTR 7.4% · CVR 6.1%", "is-healthy"]
    ],
    diagnosis: "项目 CTR 较近 30 日基准下降 18%，且 44% 展现集中在 3 个低点击素材。优先替换这 3 个素材，再观察 CVR 是否同步恢复。",
    actionTitle: "替换 3 个低点击主力素材",
    adjustment: "暂停 3 个低点击素材；生成 3 个标题与描述组合草稿",
    evidence: [
      "项目近 7 日 CTR 为 5.8%，较近 30 日基准 7.1% 下降 18%",
      "3 个低点击素材贡献 44% 展现，素材 CTR 均低于项目基准 10% 以上",
      "审核通过率为 92%，当前主要问题不在审核环节"
    ],
    experiment: "新旧素材各承接 50% 流量，观察 7 天；新素材 CTR 未提升或 CVR 下降超过 10% 时停止替换。",
    recordType: "创意替换草稿",
    drafts: [
      ["报考条件不确定？先完成免费方案评估", "使用已授权卖点，替换低点击标题 A"],
      ["今天明确适合你的职业资格学习路径", "使用当天响应卖点，替换低点击标题 B"],
      ["先评估再备考，减少无效学习时间", "使用学习规划卖点，替换低点击标题 C"]
    ]
  },
  skills: {
    name: "技能提升课",
    status: "点击正常 · 转化偏低",
    statusClass: "is-opportunity",
    values: { ctr: 7.6, cvr: 3.9, approval: 96 },
    baselines: { ctr: 7.3, cvr: 5.2, approval: 94 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyCtr: [7.2, 7.6, 7.8, 7.4, 7.7, 7.9, 7.6],
    dailyCvr: [4.8, 4.5, 4.2, 4.0, 3.7, 3.3, 2.9],
    diagnostics: { lowCtrExposure: 18, highClickLowConversion: 41, topExposure: 48 },
    review: { approved: 24, rejected: 1, pending: 3, reasons: ["优惠信息说明不完整 1 条"] },
    issueRows: [
      ["高点击低转化素材", "4 个", "点击占比 41%", "CTR 8.4% · CVR 2.6%", "is-risk"],
      ["低点击素材", "2 个", "展现占比 18%", "CTR 5.9%", "is-warning"],
      ["稳定素材", "6 个", "点击占比 52%", "CTR 7.5% · CVR 5.4%", "is-healthy"]
    ],
    diagnosis: "CTR 仍高于基准，但 CVR 较基准下降 25%。41% 点击来自高点击低转化素材，应先修正外层承诺并核对对应落地页，而不是单纯增加素材数量。",
    actionTitle: "修正 4 个高点击低转化素材承诺",
    adjustment: "为 4 个素材生成收敛承诺的文案草稿，并标记对应落地页核对项",
    evidence: [
      "项目近 7 日 CTR 为 7.6%，高于近 30 日基准 7.3%",
      "项目近 7 日 CVR 为 3.9%，较近 30 日基准 5.2% 下降 25%",
      "4 个高点击低转化素材贡献 41% 有效点击，其平均 CVR 仅 2.6%"
    ],
    experiment: "仅替换外层承诺文案并保持定向不变，观察 7 天；CTR 下降超过 15% 或 CVR 未改善时回滚。",
    recordType: "创意承诺修订草稿",
    drafts: [
      ["课程内容与学习阶段，以评估结果为准", "收敛“快速掌握”表述，并补充结果条件"],
      ["先了解课程安排，再选择合适学习计划", "减少价格诱导，衔接落地页课程说明"],
      ["提交学习需求，获取对应课程方案", "统一广告动作与落地页首屏按钮"]
    ]
  },
  education: {
    name: "学历提升课",
    status: "审核通过率偏低",
    statusClass: "is-risk",
    values: { ctr: 8.3, cvr: 6.8, approval: 61 },
    baselines: { ctr: 7.9, cvr: 6.5, approval: 91 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyCtr: [8.0, 8.2, 8.4, 8.1, 8.5, 8.4, 8.3],
    dailyCvr: [6.4, 6.7, 6.8, 6.9, 7.0, 6.8, 6.9],
    diagnostics: { lowCtrExposure: 12, highClickLowConversion: 9, topExposure: 52 },
    review: { approved: 11, rejected: 7, pending: 2, reasons: ["资质证明缺失 4 条", "时效性承诺 2 条", "主体信息不一致 1 条"] },
    issueRows: [
      ["审核驳回素材", "7 个", "近 30 日已完成审核", "通过率 61%", "is-risk"],
      ["低点击素材", "1 个", "展现占比 12%", "CTR 6.8%", "is-warning"],
      ["稳定素材", "7 个", "展现占比 79%", "CTR 8.5% · CVR 6.9%", "is-healthy"]
    ],
    diagnosis: "CTR 与 CVR 均处于稳定区间，但近 30 日审核通过率只有 61%。应优先补齐资质与修正承诺表述，避免生成更多无法上线的素材。",
    actionTitle: "修订 7 个审核驳回素材",
    adjustment: "补齐资质引用并修正时效性承诺；生成 3 个合规修订草稿",
    evidence: [
      "项目近 7 日 CTR 8.3%、CVR 6.8%，均高于自身近 30 日基准",
      "近 30 日完成审核 18 次，其中通过 11 次、驳回 7 次，通过率为 61%",
      "7 次驳回中有 4 次为资质证明缺失，属于当前最集中原因"
    ],
    experiment: "先完成资质校验和人工确认，再提交平台审核；通过前不替换当前稳定投放素材。",
    recordType: "审核修订草稿",
    drafts: [
      ["学历方案需结合个人条件评估", "移除确定性录取承诺，关联有效资质说明"],
      ["了解可选院校与学习安排", "移除时效性承诺，保留真实服务范围"],
      ["提交基本情况，获取个性化方案", "统一广告主体、落地页主体和资质名称"]
    ]
  }
};

const conversionMetricDefinitions = [
  {
    key: "volume",
    label: "转化量",
    method: "近 7 日转化量为当前项目在统一归因窗口内产生、并完成去重的优化目标转化次数。历史基准 = 该项目近 30 日正常投放日的日均转化量 × 7；暂停、审核中和回传异常日期不进入基准计算。"
  },
  {
    key: "mobile",
    label: "移动端转化",
    method: "近 7 日移动端转化量为转化对应广告点击发生在移动设备上的归因转化次数。历史基准 = 近 30 日移动端日均转化量 × 7；设备未知的转化单独记录，不归入移动端或 PC 端。"
  },
  {
    key: "pc",
    label: "PC 端转化",
    method: "近 7 日 PC 端转化量为转化对应广告点击发生在 PC 设备上的归因转化次数。历史基准 = 近 30 日 PC 端日均转化量 × 7；跨设备转化按首次有效广告点击设备归类。"
  },
  {
    key: "validRate",
    label: "有效线索率",
    method: "分子：近 7 日由广告主回访后标记为有效的线索数；分母：同期已完成回访打标的线索数，即有效线索 + 无效线索。尚未回访或未打标线索不进入分母；历史基准使用近 30 日相同打标口径计算。"
  }
];

const conversionProjects = {
  career: {
    name: "职业资格课",
    status: "量级增长 · 线索质量下降",
    statusClass: "is-risk",
    values: { volume: 126, mobile: 88, pc: 38, validRate: 80 },
    baselines: { volume: 112, mobile: 80, pc: 32, validRate: 86 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyConversions: [15, 17, 19, 16, 18, 20, 21],
    dailyBaseline: 16,
    devices: [
      { key: "mobile", name: "移动端", current: 88, baseline: 80, share: 70, baselineShare: 71, valid: 56, invalid: 18, pending: 14 },
      { key: "pc", name: "PC 端", current: 38, baseline: 32, share: 30, baselineShare: 29, valid: 28, invalid: 3, pending: 7 }
    ],
    leads: { valid: 84, invalid: 21, pending: 21, validRate: 80, baselineRate: 86, labelCoverage: 83 },
    invalidReasons: [["暂无明确需求", 8], ["联系方式无效", 5], ["重复线索", 4], ["地域不符", 4]],
    diagnosis: "近 7 日转化量较历史基准增加 13%，但有效线索率下降 6pp。移动端贡献 70% 转化，其已打标线索有效率为 76%，应优先核查移动端无效来源。",
    actionTitle: "建立移动端无效线索核查任务",
    adjustment: "按计划、关键词和创意拆分 18 条移动端无效线索，形成来源清单",
    evidence: [
      "近 7 日转化 126 次，历史基准为 112 次，增加 14 次",
      "广告主已回访打标 105 条线索，其中有效 84 条、无效 21 条，有效线索率 80%",
      "移动端已打标线索有效率为 76%，低于 PC 端 90%"
    ],
    tasks: ["拆分移动端无效线索的计划与关键词来源", "核对联系方式无效和重复线索的回传规则", "输出可验证的否词、地域或素材调整候选"],
    experiment: "先生成核查任务，不自动修改投放设置；待广告主确认无效原因后，再进入对应定向或创意模块处理。"
  },
  skills: {
    name: "技能提升课",
    status: "线索质量稳定 · 量级下降",
    statusClass: "is-opportunity",
    values: { volume: 74, mobile: 51, pc: 23, validRate: 89 },
    baselines: { volume: 96, mobile: 66, pc: 30, validRate: 87 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyConversions: [10, 12, 9, 11, 10, 12, 10],
    dailyBaseline: 14,
    devices: [
      { key: "mobile", name: "移动端", current: 51, baseline: 66, share: 69, baselineShare: 69, valid: 39, invalid: 5, pending: 7 },
      { key: "pc", name: "PC 端", current: 23, baseline: 30, share: 31, baselineShare: 31, valid: 18, invalid: 2, pending: 3 }
    ],
    leads: { valid: 57, invalid: 7, pending: 10, validRate: 89, baselineRate: 87, labelCoverage: 86 },
    invalidReasons: [["暂无明确需求", 3], ["重复线索", 2], ["联系方式无效", 1], ["地域不符", 1]],
    diagnosis: "近 7 日转化量较历史基准下降 23%，移动端和 PC 端同步下降，但有效线索率仍稳定在 89%。当前问题更可能发生在转化前，应转查定向、竞价和预算。",
    actionTitle: "转查转化前流量获取环节",
    adjustment: "生成定向、竞价与预算联合排查任务，不修改线索规则",
    evidence: [
      "近 7 日转化 74 次，历史基准为 96 次，减少 22 次",
      "移动端减少 15 次、PC 端减少 7 次，两个设备方向一致",
      "广告主已打标线索有效率为 89%，较历史基准高 2pp"
    ],
    tasks: ["检查展现与点击是否同步下降", "检查项目定向覆盖及预算承接状态", "保持当前线索判定与回传规则不变"],
    experiment: "仅生成跨模块排查任务；确认转化前环节恢复后，再观察转化量是否回到历史基准。"
  },
  education: {
    name: "学历提升课",
    status: "移动端无效线索偏高",
    statusClass: "is-risk",
    values: { volume: 158, mobile: 122, pc: 36, validRate: 68 },
    baselines: { volume: 143, mobile: 105, pc: 38, validRate: 82 },
    dailyLabels: ["07/30", "07/31", "08/01", "08/02", "08/03", "08/04", "08/05"],
    dailyConversions: [21, 24, 23, 22, 25, 20, 23],
    dailyBaseline: 20.4,
    devices: [
      { key: "mobile", name: "移动端", current: 122, baseline: 105, share: 77, baselineShare: 73, valid: 57, invalid: 35, pending: 30 },
      { key: "pc", name: "PC 端", current: 36, baseline: 38, share: 23, baselineShare: 27, valid: 28, invalid: 5, pending: 3 }
    ],
    leads: { valid: 85, invalid: 40, pending: 33, validRate: 68, baselineRate: 82, labelCoverage: 79 },
    invalidReasons: [["暂无明确需求", 17], ["联系方式无效", 9], ["重复线索", 8], ["地域不符", 6]],
    diagnosis: "近 7 日转化量较历史基准增加 10%，增量主要来自移动端，但有效线索率下降 14pp。40 条无效线索中有 35 条来自移动端，应先定位来源再决定如何调整投放。",
    actionTitle: "定位移动端无效线索来源",
    adjustment: "对 35 条移动端无效线索按计划、关键词、创意和地域生成来源清单",
    evidence: [
      "近 7 日转化 158 次，历史基准为 143 次，增加 15 次",
      "移动端转化增加 17 次，PC 端减少 2 次，当前增量来自移动端",
      "已打标 125 条线索中有 40 条无效，其中 35 条来自移动端"
    ],
    tasks: ["定位移动端无效线索对应的计划与搜索词", "核查联系方式无效、重复线索的回传与去重", "将确认后的调整候选分发至定向和创意模块"],
    experiment: "只生成核查任务，不直接删除线索或修改投放；广告主确认无效原因后再执行对应调整。"
  }
};

const funnelStages = {
  coverage: {
    index: "01",
    name: "定向覆盖",
    value: "22,400",
    note: "保留率 78.9%",
    title: "定向覆盖损失",
    summary: "约 6,000 次相关搜索机会未被当前定向设置覆盖。",
    losses: [
      ["关键词未覆盖", "24 个高相关词", 62, "3,720"],
      ["未投放时段", "2 个可探索时段", 24, "1,440"],
      ["可服务地域未开", "1 个试投地域", 14, "840"]
    ],
    action: "keywords"
  },
  filtering: {
    index: "02",
    name: "定向过滤",
    value: "17,060",
    note: "本层保留 76.2%",
    title: "定向过滤损失",
    summary: "约 5,340 次已覆盖机会被当前定向设置过滤，否词冲突最值得优先处理。",
    losses: [
      ["匹配模式过窄", "12 个核心词", 46, "2,456"],
      ["否词冲突", "2 个账户级否词", 31, "1,655"],
      ["地域与设备限制", "3 项设置", 23, "1,229"]
    ],
    action: "negative"
  },
  quality: {
    index: "03",
    name: "质量准入",
    value: "14,180",
    note: "本层保留 83.1%",
    title: "质量准入损失",
    summary: "约 2,880 次机会与低点击素材、高点击低转化素材及页面体验问题相关。",
    losses: [
      ["低点击素材高暴露", "3 个素材", 51, "1,469"],
      ["高点击低转化素材", "2 个素材组合", 29, "835"],
      ["页面体验待优化", "移动端加载 3.1 秒", 20, "576"]
    ],
    action: "creative"
  },
  auction: {
    index: "04",
    name: "竞价与展示",
    value: "9,460",
    note: "本层保留 66.7%",
    title: "竞价与展示损失",
    summary: "约 4,720 次合格机会未形成展示，当前以预算断流和部分核心词综合竞胜不足为主。",
    losses: [
      ["预算提前耗尽", "4 个高效晚间时段", 57, "2,690"],
      ["综合竞胜不足", "9 个核心词", 28, "1,322"],
      ["样式适配不足", "2 个流量版位", 15, "708"]
    ],
    action: "budget"
  }
};

let records = [
  {
    id: "record-001",
    time: "08-04 14:32",
    title: "拓宽 6 个关键词匹配模式",
    type: "匹配模式",
    scope: "搜索推广 A · 6 个词",
    operator: "账户管理员",
    status: "观察中",
    statusClass: "status-observing",
    result: "转化 +3，CPA -1.8%"
  },
  {
    id: "record-002",
    time: "08-01 10:15",
    title: "优化移动端首屏图片",
    type: "落地页",
    scope: "职业资格课 · 页面 02",
    operator: "系统建议 / 人工确认",
    status: "有效",
    statusClass: "status-effective",
    result: "加载 -0.8 秒，CVR +5.4%"
  },
  {
    id: "record-003",
    time: "07-29 18:46",
    title: "新增 2 个晚间投放时段",
    type: "投放时段",
    scope: "搜索推广 B",
    operator: "账户管理员",
    status: "有效",
    statusClass: "status-effective",
    result: "转化 +7，ROI +0.2"
  },
  {
    id: "record-004",
    time: "07-25 09:20",
    title: "生成 4 个创意标题草稿",
    type: "创意草稿",
    scope: "搜索推广 A",
    operator: "系统建议",
    status: "待审核",
    statusClass: "status-pending",
    result: "尚未发布"
  }
];

const state = {
  page: "overview",
  dimension: "targeting",
  projectId: "career",
  funnelStage: "filtering",
  recordFilter: "全部",
  drawerOpportunity: null,
  pendingAction: null,
  executed: new Set(),
  ignored: new Set(),
  budgetShift: 400,
  bidDrafts: new Set(),
  targetingDrafts: new Set(),
  budgetDrafts: new Set(),
  creativeDrafts: new Set(),
  conversionDrafts: new Set()
};

const icon = (name) => `<i data-lucide="${name}"></i>`;

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  }
}

function syncProjectContext() {
  const project = bidProjects[state.projectId];
  document.getElementById("project-filter").value = state.projectId;
  document.getElementById("project-goal-meta").innerHTML = `${icon("target")}${project.goalMeta}`;
  document.getElementById("project-guardrail-meta").innerHTML = `${icon("shield-check")}${project.guardrailMeta}`;
}

function renderOverview() {
  const visibleOpportunities = opportunities.filter((item) => !state.ignored.has(item.id));
  const pendingCount = opportunities.length - state.executed.size - state.ignored.size;
  const opportunityMarkup = visibleOpportunities.length
    ? visibleOpportunities.map(renderOpportunityCard).join("")
    : `<div class="records-empty">${icon("circle-check-big")}<div>当前机会已处理完毕</div></div>`;

  document.getElementById("overview-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>机会总览</h2>
        <p>按预计增量、置信度、可执行性与操作成本综合排序</p>
      </div>
      <span class="updated-at">${icon("refresh-cw")}数据更新于今天 08:30</span>
    </div>
    <div class="kpi-grid">
      ${renderKpi("预计可新增转化 / 周", "+13–20", "预估，不代表效果承诺", "trending-up", "is-blue")}
      ${renderKpi("预计新增消耗 / 周", "¥1,100–1,650", "主要来自覆盖扩张", "wallet", "")}
      ${renderKpi("成本护栏", "CPA -2%～+4%", "仍在目标范围内", "shield-check", "is-green")}
      ${renderKpi("待处理机会", String(Math.max(0, pendingCount)), `其中 ${Math.min(2, pendingCount)} 个可直接执行`, "inbox", "is-amber")}
    </div>
    <div class="overview-grid">
      <div>
        <div class="section-heading">
          <div>
            <h2>今日优先机会</h2>
            <p>先处理预估价值高且风险可控的建议</p>
          </div>
        </div>
        <div class="opportunity-list">${opportunityMarkup}</div>
      </div>
      <aside class="side-stack">
        <section class="side-panel">
          <h3>${icon("list-filter")}排序解释</h3>
          <div class="rank-list">
            ${renderRank("预算机会", 88, "1")}
            ${renderRank("关键词覆盖", 76, "2")}
            ${renderRank("创意疲劳", 56, "3")}
            ${renderRank("否词冲突", 48, "4")}
          </div>
          <p class="panel-note">预算建议增量较高、无需增加总预算，且数据置信度高，因此优先展示。</p>
        </section>
        <section class="side-panel">
          <h3>${icon("workflow")}执行分级</h3>
          <div class="execution-list">
            <div class="execution-row"><span>可直接执行</span><strong>2 项</strong></div>
            <div class="execution-row"><span>确认后执行</span><strong>1 项</strong></div>
            <div class="execution-row"><span>生成草稿</span><strong>1 项</strong></div>
          </div>
        </section>
        <section class="side-panel">
          <h3>${icon("badge-info")}可信度说明</h3>
          <p class="trust-copy">基线优先使用自身近 30 天均值，再使用账户内同目标计划和平台规则。样本不足时只提示方向，不给出确定涨幅。</p>
          <button class="inline-link" type="button" data-open-help>查看数据口径 ${icon("arrow-up-right")}</button>
        </section>
      </aside>
    </div>
  `;
}

function renderKpi(label, value, note, iconName, valueClass) {
  return `
    <article class="kpi-card">
      <div class="kpi-label"><span>${label}</span>${icon(iconName)}</div>
      <div class="kpi-value ${valueClass}">${value}</div>
      <div class="kpi-note">${note}</div>
    </article>
  `;
}

function renderRank(label, value, index) {
  return `
    <div class="rank-row">
      <span>${label}</span>
      <div class="rank-track"><div class="rank-fill" style="width:${value}%"></div></div>
      <strong>${index}</strong>
    </div>
  `;
}

function renderOpportunityCard(item) {
  const isExecuted = state.executed.has(item.id);
  return `
    <article class="opportunity-card ${isExecuted ? "is-complete" : ""}" data-opportunity-card="${item.id}">
      <div class="opportunity-topline">
        <div class="opportunity-title-wrap">
          <span class="opportunity-icon">${icon(isExecuted ? "circle-check-big" : item.icon)}</span>
          <div>
            <h3>${item.title}</h3>
            <p class="opportunity-description">${item.description}</p>
          </div>
        </div>
        <span class="confidence-badge ${isExecuted ? "confidence-high" : item.confidenceClass}">${isExecuted ? "已提交" : item.confidence}</span>
      </div>
      <div class="signal-row">${item.signals.map((signal) => `<span class="signal-chip">${signal}</span>`).join("")}</div>
      <div class="metric-strip">
        ${item.metrics.map(([label, value, color]) => `<div class="metric-cell"><span>${label}</span><strong class="${color}">${value}</strong></div>`).join("")}
      </div>
      <div class="card-actions">
        <button class="button ${isExecuted ? "button-secondary" : "button-primary"}" type="button" ${isExecuted ? "data-view-records" : `data-open-plan="${item.id}"`}>
          ${isExecuted ? `${icon("history")}查看进度` : `${item.primary}${icon("arrow-right")}`}
        </button>
        ${isExecuted ? "" : `<button class="button button-secondary" type="button" data-ignore="${item.id}">${item.secondary}</button>`}
        ${isExecuted ? "" : `<button class="button button-quiet" type="button" data-dismiss="${item.id}">${item.tertiary}</button>`}
      </div>
    </article>
  `;
}

function renderGrowth() {
  const dimension = dimensions[state.dimension];
  const tabs = Object.entries(dimensions).map(([key, item]) => `
    <button class="dimension-tab ${key === state.dimension ? "is-active" : ""}" type="button" data-dimension="${key}">
      ${icon(item.icon)}<span>${item.name}</span>
    </button>
  `).join("");

  if (state.dimension === "targeting") {
    renderTargetingGrowth(tabs);
    return;
  }

  if (state.dimension === "bid") {
    renderBidGrowth(tabs);
    return;
  }

  if (state.dimension === "budget") {
    renderBudgetGrowth(tabs);
    return;
  }

  if (state.dimension === "creative") {
    renderCreativeGrowth(tabs);
    return;
  }

  if (state.dimension === "conversion") {
    renderConversionGrowth(tabs);
    return;
  }

  const actions = dimension.actions.length
    ? dimension.actions.map((id) => {
        const item = opportunities.find((opportunity) => opportunity.id === id);
        return `
          <button class="mini-action" type="button" data-open-plan="${item.id}">
            <span class="mini-action-icon">${icon(item.icon)}</span>
            <span><strong>${item.title}</strong><span>${item.metrics[0][1]} · ${item.confidence}</span></span>
            ${icon("chevron-right")}
          </button>
        `;
      }).join("")
    : `<div class="side-panel"><h3>${icon("circle-check")}暂无高优机会</h3><p class="trust-copy">当前指标整体处于自身稳定区间，系统会持续监测变化。</p></div>`;

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只使用本账户数据和平台诊断信号，定位可验证的增长空间</p>
      </div>
      <span class="updated-at">${icon("database")}基线：自身近 30 天均值</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout">
      <section class="analysis-panel">
        <h3>${dimension.title}</h3>
        <p>${dimension.description}</p>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-dot current"></span>当前表现</span>
          <span class="legend-item"><span class="legend-dot baseline"></span>自身稳定区间</span>
        </div>
        <div class="comparison-chart">
          ${dimension.composition ? `
            <div class="coverage-composition">
              <span class="comparison-label">${dimension.composition.label}</span>
              <div class="coverage-breakdown">
                <div class="coverage-stack" role="img" aria-label="${dimension.composition.segments.map(([label, value]) => `${label} ${value}%`).join("，")}，合计 ${dimension.composition.total}">
                  ${dimension.composition.segments.map(([label, value, type]) => `
                    <span class="coverage-segment ${type}" style="width:${value}%"></span>
                  `).join("")}
                </div>
                <div class="coverage-key">
                  ${dimension.composition.segments.map(([label, value, type]) => `
                    <span><span class="coverage-key-dot ${type}"></span>${label} ${value}%</span>
                  `).join("")}
                </div>
              </div>
              <strong class="comparison-value">${dimension.composition.total}</strong>
            </div>
          ` : ""}
          ${dimension.bars.map(([label, current, baseline, display]) => `
            <div class="comparison-row">
              <span class="comparison-label">${label}</span>
              <div class="dual-bars">
                <div class="dual-bar-track"><div class="dual-bar current" style="width:${current}%"></div></div>
                <div class="dual-bar-track"><div class="dual-bar baseline" style="width:${baseline}%"></div></div>
              </div>
              <strong class="comparison-value">${display}</strong>
            </div>
          `).join("")}
        </div>
        <div class="insight-banner">${icon("lightbulb")}<span>${dimension.insight}</span></div>
      </section>
      <aside>
        <div class="section-heading">
          <div><h2>建议动作</h2><p>按当前维度筛选</p></div>
        </div>
        <div class="growth-actions">${actions}</div>
      </aside>
    </div>
  `;
}

function renderTargetingGrowth(tabs) {
  const project = targetingProjects[state.projectId];
  const metrics = targetingMetricDefinitions.map((definition) => {
    const value = project.values[definition.key];
    const baseline = project.baselines[definition.key];
    const delta = Math.round(value - baseline);
    const deltaCopy = delta > 0 ? `+${delta}pp` : delta < 0 ? `${delta}pp` : "持平";
    const [covered, total] = project.fractions[definition.key];
    const isKeywords = definition.key === "keywords";
    return `
      <div class="targeting-metric-row ${isKeywords ? "is-keywords" : ""}">
        <div class="targeting-metric-head">
          <span class="targeting-metric-label">${definition.label}
            <details class="metric-method">
              <summary aria-label="查看${definition.label}计算口径">${icon("circle-help")}</summary>
              <div class="metric-method-popover">${definition.method}</div>
            </details>
          </span>
          <small>较近 30 日历史基准 ${deltaCopy}</small>
        </div>
        <div class="targeting-metric-visual">
          <div class="targeting-progress" role="img" aria-label="${definition.label}近 7 日 ${value}%，历史基准 ${baseline}%">
            <span style="width:${value}%"></span>
            <i class="targeting-baseline-marker" style="left:${baseline}%" aria-hidden="true"></i>
          </div>
          <small class="targeting-fraction">近 7 日：${definition.numeratorLabel} ${covered} / ${definition.denominatorLabel} ${total}</small>
        </div>
        <strong class="targeting-metric-value">${value}%</strong>
        ${isKeywords ? `
          <div class="word-mix targeting-word-mix">
            <span class="word-mix-title">已覆盖有效词构成</span>
            <div class="word-mix-bar" role="img" aria-label="长尾词 ${project.wordMix.longTail}%，核心词 ${project.wordMix.core}%，合计 100%">
              <span class="long-tail" style="width:${project.wordMix.longTail}%"></span>
              <span class="core" style="width:${project.wordMix.core}%"></span>
            </div>
            <div class="word-mix-key">
              <span><i class="long-tail"></i>长尾词 ${project.wordMix.longTail}%</span>
              <span><i class="core"></i>核心词 ${project.wordMix.core}%</span>
              <span>合计 100%</span>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  const region = project.details.region;
  const time = project.details.time;
  const audience = project.details.audience;
  const position = (hour) => `${hour / 24 * 100}%`;
  const width = (start, end) => `${(end - start) / 24 * 100}%`;
  const regionCells = Array.from({ length: region.total }, (_, index) => `
    <i class="${index < region.covered ? "is-covered" : "is-gap"}" aria-hidden="true"></i>
  `).join("");
  const details = `
    <section class="targeting-details-section">
      <div class="targeting-details-heading">
        <div><h4>覆盖缺口明细</h4><p>展开当前项目究竟覆盖了什么、还缺什么</p></div>
      </div>
      <div class="targeting-detail-grid">
        <article class="targeting-detail-card">
          <div class="targeting-detail-title">
            <span>${icon("map-pinned")}可服务地域</span>
            <strong>${region.covered} / ${region.total} 个</strong>
          </div>
          <div class="targeting-region-cells" style="--region-total:${region.total}" role="img" aria-label="候选可服务地域 ${region.total} 个，已覆盖 ${region.covered} 个">${regionCells}</div>
          <p>${region.coveredCopy}</p>
          <div class="targeting-gap-list"><span>未覆盖</span>${region.uncovered.map((item) => `<b>${item}</b>`).join("")}</div>
        </article>

        <article class="targeting-detail-card">
          <div class="targeting-detail-title">
            <span>${icon("clock-3")}有效时段</span>
            <strong>${time.coveredMinutes} / ${time.totalMinutes} 分钟</strong>
          </div>
          <div class="targeting-time-visual">
            <div class="targeting-time-row">
              <span>候选有效</span>
              <div class="targeting-time-track" role="img" aria-label="候选有效时段 ${time.effectiveStart}:00 至 ${time.effectiveEnd}:00">
                <i class="is-effective" style="left:${position(time.effectiveStart)};width:${width(time.effectiveStart, time.effectiveEnd)}"></i>
              </div>
            </div>
            <div class="targeting-time-row">
              <span>当前设置</span>
              <div class="targeting-time-track" role="img" aria-label="当前项目投放时段 ${time.coveredStart}:00 至 ${time.coveredEnd}:00">
                <i class="is-current" style="left:${position(time.coveredStart)};width:${width(time.coveredStart, time.coveredEnd)}"></i>
              </div>
            </div>
            <div class="targeting-time-axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
          </div>
          <div class="targeting-gap-list"><span>未覆盖</span><b class="${time.missing === "无未覆盖时段" ? "is-none" : ""}">${time.missing}</b></div>
        </article>

        <article class="targeting-detail-card is-audience">
          <div class="targeting-detail-title">
            <span>${icon("users-round")}候选高转化人群</span>
            <strong>${project.fractions.audience[0]} / ${project.fractions.audience[1]}</strong>
          </div>
          <div class="targeting-audience-groups">
            <div><span>已覆盖</span>${audience.covered.map((item) => `<b class="is-covered">${item}</b>`).join("")}</div>
            <div><span>未覆盖</span>${audience.uncovered.map((item) => `<b class="is-gap">${item}</b>`).join("")}</div>
          </div>
        </article>
      </div>
    </section>
  `;

  const projectList = Object.entries(targetingProjects).map(([id, item]) => `
    <button class="targeting-project-item ${id === state.projectId ? "is-selected" : ""}" type="button" data-targeting-project="${id}">
      <span class="targeting-project-title"><strong>${item.name}</strong><small>${item.status}</small></span>
      <span class="targeting-project-values">
        <span><small>词</small><b>${item.values.keywords}%</b></span>
        <span><small>地域</small><b>${item.values.region}%</b></span>
        <span><small>时段</small><b>${item.values.time}%</b></span>
        <span><small>人群</small><b>${item.values.audience}%</b></span>
        <span><small>自动</small><b>${item.values.auto}%</b></span>
      </span>
    </button>
  `).join("");

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只使用本账户数据和平台诊断信号，定位可验证的增长空间</p>
      </div>
      <span class="updated-at">${icon("refresh-cw")}覆盖口径每日更新</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout targeting-dimension-layout">
      <section class="analysis-panel targeting-analysis-panel">
        <div class="targeting-project-heading">
          <div>
            <span class="bid-kicker">当前项目 · 定向设置</span>
            <h3>${project.name}定向覆盖</h3>
            <p>定向由关键词、地域、时段、人群及定向匹配模式共同决定。</p>
          </div>
          <span class="bid-status ${project.statusClass}">${project.status}</span>
        </div>
        <div class="targeting-metrics">${metrics}</div>
        ${details}
        <div class="insight-banner targeting-insight">${icon("lightbulb")}<span>${project.diagnosis}</span></div>
      </section>

      <aside class="targeting-side-stack">
        <section class="side-panel targeting-project-panel">
          <div class="bid-side-heading">
            <div><h3>账户项目对比</h3><p>仅比较本账户项目设置</p></div>
            <span>${Object.keys(targetingProjects).length} 个项目</span>
          </div>
          <div class="targeting-project-list">${projectList}</div>
        </section>
        <section class="side-panel targeting-action-panel">
          <h3>${icon("list-checks")}当前建议</h3>
          <strong>${project.actionTitle}</strong>
          <p>${project.diagnosis}</p>
          <button class="button button-secondary button-full" type="button" data-open-targeting-plan="${state.projectId}">
            ${state.targetingDrafts.has(state.projectId) ? `${icon("file-check-2")}查看建议草稿` : `${icon("settings-2")}查看建议详情`}
          </button>
        </section>
      </aside>
    </div>
  `;
}

function renderBidGrowth(tabs) {
  const project = bidProjects[state.projectId];
  const bubbles = Object.entries(bidProjects).map(([id, item]) => `
    <button
      class="project-bubble ${id === state.projectId ? "is-selected" : ""}"
      type="button"
      data-bid-project="${id}"
      style="left:${item.bubble.x}%;bottom:${item.bubble.y}%;width:${item.bubble.size}px;height:${item.bubble.size}px"
      aria-label="查看${item.name}：量级达成 ${item.volumeAttainment}%，效果达成指数 ${item.attainment}"
    >${item.shortName.slice(0, 2)}</button>
  `).join("");

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只使用本账户数据和平台诊断信号，定位可验证的增长空间</p>
      </div>
      <span class="updated-at">${icon("calendar-range")}当前周期：近 7 天</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout bid-dimension-layout">
      <section class="analysis-panel bid-analysis-panel">
        <div class="bid-project-heading">
          <div>
            <span class="bid-kicker">当前项目 · ${project.goal}</span>
            <h3>${project.name}竞价表现</h3>
          </div>
          <span class="bid-status ${project.statusClass}">${project.status}<small>量级 ${project.volumeAttainment}% · 类 ROI ${project.attainment}</small></span>
        </div>

        <div class="bid-metric-strip">
          <div class="bid-metric is-primary">
            <span class="bid-metric-label">展现率
              <details class="metric-method">
                <summary aria-label="查看展现率计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">
                  展现率 = 近 7 日实际展现量 ÷ 当前相同定向下的平台预估可展现量。预估量根据近 30 日相同定向的稳定投放数据，并结合近 7 日对应流量变化校正计算。
                </div>
              </details>
            </span>
            <strong>${project.impressionRate}</strong>
            <small>近 7 日 ${project.impressionActual} / 平台预估 ${project.impressionEstimated}</small>
          </div>
          <div class="bid-metric">
            <span class="bid-metric-label">${project.targetLabel}
              <details class="metric-method">
                <summary aria-label="查看${project.targetLabel}计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${project.targetMethod}</div>
              </details>
            </span>
            <strong>${project.targetValue}</strong>
            <small>近 7 日 ${project.targetValue} / 近 30 日 ${project.targetBaseline}</small>
          </div>
          <div class="bid-metric">
            <span class="bid-metric-label">${project.actualLabel}
              <details class="metric-method">
                <summary aria-label="查看${project.actualLabel}计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${project.actualMethod}</div>
              </details>
            </span>
            <strong>${project.actualValue}</strong>
            <small>近 7 日 ${project.actualValue} / 近 30 日 ${project.actualBaseline}</small>
          </div>
          <div class="bid-metric">
            <span class="bid-metric-label">效果达成指数
              <details class="metric-method is-end">
                <summary aria-label="查看效果达成指数口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${project.attainmentFormula}。1.0 表示与目标一致，0.8–1.2 为合理区间；高于 1.2 表示成本压力或效果不足，低于 0.8 表示目标可能偏紧、量级可能欠达成。</div>
              </details>
            </span>
            <strong>${project.attainment}</strong>
            <small>近 7 日 ${project.attainment} / 近 30 日 ${project.attainmentBaseline}</small>
          </div>
        </div>

        <div class="bid-funnel-heading">
          <div><h4>近 7 日竞价漏斗</h4><p>用于定位变化发生在哪一环；实际结果还会受到平台流量供给、流量调控及项目历史预估点击/转化表现（pCTR/pCVR）的共同影响。</p></div>
        </div>
        <div class="bid-funnel">
          ${project.funnel.map(([label, value, note], index) => `
            <div class="bid-funnel-step step-${index + 1}">
              <span class="bid-funnel-label">${String(index + 1).padStart(2, "0")} ${label}
                ${bidFunnelMethods[label] ? `
                  <details class="metric-method ${label === "CVR" ? "is-end" : ""}">
                    <summary aria-label="查看${label}计算口径">${icon("circle-help")}</summary>
                    <div class="metric-method-popover">${bidFunnelMethods[label]}</div>
                  </details>
                ` : ""}
              </span>
              <strong>${value}</strong>
              <small>${note}</small>
            </div>
          `).join("")}
        </div>

        <div class="insight-banner bid-insight">${icon("lightbulb")}<span>${project.diagnosis}</span></div>
      </section>

      <aside class="bid-side-stack">
        <section class="side-panel bid-quadrant-panel">
          <div class="bid-side-heading">
            <div><h3>账户项目分布</h3><p>气泡大小代表近 7 日展现量</p></div>
            <span>${Object.keys(bidProjects).length} 个项目</span>
          </div>
          <div class="project-quadrant" role="img" aria-label="项目量级与效果达成四象限">
            <span class="quadrant-label top-left">效果达标 · 量级欠达成</span>
            <span class="quadrant-label top-right">双达标</span>
            <span class="quadrant-label bottom-left">双重问题</span>
            <span class="quadrant-label bottom-right">量达标 · 效果不足</span>
            ${bubbles}
            <span class="quadrant-axis axis-y">效果达成指数</span>
            <span class="quadrant-axis axis-x">量级达成</span>
          </div>
          <p class="panel-note">不同优化目标统一换算为效果达成指数（类 ROI）。</p>
        </section>
        <section class="side-panel bid-action-panel">
          <h3>${icon("flask-conical")}当前建议</h3>
          <strong>${project.actionTitle}</strong>
          <p>${project.experiment}</p>
          <button class="button button-secondary button-full" type="button" data-open-bid-experiment="${state.projectId}">
            ${state.bidDrafts.has(state.projectId) ? `${icon("file-check-2")}查看试验草稿` : `${icon("sliders-horizontal")}查看调整方案`}
          </button>
        </section>
      </aside>
    </div>
  `;
}

function renderBudgetGrowth(tabs) {
  const project = budgetProjects[state.projectId];
  const trendScale = 130;
  const metrics = budgetMetricDefinitions.map((definition, index) => {
    const value = project.values[definition.key];
    const baseline = project.baselines[definition.key];
    const valueClass = definition.key === "utilization" && value > 105
      ? "is-over"
      : definition.key === "utilization" && value < 50
        ? "is-low"
        : value < 70
          ? "is-risk"
          : "";
    return `
      <div class="budget-metric ${valueClass}">
        <span class="bid-metric-label">${definition.label}
          <details class="metric-method ${index === budgetMetricDefinitions.length - 1 ? "is-end" : ""}">
            <summary aria-label="查看${definition.label}计算口径">${icon("circle-help")}</summary>
            <div class="metric-method-popover">${definition.method}</div>
          </details>
        </span>
        <strong>${value}%</strong>
        <small>近 7 日 ${value}% / 近 30 日 ${baseline}%</small>
      </div>
    `;
  }).join("");

  const trendBars = project.dailyUtilization.map((value, index) => {
    const barClass = value > 105 ? "is-over" : value < 50 ? "is-low" : "";
    return `
      <div class="budget-trend-day">
        <div class="budget-trend-track">
          <span class="budget-trend-bar ${barClass}" style="height:${Math.min(value, trendScale) / trendScale * 100}%"></span>
        </div>
        <strong>${value}%</strong>
        <small>${project.dailyLabels[index]}</small>
      </div>
    `;
  }).join("");

  const schedule = project.schedule;
  const position = (hour) => `${hour / 24 * 100}%`;
  const width = (start, end) => `${(end - start) / 24 * 100}%`;
  const budgetStopsEarly = schedule.budgetEnd < schedule.plannedEnd;
  const projectList = Object.entries(budgetProjects).map(([id, item]) => `
    <button class="budget-project-item ${id === state.projectId ? "is-selected" : ""}" type="button" data-budget-project="${id}">
      <span class="budget-project-title"><strong>${item.name}</strong><small>${item.status}</small></span>
      <span class="budget-project-values">
        <span><small>利用率</small><b>${item.values.utilization}%</b></span>
        <span><small>时段承接</small><b>${item.values.online}%</b></span>
        <span><small>高效承接</small><b>${item.values.efficient}%</b></span>
      </span>
    </button>
  `).join("");

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只使用本账户数据和平台诊断信号，定位可验证的增长空间</p>
      </div>
      <span class="updated-at">${icon("calendar-range")}近 7 日 vs 近 30 日稳定基线</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout budget-dimension-layout">
      <section class="analysis-panel budget-analysis-panel">
        <div class="budget-project-heading">
          <div>
            <span class="bid-kicker">当前项目 · 预算设置</span>
            <h3>${project.name}预算承接</h3>
            <p>判断预算是否被使用，以及预算是否支撑到计划内高效时段。</p>
          </div>
          <span class="bid-status ${project.statusClass}">${project.status}</span>
        </div>

        <div class="budget-metric-strip">${metrics}</div>

        <section class="budget-trend-section">
          <div class="budget-section-heading">
            <div><h4>近 7 日预算利用率</h4><p>每日结果与当前项目近 30 日稳定基线对比</p></div>
            <span>30 日基准 ${project.baselines.utilization}%</span>
          </div>
          <div class="budget-trend-chart" style="--budget-baseline:${Math.min(project.baselines.utilization, trendScale) / trendScale * 100}%" role="img" aria-label="${project.dailyLabels.map((label, index) => `${label} 预算利用率 ${project.dailyUtilization[index]}%`).join("，")}">
            <span class="budget-trend-baseline"><i>30 日基准</i></span>
            ${trendBars}
          </div>
        </section>

        <section class="budget-timeline-section">
          <div class="budget-section-heading">
            <div><h4>预算分时承接</h4><p>${project.scheduleNote}</p></div>
            ${budgetStopsEarly ? `<span class="budget-hitline">${schedule.budgetEnd}:00 撞线</span>` : `<span>全时段在线</span>`}
          </div>
          <div class="budget-timeline">
            <div class="budget-timeline-row">
              <span>计划投放</span>
              <div class="budget-timeline-track" role="img" aria-label="计划投放 ${schedule.plannedStart}:00 至 ${schedule.plannedEnd}:00">
                <i class="is-planned" style="left:${position(schedule.plannedStart)};width:${width(schedule.plannedStart, schedule.plannedEnd)}"></i>
              </div>
            </div>
            <div class="budget-timeline-row">
              <span>预算可用</span>
              <div class="budget-timeline-track" role="img" aria-label="预算可用 ${schedule.plannedStart}:00 至 ${schedule.budgetEnd}:00">
                <i class="is-online" style="left:${position(schedule.plannedStart)};width:${width(schedule.plannedStart, schedule.budgetEnd)}"></i>
                ${budgetStopsEarly ? `<b class="budget-hitline-marker" style="left:${position(schedule.budgetEnd)}" aria-hidden="true"></b>` : ""}
              </div>
            </div>
            <div class="budget-timeline-row">
              <span>高效时段</span>
              <div class="budget-timeline-track" role="img" aria-label="高效时段 ${schedule.efficientStart}:00 至 ${schedule.efficientEnd}:00">
                <i class="is-efficient" style="left:${position(schedule.efficientStart)};width:${width(schedule.efficientStart, schedule.efficientEnd)}"></i>
              </div>
            </div>
            <div class="budget-timeline-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
          </div>
        </section>

        <div class="insight-banner budget-insight">${icon("lightbulb")}<span>${project.diagnosis}</span></div>
      </section>

      <aside class="budget-side-stack">
        <section class="side-panel budget-project-panel">
          <div class="bid-side-heading">
            <div><h3>账户项目对比</h3><p>仅比较本账户项目预算状态</p></div>
            <span>${Object.keys(budgetProjects).length} 个项目</span>
          </div>
          <div class="budget-project-list">${projectList}</div>
        </section>
        <section class="side-panel budget-action-panel">
          <h3>${icon("list-checks")}当前建议</h3>
          <strong>${project.actionTitle}</strong>
          <p>${project.diagnosis}</p>
          <button class="button button-secondary button-full" type="button" data-open-budget-plan="${state.projectId}">
            ${state.budgetDrafts.has(state.projectId) ? `${icon("file-check-2")}查看建议草稿` : `${icon("settings-2")}查看建议详情`}
          </button>
        </section>
      </aside>
    </div>
  `;
}

function renderCreativeGrowth(tabs) {
  const project = creativeProjects[state.projectId];
  const trendScale = 10;
  const metrics = creativeMetricDefinitions.map((definition, index) => {
    const value = project.values[definition.key];
    const baseline = project.baselines[definition.key];
    const isRisk = definition.key === "approval" ? value < 80 : value < baseline * 0.9;
    const periodCopy = definition.key === "approval"
      ? `近 30 日 ${value}% / 前 30 日 ${baseline}%`
      : `近 7 日 ${value}% / 近 30 日 ${baseline}%`;
    return `
      <div class="creative-result-metric ${isRisk ? "is-risk" : ""}">
        <span class="bid-metric-label">${definition.label}
          <details class="metric-method ${index === creativeMetricDefinitions.length - 1 ? "is-end" : ""}">
            <summary aria-label="查看${definition.label}计算口径">${icon("circle-help")}</summary>
            <div class="metric-method-popover">${definition.method}</div>
          </details>
        </span>
        <strong>${value}%</strong>
        <small>${periodCopy}</small>
      </div>
    `;
  }).join("");

  const trendDays = project.dailyLabels.map((label, index) => `
    <div class="creative-trend-day">
      <div class="creative-trend-bars">
        <span class="is-ctr" style="height:${project.dailyCtr[index] / trendScale * 100}%" title="CTR ${project.dailyCtr[index]}%"></span>
        <span class="is-cvr" style="height:${project.dailyCvr[index] / trendScale * 100}%" title="CVR ${project.dailyCvr[index]}%"></span>
      </div>
      <span class="creative-trend-values"><b>${project.dailyCtr[index]}</b><b>${project.dailyCvr[index]}</b></span>
      <small>${label}</small>
    </div>
  `).join("");

  const diagnosticCards = ["lowCtrExposure", "highClickLowConversion"].map((key, index) => {
    const definition = creativeDiagnosticDefinitions[key];
    const value = project.diagnostics[key];
    return `
      <div class="creative-diagnostic-card">
        <div class="creative-diagnostic-heading">
          <span>${definition.label}</span>
          <details class="metric-method ${index === 1 ? "is-end" : ""}">
            <summary aria-label="查看${definition.label}计算口径">${icon("circle-help")}</summary>
            <div class="metric-method-popover">${definition.method}</div>
          </details>
        </div>
        <strong>${value}%</strong>
        <div class="creative-diagnostic-track" role="img" aria-label="${definition.label} ${value}%"><span style="width:${value}%"></span></div>
        <small>${key === "lowCtrExposure" ? "分母：项目近 7 日总展现" : "分母：项目近 7 日有效点击"}</small>
      </div>
    `;
  }).join("");

  const review = project.review;
  const reviewTotal = review.approved + review.rejected + review.pending;
  const percent = (value) => value / reviewTotal * 100;
  const issueRows = project.issueRows.map(([name, count, share, performance, statusClass]) => `
    <div class="creative-issue-row ${statusClass}">
      <div><strong>${name}</strong><small>${count}</small></div>
      <span>${share}</span>
      <b>${performance}</b>
    </div>
  `).join("");
  const projectList = Object.entries(creativeProjects).map(([id, item]) => `
    <button class="creative-project-item ${id === state.projectId ? "is-selected" : ""}" type="button" data-creative-project="${id}">
      <span class="creative-project-title"><strong>${item.name}</strong><small>${item.status}</small></span>
      <span class="creative-project-values">
        <span><small>CTR</small><b>${item.values.ctr}%</b></span>
        <span><small>CVR</small><b>${item.values.cvr}%</b></span>
        <span><small>审核</small><b>${item.values.approval}%</b></span>
      </span>
    </button>
  `).join("");

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只使用本账户素材、投放结果和审核记录定位创意问题</p>
      </div>
      <span class="updated-at">${icon("calendar-range")}结果近 7 日 · 审核近 30 日</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout creative-dimension-layout">
      <section class="analysis-panel creative-analysis-panel">
        <div class="creative-project-heading">
          <div>
            <span class="bid-kicker">当前项目 · 创意素材</span>
            <h3>${project.name}创意表现</h3>
            <p>CTR、CVR 是投放结果；问题素材分组和审核记录用于定位下一步动作。</p>
          </div>
          <span class="bid-status ${project.statusClass}">${project.status}</span>
        </div>

        <div class="creative-result-strip">${metrics}</div>

        <section class="creative-trend-section">
          <div class="creative-section-heading">
            <div><h4>近 7 日点击与转化趋势</h4><p>同一项目、同一归因口径下逐日观察</p></div>
            <div class="creative-trend-legend"><span><i class="is-ctr"></i>CTR</span><span><i class="is-cvr"></i>CVR</span></div>
          </div>
          <div class="creative-trend-chart" role="img" aria-label="${project.dailyLabels.map((label, index) => `${label} CTR ${project.dailyCtr[index]}%，CVR ${project.dailyCvr[index]}%`).join("，")}">
            ${trendDays}
          </div>
          <p class="creative-baseline-note">近 30 日基准：CTR ${project.baselines.ctr}% · CVR ${project.baselines.cvr}%</p>
        </section>

        <section class="creative-diagnosis-section">
          <div class="creative-section-heading">
            <div><h4>问题素材筛查</h4><p>只基于素材实际展现、点击和归因转化分组</p></div>
            <span class="creative-concentration">主力 3 素材展现集中度 ${project.diagnostics.topExposure}%
              <details class="metric-method is-end">
                <summary aria-label="查看主力素材展现集中度计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${creativeDiagnosticDefinitions.topExposure.method}</div>
              </details>
            </span>
          </div>
          <div class="creative-diagnostic-grid">${diagnosticCards}</div>
          <div class="creative-issue-list" aria-label="项目素材分组">${issueRows}</div>
        </section>

        <section class="creative-review-section">
          <div class="creative-section-heading">
            <div><h4>近 30 日审核状态</h4><p>待审核素材不进入审核通过率分母</p></div>
            <span>${reviewTotal} 次提交</span>
          </div>
          <div class="creative-review-bar" role="img" aria-label="审核通过 ${review.approved}，驳回 ${review.rejected}，待审核 ${review.pending}">
            <span class="is-approved" style="width:${percent(review.approved)}%"></span>
            <span class="is-rejected" style="width:${percent(review.rejected)}%"></span>
            <span class="is-pending" style="width:${percent(review.pending)}%"></span>
          </div>
          <div class="creative-review-key">
            <span><i class="is-approved"></i>通过 ${review.approved}</span>
            <span><i class="is-rejected"></i>驳回 ${review.rejected}</span>
            <span><i class="is-pending"></i>待审核 ${review.pending}</span>
            <span class="creative-review-reasons">${review.reasons.join(" · ")}</span>
          </div>
        </section>

        <div class="insight-banner creative-insight">${icon("lightbulb")}<span>${project.diagnosis}</span></div>
      </section>

      <aside class="creative-side-stack">
        <section class="side-panel creative-project-panel">
          <div class="bid-side-heading">
            <div><h3>账户项目对比</h3><p>仅比较本账户项目创意结果</p></div>
            <span>${Object.keys(creativeProjects).length} 个项目</span>
          </div>
          <div class="creative-project-list">${projectList}</div>
        </section>
        <section class="side-panel creative-action-panel">
          <h3>${icon("list-checks")}当前建议</h3>
          <strong>${project.actionTitle}</strong>
          <p>${project.diagnosis}</p>
          <button class="button button-secondary button-full" type="button" data-open-creative-plan="${state.projectId}">
            ${state.creativeDrafts.has(state.projectId) ? `${icon("file-check-2")}查看创意草稿` : `${icon("file-pen-line")}查看建议详情`}
          </button>
        </section>
      </aside>
    </div>
  `;
}

function renderConversionGrowth(tabs) {
  const project = conversionProjects[state.projectId];
  const volumeDefinition = conversionMetricDefinitions.find((item) => item.key === "volume");
  const validRateDefinition = conversionMetricDefinitions.find((item) => item.key === "validRate");
  const volumeDelta = Math.round((project.values.volume - project.baselines.volume) / project.baselines.volume * 100);
  const volumeDeltaCopy = volumeDelta > 0 ? `+${volumeDelta}%` : `${volumeDelta}%`;
  const trendScale = Math.max(28, ...project.dailyConversions) + 2;
  const baselineHeight = project.dailyBaseline / trendScale * 100;
  const dailyBars = project.dailyLabels.map((label, index) => `
    <div class="conversion-trend-day">
      <div class="conversion-trend-track">
        <span style="height:${project.dailyConversions[index] / trendScale * 100}%"></span>
      </div>
      <strong>${project.dailyConversions[index]}</strong>
      <small>${label}</small>
    </div>
  `).join("");

  const sourceRows = project.devices.map((device, index) => {
    const definition = conversionMetricDefinitions.find((item) => item.key === device.key);
    const maxValue = Math.max(device.current, device.baseline) * 1.12;
    const delta = device.current - device.baseline;
    const reviewed = device.valid + device.invalid;
    const deviceValidRate = Math.round(device.valid / reviewed * 100);
    return `
      <div class="conversion-source-row">
        <div class="conversion-source-name">
          <span>${device.key === "mobile" ? icon("smartphone") : icon("monitor")}${device.name}
            <details class="metric-method ${index === project.devices.length - 1 ? "is-end" : ""}">
              <summary aria-label="查看${device.name}转化计算口径">${icon("circle-help")}</summary>
              <div class="metric-method-popover">${definition.method}</div>
            </details>
          </span>
          <small>占项目转化 ${device.share}% · 历史 ${device.baselineShare}%</small>
        </div>
        <div class="conversion-source-bars">
          <div class="conversion-source-track"><span class="is-current" style="width:${device.current / maxValue * 100}%"></span></div>
          <div class="conversion-source-track"><span class="is-baseline" style="width:${device.baseline / maxValue * 100}%"></span></div>
        </div>
        <div class="conversion-source-value">
          <strong>${device.current}</strong>
          <small>基准 ${device.baseline} · ${delta >= 0 ? "+" : ""}${delta}</small>
        </div>
        <div class="conversion-source-quality">
          <span>已打标有效率</span>
          <strong>${deviceValidRate}%</strong>
        </div>
      </div>
    `;
  }).join("");

  const leads = project.leads;
  const leadTotal = leads.valid + leads.invalid + leads.pending;
  const leadPercent = (value) => value / leadTotal * 100;
  const maxReason = Math.max(...project.invalidReasons.map(([, value]) => value));
  const reasonRows = project.invalidReasons.map(([name, value]) => `
    <div class="conversion-reason-row">
      <span>${name}</span>
      <div><i style="width:${value / maxReason * 100}%"></i></div>
      <strong>${value}</strong>
    </div>
  `).join("");
  const projectList = Object.entries(conversionProjects).map(([id, item]) => `
    <button class="conversion-project-item ${id === state.projectId ? "is-selected" : ""}" type="button" data-conversion-project="${id}">
      <span class="conversion-project-title"><strong>${item.name}</strong><small>${item.status}</small></span>
      <span class="conversion-project-values">
        <span><small>转化量</small><b>${item.values.volume}</b></span>
        <span><small>移动占比</small><b>${item.devices[0].share}%</b></span>
        <span><small>有效线索</small><b>${item.values.validRate}%</b></span>
      </span>
    </button>
  `).join("");

  document.getElementById("growth-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>增长机会诊断</h2>
        <p>只分析本账户已经产生并完成归因的转化结果</p>
      </div>
      <span class="updated-at">${icon("calendar-range")}近 7 日 vs 近 30 日历史基准</span>
    </div>
    <div class="dimension-tabs" role="tablist" aria-label="增长诊断维度">${tabs}</div>
    <div class="dimension-layout conversion-dimension-layout">
      <section class="analysis-panel conversion-analysis-panel">
        <div class="conversion-project-heading">
          <div>
            <span class="bid-kicker">当前项目 · 已归因转化</span>
            <h3>${project.name}转化承接</h3>
            <p>从转化量出发，继续分析设备来源和广告主回访打标结果。</p>
          </div>
          <span class="bid-status ${project.statusClass}">${project.status}</span>
        </div>

        <section class="conversion-volume-section">
          <div class="conversion-volume-summary">
            <span class="conversion-metric-label">近 7 日转化量
              <details class="metric-method">
                <summary aria-label="查看转化量计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${volumeDefinition.method}</div>
              </details>
            </span>
            <div><strong>${project.values.volume}</strong><span class="conversion-delta ${volumeDelta < 0 ? "is-down" : ""}">${volumeDeltaCopy}</span></div>
            <p>历史基准 ${project.baselines.volume} 次 · 当前相差 ${project.values.volume - project.baselines.volume >= 0 ? "+" : ""}${project.values.volume - project.baselines.volume} 次</p>
          </div>
          <div class="conversion-trend-wrap">
            <div class="conversion-section-heading">
              <div><h4>近 7 日转化趋势</h4><p>历史日均基准 ${project.dailyBaseline} 次</p></div>
            </div>
            <div class="conversion-trend-chart" style="--conversion-baseline:${baselineHeight}%" role="img" aria-label="${project.dailyLabels.map((label, index) => `${label} 转化 ${project.dailyConversions[index]} 次`).join("，")}">
              <i class="conversion-trend-baseline"><span>历史日均</span></i>
              ${dailyBars}
            </div>
          </div>
        </section>

        <section class="conversion-source-section">
          <div class="conversion-section-heading">
            <div><h4>转化设备来源</h4><p>移动端与 PC 端分别对比自身历史基准</p></div>
            <div class="conversion-source-legend"><span><i class="is-current"></i>近 7 日</span><span><i class="is-baseline"></i>历史基准</span></div>
          </div>
          <div class="conversion-source-list">${sourceRows}</div>
        </section>

        <section class="conversion-lead-section">
          <div class="conversion-section-heading">
            <div><h4>广告主回访打标结果</h4><p>有效与无效来自广告主电话回访后的线索标记</p></div>
            <span class="conversion-valid-rate">有效线索率 ${leads.validRate}%
              <details class="metric-method is-end">
                <summary aria-label="查看有效线索率计算口径">${icon("circle-help")}</summary>
                <div class="metric-method-popover">${validRateDefinition.method}</div>
              </details>
            </span>
          </div>
          <div class="conversion-lead-grid">
            <div>
              <div class="conversion-lead-bar" role="img" aria-label="有效 ${leads.valid}，无效 ${leads.invalid}，未打标 ${leads.pending}">
                <span class="is-valid" style="width:${leadPercent(leads.valid)}%"></span>
                <span class="is-invalid" style="width:${leadPercent(leads.invalid)}%"></span>
                <span class="is-pending" style="width:${leadPercent(leads.pending)}%"></span>
              </div>
              <div class="conversion-lead-key">
                <span><i class="is-valid"></i>有效 ${leads.valid}</span>
                <span><i class="is-invalid"></i>无效 ${leads.invalid}</span>
                <span><i class="is-pending"></i>未打标 ${leads.pending}</span>
              </div>
              <div class="conversion-label-coverage">
                <span>打标覆盖率
                  <details class="metric-method">
                    <summary aria-label="查看打标覆盖率计算口径">${icon("circle-help")}</summary>
                    <div class="metric-method-popover">打标覆盖率 = 近 7 日广告主已完成有效或无效标记的线索数 ÷ 已归因线索转化总数。该指标用于判断有效线索率的数据完整性，不评价投放效果。</div>
                  </details>
                </span>
                <strong>${leads.labelCoverage}%</strong>
                <small>已打标 ${leads.valid + leads.invalid} / 全部线索 ${leadTotal}</small>
              </div>
            </div>
            <div class="conversion-reason-list">
              <span>无效原因 · 广告主标记</span>
              ${reasonRows}
            </div>
          </div>
        </section>

        <div class="insight-banner conversion-insight">${icon("lightbulb")}<span>${project.diagnosis}</span></div>
      </section>

      <aside class="conversion-side-stack">
        <section class="side-panel conversion-project-panel">
          <div class="bid-side-heading">
            <div><h3>账户项目对比</h3><p>仅比较本账户已归因转化</p></div>
            <span>${Object.keys(conversionProjects).length} 个项目</span>
          </div>
          <div class="conversion-project-list">${projectList}</div>
        </section>
        <section class="side-panel conversion-action-panel">
          <h3>${icon("list-checks")}当前建议</h3>
          <strong>${project.actionTitle}</strong>
          <p>${project.diagnosis}</p>
          <button class="button button-secondary button-full" type="button" data-open-conversion-plan="${state.projectId}">
            ${state.conversionDrafts.has(state.projectId) ? `${icon("file-check-2")}查看诊断任务` : `${icon("clipboard-check")}查看建议详情`}
          </button>
        </section>
      </aside>
    </div>
  `;
}

function renderFunnel() {
  const selected = funnelStages[state.funnelStage];
  const stages = Object.entries(funnelStages).map(([key, stage]) => `
    <button class="funnel-stage ${key === state.funnelStage ? "is-active" : ""}" type="button" data-funnel-stage="${key}">
      <span class="stage-index">环节 ${stage.index}</span>
      <span class="stage-name">${stage.name}</span>
      <strong class="stage-value">${stage.value}</strong>
      <span class="stage-note">${stage.note}</span>
    </button>
  `).join("");

  document.getElementById("funnel-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>投放漏斗诊断</h2>
        <p>从可触达搜索机会到最终展示，逐层定位流量损失</p>
      </div>
      <span class="updated-at">${icon("info")}机会量为模拟口径</span>
    </div>
    <div class="funnel-visual">${stages}</div>
    <div class="funnel-detail-layout">
      <section>
        <div class="section-heading">
          <div><h2>${selected.title}</h2><p>${selected.summary}</p></div>
        </div>
        <div class="loss-list">
          ${selected.losses.map(([name, detail, percent, value]) => `
            <div class="loss-row">
              <div class="loss-name"><strong>${name}</strong><span>${detail}</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${percent}%"></div></div>
              <div class="loss-value">${value}<small>损失机会</small></div>
            </div>
          `).join("")}
        </div>
      </section>
      <aside class="funnel-callout">
        <h3>本层首要建议</h3>
        <p>${opportunities.find((item) => item.id === selected.action).title}。系统会在执行前展示影响对象、修改前后值和效果护栏。</p>
        <button class="button button-primary" type="button" data-open-plan="${selected.action}">查看关联方案 ${icon("arrow-right")}</button>
      </aside>
    </div>
  `;
}

function renderRecords() {
  const filters = ["全部", "观察中", "有效", "待审核"];
  const filtered = state.recordFilter === "全部" ? records : records.filter((record) => record.status === state.recordFilter);
  document.getElementById("records-view").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>优化记录</h2>
        <p>追踪每次修改的执行状态、效果结论与恢复入口</p>
      </div>
      <span class="updated-at">${icon("history")}保留最近 180 天</span>
    </div>
    <div class="records-toolbar">
      <div class="records-filters">
        ${filters.map((filter) => `<button class="filter-button ${filter === state.recordFilter ? "is-active" : ""}" type="button" data-record-filter="${filter}">${filter}</button>`).join("")}
      </div>
      <span class="updated-at">共 ${filtered.length} 条记录</span>
    </div>
    <div class="records-table-wrap">
      ${filtered.length ? `
        <table class="records-table">
          <thead><tr><th>时间</th><th>优化内容</th><th>类型</th><th>影响范围</th><th>状态</th><th>当前结果</th><th>操作</th></tr></thead>
          <tbody>
            ${filtered.map((record) => `
              <tr>
                <td>${record.time}</td>
                <td class="record-title">${record.title}</td>
                <td>${record.type}</td>
                <td>${record.scope}</td>
                <td><span class="record-status ${record.statusClass}">${record.status}</span></td>
                <td>${record.result}</td>
                <td><button class="table-action" type="button" data-record-detail="${record.id}">查看详情</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      ` : `<div class="records-empty">${icon("search-x")}<div>没有符合条件的记录</div></div>`}
    </div>
  `;
}

function renderAll() {
  renderOverview();
  renderGrowth();
  renderFunnel();
  renderRecords();
  document.querySelectorAll(".page-view").forEach((view) => view.classList.toggle("is-active", view.dataset.view === state.page));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.page === state.page));
  syncProjectContext();
  refreshIcons();
}

function switchPage(page) {
  if (!["overview", "growth", "funnel", "records"].includes(page)) return;
  state.page = page;
  window.history.replaceState(null, "", `#${page}`);
  document.querySelectorAll(".page-view").forEach((view) => view.classList.toggle("is-active", view.dataset.view === page));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.page === page));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getDrawerContent(id) {
  const item = opportunities.find((opportunity) => opportunity.id === id);
  const commonImpact = `
    <section class="drawer-section">
      <h3>${icon("chart-no-axes-combined")}预估影响</h3>
      <div class="impact-grid">
        ${item.metrics.map(([label, value, color]) => `<div class="impact-item"><span>${label}</span><strong class="${color}">${value}</strong></div>`).join("")}
      </div>
      <p class="panel-note">根据本账户近 30 天数据估算，不代表效果承诺。执行后将观察 7–14 天。</p>
    </section>
  `;

  const evidenceById = {
    budget: ["近 7 天有 4 天在 19:00 前耗尽预算", "18:00–22:00 ROI 为 3.2，高于目标 2.8", "上午 09:00–11:00 ROI 为 2.1，存在可转移预算"],
    keywords: ["24 个高相关搜索词尚未形成稳定关键词覆盖", "词包来自本账户搜索词、业务语义和平台合规词包", "已完成重复词、否词冲突和地域可用性预检"],
    creative: creativeProjects[state.projectId].evidence,
    negative: ["2 个账户级否词与主营业务直接相关", "近 7 天共拦截 680–920 次高相关触达", "移除后仍受地域、预算与合规规则保护"]
  };

  const evidence = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断证据</h3>
      <ul class="evidence-list">${evidenceById[id].map((line) => `<li>${line}</li>`).join("")}</ul>
    </section>
  `;

  const specific = {
    budget: renderBudgetPlan,
    keywords: renderKeywordPlan,
    creative: renderCreativePlan,
    negative: renderNegativePlan
  }[id]();

  return { item, html: evidence + commonImpact + specific };
}

function renderBudgetPlan() {
  const shift = state.budgetShift;
  return `
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}修改预览</h3>
      <table class="diff-table">
        <thead><tr><th>时段</th><th>当前预算</th><th>建议预算</th></tr></thead>
        <tbody>
          <tr><td>09:00–11:00</td><td>¥${800}</td><td class="diff-new">¥${800 - shift}</td></tr>
          <tr><td>18:00–22:00</td><td>¥${1200}</td><td class="diff-new">¥${1200 + shift}</td></tr>
          <tr><td>日总预算</td><td>¥3,600</td><td class="diff-new">¥3,600</td></tr>
        </tbody>
      </table>
      <div class="slider-control">
        <div class="slider-labels"><span>预算转移额度</span><strong id="budget-shift-value">¥${shift}</strong></div>
        <input id="budget-shift" type="range" min="200" max="600" step="100" value="${shift}" aria-label="预算转移额度" />
      </div>
    </section>
    ${renderGuardrails(["保持日总预算 ¥3,600 不变", "预计 ROI 低于 2.8 时停止扩量", "执行后 24 小时内可一键撤销"])}
  `;
}

function renderKeywordPlan() {
  const words = [
    ["职业资格证怎么考", "本账户高相关搜索词", "高相关"],
    ["在线职业技能培训", "业务语义扩展", "高相关"],
    ["报考资格在线评估", "落地页主题扩展", "中高相关"],
    ["技能证书报名条件", "本账户搜索词", "高相关"]
  ];
  return `
    <section class="drawer-section">
      <h3>${icon("list-checks")}关键词预览</h3>
      <div class="selection-list">
        ${words.map(([word, source, tag], index) => `
          <label class="selection-row">
            <input type="checkbox" class="keyword-check" ${index < 3 ? "checked" : ""} />
            <span><strong>${word}</strong><span>${source} · 短语匹配</span></span>
            <span class="selection-tag">${tag}</span>
          </label>
        `).join("")}
      </div>
      <p class="panel-note">当前展示 4 个示例词；确认后将生成完整 24 词草稿，不会自动投放。</p>
    </section>
    ${renderGuardrails(["提交前再次检查重复词与否词冲突", "建议出价不超过当前单元均值的 110%", "所有关键词先进入草稿，审核后发布"])}
  `;
}

function renderCreativePlan() {
  const project = creativeProjects[state.projectId];
  return `
    <section class="drawer-section">
      <h3>${icon("file-pen-line")}项目级创意草稿</h3>
      ${project.drafts.map(([title, copy], index) => `
        <label class="draft-option">
          <input type="checkbox" class="creative-check" ${index < 2 ? "checked" : ""} />
          <span><strong>${title}</strong><p>${copy}</p></span>
        </label>
      `).join("")}
    </section>
    <p class="panel-note">${project.experiment}</p>
    ${renderGuardrails(["内容仅使用广告主已授权卖点和资质", "只生成草稿，不自动暂停、替换或发布素材", "草稿需人工确认并通过平台审核后发布"])}
  `;
}

function renderNegativePlan() {
  return `
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}修改预览</h3>
      <table class="diff-table">
        <thead><tr><th>账户级否词</th><th>当前状态</th><th>建议状态</th></tr></thead>
        <tbody>
          <tr><td>在线报考</td><td>已排除</td><td class="diff-new">移除排除</td></tr>
          <tr><td>技能证书</td><td>已排除</td><td class="diff-new">移除排除</td></tr>
        </tbody>
      </table>
    </section>
    ${renderGuardrails(["仅修改上述 2 个账户级否词", "保留其他 46 个否词不变", "执行后 24 小时内可一键撤销"])}
  `;
}

function renderGuardrails(items) {
  return `
    <section class="drawer-section">
      <h3>${icon("shield-check")}效果护栏</h3>
      <div class="guardrail-list">
        ${items.map((item) => `<label class="guardrail-item"><input type="checkbox" checked /><span>${item}</span></label>`).join("")}
      </div>
    </section>
  `;
}

function openPlan(id) {
  if (state.executed.has(id)) {
    switchPage("records");
    return;
  }
  const { item, html } = getDrawerContent(id);
  state.drawerOpportunity = id;
  document.getElementById("drawer-kicker").textContent = `${item.category} · ${item.confidence}`;
  document.getElementById("drawer-title").textContent = item.title;
  document.getElementById("drawer-body").innerHTML = html;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>暂不处理</button>
      <button class="button button-primary" type="button" data-submit-plan="${id}">
        ${item.executionMode === "draft" ? "生成草稿" : item.executionMode === "direct" ? "确认并执行" : "确认调整"}
      </button>
    </div>
  `;
  const backdrop = document.getElementById("drawer-backdrop");
  backdrop.hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function openBidExperiment(projectId) {
  const project = bidProjects[projectId];
  document.getElementById("drawer-kicker").textContent = `${project.name} · ${project.goal}`;
  document.getElementById("drawer-title").textContent = project.actionTitle;
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断依据</h3>
      <ul class="evidence-list">
        <li>近 7 日展现率为 ${project.impressionRate}，实际展现 ${project.impressionActual}，平台预估可展现 ${project.impressionEstimated}</li>
        <li>${project.targetLabel}近 7 日为 ${project.targetValue}、近 30 日为 ${project.targetBaseline}；${project.actualLabel}近 7 日为 ${project.actualValue}、近 30 日为 ${project.actualBaseline}</li>
        <li>效果达成指数近 7 日为 ${project.attainment}、近 30 日为 ${project.attainmentBaseline}，计算口径为${project.attainmentFormula}</li>
      </ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}调整预览</h3>
      <div class="bid-adjustment-preview">
        <span>建议调整</span>
        <strong>${project.adjustment}</strong>
      </div>
      <p class="panel-note">${project.experiment}</p>
    </section>
    ${renderGuardrails(["只生成试验草稿，不立即修改线上设置", "仅在选定项目和流量范围内生效", "触碰成本或 ROI 护栏时停止并恢复原设置"])}
  `;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>返回检查</button>
      <button class="button button-primary" type="button" data-save-bid-experiment="${projectId}">
        ${state.bidDrafts.has(projectId) ? "草稿已保存" : "保存试验草稿"}
      </button>
    </div>
  `;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function openTargetingPlan(projectId) {
  const project = targetingProjects[projectId];
  document.getElementById("drawer-kicker").textContent = `${project.name} · 定向建议`;
  document.getElementById("drawer-title").textContent = project.actionTitle;
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断证据</h3>
      <ul class="evidence-list">${project.evidence.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}修改预览</h3>
      <div class="bid-adjustment-preview">
        <span>建议调整</span>
        <strong>${project.adjustment}</strong>
      </div>
      <p class="panel-note">${project.experiment}</p>
    </section>
    ${renderGuardrails(["只生成定向草稿，不立即修改线上设置", "保留未调整的关键词、地域、时段和人群设置", "触碰 CPA 或 ROI 护栏时停止试验并恢复原设置"])}
  `;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>返回检查</button>
      <button class="button button-primary" type="button" data-save-targeting-plan="${projectId}">
        ${state.targetingDrafts.has(projectId) ? "草稿已保存" : "保存建议草稿"}
      </button>
    </div>
  `;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function openBudgetPlan(projectId) {
  const project = budgetProjects[projectId];
  document.getElementById("drawer-kicker").textContent = `${project.name} · 预算建议`;
  document.getElementById("drawer-title").textContent = project.actionTitle;
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断证据</h3>
      <ul class="evidence-list">${project.evidence.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}建议预览</h3>
      <div class="bid-adjustment-preview">
        <span>建议动作</span>
        <strong>${project.adjustment}</strong>
      </div>
      <p class="panel-note">${project.experiment}</p>
    </section>
    ${renderGuardrails(["只生成预算建议草稿，不立即修改线上设置", "保留未涉及项目的预算和时段设置", "触碰 CPA、ROI 或异常执行护栏时停止并转人工确认"])}
  `;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>返回检查</button>
      <button class="button button-primary" type="button" data-save-budget-plan="${projectId}">
        ${state.budgetDrafts.has(projectId) ? "草稿已保存" : "保存建议草稿"}
      </button>
    </div>
  `;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function openCreativePlan(projectId) {
  const project = creativeProjects[projectId];
  state.drawerOpportunity = "creative";
  document.getElementById("drawer-kicker").textContent = `${project.name} · 创意建议`;
  document.getElementById("drawer-title").textContent = project.actionTitle;
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断证据</h3>
      <ul class="evidence-list">${project.evidence.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("git-compare-arrows")}建议预览</h3>
      <div class="bid-adjustment-preview">
        <span>建议动作</span>
        <strong>${project.adjustment}</strong>
      </div>
      <p class="panel-note">${project.experiment}</p>
    </section>
    ${renderCreativePlan()}
  `;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>返回检查</button>
      <button class="button button-primary" type="button" data-save-creative-plan="${projectId}">
        ${state.creativeDrafts.has(projectId) ? "草稿已保存" : "保存创意草稿"}
      </button>
    </div>
  `;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function openConversionPlan(projectId) {
  const project = conversionProjects[projectId];
  state.drawerOpportunity = "conversion";
  document.getElementById("drawer-kicker").textContent = `${project.name} · 转化诊断任务`;
  document.getElementById("drawer-title").textContent = project.actionTitle;
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("scan-search")}诊断证据</h3>
      <ul class="evidence-list">${project.evidence.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("list-checks")}任务预览</h3>
      <div class="guardrail-list">
        ${project.tasks.map((item) => `<label class="guardrail-item"><input type="checkbox" checked /><span>${item}</span></label>`).join("")}
      </div>
      <div class="bid-adjustment-preview">
        <span>任务产出</span>
        <strong>${project.adjustment}</strong>
      </div>
      <p class="panel-note">${project.experiment}</p>
    </section>
    ${renderGuardrails(["只生成诊断任务，不直接修改线上投放设置", "无效线索原因以广告主回访打标为准", "未打标线索不用于计算有效线索率"])}
  `;
  document.getElementById("drawer-footer").innerHTML = `
    <div class="drawer-actions">
      <button class="button button-secondary" type="button" data-close-drawer>返回检查</button>
      <button class="button button-primary" type="button" data-save-conversion-plan="${projectId}">
        ${state.conversionDrafts.has(projectId) ? "任务已保存" : "保存诊断任务"}
      </button>
    </div>
  `;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
  document.getElementById("close-drawer").focus();
}

function saveTargetingPlan(projectId) {
  const project = targetingProjects[projectId];
  if (!state.targetingDrafts.has(projectId)) {
    state.targetingDrafts.add(projectId);
    records.unshift({
      id: `record-targeting-${Date.now()}`,
      time: "今天 刚刚",
      title: project.actionTitle,
      type: "定向建议草稿",
      scope: project.name,
      operator: "系统建议 / 待人工确认",
      status: "待审核",
      statusClass: "status-pending",
      result: project.adjustment
    });
  }
  closeDrawer();
  renderGrowth();
  renderRecords();
  refreshIcons();
  showToast("建议草稿已保存", `${project.name}线上定向设置尚未修改`);
}

function saveBudgetPlan(projectId) {
  const project = budgetProjects[projectId];
  if (!state.budgetDrafts.has(projectId)) {
    state.budgetDrafts.add(projectId);
    records.unshift({
      id: `record-budget-${Date.now()}`,
      time: "今天 刚刚",
      title: project.actionTitle,
      type: "预算建议草稿",
      scope: project.name,
      operator: "系统建议 / 待人工确认",
      status: "待审核",
      statusClass: "status-pending",
      result: project.adjustment
    });
  }
  closeDrawer();
  renderGrowth();
  renderRecords();
  refreshIcons();
  showToast("建议草稿已保存", `${project.name}线上预算设置尚未修改`);
}

function saveCreativePlan(projectId) {
  const project = creativeProjects[projectId];
  const selectedCount = document.querySelectorAll(".creative-check:checked").length;
  if (selectedCount === 0) {
    showToast("至少选择 1 个草稿", "请选择需要保留的创意草稿");
    return;
  }
  if (!state.creativeDrafts.has(projectId)) {
    state.creativeDrafts.add(projectId);
    records.unshift({
      id: `record-creative-${Date.now()}`,
      time: "今天 刚刚",
      title: project.actionTitle,
      type: project.recordType,
      scope: `${project.name} · ${selectedCount} 个草稿`,
      operator: "系统建议 / 待人工确认",
      status: "待审核",
      statusClass: "status-pending",
      result: project.adjustment
    });
  }
  closeDrawer();
  renderGrowth();
  renderRecords();
  refreshIcons();
  showToast("创意草稿已保存", `${project.name}线上素材尚未修改`);
}

function saveConversionPlan(projectId) {
  const project = conversionProjects[projectId];
  if (!state.conversionDrafts.has(projectId)) {
    state.conversionDrafts.add(projectId);
    records.unshift({
      id: `record-conversion-${Date.now()}`,
      time: "今天 刚刚",
      title: project.actionTitle,
      type: "转化诊断任务",
      scope: project.name,
      operator: "系统建议 / 待人工确认",
      status: "待审核",
      statusClass: "status-pending",
      result: project.adjustment
    });
  }
  closeDrawer();
  renderGrowth();
  renderRecords();
  refreshIcons();
  showToast("诊断任务已保存", `${project.name}线上投放设置尚未修改`);
}

function saveBidExperiment(projectId) {
  const project = bidProjects[projectId];
  if (!state.bidDrafts.has(projectId)) {
    state.bidDrafts.add(projectId);
    records.unshift({
      id: `record-bid-${Date.now()}`,
      time: "今天 刚刚",
      title: project.actionTitle,
      type: "竞价试验草稿",
      scope: project.name,
      operator: "系统建议 / 待人工确认",
      status: "待审核",
      statusClass: "status-pending",
      result: project.adjustment
    });
  }
  closeDrawer();
  renderGrowth();
  renderRecords();
  refreshIcons();
  showToast("试验草稿已保存", `${project.name}线上设置尚未修改`);
}

function closeDrawer() {
  document.getElementById("plan-drawer").classList.remove("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "true");
  document.getElementById("drawer-backdrop").hidden = true;
  document.body.style.overflow = "";
  state.drawerOpportunity = null;
}

function openHelp() {
  state.drawerOpportunity = "help";
  document.getElementById("drawer-kicker").textContent = "数据说明";
  document.getElementById("drawer-title").textContent = "诊断依据与可信度";
  document.getElementById("drawer-body").innerHTML = `
    <section class="drawer-section">
      <h3>${icon("database")}数据来源</h3>
      <ul class="evidence-list">
        <li>本账户近 7/30/60 天投放数据</li>
        <li>账户内项目、计划和素材之间的表现对比</li>
        <li>平台流量损失、过滤原因和质量诊断信号</li>
        <li>系统流量与转化预测服务</li>
      </ul>
    </section>
    <section class="drawer-section">
      <h3>${icon("shield-check")}隐私边界</h3>
      <p>当前 Demo 不使用、不展示任何竞争者名称、关键词、出价、预算、创意或落地页数据。所有结论均可由本账户数据验证。</p>
    </section>
    <section class="drawer-section">
      <h3>${icon("badge-info")}收益口径</h3>
      <p>收益以保守区间展示，并同时校验 CPA 和 ROI 护栏。样本不足时只给方向，不输出确定涨幅。</p>
    </section>
  `;
  document.getElementById("drawer-footer").innerHTML = `<div class="drawer-actions"><button class="button button-primary" type="button" data-close-drawer>知道了</button></div>`;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("plan-drawer").classList.add("is-open");
  document.getElementById("plan-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

function openConfirm(id) {
  const item = opportunities.find((opportunity) => opportunity.id === id);
  const checkedKeywords = document.querySelectorAll(".keyword-check:checked").length;
  const checkedCreatives = document.querySelectorAll(".creative-check:checked").length;
  if (id === "keywords" && checkedKeywords === 0) {
    showToast("至少选择 1 个关键词", "请选择需要加入草稿的关键词");
    return;
  }
  if (id === "creative" && checkedCreatives === 0) {
    showToast("至少选择 1 个标题", "请选择需要保留的创意草稿");
    return;
  }
  const summaries = {
    budget: `将 ¥${state.budgetShift} 从上午低效时段转移到晚间高效时段，日总预算保持不变。`,
    keywords: `将选中的 ${checkedKeywords} 个示例词纳入完整 24 词草稿，提交后不会自动投放。`,
    creative: `保存选中的 ${checkedCreatives} 个标题草稿，待人工确认和平台审核。`,
    negative: "移除“在线报考”和“技能证书”2 个冲突否词，其他设置保持不变。"
  };
  state.pendingAction = id;
  document.getElementById("confirm-title").textContent = item.executionMode === "draft" ? "确认生成草稿？" : "确认执行方案？";
  document.getElementById("confirm-copy").textContent = item.executionMode === "draft"
    ? "草稿不会自动发布，可在优化记录中继续审核。"
    : "系统将在护栏范围内更新设置，执行后可在优化记录中查看进度。";
  document.getElementById("confirm-summary").textContent = summaries[id];
  document.getElementById("confirm-action").textContent = item.executionMode === "draft" ? "确认生成" : "确认执行";
  document.getElementById("dialog-backdrop").hidden = false;
  refreshIcons();
}

function closeConfirm() {
  document.getElementById("dialog-backdrop").hidden = true;
  state.pendingAction = null;
}

function executePendingAction() {
  const id = state.pendingAction;
  if (!id) return;
  const item = opportunities.find((opportunity) => opportunity.id === id);
  state.executed.add(id);
  const isDraft = item.executionMode === "draft";
  records.unshift({
    id: `record-${Date.now()}`,
    time: "今天 刚刚",
    title: item.title,
    type: item.recordType,
    scope: id === "keywords" ? "搜索推广 A · 24 个词" : id === "creative" ? "搜索推广 A · 3 个草稿" : "搜索推广 A",
    operator: "系统建议 / 人工确认",
    status: isDraft ? "待审核" : "观察中",
    statusClass: isDraft ? "status-pending" : "status-observing",
    result: isDraft ? "草稿已生成" : "等待效果数据"
  });
  closeConfirm();
  closeDrawer();
  renderAll();
  showToast(isDraft ? "草稿已生成" : "方案已提交执行", isDraft ? "可前往优化记录继续审核" : "预计 7 天后形成初步效果结论");
}

let toastTimer;
function showToast(title, copy) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-title").textContent = title;
  document.getElementById("toast-copy").textContent = copy;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function exportReport() {
  const project = bidProjects[state.projectId];
  const campaign = document.getElementById("campaign-filter").selectedOptions[0].textContent;
  const report = `广告主侧智能诊断报告（模拟数据）\n\n账户：教育培训示例账户\n项目：${project.name}\n计划：${campaign}\n分析周期：近 7 天 vs 自身历史基准\n\n竞价表现：\n展现率：${project.impressionRate}（近 7 日 ${project.impressionActual} / 平台预估 ${project.impressionEstimated}）\n${project.targetLabel}：${project.targetValue}（近 30 日 ${project.targetBaseline}）\n${project.actualLabel}：${project.actualValue}（近 30 日 ${project.actualBaseline}）\n效果达成指数：${project.attainment}（近 30 日 ${project.attainmentBaseline}）\n当前状态：${project.status}\n\n诊断结论：${project.diagnosis}\n\n以上均为模拟数据和系统估算，不代表效果承诺。`;
  const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "广告主侧智能诊断报告-模拟数据.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("诊断报告已导出", "文件已保存为文本报告");
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-page]");
  if (nav) switchPage(nav.dataset.page);

  const plan = event.target.closest("[data-open-plan]");
  if (plan) openPlan(plan.dataset.openPlan);

  const dimension = event.target.closest("[data-dimension]");
  if (dimension) {
    state.dimension = dimension.dataset.dimension;
    renderGrowth();
    refreshIcons();
  }

  const bidProject = event.target.closest("[data-bid-project]");
  if (bidProject) {
    state.projectId = bidProject.dataset.bidProject;
    syncProjectContext();
    renderGrowth();
    refreshIcons();
  }

  const targetingProject = event.target.closest("[data-targeting-project]");
  if (targetingProject) {
    state.projectId = targetingProject.dataset.targetingProject;
    syncProjectContext();
    renderGrowth();
    refreshIcons();
  }

  const budgetProject = event.target.closest("[data-budget-project]");
  if (budgetProject) {
    state.projectId = budgetProject.dataset.budgetProject;
    syncProjectContext();
    renderGrowth();
    refreshIcons();
  }

  const creativeProject = event.target.closest("[data-creative-project]");
  if (creativeProject) {
    state.projectId = creativeProject.dataset.creativeProject;
    syncProjectContext();
    renderGrowth();
    refreshIcons();
  }

  const conversionProject = event.target.closest("[data-conversion-project]");
  if (conversionProject) {
    state.projectId = conversionProject.dataset.conversionProject;
    syncProjectContext();
    renderGrowth();
    refreshIcons();
  }

  const bidExperiment = event.target.closest("[data-open-bid-experiment]");
  if (bidExperiment) openBidExperiment(bidExperiment.dataset.openBidExperiment);

  const targetingPlan = event.target.closest("[data-open-targeting-plan]");
  if (targetingPlan) openTargetingPlan(targetingPlan.dataset.openTargetingPlan);

  const budgetPlan = event.target.closest("[data-open-budget-plan]");
  if (budgetPlan) openBudgetPlan(budgetPlan.dataset.openBudgetPlan);

  const creativePlan = event.target.closest("[data-open-creative-plan]");
  if (creativePlan) openCreativePlan(creativePlan.dataset.openCreativePlan);

  const conversionPlan = event.target.closest("[data-open-conversion-plan]");
  if (conversionPlan) openConversionPlan(conversionPlan.dataset.openConversionPlan);

  const saveBidDraft = event.target.closest("[data-save-bid-experiment]");
  if (saveBidDraft && !state.bidDrafts.has(saveBidDraft.dataset.saveBidExperiment)) {
    saveBidExperiment(saveBidDraft.dataset.saveBidExperiment);
  }

  const saveTargetingDraft = event.target.closest("[data-save-targeting-plan]");
  if (saveTargetingDraft && !state.targetingDrafts.has(saveTargetingDraft.dataset.saveTargetingPlan)) {
    saveTargetingPlan(saveTargetingDraft.dataset.saveTargetingPlan);
  }

  const saveBudgetDraft = event.target.closest("[data-save-budget-plan]");
  if (saveBudgetDraft && !state.budgetDrafts.has(saveBudgetDraft.dataset.saveBudgetPlan)) {
    saveBudgetPlan(saveBudgetDraft.dataset.saveBudgetPlan);
  }

  const saveCreativeDraft = event.target.closest("[data-save-creative-plan]");
  if (saveCreativeDraft && !state.creativeDrafts.has(saveCreativeDraft.dataset.saveCreativePlan)) {
    saveCreativePlan(saveCreativeDraft.dataset.saveCreativePlan);
  }

  const saveConversionDraft = event.target.closest("[data-save-conversion-plan]");
  if (saveConversionDraft && !state.conversionDrafts.has(saveConversionDraft.dataset.saveConversionPlan)) {
    saveConversionPlan(saveConversionDraft.dataset.saveConversionPlan);
  }

  const stage = event.target.closest("[data-funnel-stage]");
  if (stage) {
    state.funnelStage = stage.dataset.funnelStage;
    renderFunnel();
    refreshIcons();
  }

  const filter = event.target.closest("[data-record-filter]");
  if (filter) {
    state.recordFilter = filter.dataset.recordFilter;
    renderRecords();
    refreshIcons();
  }

  const ignore = event.target.closest("[data-ignore]");
  if (ignore) {
    state.ignored.add(ignore.dataset.ignore);
    renderOverview();
    refreshIcons();
    showToast("已忽略 7 天", "期间账户状态明显变化时仍会重新诊断");
  }

  const dismiss = event.target.closest("[data-dismiss]");
  if (dismiss) {
    state.ignored.add(dismiss.dataset.dismiss);
    renderOverview();
    refreshIcons();
    showToast("已暂不处理", "可在下一诊断周期重新查看");
  }

  if (event.target.closest("[data-view-records]")) switchPage("records");
  if (event.target.closest("[data-open-help]")) openHelp();
  if (event.target.closest("[data-close-drawer]")) closeDrawer();

  const submit = event.target.closest("[data-submit-plan]");
  if (submit) openConfirm(submit.dataset.submitPlan);

  const recordDetail = event.target.closest("[data-record-detail]");
  if (recordDetail) showToast("记录详情已定位", "正式版本将在此展示修改 Diff、操作日志与后效曲线");
});

document.addEventListener("input", (event) => {
  if (event.target.id === "budget-shift") {
    state.budgetShift = Number(event.target.value);
    const drawerBody = document.getElementById("drawer-body");
    drawerBody.innerHTML = getDrawerContent("budget").html;
    refreshIcons();
  }
});

document.getElementById("close-drawer").addEventListener("click", closeDrawer);
document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
document.getElementById("cancel-confirm").addEventListener("click", closeConfirm);
document.getElementById("confirm-action").addEventListener("click", executePendingAction);
document.getElementById("export-report").addEventListener("click", exportReport);
document.getElementById("open-primary-plan").addEventListener("click", () => openPlan("budget"));
document.querySelector(".sidebar-help").addEventListener("click", openHelp);

document.getElementById("project-filter").addEventListener("change", (event) => {
  state.projectId = event.target.value;
  syncProjectContext();
  if (state.page === "growth" && ["bid", "targeting", "budget", "creative", "conversion"].includes(state.dimension)) {
    renderGrowth();
    refreshIcons();
  }
  showToast("项目已切换", `${bidProjects[state.projectId].name}使用独立项目诊断数据`);
});

["account-filter", "campaign-filter"].forEach((id) => {
  document.getElementById(id).addEventListener("change", () => showToast("诊断范围已更新", "当前 Demo 使用对应范围的模拟数据"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.getElementById("dialog-backdrop").hidden) {
    closeConfirm();
  } else if (event.key === "Escape" && document.getElementById("plan-drawer").classList.contains("is-open")) {
    closeDrawer();
  }
});

const initialPage = window.location.hash.replace("#", "");
if (["overview", "growth", "funnel", "records"].includes(initialPage)) state.page = initialPage;
renderAll();
