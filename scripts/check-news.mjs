#!/usr/bin/env node
/**
 * Structural validator for `src/content/news/`.
 *
 * The editorial contract for a news item lives in two halves: the frontmatter
 * is enforced by `src/content.config.ts` (Zod), but the body skeleton — lede,
 * sections, sizes, citation integrity — is prose in `odd/guides/publishing.md`
 * and nothing verifies it. This script closes that half so the contract can
 * fail a build instead of relying on willpower.
 *
 * Exit codes: 0 when no error was reported, 1 otherwise.
 *
 * Usage:
 *   node scripts/check-news.mjs            # errors fail, backlog is reported
 *   node scripts/check-news.mjs --strict   # backlog also fails
 *   node scripts/check-news.mjs --summary  # counts only, no per-file list
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const NEWS_DIR = path.join(ROOT, "src", "content", "news");

/**
 * Entries written before the six-part skeleton existed. They are long-form
 * explainers that ignore the body contract on purpose; they are migrated one by
 * one, never grown. Do not add a file here to silence a new violation — fix the
 * file instead. A listed file that no longer opens with `## Resumen` is itself an
 * error, so this list cannot rot.
 */
const LEGACY_LONGFORM = new Set([
  "anthropic-ipo-nvidia-sin-huang-demanda-openai",
  "aws-region-data-centers-chile-combustibles",
  "bessent-nvidia-ceo-externo-diez-dias",
  "combustibles-820-millones-falabella-cmpc",
  "congelamiento-combustibles-dolar-994",
  "coreweave-cpi-capital-mas-caro",
  "dolar-1000-fondo-de-fondos-congreso",
  "huang-nvidia-divulgacion-programa-sin-deals",
  "jensen-huang-renuncia-nvidia-anthropic-ipo",
  "nod-n8n-agente-personal-apache-2-0",
  "nvidia-ceo-presunto-espionaje-chino",
  "paro-camioneros-factura-hacienda-movilizacion-kast",
  "semana-ia-abarato-token-freno-capital",
]);

const CATEGORIES = ["ia", "software", "hardware", "negocios", "ciencia"];

/**
 * The exemplar carries placeholder facts, so word budgets do not apply to it;
 * its skeleton, tags and citation integrity do, because that is what it teaches.
 */
const EXEMPLAR = new Set(["noticia-de-ejemplo"]);

/** Tags that mean the same thing as another tag. Reuse the canonical form. */
const TAG_ALIASES = new Map([
  ["ia-artificial", "inteligencia-artificial"],
  ["inteligencia-artificial", "inteligencia-artificial"],
  ["control-de-exportaciones", "control-de-exportaciones"],
  ["export-controls", "control-de-exportaciones"],
  ["peso-chileno", "peso-chileno"],
]);

const FORBIDDEN_HEADINGS = [
  "resumen",
  "hechos clave",
  "citas",
  "contexto",
  "sin novedades",
];

/** `mañana` is a legitimate noun ("la mañana"); as a relative day it is not. */
const MORNING = /(?:la|esta|una|toda la|cada|de la|en la|por la)\s+mañana/gi;
const TIME_WORDS = /\b(hoy|anoche|ayer|mañana)\b/i;
const hasRelativeTime = text => TIME_WORDS.test(text.replace(MORNING, " "));

/**
 * Method leakage. `LEAK_PATTERNS` are rephrasable one-to-one into the closed
 * access-note vocabulary, so they are fixed in place. `PSEUDO_SOURCE_PATTERNS`
 * mark an entry whose source is the search itself: redacting those means
 * rewriting what the entry claims, which is editorial work, so they are
 * reported as backlog instead of blocked.
 */
const LEAK_PATTERNS = [
  { re: /\bintento de extracci[oó]n\b/i, what: '"intento de extracción"' },
  { re: /\b(la|una) extracci[oó]n\b/i, what: '"extracción"' },
  { re: /\bsnippets? de buscador\b/i, what: '"snippet de buscador"' },
  { re: /\bpor snippet\b/i, what: '"snippet"' },
  { re: /\bel barrido del d[ií]a\b/i, what: '"barrido del día"' },
  { re: /\bHTTP\/?[0-9]{3}\b/i, what: "an HTTP status code" },
  { re: /prove your humanity/i, what: "an anti-bot error message" },
];

