export interface NewsItem {
    date: string;        // display date, e.g. "Apr 2026"
    dateZh: string;      // display date in Chinese, e.g. "2026年4月"
    sortDate: string;    // ISO for sorting
    badge: string;
    title: string;
    summary: string;
    summaryZh: string;
    description: string;
    link?: { text: string; url: string };
}

// Sorted newest-first.
export const NEWS: NewsItem[] = [
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-25",
        badge: "Paper",
        title: "Diffusion Models for Small-Molecule Design",
        summary:
            "First-authored review on Diffusion Models for Small-Molecule Design published in Chemical Reviews, accompanied by the DiffSMD companion platform.",
        summaryZh:
            "第一作者综述发表于 Chemical Reviews，系统梳理小分子扩散生成模型，并同步上线配套平台 DiffSMD。",
        description:
            "First-authored review published in Chemical Reviews charting methodological foundations, controllable generation, and validation for diffusion-based small-molecule design, alongside the DiffSMD companion platform.",
        link: { text: "Paper", url: "/publications/chemrev2026-diffusion-small-molecule" },
    },
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-18",
        badge: "Paper",
        title: "Pocket-Based 3D Molecular Generation: Binding-Environment Representations and Pocket Adaptability",
        summary:
            "Co-authored review on pocket-based 3D molecular generation and binding-environment adaptability published in Digital Discovery.",
        summaryZh:
            "合作综述发表于 Digital Discovery，探讨基于靶点口袋的三维分子生成与构象适应性。",
        description:
            "Review published in Digital Discovery examining binding-environment representations and pocket conformational adaptability in 3D structure-based molecular generation.",
        link: { text: "Paper", url: "/publications/digdiscov2026-pocket-3d-generation" },
    },
    {
        date: "Nov 2026",
        dateZh: "2026年11月",
        sortDate: "2026-11-13",
        badge: "Paper",
        title: "ADMETatlas: an online database of peptide ADMET evidence toward peptide therapeutic development",
        summary:
            "First-authored paper introducing ADMETatlas, an open-access peptide ADMET and developability database, published in Nucleic Acids Research.",
        summaryZh:
            "第一作者论文发表于 Nucleic Acids Research，推出免费开放的多肽 ADMET 与成药性数据库 ADMETatlas。",
        description:
            "First-authored paper published in Nucleic Acids Research introducing ADMETatlas (admetatlas.scbdd.com), an open-access curated peptide ADMET, safety, and developability database.",
        link: { text: "Paper", url: "/publications/nar2026-admetatlas" },
    },
    {
        date: "Jul 2026",
        dateZh: "2026年7月",
        sortDate: "2026-07-21",
        badge: "Release",
        title: "Released AIDD Idea Atlas — 100 literature-grounded AI drug discovery research proposals",
        summary:
            "Released AIDD Idea Atlas (aiddea.minddanceai.com), an open atlas of 100 literature-grounded research proposals across AI-driven drug discovery.",
        summaryZh:
            "发布 AIDD Idea Atlas（aiddea.minddanceai.com），整理 100 项基于前沿文献的 AI 药物发现研究课题。",
        description:
            "Released AIDD Idea Atlas v1.11.0 (aiddea.minddanceai.com), compiling 100 literature-grounded research proposals with explicit scientific bottlenecks, hypotheses, and experimental ground truth.",
        link: { text: "Visit", url: "https://aiddea.minddanceai.com/" },
    },
    {
        date: "May 2026",
        dateZh: "2026年5月",
        sortDate: "2026-05-19",
        badge: "Paper",
        title:
            "DeepCYP: an integrated deep learning web server for the holistic “pathway–site–product” prediction of CYP450 metabolism",
        summary:
            "Co-authored paper presenting DeepCYP for end-to-end CYP450 metabolism prediction published in the Nucleic Acids Research Web Server Issue.",
        summaryZh:
            "合作论文发表于 Nucleic Acids Research（Web Server 专刊），推出端到端 CYP450 代谢预测平台 DeepCYP。",
        description:
            "Paper published in Nucleic Acids Research presenting DeepCYP, a deep learning web server that jointly predicts the metabolic pathway, site of metabolism, and resulting product for CYP450-mediated drug metabolism.",
        link: { text: "Paper", url: "/publications/nar2026-deepcyp" },
    },
    {
        date: "Apr 2026",
        dateZh: "2026年4月",
        sortDate: "2026-04-07",
        badge: "Release",
        title: "Launched MindDance AIDD Brief — a bilingual daily research briefing site",
        summary:
            "Launched AIDD Brief (brief.minddanceai.com), an open-access bilingual daily research briefing for AI-driven drug discovery.",
        summaryZh:
            "上线 AIDD Brief（brief.minddanceai.com），提供免费开放的 AI 药物发现中英双语每日简报。",
        description:
            "Released AIDD Brief (brief.minddanceai.com), a bilingual (EN/ZH) daily briefing site covering AI-driven drug discovery, with automated paper fetching, LLM-powered scoring, and curated digests.",
        link: { text: "Visit", url: "https://brief.minddanceai.com/" },
    },
    {
        date: "Mar 2026",
        dateZh: "2026年3月",
        sortDate: "2026-03-14",
        badge: "Paper",
        title: "Expert-Inspired Multi-Agent Coordination for Multi-Objective Molecular Optimization",
        summary:
            "Co-authored paper on multi-agent coordination for multi-objective molecular optimization (MAMO) published at AAAI-26.",
        summaryZh:
            "合作论文发表于 AAAI-26，提出多智能体协同框架 MAMO，解决多目标分子优化难题。",
        description:
            "AAAI-26 paper introducing MAMO, a multi-agent molecular design framework in which specialized agents and a central scheduler balance conflicting optimization objectives.",
        link: { text: "Paper", url: "/publications/aaai2026-multiagent-molopt" },
    },
    {
        date: "Mar 2026",
        dateZh: "2026年3月",
        sortDate: "2026-03-01",
        badge: "Career",
        title: "Started postdoctoral research at Hong Kong Baptist University",
        summary:
            "Joined the School of Chinese Medicine, Hong Kong Baptist University, as a postdoctoral researcher.",
        summaryZh:
            "加入香港浸会大学中医药学院，担任博士后研究员。",
        description:
            "Joined the School of Chinese Medicine, Hong Kong Baptist University, as a postdoctoral researcher.",
    },
    {
        date: "Dec 2025",
        dateZh: "2025年12月",
        sortDate: "2025-12-08",
        badge: "Milestone",
        title: "Successfully defended Ph.D. dissertation",
        summary:
            "Defended Ph.D. dissertation in Computer Science and Technology at the National University of Defense Technology.",
        summaryZh:
            "顺利通过国防科技大学计算机科学与技术专业博士学位论文答辩。",
        description:
            "Defended the dissertation \"Research on Key Technologies for Deep Learning-based Small Molecule Drug Design\" at the National University of Defense Technology.",
    },
    {
        date: "Sep 2025",
        dateZh: "2025年9月",
        sortDate: "2025-09-01",
        badge: "Talk",
        title: "Delivered a report at the CAST Young Scientific Talent Pilot Program",
        summary:
            "Delivered an invited report at the CAST Young Scientific Talent Pilot Program workshop in Hunan.",
        summaryZh:
            "受邀在中国科协青年科技人才“领航计划”（湖南）交流活动中作报告。",
        description:
            "Presented at the CAST Young Scientific Talent Pilot Program in Hunan and exchanged ideas with fellow early-career researchers.",
        link: { text: "News", url: "https://news.qq.com/rain/a/20250924A01T5000" },
    },
    {
        date: "Aug 2025",
        dateZh: "2025年8月",
        sortDate: "2025-08-19",
        badge: "Paper",
        title: "Decoding the limits of deep learning in molecular docking for drug discovery",
        summary:
            "Co-first-authored benchmark decoding the limits of deep learning in molecular docking published in Chemical Science.",
        summaryZh:
            "共同一作论文发表于 Chemical Science，系统评估深度学习分子对接的能力边界与局限。",
        description:
            "Co-first authored paper published in Chemical Science (RSC), systematically decoding the boundaries and failure modes of deep learning-based molecular docking.",
        link: { text: "Paper", url: "/publications/chemsci2025-docking-limits" },
    },
    {
        date: "Jan 2025",
        dateZh: "2025年1月",
        sortDate: "2025-01-01",
        badge: "Award",
        title: "Selected for the inaugural CAST Youth Talent Support Program for doctoral students",
        summary:
            "Selected for the inaugural doctoral-student cohort of the CAST Youth Talent Support Program.",
        summaryZh:
            "入选首届中国科协青年人才托举工程博士生专项计划。",
        description:
            "Selected for the inaugural doctoral-student track of the CAST Youth Talent Support Program.",
    },
];
