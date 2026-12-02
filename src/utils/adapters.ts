import type { ListingItem, DetailItem } from "../types";
import type { Lang } from "../i18n/ui";

function formatDate(
    dateValue: string | Date | undefined,
    includeDay = false,
    locale: Lang = "en",
): string | undefined {
    if (!dateValue) return undefined;
    const date = typeof dateValue === "string" ? new Date(dateValue) : dateValue;
    if (isNaN(date.getTime())) return undefined;
    const tag = locale === "zh" ? "zh-CN" : "en-US";
    return date.toLocaleDateString(
        tag,
        includeDay
            ? { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }
            : { year: "numeric", month: "long", timeZone: "UTC" },
    );
}

export function getListingItem(
    entry: any,
    collection?: string,
    locale: Lang = "en",
): ListingItem {
    const d = entry.data;
    const includeDay = collection === "posts";

    return {
        title: d.title,
        description: d.description,
        date: formatDate(d.date, includeDay, locale),
        rawDate: typeof d.date === "string" ? d.date : undefined,
        authors: d.author,
        extraInput: d.journal || d.venue || d.event || d.institution,
        tags: d.tags || [],
        externalUrl: d.external_url || undefined,
        platformUrl: d.platform_url || undefined,
        codeUrl: d.code_url || undefined,
        projectId: d.project_id || undefined,
        publicationId: d.publication_id || undefined,
        venue: d.venue || undefined,
        status: d.status || undefined,
        role: d.role || undefined,
        location: d.location || undefined,
        doi: d.doi || undefined,
        category: d.category || undefined,
        image: d.image || undefined,
        authorRole: d.authorRole || undefined,
        impactFactor: d.impactFactor,
        quartile: d.quartile,
        highlight: d.highlight,
    };
}

export function getDetailItem(
    entry: any,
    collection: string,
    locale: Lang = "en",
): DetailItem {
    const listing = getListingItem(entry, collection, locale);

    return {
        ...listing,
        backHref: `/${collection}`,
    };
}
