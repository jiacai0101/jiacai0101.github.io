// Automated single-source CV build pipeline (EN + ZH):
//   cv/Jiacai_Yi_CV.yaml    + src/data/scholar.json
//     --> public/cv/Jiacai_Yi_CV.pdf    (via RenderCV + Typst)
//     --> src/content/cv.md             (synced English webpage CV)
//   cv/Jiacai_Yi_CV_zh.yaml + src/data/scholar.json
//     --> public/cv/Jiacai_Yi_CV_zh.pdf (via RenderCV + Typst)
// Run: npm run cv:build
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import yaml from "js-yaml";

const ROOT = path.resolve(process.cwd());
const EN_YAML_PATH = path.join(ROOT, "cv", "Jiacai_Yi_CV.yaml");
const ZH_YAML_PATH = path.join(ROOT, "cv", "Jiacai_Yi_CV_zh.yaml");
const SCHOLAR_PATH = path.join(ROOT, "src", "data", "scholar.json");
const EN_PDF_OUT = path.join(ROOT, "public", "cv", "Jiacai_Yi_CV.pdf");
const ZH_PDF_OUT = path.join(ROOT, "public", "cv", "Jiacai_Yi_CV_zh.pdf");
const CV_MD_OUT = path.join(ROOT, "src", "content", "cv.md");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDateToken(val) {
    if (!val) return "";
    const s = String(val).trim();
    if (/^present$/i.test(s)) return "Present";
    const m = s.match(/^(\d{4})-(\d{2})$/);
    if (m) {
        const idx = Number(m[2]) - 1;
        return `${MONTHS[idx] || m[2]} ${m[1]}`;
    }
    return s;
}

function formatPeriod(start, end) {
    const a = formatDateToken(start);
    const b = formatDateToken(end);
    if (a && b) return `${a} – ${b}`;
    return a || b;
}

function stripMarkdown(str = "") {
    return String(str).replace(/\*\*/g, "").replace(/\*/g, "").trim();
}

function formatHighlights(highlights = []) {
    return highlights
        .map((item) => {
            const clean = stripMarkdown(item);
            if (!clean) return "";
            return /[.!?]$/.test(clean) ? clean : `${clean}.`;
        })
        .filter(Boolean)
        .join(" ");
}

function loadScholarMetrics() {
    if (!fs.existsSync(SCHOLAR_PATH)) return null;
    try {
        const raw = JSON.parse(fs.readFileSync(SCHOLAR_PATH, "utf8"));
        const citations = Number(raw?.citations);
        const hIndex = Number(raw?.hIndex);
        const i10Index = Number(raw?.i10Index);
        if (!Number.isFinite(citations) || !Number.isFinite(hIndex) || !Number.isFinite(i10Index)) {
            return null;
        }
        return { citations, hIndex, i10Index };
    } catch {
        return null;
    }
}

