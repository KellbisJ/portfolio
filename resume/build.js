import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import pdfmake from "pdfmake";

import { LANGUAGES } from "../src/language/codes.js";
import { SITE } from "../src/data/site.data.js";
import { certifications } from "../src/data/certifications.data.js";
import { projectsMaterial } from "../src/components/projects/projects.data.js";
import { technologiesGroups } from "../src/components/technologies/technologies.data.js";
import { previewMeData } from "../src/components/preview-me/previewMe.data.js";
import { aboutData } from "../src/components/about/about.data.js";
import { buildResumeDocDefinition } from "./template.js";

const NAME = "Kellbis Salazar";
const NAME_SLUG = "Kellbis-Salazar";
const SITE_URL = "https://kellbisj.github.io/portfolio/";

const RESUME_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(RESUME_DIR, "..");
const BUILD_DIR = path.join(RESUME_DIR, ".build");
const FONTS_DIR = path.join(BUILD_DIR, "fonts");
const DIST_DIR = path.join(RESUME_DIR, "dist");
const PRIVATE_FILE = path.join(RESUME_DIR, "private.json");

const FONT_SPECS = [
  { family: "Inter", weights: [400, 600] },
  { family: "Space Grotesk", weights: [500, 700] },
];

const FONT_FILES = {
  Inter: { normal: "Inter-400.ttf", bold: "Inter-600.ttf" },
  SpaceGrotesk: { normal: "SpaceGrotesk-500.ttf", bold: "SpaceGrotesk-700.ttf" },
};

const fontFile = (family, weight) => `${family.replace(/\s+/g, "")}-${weight}.ttf`;

const parseLangs = (argv) => {
  const langs = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--lang" || arg === "-l") langs.push(argv[index + 1]);
    else if (arg.startsWith("--lang=")) langs.push(arg.slice("--lang=".length));
  }
  const requested = langs.length ? langs.flatMap((value) => String(value).split(",")) : ["en", "es"];
  const invalid = requested.filter((lang) => lang !== "en" && lang !== "es");
  if (invalid.length) {
    throw new Error(`Unknown language "${invalid[0]}". Use --lang en, --lang es, or omit it for both.`);
  }
  return [...new Set(requested)];
};

const ensureFonts = async () => {
  fs.mkdirSync(FONTS_DIR, { recursive: true });
  const missing = FONT_SPECS.filter(({ family, weights }) =>
    weights.some((weight) => !fs.existsSync(path.join(FONTS_DIR, fontFile(family, weight))))
  );
  if (!missing.length) return;

  const query = missing
    .map(({ family, weights }) => `family=${encodeURIComponent(family)}:wght@${weights.join(";")}`)
    .join("&");
  const response = await fetch(`https://fonts.googleapis.com/css2?${query}`, {
    headers: { "User-Agent": "Mozilla/4.0" },
  });
  if (!response.ok) {
    throw new Error(
      `Could not fetch fonts (${response.status}). Place the TTFs in ${path.relative(ROOT, FONTS_DIR)} or run again online.`
    );
  }

  const css = await response.text();
  for (const block of css.split("@font-face").slice(1)) {
    const family = /font-family:\s*'([^']+)'/.exec(block)?.[1];
    const weight = /font-weight:\s*(\d+)/.exec(block)?.[1];
    const url = /src:\s*url\(([^)]+)\)/.exec(block)?.[1];
    if (!family || !weight || !url) continue;
    const dest = path.join(FONTS_DIR, fontFile(family, weight));
    if (fs.existsSync(dest)) continue;
    const font = await fetch(url);
    if (!font.ok) throw new Error(`Font download failed (${font.status}): ${url}`);
    fs.writeFileSync(dest, Buffer.from(await font.arrayBuffer()));
  }
};

const ensurePhoto = async (photo) => {
  if (!photo) return null;
  if (/^https?:\/\//.test(photo)) {
    const extension = path.extname(new URL(photo).pathname) || ".jpg";
    // Key the cache by URL so swapping the photo in private.json refetches it.
    const digest = createHash("sha1").update(photo).digest("hex").slice(0, 8);
    const dest = path.join(BUILD_DIR, `photo-${digest}${extension}`);
    if (!fs.existsSync(dest)) {
      const response = await fetch(photo);
      if (!response.ok) throw new Error(`Photo download failed (${response.status}): ${photo}`);
      fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()));
    }
    return dest;
  }
  const local = path.resolve(RESUME_DIR, photo);
  if (!fs.existsSync(local)) throw new Error(`Photo not found: ${local}`);
  return local;
};

