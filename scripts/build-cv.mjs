// Automated single-source CV build pipeline:
//   cv/Jiacai_Yi_CV.yaml  -->  public/cv/Jiacai_Yi_CV.pdf (via RenderCV + Typst)
//                         -->  src/content/cv.md          (synced webpage CV)
// Run: npm run cv:build
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import yaml from "js-yaml";

const ROOT = path.resolve(process.cwd());
const YAML_PATH = path.join(ROOT, "cv", "Jiacai_Yi_CV.yaml");
const PDF_OUT = path.join(ROOT, "public", "cv", "Jiacai_Yi_CV.pdf");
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

function logoForInstitution(inst = "") {
    if (/hong kong baptist/i.test(inst)) return "/images/logos/hkbu.png";
    if (/national university of defense/i.test(inst)) return "/images/logos/nudt.png";
    if (/dongguan university/i.test(inst)) return "/images/logos/dgut.png";
    return undefined;
}

function stripMarkdown(str = "") {
    return String(str).replace(/\*\*/g, "").replace(/\*/g, "").trim();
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

function buildPdf() {
    const runner = findRenderCVRunner();
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "rendercv-"));
    const tmpPdf = path.join(tmpDir, "Jiacai_Yi_CV.pdf");
    const tmpTyp = path.join(tmpDir, "Jiacai_Yi_CV.typ");

    const args = [
        ...runner.prefix,
        "render",
        YAML_PATH,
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
        throw new Error(`RenderCV failed with exit code ${res.status}`);
    }

    fs.mkdirSync(path.dirname(PDF_OUT), { recursive: true });
    fs.copyFileSync(tmpPdf, PDF_OUT);
    const size = fs.statSync(PDF_OUT).size;
    fs.rmSync(tmpDir, { recursive: true, force: true });
    console.log(`Built ${path.relative(ROOT, PDF_OUT)} (${size} bytes)`);
}

function syncWebsiteCvMarkdown() {
    const doc = yaml.load(fs.readFileSync(YAML_PATH, "utf8"));
    const cv = doc?.cv || {};
    const sections = cv.sections || {};

    const experience = [];
    for (const item of sections.Appointments || sections.appointments || []) {
        const entry = {
            role: item.position,
            institution: item.company,
            period: formatPeriod(item.start_date, item.end_date),
            ...(logoForInstitution(item.company) ? { logo: logoForInstitution(item.company) } : {}),
            description: (item.highlights || []).map(stripMarkdown).join(" "),
        };
        experience.push(entry);
    }
    for (const item of sections.Education || sections.education || []) {
        const role = item.degree && item.area ? `${item.degree} in ${item.area}` : item.degree || item.area;
        const entry = {
            role,
            institution: item.institution,
            period: formatPeriod(item.start_date, item.end_date),
            ...(logoForInstitution(item.institution) ? { logo: logoForInstitution(item.institution) } : {}),
            description: (item.highlights || []).map(stripMarkdown).join(" "),
        };
        experience.push(entry);
    }

    const frontmatter = yaml
        .dump(
            {
                name: cv.name || "Jiacai Yi",
                title: "Postdoctoral Researcher, Hong Kong Baptist University",
                experience,
            },
            { lineWidth: 1000, quotingType: '"', forceQuotes: false },
        )
        .trimEnd();

    const bodyParts = [];

    // Research Impact & Infrastructure
    const impactLines = [];
    const summaryArr = sections.Summary || sections.summary || [];
    if (summaryArr[1]) impactLines.push(`- **Publications & Citations:** ${summaryArr[1]}`);
    if (summaryArr[2]) impactLines.push(`- **Open Scientific Platforms:** ${summaryArr[2]}`);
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

    // Professional Service
    const serviceSection = sections["Academic Service"] || sections.academic_service || [];
    const serviceItems = serviceSection.filter((x) => x.label && x.details && /reviewer/i.test(x.label));
    if (serviceItems.length) {
        const lines = serviceItems.map((s) => `**${s.label}:** ${s.details}`);
        bodyParts.push(`## Professional Service\n\n${lines.join("\n\n")}`);
    }

    const md = `---\n${frontmatter}\n---\n\n${bodyParts.join("\n\n")}\n`;
    fs.writeFileSync(CV_MD_OUT, md, "utf8");
    console.log(`Synced ${path.relative(ROOT, CV_MD_OUT)} from ${path.relative(ROOT, YAML_PATH)}`);
}

buildPdf();
syncWebsiteCvMarkdown();
