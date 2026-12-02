import type { Lang } from "../i18n/ui";
import scholar from "./scholar.json" with { type: "json" };

const citationLabel = scholar.citations.toLocaleString("en-US");
const paperCount = Math.max(scholar.articles ?? 0, 25);

function proofLine(lang: string = "en"): string {
    if (lang === "zh") {
        return `${citationLabel} 次引用 · h-index ${scholar.hIndex} · ${paperCount} 篇论文 · 平台服务覆盖 100+ 国家与地区`;
    }
    return `${citationLabel} citations · h-index ${scholar.hIndex} · ${paperCount} papers · platforms used in 100+ countries`;
}

export interface ResearchArea {
    title: string;
    focus: string;
    status?: "active" | "next";
    tag?: string;
}

export interface Platform {
    name: string;
    description: string;
    url?: string;
    paperSlug?: string;
    projectSlug?: string;
}

export interface ProfileData {
    name: string;
    role: string;
    institution: string;
    statement: string;
    intro: string;
    proof: string;
    research: ResearchArea[];
    platforms: Platform[];
    email: string;
    emails: string[];
    location: string;
    cvUrl: string;
    office: string;
    status: string;
    scholarUrl: string;
    citations: number;
    hIndex: number;
}

export const EN_PROFILE: ProfileData = {
    name: "Jiacai Yi",
    role: "Postdoctoral Researcher · Hong Kong Baptist University",
    institution: "School of Chinese Medicine, Hong Kong Baptist University",
    statement:
        "I work on AI-enabled drug design, and on the scientific platforms that make those methods usable.",
    intro:
        "I am a postdoctoral researcher at the School of Chinese Medicine, Hong Kong Baptist University. My research covers molecular property prediction, generative optimization, molecular docking, and large-scale virtual screening, with an emphasis on turning models into open tools for medicinal chemistry.",
    proof: proofLine("en"),
    research: [
        {
            title: "Drug Data Infrastructure",
            focus: "Curated datasets, benchmarks, and structured knowledgebases for molecular properties, safety, and therapeutic discovery.",
            status: "active",
        },
        {
            title: "AI Drug Design Methods",
            focus: "Representation learning, property prediction, generative design, and multi-objective optimization across small molecules, peptides, and complex modalities.",
            status: "active",
        },
        {
            title: "AIDD Platforms & Agents",
            focus: "Deployable web servers, discovery workbenches, and agentic systems supporting end-to-end medicinal chemistry and research decision-making.",
            status: "active",
        },
        {
            title: "Translational Discovery",
            focus: "Advancing computational hypotheses toward experimental validation, preclinical optimization, and collaborative pharmaceutical translation.",
            status: "next",
            tag: "Next direction",
        },
    ],
    platforms: [
        {
            name: "ADMETatlas",
            description: "Open-access database of peptide ADMET, safety, and developability evidence across 39,641 measurements.",
            url: "https://admetatlas.scbdd.com/",
            paperSlug: "nar2026-admetatlas",
            projectSlug: "admetatlas",
        },
        {
            name: "DiffSMD",
            description: "Interactive companion repository of architectures and visual roadmaps for diffusion-based small-molecule design.",
            url: "https://diffsmd.scbdd.com/",
            paperSlug: "chemrev2026-diffusion-small-molecule",
            projectSlug: "diffsmd",
        },
        {
            name: "DeepCYP",
            description: "End-to-end CYP450 pathway–site–product metabolism prediction across nine major isoforms.",
            url: "https://deepcyp.scbdd.com/",
            paperSlug: "nar2026-deepcyp",
            projectSlug: "deepcyp",
        },
        {
            name: "ADMETlab 3.0",
            description: "Comprehensive ADMET prediction across 119 endpoints with uncertainty estimation and REST API.",
            url: "https://admetlab3.scbdd.com/",
            paperSlug: "nar2024-admetlab3",
            projectSlug: "admetlab-3",
        },
        {
            name: "DDInter 2.0",
            description: "Curated drug–drug, drug–food, and drug–disease interaction resource covering 2,310 approved drugs.",
            url: "https://ddinter2.scbdd.com/",
            paperSlug: "nar2024-ddinter2",
            projectSlug: "ddinter-2",
        },
        {
            name: "ChemFH",
            description: "Integrated screening of frequent false positives and 1,441 alert substructures in chemical biology.",
            url: "https://chemfh.scbdd.com/",
            paperSlug: "nar2024-chemfh",
            projectSlug: "chemfh",
        },
        {
            name: "OptADMET",
            description: "Protocol-driven substructure modification to improve 32 ADMET properties of lead compounds.",
            url: "https://cadd.nscc-tj.cn/deploy/optadmet/",
            paperSlug: "natprotoc2024-optadmet",
            projectSlug: "optadmet",
        },
        {
            name: "ISTransbase",
            description: "Curated online knowledgebase of drug transporter inhibitors and substrates.",
            url: "https://istransbase.scbdd.com/",
            paperSlug: "database2024-istransbase",
            projectSlug: "istransbase",
        },
        {
            name: "DrugStudio",
            description: "Problem-driven workbench for molecular modeling and ADMET workflows (in development).",
            projectSlug: "drugstudio",
        },
        {
            name: "AIDD Brief",
            description: "Open-access bilingual daily research briefing on AI-driven drug discovery.",
            url: "https://brief.minddanceai.com/",
            projectSlug: "aidd-brief",
        },
        {
            name: "AIDD Idea Atlas",
            description: "100 literature-grounded research proposals mapping scientific bottlenecks in AI drug discovery.",
            url: "https://aiddea.minddanceai.com/",
            projectSlug: "aidd-idea-atlas",
        },
    ],
    email: "yjc970101@163.com",
    emails: ["yjc970101@163.com", "yjc0101@hkbu.edu.hk"],
    location: "Hong Kong",
    cvUrl: "/cv",
    office: "School of Chinese Medicine, HKBU · Kowloon Tong, Hong Kong",
    status: "Open to research collaborations",
    scholarUrl: scholar.url,
    citations: scholar.citations,
    hIndex: scholar.hIndex,
};