function injectScholarMetrics(node, scholar) {
    if (!scholar || node == null) return node;
    const enCitationPattern =
        /(\*\*)?[\d,]+\+\s+Google Scholar citations(\*\*)?\s*\(\*h\*-index\s+\d+,\s*\*i10\*-index\s+\d+\)/g;
    const zhCitationPattern =
        /(文章总引用次数\s*(?:#zh-u\[|\*\*)?)[\d,]+(?:\+|余)\s*次/g;

    const replaceInString = (str) =>
        str
            .replace(
                enCitationPattern,
                (_, openBold = "", closeBold = "") =>
                    `${openBold}${scholar.citations.toLocaleString("en-US")}+ Google Scholar citations${closeBold} (*h*-index ${scholar.hIndex}, *i10*-index ${scholar.i10Index})`,
            )
            .replace(
                zhCitationPattern,
                (_, prefix = "") =>
                    `${prefix}${scholar.citations.toLocaleString("en-US")}+次`,
            );

    if (typeof node === "string") return replaceInString(node);
    if (Array.isArray(node)) return node.map((item) => injectScholarMetrics(item, scholar));
    if (typeof node === "object") {
        for (const key of Object.keys(node)) {
            node[key] = injectScholarMetrics(node[key], scholar);
        }
        return node;
    }
    return node;
}

function loadPreparedCvDoc(yamlPath, scholar) {
    const doc = yaml.load(fs.readFileSync(yamlPath, "utf8"));
    if (scholar && doc?.cv) {
        doc.cv = injectScholarMetrics(doc.cv, scholar);
    }
    return doc;
}

function binName(base) {
    return process.platform === "win32" ? `${base}.exe` : base;
}

function findRenderCVRunner() {
    const directCmd = binName("rendercv");
    const direct = spawnSync(directCmd, ["--version"], { encoding: "utf8" });
    if (direct.status === 0) {
        return { cmd: directCmd, prefix: [] };
    }
    const uvxCmd = binName("uvx");
    const uvx = spawnSync(uvxCmd, ["--version"], { encoding: "utf8" });
    if (uvx.status === 0) {
        return { cmd: uvxCmd, prefix: ["--from", "rendercv[full]", "rendercv"] };
    }
    throw new Error(
        'Neither "rendercv" nor "uvx" was found in PATH. Install via: uv tool install "rendercv[full]"',
    );
}

function buildPdf(doc, { sourceYamlPath, pdfOutPath, runner }) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "rendercv-"));
    const stem = path.basename(sourceYamlPath, path.extname(sourceYamlPath));
    const tmpYaml = path.join(tmpDir, `${stem}.yaml`);
    const tmpPdf = path.join(tmpDir, `${stem}.pdf`);
    const tmpTyp = path.join(tmpDir, `${stem}.typ`);

    // Clone doc so temp path rewrites never mutate caller's in-memory object.
    const renderDoc = structuredClone(doc);

    // Copy any custom RenderCV theme template overrides next to temp YAML.
    const sourceDir = path.dirname(sourceYamlPath);
    const themeName = renderDoc?.design?.theme || "classic";
    const themeDir = path.join(sourceDir, themeName);
    if (fs.existsSync(themeDir) && fs.statSync(themeDir).isDirectory()) {
        fs.cpSync(themeDir, path.join(tmpDir, themeName), { recursive: true });
    }

    // Copy local cv.photo into temp dir so RenderCV validates and Typst embeds it cleanly.
    const photoVal = renderDoc?.cv?.photo;
    if (typeof photoVal === "string" && photoVal.trim() && !/^https?:\/\//i.test(photoVal)) {
        const resolvedPhoto = path.resolve(sourceDir, photoVal);
        if (!fs.existsSync(resolvedPhoto)) {
            fs.rmSync(tmpDir, { recursive: true, force: true });
            throw new Error(`CV photo not found: ${resolvedPhoto}`);
        }
        const photoFileName = path.basename(resolvedPhoto);
        fs.copyFileSync(resolvedPhoto, path.join(tmpDir, photoFileName));
        renderDoc.cv.photo = photoFileName;
    }

    fs.writeFileSync(
        tmpYaml,
        yaml.dump(renderDoc, { lineWidth: -1, noRefs: true, quotingType: '"' }),
        "utf8",
    );

    const args = [
        ...runner.prefix,
        "render",
        tmpYaml,
        "--output-folder",
        tmpDir,
        "--pdf-path",
        tmpPdf,
        "--typst-path",
        tmpTyp,
        "--dont-generate-markdown",
        "--dont-generate-html",
        "--dont-generate-png",
    ];

    const res = spawnSync(runner.cmd, args, {
        encoding: "utf8",
        stdio: "inherit",
    });

    if (res.status !== 0 || !fs.existsSync(tmpPdf)) {
        fs.rmSync(tmpDir, { recursive: true, force: true });
        throw new Error(`RenderCV failed for ${path.basename(sourceYamlPath)} with exit code ${res.status}`);
    }

    fs.mkdirSync(path.dirname(pdfOutPath), { recursive: true });
    fs.copyFileSync(tmpPdf, pdfOutPath);
    const size = fs.statSync(pdfOutPath).size;
    fs.rmSync(tmpDir, { recursive: true, force: true });
    console.log(`Built ${path.relative(ROOT, pdfOutPath)} (${size} bytes)`);
}

