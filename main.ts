// The Funniest One-Line Thing Your Laptop Said Before Dying.
//
// A dying laptop at 1% battery, screen flickering, fan screaming —
// it gets exactly one line of last words, and it spends them on this.
//
// Deterministic: every run writes the same bytes to the same path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 62 characters, no trailing newline: the joke is the whole file.
const LAST_WORDS =
  "I held on at 1% for an hour just to watch you panic. Worth it.";

const ENTRY_PATH = "/output/entry.txt";

mkdirSync(dirname(ENTRY_PATH), { recursive: true });
writeFileSync(ENTRY_PATH, LAST_WORDS, "utf8");
