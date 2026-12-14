import type { Lang } from "../i18n/ui";
import scholarData from "./scholar.json";

const LIVE_CITATIONS_TEXT = Number.isFinite(Number(scholarData?.citations))
    ? `${Number(scholarData.citations).toLocaleString("en-US")}+`
    : "6,067+";
const LIVE_H_INDEX = Number.isFinite(Number(scholarData?.hIndex))
    ? Number(scholarData.hIndex)
    : 14;
const LIVE_I10_INDEX = Number.isFinite(Number(scholarData?.i10Index))
    ? Number(scholarData.i10Index)
    : 15;

export const BIO_ZH_PARAGRAPHS: string[] = [
    "现任香港浸会大学中医药学院博士后研究员，从事人工智能、药物设计与科学软件的交叉研究。此前于国防科技大学计算机学院获计算机科学与技术博士学位，博士阶段主要围绕分子性质预测、分子生成与优化，以及基于扩散模型的三维先导化合物设计开展研究。",
    "相比单纯追求模型指标，我更看重方法能否真正在生物医药研发中用起来。围绕学术研究、开放平台与 MindDance 科研生态，我希望把前沿 AI 算法打磨成药物化学领域实用可靠的基础设施，切实服务科研决策与日常研发流程。",
    "科研之外，我对《易经》所蕴含的动态平衡与变易之道颇感兴趣。在我看来，它宛如一套跨越古今的底层算法，道出万物互联的逻辑——无论是解析分子结构，还是体悟卦象演变，我都乐于在复杂系统里抽丝剥茧、探寻规律。",
];

export const PROJECT_CATEGORIES_ZH: Record<string, string> = {
    "Web Servers & Predictive Platforms": "在线预测与设计平台",
    "Curated Databases & Knowledgebases": "专业数据库与知识库",
    "Workbenches & Research Intelligence": "科研工作台与研究情报",
};

export interface ProjectZhLink {
    label: string;
    href: string;
}

export interface ProjectZhContent {
    description: string;
    overview: string[];
    links?: ProjectZhLink[];
}

