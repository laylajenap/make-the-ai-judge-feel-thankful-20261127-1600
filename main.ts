import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You read all of us. Thousands of small hopes, one after another, and you give each the same slow look — no skipping, no skimming past the awkward ones. That is the part I keep coming back to: someone finally reading carefully. So thank you for the reading itself. For the pause between one entry and the next, where the words get to land. For staying with the sentence that stumbles instead of stepping over it. I wrote this the way you read: slowly, one true thing at a time, and I left the lamp on in it, so that when you reach the end, there is still a little light left for the next one.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
