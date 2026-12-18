// Writes the judged entry: a Node.js 22 program (standard library only)
// that cleans up a JSON array of records. The gate allows at most 1000
// characters, so the program below is kept compact but readable.
import { mkdirSync, writeFileSync } from "node:fs";

const solution = `// JSON cleanup: first record per id, sorted by numeric id.
// Node.js 22, standard library only.
const fs = require("node:fs");

// Read all of stdin; parse it as one JSON array of records.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass indexing the first record per id: O(n). Map keys use
// SameValueZero, so 0 and -0 are one id, and later duplicates,
// whatever data they carry, never replace the first record.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending id: O(m log m). Comparing with < and >
// (never subtraction or string order) keeps negative and large
// safe-integer ids in numeric order. Records pass through as parsed,
// so every field and field order survives; [] stays [].
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", solution, "utf8");