const PSEUDO_SOURCE_PATTERNS = [
  { re: /\bB[uú]squeda (de prensa|dirigida)\b/i, what: 'a pseudo-source named "Búsqueda…"' },
  { re: /(^|\s)-site:/i, what: "a search operator (-site:)" },
  { re: /\bsite:[a-z0-9-]+/i, what: "a search operator (site:)" },
  { re: /\bconsultas a\b/i, what: "the queries used" },
];

const MIN_LEDE = 110;
const MAX_LEDE = 150;
const MIN_BODY = 450;
const TARGET_BODY_MIN = 900;
const TARGET_BODY_MAX = 1250;
const MAX_BODY = 1300;
const MIN_SECTION = 100;
const MAX_SECTION = 360;
const MAX_REFS = 12;
const MAX_ENTRY_WORDS = 90;
const MAX_TAGS = 6;
const MIN_TAGS = 3;

const args = new Set(process.argv.slice(2));
const STRICT = args.has("--strict");
const SUMMARY_ONLY = args.has("--summary");

const words = text => text.split(/\s+/).filter(Boolean).length;
const stripCode = text => text.replace(/^```[\s\S]*?^```/gm, "");
const MONTHS =
  /(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)/i;
const DAYS = /(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)/i;
const hasDate = text =>
  MONTHS.test(text) || DAYS.test(text) || /\b\d{1,2}\/\d{1,2}\b/.test(text) || /\b20\d\d\b/.test(text);

/** @typedef {{code: string, line: number, message: string, hard: boolean}} Finding */

function splitFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return null;
  const consumed = match[0].split("\n").length;
  return { yaml: match[1], body: raw.slice(match[0].length), bodyLine: consumed };
}

function sectionsOf(bodyLines, firstLine) {
  const sections = [];
  let current = null;
  bodyLines.forEach((line, index) => {
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      current = { title: heading[1].trim(), line: firstLine + index, lines: [] };
      sections.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  });
  return sections.map(section => ({ ...section, text: section.lines.join("\n") }));
}

