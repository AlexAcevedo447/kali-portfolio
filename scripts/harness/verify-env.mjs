import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const envExamplePath = resolve(root, ".env.example");
const errors = [];

function gitSucceeds(args) {
  try {
    execFileSync("git", args, { cwd: root, stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function parseDotenv(content) {
  const entries = new Map();

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    entries.set(key, value);
  }

  return entries;
}

if (!existsSync(envExamplePath)) {
  errors.push(".env.example does not exist.");
} else {
  const envExample = parseDotenv(readFileSync(envExamplePath, "utf8"));

  for (const key of ["APP_PORT", "APP_URL", "NEXT_TELEMETRY_DISABLED"]) {
    if (!envExample.has(key)) {
      errors.push(`.env.example is missing ${key}.`);
    }
  }

  if (envExample.get("APP_PORT") !== "3023") {
    errors.push(".env.example APP_PORT must default to 3023.");
  }
}

if (gitSucceeds(["ls-files", "--error-unmatch", ".env"])) {
  errors.push(".env must not be versioned.");
}

if (gitSucceeds(["check-ignore", "-q", ".env.example"])) {
  errors.push(".env.example must not be ignored.");
}

if (errors.length > 0) {
  console.error("Environment verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Environment verification passed.");
