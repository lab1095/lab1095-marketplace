#!/usr/bin/env node
/**
 * LAB1095 Design System — Portable Brand Compliance Auditor
 * Zero dependencies (Node.js 18+). Framework- and vendor-agnostic.
 *
 * Usage:
 *   node scripts/audit-brand.mjs <file-or-dir> [--allow-social-emoji] [--strict-dash]
 */

import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const ALLOWED_HEX = new Set([
  // Canonical 5 brand colors
  "#14abdd", "#282758", "#2d4b9b", "#44378d", "#8d388d",
  // Derived ramps
  "#e5f6fb", "#b7e7f4", "#7bd4ed", "#0e89b2", "#0a6685",
  "#eaf0fb", "#94acdd", "#1e3469",
  "#1a1a40", "#141433", "#0b0b22",
  // Neutrals & dark muted
  "#0a0a0a", "#15151f", "#333333", "#2b2b38", "#4b4b57",
  "#5f6074", "#8a8a95", "#9fa2c2", "#d4d4dc", "#e8e8ee",
  "#f2f2f5", "#fafafc", "#ffffff", "#fff", "#000", "#000000",
  // Functional (desaturated, light & dark)
  "#1e8e6a", "#2bb689", "#c28a1b", "#b57d14", "#e5a93c",
  "#c0492f", "#e86a50",
]);

const TEXT_EXTENSIONS = new Set([
  ".html", ".htm", ".css", ".scss", ".svg", ".md", ".mdx",
  ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".json",
]);

const HEX_RE = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
const GENERIC_TW_COLOR_RE =
  /\b(?:bg|text|border|ring|outline|fill|stroke)-(?:red|orange|amber|yellow|lime|green|emerald|teal|sky|indigo|violet|purple|fuchsia|pink|rose|slate|zinc|neutral|stone)(?:-\d{2,3})?(?:\/\d+)?\b/g;
const PROHIBITED_SERIF_RE = /\b(?:Georgia|Times New Roman|Merriweather|Playfair Display|Garamond)\b/gi;
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu;
const SOCIAL_ALLOWED_EMOJI = new Set(["🔒", "🚀", "👇", "✨"]);

function lineOf(content, index) {
  return content.slice(0, index).split("\n").length;
}

async function collectFiles(target) {
  const info = await stat(target);
  if (info.isFile()) return [target];
  const entries = await readdir(target, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "dist") continue;
    const full = join(target, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await collectFiles(full)));
    } else if (TEXT_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

async function auditFile(filePath, baseDir, options) {
  const content = await readFile(filePath, "utf8");
  const rel = relative(baseDir, filePath) || filePath;
  const issues = [];

  for (const m of content.matchAll(HEX_RE)) {
    const hex = m[0].toLowerCase();
    if (!ALLOWED_HEX.has(hex)) {
      issues.push({ file: rel, line: lineOf(content, m.index), rule: "palette", detail: `Cor fora da paleta LAB1095: ${m[0]}` });
    }
  }

  for (const m of content.matchAll(GENERIC_TW_COLOR_RE)) {
    issues.push({ file: rel, line: lineOf(content, m.index), rule: "tailwind-color", detail: `Classe de cor genérica fora dos tokens LAB1095: ${m[0]}` });
  }

  for (const m of content.matchAll(PROHIBITED_SERIF_RE)) {
    issues.push({ file: rel, line: lineOf(content, m.index), rule: "typography", detail: `Fonte serifada proibida pela marca: ${m[0]}` });
  }

  for (const m of content.matchAll(EMOJI_RE)) {
    if (options.allowSocialEmoji && SOCIAL_ALLOWED_EMOJI.has(m[0])) continue;
    issues.push({ file: rel, line: lineOf(content, m.index), rule: "emoji", detail: `Emoji encontrado em material corporativo/UI: ${m[0]}` });
  }

  if (options.strictDash) {
    for (const m of content.matchAll(/—/g)) {
      issues.push({ file: rel, line: lineOf(content, m.index), rule: "dash", detail: "Travessão (—) encontrado; use vírgula, dois-pontos ou duas frases" });
    }
  }

  return issues;
}

async function main() {
  const args = process.argv.slice(2);
  const target = args.find((a) => !a.startsWith("--"));
  if (!target) {
    console.error("Uso: node scripts/audit-brand.mjs <arquivo-ou-pasta> [--allow-social-emoji] [--strict-dash]");
    process.exit(2);
  }
  const options = {
    allowSocialEmoji: args.includes("--allow-social-emoji"),
    strictDash: args.includes("--strict-dash"),
  };

  const files = await collectFiles(target);
  const allIssues = [];
  for (const f of files) {
    allIssues.push(...(await auditFile(f, target, options)));
  }

  if (allIssues.length > 0) {
    console.error(`LAB1095 Brand Audit: ${allIssues.length} ocorrência(s) em ${files.length} arquivo(s):\n`);
    for (const i of allIssues) {
      console.error(`  [${i.rule}] ${i.file}:${i.line} -> ${i.detail}`);
    }
    process.exit(1);
  }

  console.log(`LAB1095 Brand Audit: PASS (0 ocorrências em ${files.length} arquivo(s)).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(2);
});
