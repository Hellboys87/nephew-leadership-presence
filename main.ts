import * as fs from "node:fs";
import * as path from "node:path";

// One line to your boss you'd never send (max 200 characters).
// The specific moment: the promotion you earned for five years
// goes to the boss's nephew, rebranded as "leadership presence".
const LINE =
  "Congrats on promoting your nephew over me — five years of my work finally paid off, just for him. Bold calling nepotism 'leadership presence' when he still Slacks me: 'how do I attach a PDF?'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Create the output folder if needed; never delete it.
fs.mkdirSync(outputDir, { recursive: true });

const entryPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(entryPath, LINE + "\n", "utf8");

console.log(LINE);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