function syncWebsiteCvMarkdown(doc) {
    const cv = doc?.cv || {};
    const sections = cv.sections || {};

    const experience = [];
    for (const item of sections.Appointments || sections.appointments || []) {
        experience.push({
            role: item.position,
            institution: item.company,
            period: formatPeriod(item.start_date, item.end_date),
            description: formatHighlights(item.highlights),
        });
    }

    const education = [];
    for (const item of sections.Education || sections.education || []) {
        const degree =
            item.degree && item.area ? `${item.degree} in ${item.area}` : item.degree || item.area;
        education.push({
            degree,
            institution: item.institution,
            period: formatPeriod(item.start_date, item.end_date),
            description: formatHighlights(item.highlights),
        });
    }

    const frontmatter = yaml
        .dump(
            {
                name: cv.name || "Jiacai Yi",
                title: "Postdoctoral Researcher, Hong Kong Baptist University",
                experience,
                education,
            },
            { lineWidth: 1000, quotingType: '"', forceQuotes: false },
        )
        .trimEnd();

    const bodyParts = [];

    // Research Impact & Infrastructure
    const impactLines = [];
    const summaryArr = sections.Summary || sections.summary || [];
    if (summaryArr[1]) impactLines.push(`- **Publications & Citations:** ${summaryArr[1]}`);
    if (summaryArr[2]) impactLines.push(`- **Community Adoption:** ${summaryArr[2]}`);
    for (const g of sections["Grants, Mentorship & Software IP"] || sections.grants_mentorship_and_ip || []) {
        if (g.label && g.details) impactLines.push(`- **${g.label}:** ${g.details}`);
    }
    if (impactLines.length) {
        bodyParts.push(`## Research Impact & Infrastructure\n\n${impactLines.join("\n")}`);
    }

    // Talent Programs, Honors & Awards
    const honors = sections["Honors & Awards"] || sections.honors_and_awards || [];
    const honorLines = honors.map((h) => {
        const dateStr = formatDateToken(h.date);
        const detail = h.summary ? ` — ${h.summary}` : "";
        return `- **${h.name}**${detail}${dateStr ? ` *(${dateStr})*` : ""}`;
    });
    if (honorLines.length) {
        bodyParts.push(`## Talent Programs, Honors & Awards\n\n${honorLines.join("\n")}`);
    }

    // Open Scientific Platforms
    const platforms = sections["Open Scientific Platforms"] || sections.open_scientific_platforms || [];
    const platformLines = platforms
        .filter((p) => p.label && p.details)
        .map((p) => `- **${p.label}:** ${p.details}`);
    if (platformLines.length) {
        bodyParts.push(`## Open Scientific Platforms\n\n${platformLines.join("\n")}`);
    }

    // Professional Service
    const serviceSection = sections["Academic Service"] || sections.academic_service || [];
    const serviceLines = serviceSection
        .filter((s) => s.label && s.details)
        .map((s) => `- **${s.label}:** ${s.details}`);
    if (serviceLines.length) {
        bodyParts.push(`## Professional Service\n\n${serviceLines.join("\n")}`);
    }

    // Technical Expertise
    const skillsSection = sections.Skills || sections.skills || [];
    const skillLines = skillsSection
        .filter((sk) => sk.label && sk.details)
        .map((sk) => `- **${sk.label}:** ${sk.details}`);
    if (skillLines.length) {
        bodyParts.push(`## Technical Expertise\n\n${skillLines.join("\n")}`);
    }

    const md = `---\n${frontmatter}\n---\n\n${bodyParts.join("\n\n")}\n`;
    fs.writeFileSync(CV_MD_OUT, md, "utf8");
    console.log(`Synced ${path.relative(ROOT, CV_MD_OUT)} from ${path.relative(ROOT, EN_YAML_PATH)}`);
}

const scholar = loadScholarMetrics();
const runner = findRenderCVRunner();

const enDoc = loadPreparedCvDoc(EN_YAML_PATH, scholar);
buildPdf(enDoc, { sourceYamlPath: EN_YAML_PATH, pdfOutPath: EN_PDF_OUT, runner });
syncWebsiteCvMarkdown(enDoc);

if (fs.existsSync(ZH_YAML_PATH)) {
    const zhDoc = loadPreparedCvDoc(ZH_YAML_PATH, scholar);
    buildPdf(zhDoc, { sourceYamlPath: ZH_YAML_PATH, pdfOutPath: ZH_PDF_OUT, runner });
}
