import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE, PAGES } from "../config";

export async function GET(context: any) {
    const publications =
        PAGES.publications.isActive !== false
            ? (await getCollection("publications")).filter(
                  (p: any) => !p.id.startsWith("zh/"),
              )
            : [];

    const items = publications
        .map((pub: any) => ({
            title: `[Publication] ${pub.data.title}`,
            pubDate: pub.data.date ? new Date(pub.data.date) : new Date(0),
            description:
                pub.data.description ||
                `Published in ${pub.data.journal || "Journal"}`,
            link: `/publications/${pub.id}/`,
        }))
        .sort(
            (a, b) =>
                new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime(),
        );

    return rss({
        title: SITE.title,
        description: SITE.desc,
        site: context.site || SITE.website,
        items,
    });
}