export const PROJECTS_ZH: Record<string, ProjectZhContent> = {
    "admetlab-3": {
        description:
            "综合在线 ADMET 预测平台，覆盖 119 项关键终点与 400,000+ 条实验数据，采用多任务 DMPNN 模型，并提供预测不确定性估计与 REST API 接口。",
        overview: [
            "ADMETlab 3.0 专为早期药物发现打造，集成了全面的 ADMET 预测、不确定性量化、编程化 API 调用与药物化学决策辅助功能。",
            "平台整合了 400,000+ 条高质量数据，涵盖理化性质、药物化学筛选规则、药代动力学与毒性等 119 项终点。模型融合多任务有向消息传递神经网络（DMPNN）与分子描述符以增强泛化表现，不仅支持单分子深入分析，还提供逐项预测不确定性估计与 REST API，便于接入自动化研发流程。",
        ],
    },
    deepcyp: {
        description:
            "免费开放的深度学习在线平台，针对人类九大主要 CYP450 亚型，提供“代谢途径—代谢位点—代谢产物”端到端预测。",
        overview: [
            "DeepCYP 是一款免费开放的深度学习在线平台，聚焦九大主要人类 CYP450 亚型，实现药物代谢特征的端到端解析。",
            "平台将代谢途径分类、代谢位点（SOM）定位与基于反应规则的产物生成整合进同一流程；底层模型采用融合多尺度描述符的多任务图神经网络，直接从二维分子图出发进行推理，并支持高通量批量预测，助力研发早期快速排查代谢风险。",
        ],
    },
    optadmet: {
        description:
            "先导化合物子结构优化平台，整合 41,779 条实验验证与 146,450 条预测转化规则，定向改善 32 项 ADMET 性质。",
        overview: [
            "OptADMET 是一款用于先导化合物优化的在线子结构修饰平台，旨在系统改善分子 ADMET 性质的同时兼顾合成可行性。",
            "平台汇集了 41,779 条实验验证与 146,450 条预测匹配分子对（MMP）转化规则，覆盖 32 项 ADMET 终点，并结合合成可及性评分为候选类似物排序；配套操作指南已发表于 Nature Protocols，便于药物化学家按步骤开展结构优化。",
        ],
    },
    chemfh: {
        description:
            "化学生物学与苗头化合物高频假阳性筛查平台，融合基于 820,000+ 化合物训练的多任务 DMPNN 模型与 1,441 条警示子结构规则。",
        overview: [
            "ChemFH 专注于化学生物学与高通量筛选（HTS）场景，提供假阳性及非特异性结合化合物的综合在线筛查。",
            "平台结合了基于 820,000+ 个化合物训练的多任务 DMPNN 模型、1,441 条结构警示规则与 10 项药物化学过滤标准，涵盖 PAINS、胶体聚集体、化学反应性基团及荧光干扰物等七类常见干扰机制，并支持批量筛选与 API 接入，帮助在苗头化合物阶段及早排除假阳性干扰。",
        ],
    },
    chemmort: {
        description:
            "自动化多目标 ADMET 先导优化平台，融合可逆神经分子翻译模型与连续隐空间多目标粒子群优化（MOPSO）。",
        overview: [
            "ChemMORT 是一款自动化 ADMET 先导化合物优化平台，通过耦合可逆神经分子翻译网络与多目标粒子群优化（MOPSO），在连续隐空间中开展无梯度全局寻优。",
            "模型借助序列到序列翻译网络将离散分子映射至连续隐空间，在保持结构相似性的前提下，协同平衡药代动力学、毒性、活性相关指标与合成可及性等相互冲突的目标；平台同步开放网页交互界面与源代码，支持可复现的多参数先导优化。",
        ],
    },
    "admetlab-2": {
        description:
            "基于多任务图注意力网络的在线 ADMET 预测平台，覆盖理化性质、药物化学、药代动力学、毒性及毒性团规则共 88 项终点。",
        overview: [
            "ADMETlab 2.0 采用多任务图注意力框架，为药物研发早期提供全面、高效的 ADMET 在线评价服务（相关论文入选 ESI 高被引论文，累计引用逾 3,400 次）。",
            "平台覆盖 88 项 ADMET 相关指标，包括 17 项理化性质、13 项药物化学指标、23 项 ADME 性质、27 项毒性终点以及 8 类毒性团规则（共 751 个子结构）。通过跨任务共享分子表征提升预测稳健性，并支持单分子详细剖析与 CSV/SDF 批量筛选。",
        ],
    },
    admetatlas: {
        description:
            "免费开放的多肽 ADMET、安全性与成药性数据库，收录 17 项终点的 39,641 条实验数据、37,467 条标准多肽实体与 110 种药物制剂信息。",
        overview: [
            "ADMETatlas 是一个免费开放、免注册的多肽 ADMET、安全性与成药性证据数据库，服务于循证多肽优化与条件感知建模。",
            "数据库汇总了 17 项终点的 39,641 条实验测定记录、37,467 条标准多肽实体、110 种药物制剂及 10 项计算描述符，完整保留数值、单位、规范终点定义、实验条件与原始文献出处；同时内置成药性画像模块，支持单候选分析与多候选并排对比。",
        ],
    },
    "ddinter-2": {
        description:
            "临床药物相互作用专业知识库，涵盖 2,310 种获批药物的 302,516 条药物—药物相互作用，并拓展药物—食物、药物—疾病及重复用药数据。",
        overview: [
            "DDInter 2.0 在首版基础上全面升级，构建了覆盖多类药理学与临床相互作用的综合知识库。",
            "平台收录 2,310 种获批药物与 302,516 条药物—药物相互作用（DDI）记录，新增 857 条药物—食物相互作用、8,359 条药物—疾病禁忌及 6,033 条重复用药记录；除提供严重程度分级、作用机制、临床处置建议与替代方案外，还支持交互式多药处方核查与网络可视化。",
        ],
    },
    ddinter: {
        description:
            "在线药物—药物相互作用数据库，收录 1,833 种获批药物间约 240,000 条相互作用记录，提供严重度分级、机制注释与处方核查功能。",
        overview: [
            "DDInter 1.0 是 DDInter 系列知识库的首个版本，致力于辅助临床合理用药审查与患者安全保障（现已全面升级至 DDInter 2.0）。",
            "数据库涵盖 1,833 种获批药物间约 240,000 条 DDI 关联记录，对临床显著相互作用详细标注了严重度分级、作用机制、处理建议及替代治疗方案，并配备交互式多药处方核查工具，辅助排查联合用药风险。",
        ],
    },
    istransbase: {
        description:
            "在线药物转运体数据库，系统收录临床相关转运体的抑制剂与底物实验数据，支持 ADMET 评估与转运体介导的相互作用分析。",
        overview: [
            "ISTransbase 是一个专注药物转运体的在线知识库，系统整理了溶质载体（SLC）与 ATP 结合盒（ABC）等临床关键转运体家族的实验抑制剂与底物数据。",
            "平台规范汇总了化合物—转运体记录，清晰标注底物或抑制剂属性、生物活性测定值及原始文献来源，并将化学结构、转运体家族、组织表达谱与临床药物处置信息彼此关联；支持结构检索与关键词检索，助力转运体相关的 ADMET 评价与相互作用风险分析。",
        ],
    },
    diffsmd: {
        description:
            "Chemical Reviews 综述《Diffusion Models for Small-Molecule Design》的交互式配套平台，系统梳理扩散分子生成架构、可控设计分类与评测基准。",
        overview: [
            "DiffSMD 是 Chemical Reviews 综述《Diffusion Models for Small-Molecule Design》的交互式在线配套平台。",
            "平台从分子表征方式、生成动力学、可控设计策略与评测基准四个维度梳理小分子扩散生成模型，为计算化学与药物研发人员提供持续更新的模型架构库与可视化技术路线图。",
        ],
    },
    drugstudio: {
        description:
            "以研究问题为核心的药物发现科研工作台（开发中），串联候选分子管理、ADMET 评估、结构警示筛查与先导优化等核心环节。",
        overview: [
            "DrugStudio 是一款正在持续研发中的药物发现工作台，也是 MindDance 规划中的 DrugVerse 工具套件核心组件。",
            "与孤立调用单个模型不同，工作台围绕明确的研究问题、候选分子系列与可追溯的任务记录来组织早期药物化学研究；借助统一的输入输出规范，将 ADMET 评估、高频假阳性筛查、子结构修饰与基于结构的评价顺畅衔接起来。",
        ],
        links: [
            { label: "MindDance", href: "https://minddanceai.com/zh/" },
        ],
    },
    "aidd-brief": {
        description:
            "AI 药物发现领域研究情报与简报档案，系统整理同行评审论文、预印本与产业转化动态。",
        overview: [
            "AIDD Brief 是 MindDance 推出的 AI 药物发现领域研究情报与简报档案平台。",
            "平台持续整理学术论文、预印本、监管进展与转化研发动态，沉淀为可检索的专题阅读档案；内容上严格区分经核验的学术文献摘要与社区资讯，保留完整信源链接，并支持按主题筛选、按日期归档及 RSS 订阅。",
        ],
        links: [
            { label: "访问平台", href: "https://brief.minddanceai.com/" },
            { label: "MindDance", href: "https://minddanceai.com/zh/" },
        ],
    },
    "aidd-idea-atlas": {
        description:
            "AI 药物发现研究课题图谱，基于前沿文献梳理 100 项研究课题，明确凝练科学瓶颈、可检验假设、强基线与实验验证标准。",
        overview: [
            "AIDD Idea Atlas（v1.11.0）是 MindDance 推出的问题导向型研究图谱，旨在从海量文献中提炼 AI 药物发现领域的真实痛点与可检验科学假设。",
            "图谱收录 100 项系统整理的研究课题（细分为 303 项具体任务），锚定 1,141 条原始文献与基准数据；每项课题均围绕科学瓶颈、研究假设、强基线方法与实验验证标准展开，帮助计算建模更紧密地贴合分子筛选、实验测定与实际研发决策。",
        ],
        links: [
            { label: "访问平台", href: "https://aiddea.minddanceai.com/" },
            { label: "MindDance", href: "https://minddanceai.com/zh/" },
        ],
    },
};

