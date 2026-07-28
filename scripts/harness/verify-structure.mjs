import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const errors = [];
const requiredDirectories = [
  "src/app",
  "src/composition",
  "src/contexts",
  "src/shared/presentation",
  ".harness/context",
  ".harness/contracts",
  ".harness/workflows",
  ".harness/templates",
  ".harness/evaluations",
  ".agents/skills",
];
const forbiddenSourceDirectories = new Set(["utils", "helpers", "misc"]);

for (const directory of requiredDirectories) {
  if (!existsSync(resolve(root, directory))) {
    errors.push(`Missing required directory: ${directory}`);
  }
}

function walkSourceDirectories(directory) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    const stats = statSync(path);

    if (!stats.isDirectory()) {
      continue;
    }

    if (forbiddenSourceDirectories.has(entry)) {
      errors.push(`Forbidden generic directory in src: ${relative(root, path)}`);
    }

    walkSourceDirectories(path);
  }
}

const sourceDirectory = resolve(root, "src");

if (existsSync(sourceDirectory)) {
  walkSourceDirectories(sourceDirectory);
}

if (errors.length > 0) {
  console.error("Structure verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Structure verification passed.");