export const ZH_PROFILE: ProfileData = {
    ...EN_PROFILE,
    name: "蚁佳才",
    role: "博士后研究员 · 香港浸会大学",
    institution: "香港浸会大学中医药学院",
    statement: "专注 AI 药物设计，把前沿算法做成真正好用的开放科学平台。",
    intro:
        "香港浸会大学中医药学院博士后研究员，主要研究分子性质预测、生成式优化、分子对接与大规模虚拟筛选，致力于把前沿算法打磨成药物化学领域实用好用的开放工具。",
    proof: proofLine("zh"),
    research: [
        {
            title: "药物数据底座",
            focus: "整理高质量药物数据集、评测基准与专业知识库，覆盖分子性质、成药性、安全性及多种药物模态。",
            status: "active",
        },
        {
            title: "AI 药物设计方法",
            focus: "聚焦分子表征学习、性质预测、生成式设计与多目标先导优化，服务小分子、多肽等多元药物研发。",
            status: "active",
        },
        {
            title: "AIDD 平台与智能体",
            focus: "打造可实际落地的在线计算平台、科研工作台与多智能体系统，助力药物化学日常研究与决策。",
            status: "active",
        },
        {
            title: "药物转化探索",
            focus: "推动计算设计走向湿实验验证与临床前优化，探索产学研协同的新药研发与转化路径。",
            status: "next",
            tag: "拓展方向",
        },
    ],
    platforms: [
        {
            name: "ADMETatlas",
            description: "免费开放的多肽 ADMET、安全性与成药性数据库，收录 39,641 条实验测定数据。",
            url: "https://admetatlas.scbdd.com/",
            paperSlug: "nar2026-admetatlas",
            projectSlug: "admetatlas",
        },
        {
            name: "DiffSMD",
            description: "小分子扩散生成模型交互式配套平台，系统汇集模型架构与可视化技术路线图。",
            url: "https://diffsmd.scbdd.com/",
            paperSlug: "chemrev2026-diffusion-small-molecule",
            projectSlug: "diffsmd",
        },
        {
            name: "DeepCYP",
            description: "覆盖九大主要 CYP450 亚型，支持“代谢途径—代谢位点—代谢产物”端到端预测。",
            url: "https://deepcyp.scbdd.com/",
            paperSlug: "nar2026-deepcyp",
            projectSlug: "deepcyp",
        },
        {
            name: "ADMETlab 3.0",
            description: "综合在线 ADMET 预测平台，覆盖 119 项终点，提供不确定性估计与 REST API。",
            url: "https://admetlab3.scbdd.com/",
            paperSlug: "nar2024-admetlab3",
            projectSlug: "admetlab-3",
        },
        {
            name: "DDInter 2.0",
            description: "涵盖 2,310 种获批药物，系统整理药物—药物、药物—食物及药物—疾病相互作用信息。",
            url: "https://ddinter2.scbdd.com/",
            paperSlug: "nar2024-ddinter2",
            projectSlug: "ddinter-2",
        },
        {
            name: "ChemFH",
            description: "化学生物学高频假阳性综合筛查平台，集成深度学习模型与 1,441 条警示子结构规则。",
            url: "https://chemfh.scbdd.com/",
            paperSlug: "nar2024-chemfh",
            projectSlug: "chemfh",
        },
        {
            name: "OptADMET",
            description: "先导化合物子结构修饰平台，依托标准化方案改善 32 项 ADMET 性质。",
            url: "https://cadd.nscc-tj.cn/deploy/optadmet/",
            paperSlug: "natprotoc2024-optadmet",
            projectSlug: "optadmet",
        },
        {
            name: "ISTransbase",
            description: "在线药物转运体数据库，系统收录临床相关转运体抑制剂与底物数据。",
            url: "https://istransbase.scbdd.com/",
            paperSlug: "database2024-istransbase",
            projectSlug: "istransbase",
        },
        {
            name: "DrugStudio",
            description: "以研究问题为核心的分子建模与 ADMET 科研工作台（开发中）。",
            projectSlug: "drugstudio",
        },
        {
            name: "AIDD Brief",
            description: "免费开放的 AI 药物发现中英双语每日科研简报。",
            url: "https://brief.minddanceai.com/",
            projectSlug: "aidd-brief",
        },
        {
            name: "AIDD Idea Atlas",
            description: "基于前沿文献整理 100 项 AI 药物发现研究课题，系统梳理领域关键瓶颈。",
            url: "https://aiddea.minddanceai.com/",
            projectSlug: "aidd-idea-atlas",
        },
    ],
    location: "香港",
    cvUrl: "/zh/cv",
    office: "香港浸会大学中医药学院 · 香港九龙塘",
    status: "欢迎科研合作",
};

export const getProfile = (lang: Lang | string = "en"): ProfileData =>
    lang === "zh" ? ZH_PROFILE : EN_PROFILE;
