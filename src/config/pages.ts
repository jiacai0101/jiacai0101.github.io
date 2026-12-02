import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "Jiacai Yi",
        subtitle: "",
        isActive: true,
    },
    blog: {
        title: "Notes",
        subtitle: "2025 research snapshots archive. Live bilingual briefings at brief.minddanceai.com and research proposals at aiddea.minddanceai.com.",
        isActive: false,
    },
    publications: {
        title: "Publications",
        subtitle: "Peer-reviewed research on AI for drug discovery, ADMET prediction, and bioinformatics.",
        isActive: true,
    },
    talks: {
        title: "Talks & Presentations",
        subtitle: "Invited talks, conference presentations, and training lectures.",
        isActive: false,
    },
    projects: {
        title: "Projects & Platforms",
        subtitle: "Open scientific tools and platforms for AI-driven drug design.",
        isActive: true,
    },
    tags: {
        title: "Tags",
        subtitle: "Explore publications and projects by topic.",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "Academic and professional history.",
        isActive: true,
    },
};
