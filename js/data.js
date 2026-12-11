// ========== ChainFlow CMS Data Layer ==========

const STORAGE_KEY = 'chainflow_cms_data_v1';

const DEFAULT_CATEGORIES = [
    { id: 'cat-1', name: '供应链优化', slug: 'optimization', color: '#00D4FF', icon: 'M3 12L8 7L13 12L8 17L3 12Z', count: 18, desc: '供应链流程优化、效率提升方法论' },
    { id: 'cat-2', name: '物流管理', slug: 'logistics', color: '#00e676', icon: 'M2 5H12V13H2V5Z M12 8H16L18 11V13H12', count: 14, desc: '运输、仓储、配送等物流环节管理' },
    { id: 'cat-3', name: '采购策略', slug: 'procurement', color: '#ffb74d', icon: 'M4 3H16V17H4V3Z M7 7H13M7 10H13M7 13H10', count: 11, desc: '供应商选择、采购成本控制、谈判技巧' },
    { id: 'cat-4', name: '数字化转型', slug: 'digital', color: '#7c4dff', icon: 'M10 2L3 6V14L10 18L17 14V6L10 2Z', count: 9, desc: 'SAP、ERP、数字孪生等数字化工具应用' },
    { id: 'cat-5', name: '库存管理', slug: 'inventory', color: '#ff5252', icon: 'M2 4H18V16H2V4Z M6 4V2M10 4V2M14 4V2', count: 7, desc: '库存策略、安全库存、ABC分析' },
    { id: 'cat-6', name: '行业洞察', slug: 'insights', color: '#448aff', icon: 'M3 17V8M8 17V4M13 17V11M18 17V7', count: 22, desc: '产业趋势、市场分析、前沿动态' },
];

