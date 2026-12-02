import { getCollection } from "astro:content";

export async function getAllTags() {
    const publications = await getCollection("publications");
    const projects = await getCollection("projects");

    const allEntries = [...publications, ...projects].filter(
        (e) => !e.id.startsWith("zh/"),
    );
    const tags: Record<string, number> = {};

    allEntries.forEach((entry) => {
        const entryTags = (entry.data as any).tags || [];
        entryTags.forEach((tag: string) => {
            const normalizedTag = tag.trim().toLowerCase();
            if (normalizedTag) {
                tags[normalizedTag] = (tags[normalizedTag] || 0) + 1;
            }
        });
    });

    return Object.entries(tags)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getContentByTag(tag: string) {
    const normalizedSearchTag = tag.trim().toLowerCase();

    const publications = await getCollection("publications");
    const projects = await getCollection("projects");

    const filterFn = (entry: any) => {
        if (entry.id.startsWith("zh/")) return false;
        const entryTags = (entry.data as any).tags || [];
        return entryTags.some(
            (t: string) => t.trim().toLowerCase() === normalizedSearchTag,
        );
    };

    return [
        ...publications.filter(filterFn).map((e) => ({ ...e, collection: "publications" })),
        ...projects.filter(filterFn).map((e) => ({ ...e, collection: "projects" })),
    ].sort((a, b) => {
        const dateA = new Date((a.data as any).date || 0);
        const dateB = new Date((b.data as any).date || 0);
        return dateB.getTime() - dateA.getTime();
    });
}
