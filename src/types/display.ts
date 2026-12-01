export interface DisplayMeta {
    label?: string;
    value: string;
    datetime?: string;
}

export interface DisplayLink {
    href: string;
    label: string;
}

export interface ListingItem {
    title: string;
    description?: string;
    date?: string;
    authors?: string;
    extraInput?: string;
    tags: string[];
    externalUrl?: string;
    platformUrl?: string;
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