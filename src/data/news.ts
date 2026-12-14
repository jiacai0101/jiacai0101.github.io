export interface NewsItem {
    date: string;        // display date, e.g. "Nov 2026"
    dateZh: string;      // display date in Chinese, e.g. "2026年11月"
    sortDate: string;    // ISO for sorting
    badge: string;
    title: string;       // concise headline (EN)
    titleZh: string;     // concise headline (ZH)
    venue?: string;      // journal, conference, institution, or domain
    venueZh?: string;    // localized venue (defaults to venue)
    venueMono?: boolean; // render domain / code-style venue in monospace
    summary: string;     // concise 1-line context (EN)
    summaryZh: string;   // concise 1-line context (ZH)
    description: string;
    link?: { text: string; textZh?: string; url: string };
}

// Sorted newest-first.
export const NEWS: NewsItem[] = [
    {
        date: "Dec 2026",
        dateZh: "2026年12月",
        sortDate: "2026-12-07",
        badge: "Paper",
        title: "HRFlowNet: Hierarchical Reaction-Driven GFlowNet",
        titleZh: "HRFlowNet：面向百万级分子砌块库的分层反应驱动 GFlowNet",
        venue: "AAAI-27",
        summary:
            "Co-authored paper accepted at AAAI-27 enabling full-library reaction-driven molecular generation across 1.49M building blocks.",
        summaryZh:
            "合作论文被 AAAI-27 接收，实现约 150 万分子砌块库上的分层反应驱动分子生成与可合成性优化。",
        description:
            "Co-authored paper accepted at AAAI-27 (extended preprint on arXiv:2612.10833) introducing HRFlowNet for synthesis-aware molecular generation over million-scale building-block libraries.",
        link: { text: "Paper", textZh: "论文", url: "/publications/aaai2027-hrflownet" },
    },
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-25",
        badge: "Paper",
        title: "Diffusion Models for Small-Molecule Design",
        titleZh: "Diffusion Models for Small-Molecule Design",
        venue: "Chemical Reviews",
        summary:
            "First-authored review charting diffusion-based small-molecule design, with the DiffSMD companion platform.",
        summaryZh:
            "第一作者综述系统梳理小分子扩散生成模型，并同步上线交互式配套平台 DiffSMD。",
        description:
            "First-authored review published in Chemical Reviews charting methodological foundations, controllable generation, and validation for diffusion-based small-molecule design, alongside the DiffSMD companion platform.",
        link: { text: "Paper", textZh: "论文", url: "/publications/chemrev2026-diffusion-small-molecule" },
    },
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-18",
        badge: "Paper",
        title: "Pocket-Based 3D Molecular Generation",
        titleZh: "Pocket-Based 3D Molecular Generation",
        venue: "Digital Discovery",
        summary:
            "Co-authored review on binding-environment representations and pocket conformational adaptability.",
        summaryZh:
            "合作综述探讨基于靶点口袋的三维分子生成表征与构象适应性。",
        description:
            "Review published in Digital Discovery examining binding-environment representations and pocket conformational adaptability in 3D structure-based molecular generation.",
        link: { text: "Paper", textZh: "论文", url: "/publications/digdiscov2026-pocket-3d-generation" },
    },
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-13",
        badge: "Paper",
        title: "ADMETatlas: Peptide ADMET & Developability Database",
        titleZh: "ADMETatlas：多肽 ADMET 与成药性数据库",
        venue: "Nucleic Acids Research",
        summary:
            "First-authored paper introducing an open-access database of 39,641 experimental peptide measurements.",
        summaryZh:
            "第一作者论文推出免费开放的多肽成药性证据数据库，收录 39,641 条实验数据。",
        description:
            "First-authored paper published in Nucleic Acids Research introducing ADMETatlas (admetatlas.scbdd.com), an open-access curated peptide ADMET, safety, and developability database.",
        link: { text: "Paper", textZh: "论文", url: "/publications/nar2026-admetatlas" },
    },
    {
        date: "Jul 2026",
        dateZh: "2026年07月",
        sortDate: "2026-07-21",
        badge: "Release",
        title: "AIDD Idea Atlas",
        titleZh: "AIDD Idea Atlas",
        venue: "aiddea.minddanceai.com",
        venueMono: true,
        summary:
            "Released an open atlas of 100 literature-grounded research proposals across AI-driven drug discovery.",
        summaryZh:
            "发布 AI 药物发现研究课题图谱，整理 100 项基于前沿文献的研究课题与科学瓶颈。",
        description:
            "Released AIDD Idea Atlas v1.11.0 (aiddea.minddanceai.com), compiling 100 literature-grounded research proposals with explicit scientific bottlenecks, hypotheses, and experimental ground truth.",
        link: { text: "Visit", textZh: "访问", url: "https://aiddea.minddanceai.com/" },
    },
    {
        date: "May 2026",
        dateZh: "2026年05月",
        sortDate: "2026-05-19",
        badge: "Paper",
        title: "DeepCYP: Holistic CYP450 Metabolism Prediction",
        titleZh: "DeepCYP：端到端 CYP450 代谢预测平台",
        venue: "Nucleic Acids Research",
        summary:
            "Co-authored Web Server paper for end-to-end pathway–site–product prediction across nine CYP isoforms.",
        summaryZh:
            "合作论文发表于 Web Server 专刊，实现九大主要 CYP 亚型“途径—位点—产物”全链条预测。",
        description:
            "Paper published in Nucleic Acids Research presenting DeepCYP, a deep learning web server that jointly predicts the metabolic pathway, site of metabolism, and resulting product for CYP450-mediated drug metabolism.",
        link: { text: "Paper", textZh: "论文", url: "/publications/nar2026-deepcyp" },
    },
    {
        date: "Apr 2026",
        dateZh: "2026年04月",
        sortDate: "2026-04-07",
        badge: "Release",
        title: "AIDD Brief",
        titleZh: "AIDD Brief",
        venue: "brief.minddanceai.com",
        venueMono: true,
        summary:
            "Launched AIDD Brief, a curated AI drug discovery research intelligence & briefing archive.",
        summaryZh:
            "上线 AI 药物发现领域研究情报与简报档案 AIDD Brief，整理前沿文献与转化动态。",
        description:
            "Released AIDD Brief (brief.minddanceai.com), a curated AI drug discovery research intelligence and briefing archive with structured literature digests, topic indices, and source provenance.",
        link: { text: "Visit", textZh: "访问", url: "https://brief.minddanceai.com/" },
    },
    {
        date: "Mar 2026",
        dateZh: "2026年03月",
        sortDate: "2026-03-14",
        badge: "Paper",
        title: "MAMO: Multi-Agent Multi-Objective Molecular Optimization",
        titleZh: "MAMO：多智能体协同多目标分子优化",
        venue: "AAAI-26",
        summary:
            "Co-authored paper introducing expert-inspired multi-agent coordination for multi-objective lead optimization.",
        summaryZh:
            "合作论文提出受专家分工启发的多智能体协同框架，解决多目标分子优化冲突难题。",
        description:
            "AAAI-26 paper introducing MAMO, a multi-agent molecular design framework in which specialized agents and a central scheduler balance conflicting optimization objectives.",
        link: { text: "Paper", textZh: "论文", url: "/publications/aaai2026-multiagent-molopt" },
    },
    {
        date: "Mar 2026",
        dateZh: "2026年03月",
        sortDate: "2026-03-01",
        badge: "Career",
        title: "Joined Hong Kong Baptist University",
        titleZh: "加入香港浸会大学中医药学院",
        venue: "School of Chinese Medicine",
        venueZh: "博士后研究员",
        summary:
            "Started postdoctoral research on AI-enabled drug design and deployable biomedical AI platforms.",
        summaryZh:
            "担任博士后研究员，开展人工智能与药物研发交叉研究及开放科学平台建设。",
        description:
            "Joined the School of Chinese Medicine, Hong Kong Baptist University, as a postdoctoral researcher.",
    },
    {
        date: "Dec 2025",
        dateZh: "2025年12月",
        sortDate: "2025-12-08",
        badge: "Milestone",
        title: "Defended Ph.D. Dissertation",
        titleZh: "通过博士学位论文答辩",
        venue: "NUDT",
        venueZh: "国防科技大学",
        summary:
            "Completed Ph.D. in Computer Science and Technology at the National University of Defense Technology.",
        summaryZh:
            "顺利通过国防科技大学计算机科学与技术专业博士学位论文答辩。",
        description:
            "Defended the dissertation \"Research on Key Technologies for Deep Learning-based Small Molecule Drug Design\" at the National University of Defense Technology.",
    },
    {
        date: "Sep 2025",
        dateZh: "2025年09月",
        sortDate: "2025-09-01",
        badge: "Talk",
        title: "CAST Young Scientific Talent Pilot Program",
        titleZh: "中国科协青年科技人才“领航计划”报告",
        venue: "Hunan",
        venueZh: "湖南",
        summary:
            "Delivered an invited report at the CAST Young Scientific Talent Pilot Program workshop.",
        summaryZh:
            "受邀在中国科协党校“领航计划”青年科技人才国情研修活动中作交流报告。",
        description:
            "Presented at the CAST Young Scientific Talent Pilot Program in Hunan and exchanged ideas with fellow early-career researchers.",
        link: { text: "News", textZh: "报道", url: "https://news.qq.com/rain/a/20250924A01T5000" },
    },
    {
        date: "Aug 2025",
        dateZh: "2025年08月",
        sortDate: "2025-08-19",
        badge: "Paper",
        title: "Decoding the Limits of Deep Learning in Molecular Docking",
        titleZh: "Decoding the Limits of Deep Learning in Molecular Docking",
        venue: "Chemical Science",
        summary:
            "Co-first-authored benchmark dissecting generalization limits and failure modes of deep learning docking.",
        summaryZh:
            "共同一作论文系统评估深度学习分子对接的能力边界与典型失效模式。",
        description:
            "Co-first authored paper published in Chemical Science (RSC), systematically decoding the boundaries and failure modes of deep learning-based molecular docking.",
        link: { text: "Paper", textZh: "论文", url: "/publications/chemsci2025-docking-limits" },
    },
    {
        date: "Jan 2025",
        dateZh: "2025年01月",
        sortDate: "2025-01-01",
        badge: "Award",
        title: "CAST Youth Talent Support Program",
        titleZh: "入选首届中国科协青年人才托举工程",
        venue: "Inaugural Doctoral Cohort",
        venueZh: "博士生专项计划",
        summary:
            "Selected for the inaugural doctoral-student track of the CAST Youth Talent Support Program.",
        summaryZh:
            "入选首届中国科协青年人才托举工程博士生专项计划。",
        description:
            "Selected for the inaugural doctoral-student track of the CAST Youth Talent Support Program.",
    },
];
