export interface DisplayMeta {
    label?: string;
    value: string;
    datetime?: string;
}

export interface DisplayLink {
    href: string;
    label: string;
    external?: boolean;
}

export interface ListingItem {
    title: string;
    description?: string;
    date?: string;
    rawDate?: string;
    authors?: string;
    extraInput?: string;
    tags: string[];
    externalUrl?: string;
    platformUrl?: string;
    codeUrl?: string;
    projectId?: string;
    publicationId?: string;
    venue?: string;
    status?: string;
    role?: string;
    location?: string;
    doi?: string;
    category?: string;
    image?: string;
    authorRole?: string;
    impactFactor?: number;
    quartile?: string;
    highlight?: string;
}

export interface DetailItem extends ListingItem {
    backHref: string;
}