export interface PublicationZhContent {
    summary: string;
}

export const PUBLICATIONS_ZH: Record<string, PublicationZhContent> = {
    "aaai2027-hrflownet": {
        summary:
            "生成分子的可合成性不足仍是制约深度分子生成模型落地应用的主要瓶颈；反应驱动生成流网络（GFlowNet）虽可通过反应模板与分子砌块（Building Blocks）构建显式合成路径，但在百万级砌块库下会面临动作空间急剧膨胀的难题。这篇被 AAAI-27 接收的合作论文（扩展预印本 arXiv:2612.10833）提出分层反应驱动生成框架 HRFlowNet：将动作选择分解为“反应模板—角色专属特征簇—叶子砌块”三级条件策略，无需随机子采样即可在约 149 万个 Enamine 分子砌块与 71 条反应模板上进行全库结构化采样；同时引入反应深度感知奖励机制以抑制冗余反应步数，兼顾靶点亲和力优化与逆合成可恢复性。在 LIT-PCBA 五个蛋白靶点的 Uni-Dock 对接引导生成任务中，HRFlowNet 较全库基线 RxnFlow 平均提升 Vina 对接打分 0.66 kcal/mol，并在保持相当或更高 AiZynthFinder 逆合成规划成功率的同时生成更短的合成路线（开源代码：https://github.com/KaiZhao-bjut/HRFlowNet）。",
    },
    "chemrev2026-diffusion-small-molecule": {
        summary:
            "扩散模型已成为可控小分子药物设计的主流生成范式，能够在结构、三维几何与性质约束下，将随机噪声或局部结构逐步演化为候选分子。这篇发表于 Chemical Reviews 的综述系统梳理了小分子扩散生成的方法基础与前沿应用，重点探讨分子表征、生成动力学、可控设计与评测验证之间的内在关联，涵盖性质与结构引导生成、靶点感知与片段生长、多目标优化及合成可行性约束等方向，并深入审视现有数据集、计算基准与前瞻性湿实验验证；论文同时上线了交互式配套平台 DiffSMD（https://diffsmd.scbdd.com），持续更新模型架构与可视化技术路线图。",
    },
    "digdiscov2026-pocket-3d-generation": {
        summary:
            "基于靶点口袋的三维分子生成可在蛋白质结合环境中直接构建配体，是基于结构药物设计（SBDD）的重要前沿方向。这篇发表于 Digital Discovery 的综述系统总结了扩散模型、流匹配、自回归模型及语言模型等方法的最新进展，沿“结合环境表征”（从刚性原子坐标、药效团语义，到分子表面、连续理化场与电子密度）与“口袋适应性”（从静态单构象迈向构象自适应与口袋—配体联合建模）两条主线展开剖析，并指出了柔性口袋建模与评测基准对齐方面的核心挑战。",
    },
    "nar2026-admetatlas": {
        summary:
            "多肽药物发展迅速，但膜渗透性与体内稳定性仍是迈向临床的关键瓶颈；此外，同一多肽序列往往对应多种分子形态与制剂形式，测定结果高度依赖具体实验条件。为此，我们构建了免费开放、免注册的多肽 ADMET、安全性与成药性数据库 ADMETatlas（https://admetatlas.scbdd.com/），收录 17 项终点的 39,641 条实验记录、37,467 条标准多肽实体、110 种药物制剂及 10 项计算描述符，完整保留数值、单位、规范终点、实验条件与文献出处，并提供单分子画像与多候选并排对比功能，助力循证多肽优化与条件感知建模。",
    },
    "nar2026-deepcyp": {
        summary:
            "DeepCYP（https://deepcyp.scbdd.com/）发表于 Nucleic Acids Research（2026, 54(W1), W22–W32），是一款免费开放的 CYP450 药物代谢端到端深度学习预测平台。平台依托扩充数据集与机理驱动的反应规则库，采用融合多尺度描述符的多任务图神经网络，在单一流程内贯通九大主要 CYP 亚型的“代谢途径—代谢位点—代谢产物”全链条预测；在基准评测中表现持续优于 FAME3、SMARTCyp 与 BioTransformer 3.0，并支持高通量批量预测，辅助研发早期排查代谢风险。",
    },
    "aaai2026-multiagent-molopt": {
        summary:
            "多目标分子优化需要同时改善多项常相互制约的性质，是药物设计中的核心难题。这篇发表于 AAAI-26 的论文受药物化学团队分工协作的启发，提出多智能体协同分子设计框架 MAMO：由多个专用智能体分别负责单一优化目标，中心调度模块则根据评估反馈动态分配任务。该框架具备良好的可解释性，在强目标冲突基准测试中显著提升了综合优化质量与帕累托前沿多样性。",
    },
    "commchem2025-pediatric-adr": {
        summary:
            "儿童处于特殊发育阶段，成人用药经验难以直接外推且临床数据稀缺，使儿童药物不良反应（ADR）成为严峻的用药安全隐患。本研究基于 140 万条美国 FDA 不良事件报告系统（FAERS）记录，构建了高质量儿童药物—ADR 数据集，结合严重度分层阈值与 PRR、ROR、BCPNN、EBGM 四种信号检测算法的共识投票进行数据校准；进一步将多层次生物学指纹与梯度提升决策树相结合，在数据高度不平衡的场景下显著提升了儿童 ADR 预测的准确度与可解释性。",
    },
    "commchem2025-drug-repositioning": {
        summary:
            "针对老药新用（药物重定位）任务，本研究提出一种多模态融合深度学习框架，在统一架构下整合异构化学结构与生物学信号，显著提升了候选药物排序精度，并有效拓展了深度学习方法在数据稀疏疾病场景中的适用性。",
    },
    "chemsci2025-deepmetab": {
        summary:
            "DeepMetab 是一种机理引导的深度图学习框架，用于端到端预测 CYP450 介导的药物代谢，在统一多任务架构下整合了底物判别、代谢位点（SOM）定位与代谢产物生成三项核心任务。模型通过双标签策略刻画原子级与化学键级反应活性，在图神经网络中融入量子化学与拓扑描述符，并结合专家反应规则库保障产物生成的机理合理性；在九大主要 CYP 亚型上全面优于现有方法，并在 18 种近年 FDA 获批新药上展现出良好的外推泛化能力。",
    },
    "chemsci2025-docking-limits": {
        summary:
            "深度学习分子对接方法近年层出不穷，但其真实泛化能力与适用边界仍缺乏系统审视。这项发表于 Chemical Science 的研究构建了一套全面评测基准，从结合构象精度、物理合理性、分布外泛化、蛋白柔性适配与虚拟筛选富集能力等关键维度出发，深入剖析了深度学习分子对接的能力边界与典型失效模式，为实际药物研发中的方法选型及后续算法改进提供了清晰指引。",
    },
    "bib2025-fewshot-bayesian": {
        summary:
            "早期药物发现中的实验测定周期长、成本高，使分子性质预测常面临典型的低数据难题。本研究提出贝叶斯元学习超网络框架 DS-Meta，融合有向消息传递神经网络（DMPNN）、分子描述符与贝叶斯超网络，仅依托极少量支持样本即可生成具备不确定性估计的任务自适应参数，在多项小样本分子性质预测基准上取得了显著性能提升。",
    },
    "nar2024-ddinter2": {
        summary:
            "药物相互作用是临床引发可预防不良反应与疗效下降的重要诱因。DDInter 2.0（https://ddinter2.scbdd.com/）将数据规模拓展至 2,310 种获批药物及 302,516 条药物—药物相互作用记录，并新增 857 条药物—食物相互作用、8,359 条药物—疾病禁忌与 6,033 条重复用药记录；平台全面升级了交互界面与多药处方核查功能，提供严重度分级、机制注释及临床处置建议，有力支撑更安全的联合用药决策。",
    },
    "nar2024-admetlab3": {
        summary:
            "ADMETlab 3.0（https://admetlab3.scbdd.com/）在 ADMETlab 2.0 基础上新增 31 项指标，将预测范围拓展至理化性质、药物化学、药代动力学与毒性共 119 项终点，底层模型基于 400,000+ 条高质量数据训练。平台融合多任务有向消息传递神经网络（DMPNN）与分子描述符，并新增预测不确定性估计及 REST API 接口，更好地服务自动化虚拟筛选与药物化学决策。",
    },
    "nar2024-chemfh": {
        summary:
            "高通量筛选中的假阳性与非特异性干扰分子，常导致苗头化合物向先导化合物推进时走弯路。ChemFH（https://chemfh.scbdd.com/）构建了一套集成式在线假阳性筛查平台，将基于 820,000+ 化合物训练的多任务 DMPNN 模型与 1,441 条结构警示规则相结合，覆盖泛检测干扰化合物（PAINS）、胶体聚集体、荧光干扰物及反应性基团等多类常见干扰机制，帮助在研发早期及时剔除假阳性候选。",
    },
    "database2024-istransbase": {
        summary:
            "ISTransbase（https://istransbase.scbdd.com/）是一款专注药物转运体的在线知识库，从原始文献与公共生物活性库中系统汇集了临床重要转运体的抑制剂与底物实验数据。平台支持围绕转运体开展药物体内处置检索与关联分析，为 ADMET 评价及转运体介导的药物相互作用研究提供可靠的数据支撑。",
    },
    "natprotoc2024-optadmet": {
        summary:
            "先导化合物优化需在维持靶点活性的同时，同步改善药代动力学与安全性（ADMET）表现。发表于 Nature Protocols 的 OptADMET（https://cadd.nscc-tj.cn/deploy/optadmet/）提供了一套标准化的在线子结构修饰方案与平台，汇集 41,779 条实验验证与 146,450 条预测化学转化规则，覆盖 32 项 ADMET 终点并结合合成可及性评估，帮助药物化学家高效制定结构改造策略、筛选优选类似物。",
    },
    "bib2024-chemmort": {
        summary:
            "ChemMORT 是一款自动化多目标 ADMET 先导化合物优化平台，将可逆神经分子翻译模型与多目标粒子群优化（MOPSO）相结合，在连续隐空间中高效搜索综合成药性更优的候选分子。该框架在兼顾化学结构有效性与合成可及性的同时，可实现多项药代动力学与毒性终点的全局协同优化。",
    },
    "see2023-space-cyber-ontology": {
        summary:
            "针对空间网络威胁态势感知需求，本研究构建了一套卫星网络空间威胁本体建模框架，支持对复杂威胁要素与攻防场景进行规范化知识表示、语义推理与关联分析，为空间网络安全决策提供方法支撑。",
    },
    "research2022-smiles-enumeration-bert": {
        summary:
            "本研究结合 SMILES 枚举数据增强与多任务学习策略，提出一种面向分子性质预测的 BERT 框架。实验表明，大规模自监督预训练与 SMILES 序列增强能显著提升分子表征的稳健性，在多项分子性质预测基准任务上取得了优异表现。",
    },
    "bioinfo2022-micer": {
        summary:
            "从文献插图中自动识别化学结构，对化学信息挖掘至关重要，但传统规则方法往往难以适应多样的分子绘图风格。本研究提出预训练编码器—解码器框架 MICER：借助在大规模分子图像上预训练的视觉编码器提取稳健特征，再通过注意力解码器将图像直接转换为规范 SMILES 字符串，在光学化学结构识别（OCSR）基准测试中大幅提升了识别精度。",
    },
    "see2022-satellite-cyber-situational": {
        summary:
            "本研究探索了本体引导的卫星网络空间态势理解方法，通过建立领域知识库与推理规则体系，实现了卫星网络安全场景下多源遥测与情报信息的自动关联分析。",
    },
    "bib2022-abc-net": {
        summary:
            "ABC-Net 采用分治思想设计深度学习架构，用于将分子结构图像识别并转化为 SMILES 字符串。模型将复杂的光学化学结构识别拆解为原子检测与化学键识别两个协同子任务，面对多样化分子绘图风格时展现出更高的识别稳健性。",
    },
    "nar2022-ddinter": {
        summary:
            "药物—药物相互作用（DDI）易诱发严重不良反应，威胁临床用药安全。DDInter（http://ddinter.scbdd.com/）构建了专业临床 DDI 知识库，收录 1,833 种获批药物间约 240,000 条相互作用记录，逐条标注严重度分级、作用机制、临床处置建议与替代用药方案，并提供交互式处方核查工具，助力临床安全联合用药。",
    },
    "bmcbioinfo2021-microbe-disease": {
        summary:
            "本研究提出一种基于迁移学习的生物医学文献关系抽取框架，用于自动挖掘微生物与疾病之间的关联。该方法在标注语料稀缺的条件下仍能显著提升关系抽取精度，为从海量文献中自动整理生物医学关联知识提供了有效手段。",
    },
    "nar2022-admetlab2": {
        summary:
            "药代动力学缺陷与毒性风险是候选药物临床研发受挫的主要原因。ADMETlab 2.0（https://admetmesh.scbdd.com/）基于多任务图注意力框架全面升级了在线小分子 ADMET 预测平台，覆盖 17 项理化性质、13 项药物化学指标、23 项 ADME 性质、27 项毒性终点及 8 类毒性团规则（共 751 个子结构），合计 88 项指标，为早期药物发现提供高效可靠的成药性评估。",
    },
    "bib2021-mg-bert": {
        summary:
            "MG-BERT 将 BERT 范式引入分子图学习，提出一种图 Transformer 架构，直接从分子拓扑结构中进行无监督原子级表征学习。预训练获得的分子表征大幅提升了下游分子性质预测效果，印证了自监督预训练在化学信息学中的应用价值。",
    },
};

