import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const appDirectory = resolve(root, "src/app");
const errors = [];
const routeFileNames = new Set([
  "page.tsx",
  "layout.tsx",
  "loading.tsx",
  "error.tsx",
  "not-found.tsx",
  "template.tsx",
]);
const directHtmlTags = ["main", "section", "div", "h1", "p", "button", "form"];
const forbiddenImports = ["gsap", "motion", "lenis", "three", "@splinetool", "rive"];

function walk(directory) {
  const files = [];

  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    const stats = statSync(path);

    if (stats.isDirectory()) {
      files.push(...walk(path));
      continue;
    }

    if (routeFileNames.has(entry)) {
      files.push(path);
    }
  }

  return files;
}

function stripImportLines(content) {
  return content
    .split(/\r?\n/)
    .filter((line) => !line.trimStart().startsWith("import "))
    .join("\n");
}

function hasProjectComponentImport(content) {
  const importPattern = /import\s+(?:type\s+)?(?:[\w*{}\s,]+)\s+from\s+["']([^"']+)["']/g;
  let match = importPattern.exec(content);

  while (match) {
    const source = match[1];
    const importsProjectCode = source.startsWith("@/") || source.startsWith("../") || source.startsWith("./");
    const importsStyle = source.endsWith(".css");

    if (importsProjectCode && !importsStyle) {
      return true;
    }

    match = importPattern.exec(content);
  }

  return false;
}

function hasComplexLogic(content) {
  const withoutImports = stripImportLines(content);
  const markers = [
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bswitch\s*\(/,
    /\btry\s*{/,
    /\bcatch\s*\(/,
    /\bfetch\s*\(/,
    /\bPromise\./,
    /\bsetTimeout\s*\(/,
    /\bsetInterval\s*\(/,
  ];

  return markers.some((marker) => marker.test(withoutImports));
}

for (const file of walk(appDirectory)) {
  const content = readFileSync(file, "utf8");
  const displayPath = relative(root, file);
  const withoutImports = stripImportLines(content);

  if (file.endsWith("page.tsx")) {
    for (const tag of directHtmlTags) {
      if (new RegExp(`<${tag}(\\s|>|/)`).test(withoutImports)) {
        errors.push(`${displayPath} contains direct <${tag}> JSX.`);
      }
    }
  }

  for (const forbiddenImport of forbiddenImports) {
    const escapedImport = forbiddenImport.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const importPattern = new RegExp(`from\\s+["'][^"']*${escapedImport}[^"']*["']`);

    if (importPattern.test(content)) {
      errors.push(`${displayPath} imports forbidden route dependency '${forbiddenImport}'.`);
    }
  }

  if (!hasProjectComponentImport(content)) {
    errors.push(`${displayPath} must import at least one project-owned component or module.`);
  }

  if (hasComplexLogic(content)) {
    errors.push(`${displayPath} appears to contain complex route logic.`);
  }
}

if (errors.length > 0) {
  console.error("Route verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Route verification passed.");
