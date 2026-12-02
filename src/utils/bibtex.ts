import { yearFromDate } from "./venues";

export interface BibtexInput {
    id: string;
    title: string;
    author?: string;
    journal?: string;
    date?: string;
    doi?: string;
    external_url?: string;
}

function formatBibAuthors(raw?: string): string {
    if (!raw) return "";
    return raw
        .split(",")
        .map((name) => name.replace(/[†*]/g, "").trim())
        .filter(Boolean)
        .join(" and ");
}

function makeCiteKey(input: BibtexInput): string {
    const clean = input.id.replace(/^zh\//, "").replace(/[^a-zA-Z0-9]+/g, "");
    if (clean) return clean.toLowerCase();
    const year = yearFromDate(input.date) || "2026";
    return `yi${year}`;
}

export function generateBibtex(input: BibtexInput): string {
    const year = yearFromDate(input.date);
    const journal = input.journal || "";
    const isConference = /proceedings|conference|aaai|iclr|icml|neurips/i.test(journal);
    const entryType = isConference ? "inproceedings" : "article";
    const key = makeCiteKey(input);
    const venueField = isConference ? "booktitle" : "journal";

    const lines: string[] = [
        `@${entryType}{${key},`,
        `  title = {${input.title}},`,
    ];

    const authors = formatBibAuthors(input.author);
    if (authors) lines.push(`  author = {${authors}},`);
    if (journal) lines.push(`  ${venueField} = {${journal}},`);
    if (year) lines.push(`  year = {${year}},`);

    let doi = input.doi?.trim();
    if (!doi && input.external_url) {
        const m = input.external_url.match(/doi\.org\/(.+)$/i);
        if (m) doi = m[1].trim();
    }
    if (doi) lines.push(`  doi = {${doi}},`);
    if (input.external_url) lines.push(`  url = {${input.external_url}}`);

    // Remove trailing comma on last field
    const lastIdx = lines.length - 1;
    lines[lastIdx] = lines[lastIdx].replace(/,$/, "");
    lines.push("}");

    return lines.join("\n");
}
