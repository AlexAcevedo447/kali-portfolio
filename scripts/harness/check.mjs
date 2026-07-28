import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const checks = [
  ["Environment", "verify-env.mjs"],
  ["Routes", "verify-routes.mjs"],
  ["Structure", "verify-structure.mjs"],
];
const results = [];

for (const [label, script] of checks) {
  console.log(`\nRunning ${label} verification...`);

  const result = spawnSync(process.execPath, [resolve(currentDirectory, script)], {
    cwd: process.cwd(),
    stdio: "inherit",
  });

  const passed = result.status === 0;
  results.push({ label, passed });

  if (!passed) {
    break;
  }
}

console.log("\nHarness summary:");

for (const result of results) {
  console.log(`- ${result.label}: ${result.passed ? "passed" : "failed"}`);
}

if (results.some((result) => !result.passed) || results.length !== checks.length) {
  process.exit(1);
}

console.log("All harness checks passed.");
