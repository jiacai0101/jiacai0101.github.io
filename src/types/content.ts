export interface Bio {
    name: string;
    avatar: string;
    shortBio?: string;
    institution?: string;
}

export interface CVItem {
    institution: string;
    period: string;
    description?: string;
}

export interface EducationItem extends CVItem {
    degree: string;
    thesis?: string;
}

export interface ExperienceItem extends CVItem {
    role: string;
}

export interface CV {
    name: string;
    title: string;
    experience: ExperienceItem[];
    education: EducationItem[];
}

export interface BasePage {
    title: string;
    description?: string;
    tags: string[];
}

export interface Blog extends BasePage {
    date: string;
    author?: string;
}

export interface Project extends BasePage {
    date?: string;
    category?: string;
    order?: number;
    venue?: string;
    status?: string;
    publication_id?: string;
    code_url?: string;
    external_url?: string;
}

export interface Publication extends BasePage {
    date: string;
    author?: string;
    journal?: string;
    doi?: string;
    platform_url?: string;
    code_url?: string;
    project_id?: string;
    external_url?: string;
}

export interface Talk extends BasePage {
    date: string;
    event?: string;
    role?: string;
    location?: string;
    external_url?: string;
}

export interface Teaching extends BasePage {
    institution?: string;
    external_url?: string;
}
