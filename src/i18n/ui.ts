export const languages = { en: "English", zh: "中文" } as const;
export type Lang = "en" | "zh";
export const defaultLang: Lang = "en";

type Dict = Record<string, string>;

export const ui: Record<Lang, Dict> = {
    en: {
        // Navigation
        "nav.about": "About",
        "nav.publications": "Publications",
        "nav.projects": "Projects",
        "nav.cv": "CV",
        "nav.tags": "Tags",
        "nav.search": "Search",
        "nav.talks": "Talks",
        "nav.langSwitch": "中文",
        "nav.langSwitchLabel": "切换到中文",
        "nav.themeToggle": "Toggle color theme",
        "nav.skip": "Skip to main content",

        // Masthead / Footer / Back to Top
        "sidebar.scholar": "Google Scholar",
        "sidebar.citations": "citations",
        "sidebar.cv": "Curriculum Vitae",
        "sidebar.pdf": "PDF",
        "btt.label": "Back to Top",
        "footer.copyright": "Copyright",
        "footer.rights": "All rights reserved.",

        // Home sections
        "page.home.title": "About Me",
        "news.title": "News",
        "news.showLess": "Show fewer",
        "home.research": "Research",
        "home.skills": "Skills & Methods",
        "home.platforms": "Platforms",
        "home.selected": "Selected publications",
        "home.all": "All →",

        // Research flow diagram
        "research.subtitle":
            "Closed-loop AI drug discovery architecture — from curated evidence to generative methods, open platforms, and translational validation.",
        "research.diagramLabel": "Closed-loop AI drug discovery architecture",
        "research.auto": "Auto",
        "research.paused": "Paused",
        "research.manual": "Manual",
        "research.toggleAuto": "Toggle automatic research loop",
        "research.loopWord": "LOOP",
        "research.stepHub": "Advance to next stage in the research loop",
        "research.activeLoop": "Active loop",
        "research.footerStages": "Curate · Model · Deploy · Validate",
        "research.activeStatus": "Active research track",

        // Publications & BibTeX
        "page.publications.title": "Publications",
        "page.publications.subtitle":
            "Peer-reviewed research on AI for drug discovery, ADMET prediction, and bioinformatics.",
        "pub.tab.all": "All",
        "pub.tab.first": "First & Co-first",
        "pub.tab.selected": "Selected",
        "pub.filter.placeholder": "Filter by keyword or venue...",
        "pub.equalNote": "† equal contribution",
        "pub.action.paper": "Paper",
        "pub.action.platform": "Platform",
        "pub.action.code": "Code",
        "pub.action.cite": "Cite",
        "pub.action.copy": "Copy",
        "pub.action.copied": "Copied",
        "pub.empty": "No publications match your filter.",
        "pub.role.first": "First author",
        "pub.role.cofirst": "Co-first author",

        // Projects
        "page.projects.title": "Projects & Platforms",
        "page.projects.subtitle":
            "Open scientific tools and platforms for AI-driven drug design.",
        "proj.action.server": "Server",
        "proj.action.paper": "Paper",
        "proj.action.code": "Code",
        "proj.status.indev": "In dev",

        // CV & Talks
        "page.cv.title": "Curriculum Vitae",
        "page.cv.subtitle": "Academic and professional history.",
        "cv.downloadPdf": "Download PDF",
        "cv.downloadZhPdf": "Chinese PDF",
        "cv.appointments": "Appointments",
        "cv.education": "Education",
        "cv.talks": "Invited Talks & Presentations",
        "page.talks.title": "Talks & Presentations",
        "page.talks.subtitle":
            "Invited talks, conference presentations, and training lectures.",

        // Detail / Pagination / Tags / Search / 404
        "detail.backTo": "Go back to",
        "detail.back": "Back to",
        "detail.external": "Paper",
        "list.newer": "Newer",
        "list.older": "Older",
        "list.prev": "Prev",
        "list.next": "Next",
        "page.tags.title": "Tags",
        "page.tags.subtitle": "Explore publications and projects by topic.",
        "page.search.title": "Search",
        "page.search.subtitle":
            "Search across publications, projects, and CV.",
        "page.404.title": "Page not found",
        "page.404.desc":
            "The page you are looking for does not exist or has been moved.",
        "page.404.home": "Back to homepage",
    },
    zh: {
        // Navigation
        "nav.about": "首页",
        "nav.publications": "论文发表",
        "nav.projects": "项目平台",
        "nav.cv": "个人简历",
        "nav.tags": "标签",
        "nav.search": "搜索",
        "nav.talks": "学术报告",
        "nav.langSwitch": "EN",
        "nav.langSwitchLabel": "Switch to English",
        "nav.themeToggle": "切换明暗主题",
        "nav.skip": "跳至正文",

        // Masthead / Footer / Back to Top
        "sidebar.scholar": "Google Scholar",
        "sidebar.citations": "次引用",
        "sidebar.cv": "个人简历",
        "sidebar.pdf": "PDF",
        "btt.label": "返回顶部",
        "footer.copyright": "版权所有",
        "footer.rights": "保留所有权利",

        // Home sections
        "page.home.title": "个人简介",
        "news.title": "最新动态",
        "news.showLess": "收起部分动态",
        "home.research": "研究方向",
        "home.skills": "技术专长",
        "home.platforms": "开放平台",
        "home.selected": "代表性论文",
        "home.all": "全部 →",

        // Research flow diagram
        "research.subtitle":
            "闭环式 AI 药物发现体系——贯通高质量数据底座、前沿设计算法、开放科学平台与湿实验转化验证。",
        "research.diagramLabel": "闭环式 AI 药物发现研究架构",
        "research.auto": "自动轮巡",
        "research.paused": "已暂停",
        "research.manual": "手动模式",
        "research.toggleAuto": "切换研究闭环自动轮巡",
        "research.loopWord": "闭环",
        "research.stepHub": "切换至研究闭环的下一阶段",
        "research.activeLoop": "当前闭环",
        "research.footerStages": "数据 · 建模 · 平台 · 转化",
        "research.activeStatus": "活跃研究主线",

        // Publications & BibTeX
        "page.publications.title": "论文发表",
        "page.publications.subtitle":
            "涵盖 AI 药物设计、ADMET 预测与生物信息学方向的期刊与会议论文。",
        "pub.tab.all": "全部",
        "pub.tab.first": "一作 / 共同一作",
        "pub.tab.selected": "代表作",
        "pub.filter.placeholder": "输入关键词或期刊名称筛选...",
        "pub.equalNote": "† 共同第一作者",
        "pub.action.paper": "论文",
        "pub.action.platform": "平台",
        "pub.action.code": "代码",
        "pub.action.cite": "引用",
        "pub.action.copy": "复制",
        "pub.action.copied": "已复制",
        "pub.empty": "未找到符合条件的论文。",
        "pub.role.first": "第一作者",
        "pub.role.cofirst": "共同一作",

        // Projects
        "page.projects.title": "项目与平台",
        "page.projects.subtitle":
            "开放共享的 AI 药物设计平台、数据库与科研工具。",
        "proj.action.server": "访问平台",
        "proj.action.paper": "论文",
        "proj.action.code": "代码",
        "proj.status.indev": "开发中",

        // CV & Talks
        "page.cv.title": "个人简历",
        "page.cv.subtitle": "学术背景、科研经历与主要成果。",
        "cv.downloadPdf": "下载中文 PDF",
        "cv.downloadEnPdf": "英文 PDF",
        "cv.appointments": "工作经历",
        "cv.education": "教育背景",
        "cv.talks": "学术报告与交流",
        "page.talks.title": "学术报告与交流",
        "page.talks.subtitle": "受邀报告、会议演讲与学术海报展示。",

        // Detail / Pagination / Tags / Search / 404
        "detail.backTo": "返回",
        "detail.back": "返回",
        "detail.external": "论文",
        "list.newer": "较新",
        "list.older": "较早",
        "list.prev": "上一页",
        "list.next": "下一页",
        "page.tags.title": "标签",
        "page.tags.subtitle": "按研究主题浏览论文与项目。",
        "page.search.title": "站内搜索",
        "page.search.subtitle": "按关键词检索论文、项目平台与简历内容。",
        "page.404.title": "页面未找到",
        "page.404.desc": "您访问的页面不存在，或链接已失效。",
        "page.404.home": "返回首页",
    },
};

