import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I raised you, fed you, taught you to drive. Least you can do is pretend my 'turn it off and on' fixed the car.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`Wrote ${line.length} characters to ${out}`);
