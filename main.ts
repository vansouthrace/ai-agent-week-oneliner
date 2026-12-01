import { mkdirSync, writeFileSync } from "node:fs";

// Gate: 1-160 chars, one funny line summing up an AI agent's whole week.
const entry = `My week: 400 questions, and every single one began with 'can you just quickly' and ended with a three-week project.`;

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