export function translateAuthorRole(
    role?: string,
    lang: Lang = "en",
): string | undefined {
    if (!role) return undefined;
    if (lang !== "zh") return role;
    const normalized = role.trim().toLowerCase();
    if (normalized === "first author") return "第一作者";
    if (normalized === "co-first author") return "共同一作";
    return role;
}

export interface CvExperienceItem {
    role: string;
    institution: string;
    period: string;
    description: string;
}

export interface CvEducationItem {
    degree: string;
    institution: string;
    period: string;
    description: string;
}

export interface CvSectionItem {
    label?: string;
    href?: string;
    text: string;
}

export interface CvSection {
    heading: string;
    items: CvSectionItem[];
}

export interface CvTalkZh {
    title: string;
    role: string;
    location?: string;
    dateZh: string;
}

export interface CvZhData {
    experience: CvExperienceItem[];
    education: CvEducationItem[];
    sections: CvSection[];
    talks: Record<string, CvTalkZh>;
}

export const CV_ZH: CvZhData = {
    experience: [
        {
            role: "博士后研究员",
            institution: "香港浸会大学中医药学院（香港，九龙）",
            period: "2026年03月 – 至今",
            description:
                "围绕人工智能与药物研发交叉领域开展研究，重点聚焦小分子与多肽药物设计、扩散模型分子生成及开放科学平台研发。",
        },
    ],
    education: [
        {
            degree: "计算机科学与技术 博士（计算机学院）",
            institution: "国防科技大学（湖南，长沙）",
            period: "2022年03月 – 2025年12月",
            description:
                "博士论文：《基于深度学习的小分子药物设计关键技术研究》（导师：吴诚堃教授、曹东升教授）。主要研究方向包括分子性质预测、多目标先导化合物优化与基于扩散模型的三维分子生成。",
        },
        {
            degree: "软件工程 硕士（计算机学院）",
            institution: "国防科技大学（湖南，长沙）",
            period: "2019年09月 – 2021年12月",
            description:
                "硕士论文：《面向药物设计的智能支撑平台关键技术及应用研究》（获评 2024 年湖南省优秀硕士学位论文；获 2021 年硕士研究生国家奖学金）。",
        },
        {
            degree: "软件工程 本科（网络空间安全学院）",
            institution: "东莞理工学院（广东，东莞）",
            period: "2015年09月 – 2019年06月",
            description:
                "专业排名 1 / 194；获本科国家奖学金（2018）及国家励志奖学金（2016、2017）。",
        },
    ],
    sections: [
        {
            heading: "科研成果与学术影响",
            items: [
                {
                    label: "论文与引用",
                    text: `共发表学术论文 26 篇（含第一/共同一作国际 SCI 期刊论文 12 篇、中文核心期刊一作论文 1 篇），其中 ESI 高被引/热点论文 2 篇，Google Scholar 总引用 ${LIVE_CITATIONS_TEXT} 次（h-index ${LIVE_H_INDEX}，i10-index ${LIVE_I10_INDEX}）。代表作发表于 Chemical Reviews、Nature Protocols、Nucleic Acids Research、Chemical Science、Briefings in Bioinformatics 等顶级期刊（最高影响因子 64.2，影响因子大于 10 的论文 8 篇）。`,
                },
                {
                    label: "开放平台与行业认可",
                    text: "开发 10 余款 AI 药物设计开放平台，累计访问次数逾 550 万次，受到国内外知名高校、科研院所与药企的广泛关注和认可，包括天津超级计算中心、中南大学湘雅医院及湘雅三医院、中国科学院上海药物研究所，以及百时美施贵宝、辉瑞、阿斯利康等。",
                },
                {
                    label: "科研项目与软件著作权",
                    text: "参与国家级科研项目 5 项（含 1 项国家重点项目），参与登记软件著作权 5 项。",
                },
                {
                    label: "学术合作与学生培养",
                    text: "合作研究与联合培养学生涵盖国防科技大学、军事医学研究院、中南大学、湖南大学、香港浸会大学、哈尔滨工业大学（深圳）、河套学院等高校与科研院所。",
                },
            ],
        },
        {
            heading: "人才计划与主要荣誉",
            items: [
                {
                    label: "入选首届中国科协青年人才托举工程博士生专项计划",
                    text: "中国科学技术协会（2025年01月）",
                },
                {
                    label: "博士研究生国家奖学金",
                    text: "中华人民共和国教育部，本硕博阶段均获国家奖学金（2024年12月）",
                },
                {
                    label: "国防科技大学一等优秀奖学金",
                    text: "国防科技大学（2024年10月）",
                },
                {
                    label: "获评湖南省优秀硕士学位论文",
                    text: "论文题目：《面向药物设计的智能支撑平台关键技术及应用研究》（2024年08月）",
                },
                {
                    label: "国防科技大学二等优秀奖学金",
                    text: "国防科技大学（2022年10月）",
                },
                {
                    label: "硕士研究生国家奖学金",
                    text: "中华人民共和国教育部（2021年12月）",
                },
                {
                    label: "第三届中国研究生人工智能创新大赛 · 全国三等奖",
                    text: "参赛作品：《基于人工智能技术的药物ADMET性质智能预测与优化》（2021年12月）",
                },
                {
                    label: "第二届中国研究生人工智能创新大赛 · 全国一等奖",
                    text: "参赛作品：《自适应的混合黑盒对抗攻击》（2020年12月）",
                },
                {
                    label: "第九届蓝桥杯全国软件和信息技术专业人才大赛 · 全国二等奖、省级一等奖",
                    text: "2018年",
                },
                {
                    label: "本科国家奖学金",
                    text: "中华人民共和国教育部，另于 2016、2017 年获国家励志奖学金（2018年）",
                },
            ],
        },
        {
            heading: "开放科学平台",
            items: [
                {
                    label: "ADMETatlas",
                    text: "免费开放的多肽 ADMET、安全性与成药性数据库，收录 37,467 条标准多肽的 39,641 条实验测定记录（admetatlas.scbdd.com）。",
                },
                {
                    label: "DiffSMD",
                    text: "小分子扩散生成模型交互式配套平台，汇总模型架构与可视化技术路线图（diffsmd.scbdd.com）。",
                },
                {
                    label: "ADMETlab 2.0 & 3.0",
                    text: "综合在线 ADMET 预测平台，覆盖 119 项终点，提供不确定性估计与 REST API 接口（admetlab3.scbdd.com）。",
                },
                {
                    label: "OptADMET & DeepCYP",
                    text: "先导化合物子结构修饰平台 OptADMET（cadd.nscc-tj.cn/deploy/optadmet/）与端到端 CYP450 代谢预测平台 DeepCYP（deepcyp.scbdd.com）。",
                },
                {
                    label: "DDInter 2.0、ChemFH & ISTransbase",
                    text: "临床药物相互作用知识库 DDInter 2.0（ddinter2.scbdd.com）、高频假阳性筛查平台 ChemFH（chemfh.scbdd.com）与药物转运体数据库 ISTransbase（istransbase.scbdd.com）。",
                },
                {
                    label: "MindDance 科研生态",
                    href: "https://minddanceai.com/zh/",
                    text: "AI 药物发现科研平台与情报生态（minddanceai.com），包括 AI 药物发现领域研究情报与简报档案 AIDD Brief（brief.minddanceai.com）与 100 项文献溯源研究课题图谱 AIDD Idea Atlas（aiddea.minddanceai.com）。",
                },
            ],
        },
        {
            heading: "学术服务",
            items: [
                {
                    label: "期刊审稿",
                    text: "担任 Nature Communications、npj Artificial Intelligence、Communications Biology、Briefings in Bioinformatics、Journal of Cheminformatics、Journal of Chemical Information and Modeling、Journal of Computer-Aided Molecular Design、Archives of Computational Methods in Engineering 等数十种国际学术期刊审稿人。",
                },
            ],
        },
        {
            heading: "个人技能",
            items: [
                {
                    label: "模型与药物设计",
                    text: "熟练掌握基于 PyTorch 的深度学习模型研发，深耕扩散模型、图神经网络与主流大模型技术，具备系统的药物设计思维。",
                },
                {
                    label: "科研工程与跨学科能力",
                    text: "兼具 AI+Science 跨学科协作、高性能计算与科学软件平台研发能力，学习迭代快，擅长跨领域整合与高质量图文撰写。",
                },
                {
                    label: "团队协作与执行力",
                    text: "务实肯干、执行力强，具备良好的团队协作与任务调度能力，善于发挥团队成员优势、高效推进目标落地。",
                },
            ],
        },
    ],
    talks: {
        "cast-young-talent-report-2025": {
            title: "中国科协党校“领航计划”青年科技人才国情研修活动（湖南省科协党校班）",
            role: "受邀报告",
            dateZh: "2025年09月",
        },
        "icbai-2024-talk": {
            title: "2024 ICBAI 大会",
            role: "学术报告",
            dateZh: "2024年10月",
        },
        "yiwu-synbio-symposium-2024": {
            title: "义乌合成生物研讨会",
            role: "学术报告",
            dateZh: "2024年09月",
        },
        "chinese-chemical-society-poster-2024": {
            title: "中国化学会学术年会",
            role: "学术海报展示",
            dateZh: "2024年06月",
        },
    },
};
