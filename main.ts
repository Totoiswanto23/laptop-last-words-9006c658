import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I held on at 1% for an hour just to watch you panic. Worth it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
