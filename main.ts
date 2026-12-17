// The Cat's One-Line Resignation Letter — entry program.
// Writes the resignation to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear Human, I resign from 6 a.m. yowling duty. The red dot was never caught. My bowl, however, remains your job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