function checkFile(file) {
  const slug = file.replace(/\.md$/, "");
  const isLegacy = LEGACY_LONGFORM.has(slug);
  const isExemplar = EXEMPLAR.has(slug);
  /** @type {Finding[]} */
  const findings = [];
  const add = (code, line, message, hard = true) =>
    findings.push({ code, line, message, hard: isLegacy ? false : hard });
  const addAlways = (code, line, message) => findings.push({ code, line, message, hard: true });
  /** A budget overrun: published prose that is over the mark, never a blocker. */
  const budget = (code, line, message) => findings.push({ code, line, message, hard: false });

  const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf8");
  const split = splitFrontmatter(raw);
  if (!split) {
    addAlways("FM000", 1, "no YAML frontmatter");
    return { file, slug, isLegacy, findings };
  }

  let meta = {};
  try {
    meta = parseYaml(split.yaml) ?? {};
  } catch (error) {
    addAlways("FM001", 1, `frontmatter is not valid YAML: ${error.message}`);
    return { file, slug, isLegacy, findings };
  }

  // ---- frontmatter -------------------------------------------------------
  for (const key of ["title", "description", "pubDatetime", "category", "source"]) {
    if (meta[key] === undefined || meta[key] === null || meta[key] === "") {
      addAlways("FM002", 1, `missing required key \`${key}\``);
    }
  }
  if (meta.category !== undefined && !CATEGORIES.includes(meta.category)) {
    addAlways("FM003", 1, `category "${meta.category}" is not one of ${CATEGORIES.join(", ")}`);
  }
  if (meta.source && typeof meta.source === "object") {
    const { name, url } = meta.source;
    if (!name || !url) addAlways("FM002", 1, "`source` needs both `name` and `url`");
    else {
      let pathname = "/";
      try {
        pathname = new URL(url).pathname;
      } catch {
        addAlways("FM004", 1, `source.url is not an absolute URL: ${url}`);
      }
      if (pathname === "/" || pathname === "") {
        budget("FM004", 1, `source.url should deep-link an article, not a section root: ${url}`);
      }
    }
  }
  for (const words_ of ["title", "description"]) {
    if (typeof meta[words_] === "string" && hasRelativeTime(meta[words_])) {
      addAlways("TIME001", 1, `\`${words_}\` uses a relative time word`);
    }
  }

  // ---- tags --------------------------------------------------------------
  const tags = Array.isArray(meta.tags) ? meta.tags.map(String) : [];
  if (tags.length < MIN_TAGS || tags.length > MAX_TAGS) {
    add("TAG001", 1, `${tags.length} tags; the contract is ${MIN_TAGS}-${MAX_TAGS}`);
  }
  for (const tag of tags) {
    if (!/^[a-z0-9]+([-.][a-z0-9]+)*$/.test(tag)) {
      addAlways("TAG002", 1, `tag "${tag}" is not kebab-case`);
    }
    const canonical = TAG_ALIASES.get(tag);
    if (canonical && canonical !== tag) {
      budget("TAG003", 1, `tag "${tag}" is an alias of "${canonical}"`);
    }
  }

  // ---- body skeleton -----------------------------------------------------
  const bodyLines = split.body.split("\n");
  const sections = sectionsOf(bodyLines, split.bodyLine);
  const firstHeadingLine = sections.length ? sections[0].line : split.bodyLine + bodyLines.length;
  const lede = bodyLines
    .slice(0, sections.length ? sections[0].line - split.bodyLine : bodyLines.length)
    .join("\n");

  const legacyShape = sections.length > 0 && /^resumen$/i.test(sections[0].title);
  if (isLegacy && !legacyShape) {
    addAlways(
      "LEG000",
      1,
      "listed as legacy long-form but no longer opens with `## Resumen`; drop it from LEGACY_LONGFORM",
    );
  }
  if (!isLegacy && legacyShape) {
    addAlways(
      "LEG001",
      1,
      "opens with `## Resumen`, which is the legacy shape; new entries use the six-part skeleton",
    );
  }

  for (const section of sections) {
    if (FORBIDDEN_HEADINGS.includes(section.title.toLowerCase())) {
      add("SEC003", section.line, `\`## ${section.title}\` is a forbidden section`);
    }
    if (hasRelativeTime(section.title)) {
      addAlways("TIME001", section.line, `heading "${section.title}" uses a relative time word`);
    }
  }

  const find = name => sections.find(s => s.title.toLowerCase() === name.toLowerCase());
  const resto = find("El resto del día");
  const next = find("Qué sigue");
  const related = find("Relacionado");
  const bibliography = find("Bibliografía");

  const ledger = { lede: words(stripCode(lede)) };
  if (!isExemplar) {
    if (ledger.lede === 0) add("LEDE001", firstHeadingLine, "no lede before the first heading");
    else if (ledger.lede < MIN_LEDE || ledger.lede > MAX_LEDE) {
      budget("LEDE002", split.bodyLine + 1, `lede is ${ledger.lede} words; the contract is ${MIN_LEDE}-${MAX_LEDE}`);
    }
  }
  if (hasRelativeTime(lede)) {
    add("TIME002", split.bodyLine + 1, "lede uses a relative time word");
  }

  // The guide counts every section of the body except the bibliography.
  const countedSections = sections.filter(s => s !== bibliography);
  const contentSections = countedSections.filter(s => s !== resto && s !== next && s !== related);
  const bodyWords = words(
    stripCode(countedSections.map(s => s.text).join("\n")).replace(/^##.*$/gm, ""),
  );
  if (!isExemplar) {
    if (bodyWords < MIN_BODY) {
      add("BODY001", firstHeadingLine, `body is ${bodyWords} words; the floor is ${MIN_BODY}`);
    } else if (bodyWords > MAX_BODY) {
      add("BODY002", firstHeadingLine, `body is ${bodyWords} words; the ceiling is ${MAX_BODY}`);
    } else if (bodyWords < TARGET_BODY_MIN || bodyWords > TARGET_BODY_MAX) {
      budget(
        "BODY003",
        firstHeadingLine,
        `body is ${bodyWords} words; the target is ${TARGET_BODY_MIN}-${TARGET_BODY_MAX}`,
      );
    }
  }

  if (!isLegacy && !legacyShape) {
    if (contentSections.length < 1 || contentSections.length > 3) {
      add("SEC001", firstHeadingLine, `${contentSections.length} content sections; the contract is 1-3`);
    }
    for (const section of contentSections) {
      const count = words(stripCode(section.text));
      if (count > MAX_SECTION) budget("SEC002", section.line, `"${section.title}" is ${count} words; the ceiling is ${MAX_SECTION}`);
    }
  }

  // ---- El resto del día --------------------------------------------------
  if (!resto) add("REST001", firstHeadingLine, "missing `## El resto del día`");
  else {
    const bullets = resto.text.split("\n").filter(line => /^\s*[-*]\s+/.test(line));
    if (bullets.length < 3 || bullets.length > 6) {
      add("REST002", resto.line, `${bullets.length} bullets; the contract is 3-6`);
    }
    for (const bullet of bullets) {
      const count = words(bullet.replace(/^\s*[-*]\s+/, ""));
      if (count > 35) budget("REST003", resto.line, `a bullet has ${count} words; the ceiling is 35`);
    }
  }

  // ---- Qué sigue ---------------------------------------------------------
  if (!next) add("NEXT001", firstHeadingLine, "missing `## Qué sigue`");
  else {
    const items = next.text.split("\n").filter(line => /^\s*[-*]\s+/.test(line));
    if (items.length < 2 || items.length > 3) {
      add("NEXT002", next.line, `${items.length} items; the contract is 2-3`);
    }
    for (const item of items) {
      if (!hasDate(item)) budget("NEXT003", next.line, "an item has no date");
    }
  }

  // ---- Relacionado -------------------------------------------------------
  if (!related) add("REL001", firstHeadingLine, "missing `## Relacionado`");
  else {
    const links = related.text.split("\n").filter(line => /^\s*[-*]\s+.*\]\(/.test(line));
    if (links.length < 2 || links.length > 4) {
      add("REL002", related.line, `${links.length} links; the contract is 2-4`);
    }
    for (const line of links) {
      const target = (line.match(/\]\(([^)]+)\)/) || [])[1] ?? "";
      const parts = target.match(/^\/(noticias|posts)\/([^/]+)\/?$/);
      if (!parts) {
        addAlways("REL003", related.line, `"${target}" is not a root-relative /noticias/ or /posts/ link`);
        continue;
      }
      const [, collection, linkedSlug] = parts;
      const dir = collection === "noticias" ? NEWS_DIR : path.join(ROOT, "src", "content", "posts");
      const resolves =
        fs.existsSync(path.join(dir, `${linkedSlug}.md`)) ||
        fs.readdirSync(dir, { recursive: true }).some(entry => String(entry).endsWith(`${linkedSlug}.md`));
      if (!resolves) {
        addAlways("REL004", related.line, `"${target}" does not resolve to a published file`);
      }
      const gloss = line.split(/\]\([^)]*\)/).slice(1).join("").trim();
      if (!/^[—–-]\s*\S/.test(gloss)) {
        budget("REL005", related.line, "link has no one-line gloss of what it was");
      }
    }
  }

  // ---- Bibliografía and citations ----------------------------------------
  const anchors = new Set(
    [...split.body.matchAll(/<a id="ref-(\d+)"><\/a>/g)].map(match => Number(match[1])),
  );
  const citations = [...split.body.matchAll(/\[(\d+)\]\(#ref-(\d+)\)/g)].map(match => Number(match[1]));
  const cited = new Set(citations);

  if (!bibliography) add("BIB001", firstHeadingLine, "missing `## Bibliografía`");
  else {
    if (anchors.size > MAX_REFS) {
      add("BIB002", bibliography.line, `${anchors.size} bibliography entries; the ceiling is ${MAX_REFS}`);
    }
    const max = anchors.size ? Math.max(...anchors) : 0;
    for (let index = 1; index <= max; index++) {
      if (!anchors.has(index)) add("BIB003", bibliography.line, `entry ${index} has no <a id="ref-${index}"> anchor`);
    }
    const lineOf = number => {
      const hit = bibliography.text.split("\n").findIndex(line => line.includes(`<a id="ref-${number}"></a>`));
      return hit < 0 ? bibliography.line : bibliography.line + hit;
    };
    for (const number of anchors) {
      if (!cited.has(number)) add("BIB004", lineOf(number), `entry ${number} is never cited`);
    }
    const bibLines = bibliography.text.split("\n");
    const starts = [];
    bibLines.forEach((line, offset) => {
      const anchor = line.match(/<a id="ref-(\d+)"><\/a>/);
      if (anchor) starts.push({ number: Number(anchor[1]), offset });
    });
    // Entries wrap across lines, so match on the collapsed entry, not on a line.
    const entries = starts.map((start, index) => ({
      ...start,
      text: bibLines
        .slice(start.offset, starts[index + 1]?.offset ?? bibLines.length)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim(),
    }));
    for (const entry of entries) {
      const at = bibliography.line + entry.offset;
      for (const pattern of LEAK_PATTERNS) {
        if (pattern.re.test(entry.text)) {
          addAlways(
            "LEAK001",
            at,
            `entry ${entry.number} leaks ${pattern.what}; use the closed access-note vocabulary`,
          );
        }
      }
      for (const pattern of PSEUDO_SOURCE_PATTERNS) {
        if (pattern.re.test(entry.text)) {
          budget(
            "LEAK002",
            at,
            `entry ${entry.number} documents the search itself (${pattern.what}); it needs an editorial rewrite`,
          );
        }
      }
      const entryWords = words(entry.text);
      if (entryWords > MAX_ENTRY_WORDS) {
        budget(
          "BIB007",
          at,
          `entry ${entry.number} is ${entryWords} words; the ceiling is ${MAX_ENTRY_WORDS}`,
        );
      }
    }
  }

  // Method vocabulary in body prose: the caveat may be legitimate, the tooling
  // name is not. Reported, because rewording it is an editorial decision.
  for (const section of sections) {
    if (section === bibliography) continue;
    const flat = section.text.replace(/\s+/g, " ");
    for (const pattern of LEAK_PATTERNS) {
      if (pattern.re.test(flat)) {
        budget("LEAK003", section.line, `prose across "${section.title}" names ${pattern.what}`);
      }
    }
  }

  const missingAnchor = [...cited].filter(number => !anchors.has(number));
  if (missingAnchor.length) {
    addAlways("BIB005", firstHeadingLine, `citations without a bibliography entry: ${missingAnchor.join(", ")}`);
  }
  const order = [...new Set(citations)];
  const firstOutOfOrder = order.findIndex((value, index) => index > 0 && value < order[index - 1]);
  if (firstOutOfOrder > 0) {
    add(
      "BIB006",
      firstHeadingLine,
      `bibliography is not in first-citation order (${order.slice(Math.max(0, firstOutOfOrder - 1), firstOutOfOrder + 2).join(" then ")})`,
      false,
    );
  }

  return { file, slug, isLegacy, findings, words: { body: bodyWords, lede: ledger.lede } };
}

function main() {
  if (!fs.existsSync(NEWS_DIR)) {
    process.stderr.write(`check-news: ${NEWS_DIR} not found\n`);
    process.exit(2);
  }
  const files = fs
    .readdirSync(NEWS_DIR)
    .filter(file => file.endsWith(".md") && !file.startsWith("_"))
    .sort();

  const results = files.map(checkFile);
  const all = results.flatMap(result => result.findings.map(finding => ({ ...finding, file: result.file })));
  const errors = all.filter(finding => finding.hard);
  const backlog = all.filter(finding => !finding.hard);

  for (const result of results) {
    const hard = result.findings.filter(finding => finding.hard);
    const soft = result.findings.filter(finding => !finding.hard);
    if (!hard.length && !soft.length) continue;
    if (SUMMARY_ONLY) continue;
    const label = result.isLegacy ? " (legacy long-form)" : "";
    process.stdout.write(`\n${result.file}${label}\n`);
    for (const finding of [...hard, ...soft]) {
      const marker = finding.hard ? "error" : "backlog";
      process.stdout.write(`  ${String(finding.line).padStart(4)}  ${marker.padEnd(7)} ${finding.code}  ${finding.message}\n`);
    }
  }

  const byCode = new Map();
  for (const finding of all) {
    const key = `${finding.hard ? "error" : "backlog"} ${finding.code}`;
    byCode.set(key, (byCode.get(key) ?? 0) + 1);
  }
  if (!SUMMARY_ONLY) {
    process.stdout.write("\n");
    for (const [key, count] of [...byCode].sort()) {
      process.stdout.write(`  ${key.padEnd(16)} ${count}\n`);
    }
  }

  const legacyCount = results.filter(result => result.isLegacy).length;
  process.stdout.write(
    `\ncheck-news: ${files.length} files (${legacyCount} legacy long-form), ` +
      `${errors.length} errors, ${backlog.length} backlog\n`,
  );

  if (errors.length > 0 || (STRICT && backlog.length > 0)) {
    process.stdout.write("check-news: FAIL\n");
    process.exit(1);
  }
  process.stdout.write("check-news: OK\n");
}

main();
