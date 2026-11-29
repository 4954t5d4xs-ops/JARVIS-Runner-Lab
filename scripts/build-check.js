const fs = require("node:fs");
const path = require("node:path");

const required = [
  "package.json",
  "tests/runner.test.js",
  ".github/workflows/runner-diagnostics.yml"
];

const missing = required.filter((file) => !fs.existsSync(path.resolve(file)));
if (missing.length) {
  console.error(`Missing required files: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("Runner Lab structure check passed.");