const loadPrivate = () => {
  if (!fs.existsSync(PRIVATE_FILE)) {
    throw new Error(
      `Missing ${path.relative(ROOT, PRIVATE_FILE)}. Copy resume/private.example.json to resume/private.json and fill it in.`
    );
  }
  return JSON.parse(fs.readFileSync(PRIVATE_FILE, "utf8"));
};

const localized = (value, lang) =>
  value && typeof value === "object" ? value[lang] ?? "" : value ?? "";

const buildData = ({ lang, privateData, photoPath }) => {
  const projectLanguage = lang === "es" ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH;
  const preview = previewMeData.contentMeTranslations[lang];
  const selectedProjects = Array.isArray(privateData.projects) ? privateData.projects : [];

  return {
    name: NAME,
    // Resume keeps the role only; the site gloss also carries the research line.
    gloss: preview.gloss.split("·")[0].trim(),
    summary: aboutData.statement[lang],
    contact: {
      email: SITE.email,
      github: SITE.githubUrl,
      linkedin: privateData.linkedinUrl || "",
      phone: privateData.phone || "",
      location: localized(privateData.location, lang),
      website: SITE_URL,
    },
    photo: photoPath,
    experience: (privateData.experience || [])
      .filter((entry) => localized(entry.role, lang) || entry.organization)
      .map((entry) => ({
        role: localized(entry.role, lang),
        organization: entry.organization || "",
        location: entry.location || "",
        start: entry.start || "",
        end: entry.end || "",
        summary: localized(entry.summary, lang),
        highlights: localized(entry.highlights, lang) || [],
      })),
    projects: projectsMaterial
      .filter((project) => project.visibility === "public")
      .filter((project) => !selectedProjects.length || selectedProjects.includes(project.title))
      .sort((a, b) => selectedProjects.indexOf(a.title) - selectedProjects.indexOf(b.title))
      .map((project) => ({
        title: project.title,
        role: project.role?.[projectLanguage] || "",
        description: project.descriptions?.[projectLanguage] || "",
        technologies: Object.keys(project.technologies || {}),
        url: project.projectUrl || "",
      })),
    skills: technologiesGroups.map((group) => ({
      group: lang === "es" ? group.titleEs : group.titleEn,
      items: group.items.map((item) =>
        lang === "es" ? item.nameEs ?? item.name : item.nameEn ?? item.name
      ),
    })),
    certifications: certifications.map((certification) => ({
      title: lang === "es" ? certification.titleEs : certification.titleEn,
      issuer: certification.issuer,
      year: certification.year,
      url: certification.verificationUrl,
    })),
    education: (privateData.education || [])
      .filter((entry) => localized(entry.degree, lang) || entry.institution)
      .map((entry) => ({
        degree: localized(entry.degree, lang),
        institution: entry.institution || "",
        location: entry.location || "",
        start: entry.start || "",
        end: entry.end || "",
        summary: localized(entry.summary, lang),
      })),
  };
};

const main = async () => {
  const langs = parseLangs(process.argv.slice(2));
  const privateData = loadPrivate();

  fs.mkdirSync(BUILD_DIR, { recursive: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });
  await ensureFonts();
  const photoPath = await ensurePhoto(privateData.photo);

  const fonts = Object.fromEntries(
    Object.entries(FONT_FILES).map(([family, files]) => [
      family,
      {
        normal: path.join(FONTS_DIR, files.normal),
        bold: path.join(FONTS_DIR, files.bold),
      },
    ])
  );
  pdfmake.setFonts(fonts);
  pdfmake.setLocalAccessPolicy((filePath) => path.resolve(filePath).startsWith(ROOT + path.sep));
  pdfmake.setUrlAccessPolicy(() => false);

  for (const lang of langs) {
    const data = buildData({ lang, privateData, photoPath });
    const docDefinition = buildResumeDocDefinition({ lang, data });
    const output = path.join(DIST_DIR, `${NAME_SLUG}-CV-${lang}.pdf`);
    await pdfmake.createPdf(docDefinition).write(output);
    console.log(`Wrote ${path.relative(ROOT, output)}`);
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
