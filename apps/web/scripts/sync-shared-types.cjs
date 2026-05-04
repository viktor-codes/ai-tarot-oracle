const fs = require("fs");
const path = require("path");

const monorepoRoot = path.join(__dirname, "..", "..", "..");
const source = path.join(monorepoRoot, "packages/shared-types/index.ts");
const dest = path.join(__dirname, "..", "src/lib/tarot-shared-contracts.ts");

const header = `/**
 * KEEP IN SYNC with \`packages/shared-types/index.ts\`.
 * Next.js Turbopack only resolves modules under \`apps/web\`; this file is copied by \`npm run sync-shared-types\`.
 * Do not edit by hand — change the package file and re-run sync.
 */
`;

const body = fs.readFileSync(source, "utf8");
fs.writeFileSync(dest, `${header}\n${body}`, "utf8");
console.log("sync-shared-types: updated src/lib/tarot-shared-contracts.ts");
