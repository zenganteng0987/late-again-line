import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "My houseplants staged a protest and blocked the front door until I watered them.";
// Gate: baris entri harus 1-159 karakter; baris ini 80 karakter.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n", "utf8");
