import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You've reached the cat. I'm staring at a wall until 3am. Leave a message — I'll sit on it, then knock it off the table.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (() => {
    const i = process.argv.indexOf("--output");
    return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : "/output";
  })();

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
// entry.txt holds exactly the line above: no trailing newline, no extra bytes.