const DEFAULT_ARTICLES = [
    {
        id: 'art-001',
        title: '2026年全球供应链韧性建设：从线性到网状结构的演进',
        category: 'cat-1',
        tags: ['供应链韧性', '风险管控', '网络优化'],
        author: 'Willy',
        status: 'published',
        date: '2026-07-07',
        views: 2840,
        excerpt: '传统线性供应链在面临黑天鹅事件时脆弱性暴露无遗。本文从网络拓扑角度分析供应链韧性建设路径，探讨多源采购、弹性产能和数字化监控三大支柱。',
        content: `## 供应链韧性的定义与内涵

供应链韧性（Supply Chain Resilience）是指供应链在遭受外部冲击后，能够快速恢复甚至超越原有运营水平的能力。2020年以来的全球供应链危机让这一概念从学术讨论走向了企业战略核心。

### 三大核心维度

1. **吸收能力** — 供应链在冲击下维持运作的能力
2. **适应能力** — 在中断期间调整运营模式的能力
3. **恢复能力** — 中断后快速回归正常状态的能力

## 从线性到网状：结构性转型

传统供应链呈线性结构：原材料 → 制造 → 分销 → 零售 → 消费者。这种结构效率高但脆弱，任何环节断裂都会导致整条链瘫痪。

**网状供应链**的核心思想是建立多维连接：

- 多源采购替代单一供应商
- 弹性产能替代精益零库存
- 分布式仓储替代集中式枢纽
- 实时数据流替代定期报告

## 数字化赋能

> 数字孪生技术让供应链管理者可以在虚拟环境中模拟各种中断场景，提前制定应对策略。

数字化工具在韧性建设中的角色：

| 工具 | 作用 | 成熟度 |
|------|------|--------|
| 数字孪生 | 全链路模拟与预测 | 中等 |
| AI预测 | 需求与风险预判 | 较高 |
| 区块链 | 供应链透明度 | 早期 |
| 物联网 | 实时监控与追踪 | 高 |

## 实施路径

企业建设供应链韧性应遵循"评估-设计-试点-推广"四步法。首先进行全链路脆弱性评估，识别关键瓶颈节点；然后设计网状替代方案；在小范围试点验证后逐步推广。

韧性建设不是一次性项目，而是持续演进的过程。在不确定性成为常态的今天，供应链韧性已从"锦上添花"变为"生死攸关"。`,
        coverColor: '#00D4FF',
    },
    {
        id: 'art-002',
        title: 'SAP S/4HANA在制造业供应链转型中的实践指南',
        category: 'cat-4',
        tags: ['SAP', 'ERP', '数字化转型', '制造业'],
        author: 'Willy',
        status: 'published',
        date: '2026-07-05',
        views: 3120,
        excerpt: '基于20年埃森哲SAP实施经验，系统梳理S/4HANA供应链模块的迁移路径、关键配置和常见陷阱。涵盖MM、SD、PP三大核心模块的落地实践。',
        content: `## S/4HANA：供应链数字化的新基座

SAP S/4HANA作为新一代ERP平台，其内存计算能力为供应链管理带来了质的飞跃。从传统ECC迁移到S/4HANA不仅是技术升级，更是管理理念的重塑。

### 核心优势

- **实时分析**：内存数据库支持秒级供应链分析
- **简化数据模型**：消除冗余表结构，提升查询效率
- **Fiori体验**：角色化界面降低操作门槛
- **预测能力**：嵌入式AI支持需求预测

## MM模块：采购到付款的数字化转型

物料管理（MM）模块是供应链的基石。S/4HANA中的MM模块引入了多项增强：

1. **采购信息记录优化** — 自动维护价格条件
2. **供应商评估** — 基于多维度评分模型
3. **库存可视性** — 跨工厂实时库存查询

## 迁移路径选择

企业可选择Brownfield（系统转换）或Greenfield（重新实施）两种路径：

- **Brownfield**：保留现有定制，快速迁移，适合流程成熟的企业
- **Greenfield**：重新设计流程，充分利用新平台能力，适合需要变革的企业

> 经验法则：如果现有ECC定制化程度超过40%，建议选择Greenfield。

## 常见陷阱与规避

1. **低估数据清洗工作量** — 迁移前至少预留3个月数据治理时间
2. **忽视Change Management** — 技术成功不等于业务成功
3. **过度定制** — 尽量采用标准功能，定制是技术债的源头

S/4HANA迁移是供应链数字化转型的关键一步，需要业务与IT深度协同。`,
        coverColor: '#7c4dff',
    },
    {
        id: 'art-003',
        title: 'AI驱动下的智能仓储：从自动化到自主化的跃迁',
        category: 'cat-2',
        tags: ['智能仓储', 'AI', '自动化', 'AGV'],
        author: 'Willy',
        status: 'published',
        date: '2026-07-03',
        views: 1960,
        excerpt: '仓储正在经历从传统自动化到AI自主化的范式转变。本文深入分析AMR/AGV调度算法、视觉拣选系统和数字孪生仓库的技术架构与落地路径。',
        content: `## 仓储自动化的三个阶段

仓储自动化经历了从机械化、自动化到智能化的演进。当前正处于从自动化向自主化过渡的关键节点。

### 阶段一：机械化（1980s-2000s）
传送带、叉车、立体仓库

### 阶段二：自动化（2000s-2020s）
WMS系统、AS/RS、AGV、分拣线

### 阶段三：自主化（2020s-）
AI调度、AMR群体智能、视觉拣选、数字孪生

## AMR vs AGV：不只是名字不同

AGV（自动导引车）和AMR（自主移动机器人）的核心差异在于"智能程度"：

- **AGV**：固定路径，需要基础设施改造（磁条、二维码）
- **AMR**：动态路径规划，SLAM导航，可自主避障

AMR的群体调度算法是技术核心，需要解决任务分配、路径冲突和充电调度等NP难问题。

## 视觉拣选系统

基于深度学习的视觉拣选系统正在替代传统扫码方式：

1. **目标检测** — 识别货架上的商品
2. **位姿估计** — 确定抓取角度
3. **质量检测** — 同时完成外观检验

## 落地建议

智能仓储不是技术堆砌，需要从业务痛点出发。建议先做ROI分析，选择高频低效环节优先试点。`,
        coverColor: '#00e676',
    },
    {
        id: 'art-004',
        title: '多源采购策略下的供应商风险评估框架',
        category: 'cat-3',
        tags: ['采购策略', '供应商管理', '风险评估'],
        author: 'Willy',
        status: 'draft',
        date: '2026-07-08',
        views: 0,
        excerpt: '地缘政治不确定性上升的背景下，多源采购已成为企业标配。但如何系统化评估和管理供应商风险，仍是许多采购团队的痛点。',
        content: `## 多源采购的必要性与挑战

单一供应商模式虽然成本最优，但风险集中度极高。多源采购通过分散风险提升了供应链韧性，但也带来了管理复杂度上升的挑战。

## 供应商风险评估四维模型

1. **运营风险** — 交付能力、质量稳定性、产能弹性
2. **财务风险** — 现金流、负债率、盈利能力
3. **地缘风险** — 所在地区政治稳定性、贸易政策
4. **ESG风险** — 环保合规、劳工权益、公司治理

## 实施步骤

- 建立供应商风险评分卡
- 定期收集第三方数据
- 设定风险阈值与预警机制
- 制定供应商替换预案`,
        coverColor: '#ffb74d',
    },
    {
        id: 'art-005',
        title: '数字孪生在供应链优化中的应用：从概念到落地',
        category: 'cat-4',
        tags: ['数字孪生', '仿真', '供应链优化'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-28',
        views: 4200,
        excerpt: '数字孪生不再是科幻概念。本文基于实际项目经验，详细拆解供应链数字孪生的技术架构、数据需求和价值场景。',
        content: `## 什么是供应链数字孪生

供应链数字孪生是物理供应链在数字空间的实时映射。它不只是3D可视化，更是一个可仿真、可预测、可优化的动态模型。

## 技术架构

数字孪生系统通常包含四层：

1. **数据层** — IoT、ERP、WMS、TMS数据接入
2. **建模层** — 供应链网络拓扑建模
3. **仿真层** — 离散事件仿真、蒙特卡洛模拟
4. **应用层** — 可视化、预警、决策建议

## 价值场景

- **网络优化** — 仓库选址、产能分配
- **风险模拟** — 中断场景下的影响评估
- **库存优化** — 多级库存策略仿真
- **运输优化** — 路径规划与模式选择`,
        coverColor: '#7c4dff',
    },
    {
        id: 'art-006',
        title: 'ABC-XYZ库存分析法的进阶应用',
        category: 'cat-5',
        tags: ['库存管理', 'ABC分析', '需求预测'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-25',
        views: 2340,
        excerpt: '经典ABC分析已不够用。结合需求波动性维度的ABC-XYZ矩阵，为库存策略提供更精细的决策依据。',
        content: `## ABC分析的局限

传统ABC分类按价值贡献将物料分为A（高价值）、B（中价值）、C（低价值）三类。但仅看价值维度无法区分需求模式的差异。

## XYZ维度：需求波动性

- **X类**：需求稳定，变异系数 < 0.5
- **Y类**：需求波动中等，变异系数 0.5-1.0
- **Z类**：需求高度不稳定，变异系数 > 1.0

## ABC-XYZ矩阵策略

| | X (稳定) | Y (波动) | Z (不稳定) |
|---|---|---|---|
| A (高价值) | 精益拉动 | 安全库存 | 产能预留 |
| B (中价值) | 定量订货 | 定期订货 | 按需采购 |
| C (低价值) | 批量采购 | 批量采购 | 最小库存 |

这一矩阵让库存策略从"一刀切"走向精细化管理。`,
        coverColor: '#ff5252',
    },
    {
        id: 'art-007',
        title: '字节跳动与阿里的算力供应链：Capex视角的对比分析',
        category: 'cat-6',
        tags: ['算力', '产业分析', 'Capex', '字节跳动', '阿里'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-20',
        views: 5680,
        excerpt: '从资本开支角度拆解字节与阿里的算力供应链布局差异，分析两家公司在GPU采购、数据中心建设和算力调度策略上的不同路径。',
        content: `## 算力即供应链

在大模型时代，算力已成为科技巨头的核心供应链。GPU芯片的采购、数据中心的布局、算力的调度分配，构成了一条全新的供应链链条。

## Capex对比

字节跳动和阿里巴巴在算力基础设施上的资本开支呈现不同节奏：

- **阿里**：云业务驱动，Capex与云收入增长正相关
- **字节**：AI业务驱动，Capex增速远超收入增速

## 供应链差异

| 维度 | 阿里 | 字节 |
|------|------|------|
| GPU采购 | 集中采购，规模优势 | 灵活采购，多渠道 |
| 数据中心 | 自建为主 | 自建+租用混合 |
| 算力调度 | 内部+外部云 | 内部为主 |
| 供应链策略 | 长期合约锁定 | 短期灵活调配 |

## 上游影响

两家公司的算力采购策略直接影响上游供应链：NVIDIA的GPU分配、台积电的产能排期、数据中心设备供应商的订单波动。`,
        coverColor: '#448aff',
    },
    {
        id: 'art-008',
        title: '特斯拉Optimus人形机器人供应链全景拆解',
        category: 'cat-6',
        tags: ['人形机器人', '特斯拉', '供应链', 'Optimus'],
        author: 'Willy',
        status: 'draft',
        date: '2026-07-06',
        views: 0,
        excerpt: '从减速器、电机、传感器到控制系统，全景拆解Optimus人形机器人的供应链图谱，分析国产替代机会与技术壁垒。',
        content: `## 人形机器人：下一个万亿级供应链

特斯拉Optimus的量产计划正在催生一条全新的供应链。与汽车供应链相比，人形机器人供应链更精密、更多元。

## 核心零部件供应链

1. **精密减速器** — 谐波+行星，占成本约25%
2. **伺服电机** — 高功率密度无框电机
3. **传感器** — 力矩、视觉、触觉
4. **控制系统** — AI芯片+运动控制算法

## 国产替代机会

中国在精密制造领域已有深厚积累，部分环节具备国产替代基础。`,
        coverColor: '#448aff',
    },
    {
        id: 'art-009',
        title: '绿色供应链：ESG驱动的供应链变革',
        category: 'cat-1',
        tags: ['ESG', '绿色供应链', '可持续发展', '碳中和'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-18',
        views: 1820,
        excerpt: '从碳足迹追踪到绿色采购，ESG正在重塑供应链管理逻辑。本文梳理绿色供应链的核心框架与落地实践。',
        content: `## ESG与供应链的交汇

ESG（环境、社会、治理）已从投资领域的概念演变为供应链管理的核心框架。全球主要市场相继推出供应链尽职调查法规，倒逼企业提升供应链透明度。

## 碳足迹追踪

供应链碳排放通常占企业总排放的70%以上（Scope 3）。关键追踪方法：

1. **产品碳足迹** — 从原材料到废弃的全生命周期
2. **组织碳足迹** — 按Scope 1/2/3分类核算
3. **供应链碳地图** — 识别高碳排放环节

## 绿色采购实践

- 建立供应商环境评分体系
- 优先选择低碳认证供应商
- 推动包装减量化与可循环

> 麦肯锡研究显示，供应链碳减排的ROI普遍高于运营减排，因为供应链优化同时带来成本节约。

## 实施建议

绿色供应链不是成本中心，而是竞争优势。建议从碳盘点入手，识别高影响环节，制定分阶段减排路线图。`,
        coverColor: '#00D4FF',
    },
    {
        id: 'art-010',
        title: '需求预测的AI革命：从时序模型到大语言模型',
        category: 'cat-5',
        tags: ['需求预测', 'AI', '机器学习', '库存管理'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-15',
        views: 2960,
        excerpt: '需求预测是供应链的起点。从ARIMA到Transformer，AI正在重塑预测方法论。本文对比主流预测模型并给出选型建议。',
        content: `## 需求预测：供应链的"第一公里"

准确的需求预测是供应链效率的基石。预测偏差每降低1个百分点，可带来库存周转率5-10%的提升。

## 预测模型演进

### 传统统计模型
- **移动平均** — 简单但无法捕捉趋势
- **指数平滑** — 适用于短期预测
- **ARIMA** — 处理趋势和季节性

### 机器学习模型
- **XGBoost/LightGBM** — 特征工程驱动，可解释性强
- **LSTM/GRU** — 处理长序列依赖
- **Transformer** — 注意力机制捕捉复杂模式

### 大语言模型
LLM在需求预测中的新兴应用：
- 融合非结构化数据（新闻、社交媒体）
- 理解促销事件和外部冲击
- 零样本预测能力

## 选型建议

| 场景 | 推荐模型 | 理由 |
|------|----------|------|
| 稳定品类 | 指数平滑 | 简单高效 |
| 促销品类 | XGBoost | 特征丰富 |
| 新品预测 | LLM | 零样本能力 |
| 长尾品类 | 聚类+简单模型 | 数据不足 |

预测不是追求完美，而是管理不确定性。好的预测系统应该输出概率分布而非单点值。`,
        coverColor: '#ff5252',
    },
    {
        id: 'art-011',
        title: '零信任供应链安全：从供应商准入到持续监控',
        category: 'cat-3',
        tags: ['供应链安全', '零信任', '风险管理'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-12',
        views: 1540,
        excerpt: '供应链攻击频发，传统"信任但验证"已不够。借鉴零信任网络安全理念，构建持续验证的供应链安全体系。',
        content: `## 供应链安全的新挑战

从SolarWinds事件到芯片断供，供应链安全已成为国家安全议题。传统的事前准入检查模式无法应对动态威胁。

## 零信任理念引入

零信任（Zero Trust）的核心原则"永不信任，始终验证"同样适用于供应链：

1. **持续验证** — 不因一次审核而长期信任
2. **最小权限** — 供应商仅获取必要信息
3. **异常检测** — 实时监控供应商行为
4. **快速响应** — 预设应急替换方案

## 实施框架

- 建立供应商数字身份体系
- 部署供应链监控平台
- 制定分级响应预案
- 定期红队演练`,
        coverColor: '#ffb74d',
    },
    {
        id: 'art-012',
        title: '比亚迪AI转型：从制造工厂到智能生态',
        category: 'cat-6',
        tags: ['比亚迪', 'AI转型', '智能制造', '新能源汽车'],
        author: 'Willy',
        status: 'published',
        date: '2026-06-10',
        views: 4320,
        excerpt: '比亚迪的AI转型不只是自动驾驶。从智能工厂到供应链大脑，解析比亚迪如何用AI重塑全价值链。',
        content: `## 比亚迪的AI全景图

比亚迪的AI战略覆盖研发、制造、供应链、销售全链路，其转型深度在传统车企中颇具代表性。

## 智能制造

比亚迪在工厂层面大规模部署AI：

- **视觉质检** — 替代人工外观检查，准确率提升至99.5%
- **预测性维护** — 设备故障提前预警，减少非计划停机
- **智能排产** — AI驱动的动态排产优化

## 供应链大脑

比亚迪构建了统一的供应链数据中台，实现：

1. **需求感知** — 实时捕捉终端销售信号
2. **库存优化** — 多级库存协同管理
3. **供应商协同** — 数据共享与联合计划
4. **物流调度** — 智能路径规划与运力匹配

> 比亚迪的垂直整合模式为AI应用提供了丰富数据场景，但也带来了系统复杂度挑战。

## 自动驾驶

比亚迪在自动驾驶领域的策略是"自研+合作"并行：

- 感知层：多传感器融合
- 决策层：自研AI芯片+算法
- 执行层：线控底盘技术

## 启示

比亚迪的转型证明，AI的价值不在于单点应用，而在于全链路协同。供应链是AI落地的重要战场。`,
        coverColor: '#448aff',
    },
];

const DEFAULT_TAGS = [
    { name: '供应链韧性', count: 5 }, { name: '数字化转型', count: 4 }, { name: 'SAP', count: 3 },
    { name: 'AI', count: 4 }, { name: '库存管理', count: 3 }, { name: '采购策略', count: 3 },
    { name: '数字孪生', count: 2 }, { name: '人形机器人', count: 2 }, { name: '算力', count: 2 },
    { name: 'AGV', count: 1 }, { name: '供应商管理', count: 2 }, { name: '风险管控', count: 2 },
    { name: '产业分析', count: 3 }, { name: '自动化', count: 2 }, { name: 'Capex', count: 1 },
    { name: 'ERP', count: 2 }, { name: '仿真', count: 1 }, { name: '需求预测', count: 2 },
    { name: 'ESG', count: 1 }, { name: '比亚迪', count: 1 }, { name: '智能制造', count: 1 },
];

const DEFAULT_ACTIVITIES = [
    { type: 'publish', text: '《2026年全球供应链韧性建设》已发布', time: '2小时前', color: 'var(--success)' },
    { type: 'draft', text: '《多源采购策略下的供应商风险评估框架》已保存草稿', time: '5小时前', color: 'var(--warning)' },
    { type: 'edit', text: '《SAP S/4HANA实践指南》更新了内容', time: '昨天', color: 'var(--accent)' },
    { type: 'publish', text: '《绿色供应链：ESG驱动的供应链变革》已发布', time: '2天前', color: 'var(--success)' },
    { type: 'comment', text: '《字节跳动与阿里的算力供应链》收到新评论', time: '3天前', color: 'var(--info)' },
    { type: 'publish', text: '《比亚迪AI转型》已发布', time: '5天前', color: 'var(--success)' },
    { type: 'category', text: '新增分类「行业洞察」', time: '1周前', color: 'var(--accent)' },
];

// ========== Persistence ==========
let CATEGORIES = [...DEFAULT_CATEGORIES];
let ARTICLES = [...DEFAULT_ARTICLES];
let TAGS = [...DEFAULT_TAGS];
let ACTIVITIES = [...DEFAULT_ACTIVITIES];

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            if (data.articles) ARTICLES = data.articles;
            if (data.categories) CATEGORIES = data.categories;
            if (data.tags) TAGS = data.tags;
            if (data.activities) ACTIVITIES = data.activities;
        }
    } catch(e) { console.warn('Load data failed:', e); }
}

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            articles: ARTICLES,
            categories: CATEGORIES,
            tags: TAGS,
            activities: ACTIVITIES,
        }));
    } catch(e) { console.warn('Save data failed:', e); }
}

function resetData() {
    ARTICLES = [...DEFAULT_ARTICLES];
    CATEGORIES = [...DEFAULT_CATEGORIES];
    TAGS = [...DEFAULT_TAGS];
    ACTIVITIES = [...DEFAULT_ACTIVITIES];
    localStorage.removeItem(STORAGE_KEY);
}
