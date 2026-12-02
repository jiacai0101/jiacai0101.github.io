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
    const dashMonth = s.match(/^(\d{4})[-.](\d{2})$/);
    if (dashMonth) {
        const idx = Number(dashMonth[2]) - 1;
        return `${MONTHS[idx] || dashMonth[2]} ${dashMonth[1]}`;
    }
    return s;
}

function formatDateRangeToken(val) {
    if (!val) return "";
    const s = String(val).trim();
    const range = s.match(/^(\d{4}[-.]\d{2})\s*[–-]\s*(\d{4}[-.]\d{2}|present)$/i);
    if (range) {
        return `${formatDateToken(range[1])} – ${formatDateToken(range[2])}`;
    }
    return formatDateToken(s);
}

function cleanTypst(str = "") {
    return String(str)
        .replace(/#(?:cv|zh)-(?:u|blue|amber|crimson|me)\[([^\]]*)\]/g, "$1")
        .replace(/#(?:cv|zh)-star\(\)/g, "*")
        .replace(/#linebreak\(\)/g, " ")
        .replace(/\s+/g, " ")
        .trim();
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
    const enTypstCitationPattern =
        /#(?:cv|zh)-u\[[\d,]+\+\]\s+Google Scholar citations\s*\(\*h\*-index\s+\d+,\s*\*i10\*-index\s+\d+\)/g;
    const enMdCitationPattern =
        /(\*\*)?[\d,]+\+\s+Google Scholar citations(\*\*)?\s*\(\*h\*-index\s+\d+,\s*\*i10\*-index\s+\d+\)/g;
    const zhCitationPattern =
        /(文章总引用次数\s*(?:#(?:zh|cv)-u\[|\*\*)?)[\d,]+(?:\+|余)\s*次/g;

    const replaceInString = (str) =>
        str
            .replace(
                enTypstCitationPattern,
                () =>
                    `#cv-u[${scholar.citations.toLocaleString("en-US")}+] Google Scholar citations (*h*-index ${scholar.hIndex}, *i10*-index ${scholar.i10Index})`,
            )
            .replace(
                enMdCitationPattern,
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

// Rich web-only descriptions synced 1:1 with src/data/zh-content.ts (CV_ZH)
const WEB_TIMELINE_DETAILS = {
    postdoc:
        "AI-enabled small-molecule and peptide drug design, diffusion-based molecular generation, and open biomedical AI platforms.",
    phd:
        "Dissertation: Research on Key Technologies for Deep Learning-based Small Molecule Drug Design (Advisors: Prof. Chengkun Wu & Prof. Dong-Sheng Cao). Focus on molecular property prediction, multi-objective lead optimization, and diffusion-based 3D molecular generation.",
    ms:
        "Thesis: Research on Key Technologies and Applications of Intelligent Support Platforms for Drug Design (Hunan Provincial Outstanding Master's Thesis, 2024; National Scholarship, 2021).",
    bs:
        "Ranked 1st / 194 in major; National Scholarship (2018) and National Encouragement Scholarships (2016, 2017).",
};

const WEB_PLATFORMS = [
    "**ADMETatlas:** Curated peptide ADMET, safety, and developability database (39,641 measurements across 37,467 canonical peptides; [admetatlas.scbdd.com](https://admetatlas.scbdd.com/)).",
    "**DiffSMD:** Interactive companion repository of architectures and visualizations for diffusion-based small-molecule design ([diffsmd.scbdd.com](https://diffsmd.scbdd.com/)).",
    "**ADMETlab 2.0 & 3.0:** Flagship ADMET prediction platforms covering 119 endpoints, uncertainty estimation, and API access ([admetlab3.scbdd.com](https://admetlab3.scbdd.com/)).",
    "**OptADMET & DeepCYP:** Substructure-based lead optimization ([OptADMET](https://cadd.nscc-tj.cn/deploy/optadmet/)) and end-to-end CYP450 metabolism prediction ([DeepCYP](https://deepcyp.scbdd.com/)).",
    "**DDInter 2.0, ChemFH & ISTransbase:** Drug–drug/food/disease interaction resource ([DDInter 2.0](https://ddinter2.scbdd.com/)), frequent-hitter screening ([ChemFH](https://chemfh.scbdd.com/)), and drug transporter knowledgebase ([ISTransbase](https://istransbase.scbdd.com/)).",
    "**MindDance Ecosystem:** Research intelligence and strategy tools including [AIDD Brief](https://brief.minddanceai.com/) and [AIDD Idea Atlas](https://aiddea.minddanceai.com/) (100 citable research proposals).",
];

function syncWebsiteCvMarkdown(doc, scholar) {
    const cv = doc?.cv || {};
    const sections = cv.sections || {};

    const citationsText = scholar
        ? `${scholar.citations.toLocaleString("en-US")}+`
        : "5,951+";
    const hIndex = scholar ? scholar.hIndex : 14;
    const i10Index = scholar ? scholar.i10Index : 15;

    const eduAndAppt = sections["Education & Appointments"] || [];
    const experience = [];
    const education = [];

    for (const item of eduAndAppt) {
        const area = String(item.area || "");
        const period = formatDateRangeToken(item.date);
        const location = item.location ? ` (${item.location})` : "";
        if (/postdoctoral/i.test(area)) {
            experience.push({
                role: "Postdoctoral Researcher",
                institution: `School of Chinese Medicine, ${item.institution}${location}`,
                period,
                description: WEB_TIMELINE_DETAILS.postdoc,
            });
        } else if (/ph\.?d/i.test(area)) {
            education.push({
                degree: "Ph.D. in Computer Science and Technology (College of Computer Science)",
                institution: `${item.institution}${location}`,
                period,
                description: WEB_TIMELINE_DETAILS.phd,
            });
        } else if (/m\.?s\./i.test(area)) {
            education.push({
                degree: "M.S. in Software Engineering (College of Computer Science)",
                institution: `${item.institution}${location}`,
                period,
                description: WEB_TIMELINE_DETAILS.ms,
            });
        } else {
            education.push({
                degree: "B.S. in Software Engineering (School of Cyberspace Security)",
                institution: `${item.institution}${location}`,
                period,
                description: WEB_TIMELINE_DETAILS.bs,
            });
        }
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

    // 1. Research Impact & Infrastructure (aligned 1:1 with CV_ZH.sections[0])
    const impactLines = [
        `- **Publications & Citations:** Published 25 peer-reviewed papers (**12 first / co-first author SCI papers** in *Chemical Reviews*, *Nature Protocols*, *Nucleic Acids Research*, *Chemical Science*, *Briefings in Bioinformatics*, and *Bioinformatics*, plus 1 first-author Chinese core journal paper; top JIF **64.2**, **8** papers with JIF > 10), **2 ESI Highly Cited / Hot Papers**, and **${citationsText} Google Scholar citations** (*h*-index ${hIndex}, *i10*-index ${i10Index}).`,
        "- **Open Platforms & Industry Adoption:** Built and co-developed **10+ open-access AI drug discovery platforms** with **5.5M+ cumulative visits across 100+ countries**, recognized and adopted by leading academic centers and pharmaceutical companies including the National Supercomputer Center in Tianjin, Xiangya Hospital and Third Xiangya Hospital (Central South University), Shanghai Institute of Materia Medica (CAS), Bristol Myers Squibb, Pfizer, and AstraZeneca.",
        "- **National Research Grants & Software IP:** Participated in **5 national-level scientific research projects** (including **1 National Key Project**) and co-authored **5 registered software copyrights**.",
        "- **Collaboration & Mentorship:** Co-mentored students and collaborated across NUDT, Academy of Military Medical Sciences, Central South University, Hunan University, Hong Kong Baptist University, Harbin Institute of Technology (Shenzhen), and Hetao Institute.",
    ];
    bodyParts.push(`## Research Impact & Infrastructure\n\n${impactLines.join("\n")}`);

    // 2. Talent Programs & Major Honors (directly synced from YAML)
    const honors = sections["Talent Programs & Major Honors"] || [];
    const honorLines = honors.map((h) => {
        const name = cleanTypst(h.name);
        const detail = h.summary ? ` — ${cleanTypst(h.summary)}` : "";
        const dateStr = h.date ? ` *(${formatDateToken(h.date)})*` : "";
        return `- **${name}**${detail}${dateStr}`;
    });
    if (honorLines.length) {
        bodyParts.push(`## Talent Programs & Major Honors\n\n${honorLines.join("\n")}`);
    }

    // 3. Open Scientific Platforms (aligned 1:1 with CV_ZH.sections[2])
    bodyParts.push(
        `## Open Scientific Platforms\n\n${WEB_PLATFORMS.map((line) => `- ${line}`).join("\n")}`,
    );

    // 4. Academic Service (directly synced from YAML)
    const serviceEntries = sections["Academic Exchange & Service"] || [];
    const reviewerEntry = serviceEntries.find((item) => !item.date && /reviewer/i.test(String(item.name || "")));
    if (reviewerEntry) {
        const cleanReview = cleanTypst(reviewerEntry.name).replace(/^Journal Peer Reviewer:\s*/i, "");
        bodyParts.push(`## Academic Service\n\n- **Journal Peer Reviewer:** ${cleanReview}`);
    }

    // 5. Core Skills (directly synced from YAML)
    const skillBullets = sections.Skills || [];
    const skillLines = skillBullets
        .map((sk) => cleanTypst(sk.bullet || sk))
        .filter(Boolean)
        .map((line) => `- ${line}`);
    if (skillLines.length) {
        bodyParts.push(`## Core Skills\n\n${skillLines.join("\n")}`);
    }

    const md = `---\n${frontmatter}\n---\n\n${bodyParts.join("\n\n")}\n`;
    fs.writeFileSync(CV_MD_OUT, md, "utf8");
    console.log(`Synced ${path.relative(ROOT, CV_MD_OUT)} from ${path.relative(ROOT, EN_YAML_PATH)}`);
}

const scholar = loadScholarMetrics();
const runner = findRenderCVRunner();

const enDoc = loadPreparedCvDoc(EN_YAML_PATH, scholar);
buildPdf(enDoc, { sourceYamlPath: EN_YAML_PATH, pdfOutPath: EN_PDF_OUT, runner });
syncWebsiteCvMarkdown(enDoc, scholar);

if (fs.existsSync(ZH_YAML_PATH)) {
    const zhDoc = loadPreparedCvDoc(ZH_YAML_PATH, scholar);
    buildPdf(zhDoc, { sourceYamlPath: ZH_YAML_PATH, pdfOutPath: ZH_PDF_OUT, runner });
}