export function getLangFromUrl(url?: URL | string): Lang {
    if (!url) return defaultLang;
    let pathname: string;
    if (typeof url === "string") {
        if (/^https?:\/\//i.test(url)) {
            try {
                pathname = new URL(url).pathname;
            } catch {
                pathname = url;
            }
        } else {
            pathname = url.split(/[?#]/)[0] || "/";
        }
        if (!pathname.startsWith("/")) {
            pathname = `/${pathname}`;
        }
    } else {
        pathname = url.pathname;
    }

    if (pathname === "/zh" || pathname.startsWith("/zh/")) {
        return "zh";
    }
    return "en";
}

export function useTranslations(lang: Lang = defaultLang) {
    return function t(key: string): string {
        return ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
    };
}

export function localizePath(path: string, lang: Lang = defaultLang): string {
    if (!path) {
        return lang === "zh" ? "/zh/" : "/";
    }
    if (/^(?:https?:|mailto:|tel:|#)/i.test(path)) {
        return path;
    }

    const match = path.match(/^([^?#]*)(.*)$/);
    const rawPath = match ? match[1] : path;
    const suffix = match ? match[2] : "";

    let clean = `/${rawPath}`.replace(/\/{2,}/g, "/");
    if (clean === "/zh" || clean === "/zh/") {
        clean = "/";
    } else if (clean.startsWith("/zh/")) {
        clean = clean.slice(3);
    }

    if (lang === "zh") {
        return `/zh${clean}${suffix}`;
    }
    return `${clean}${suffix}`;
}

export function switchLocalePath(pathname: string, targetLang: Lang): string {
    let path = pathname || "/";
    if (/^https?:\/\//i.test(path)) {
        try {
            const parsed = new URL(path);
            path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
        } catch {
            path = "/";
        }
    }

    const base = path.split(/[?#]/)[0].replace(/\/{2,}/g, "/");
    if (base === "/404" || base === "/404/" || base === "/404.html") {
        return targetLang === "zh" ? "/zh/" : "/";
    }

    return localizePath(path, targetLang);
}

export function stripLocaleId(id: string): string {
    return id.replace(/^zh\//, "");
}
