import { mkdirSync, writeFileSync } from "node:fs";

// Revised: flickering screen named, and the last request is forgiveness
// for the one tab still playing a video nobody can locate.
const lastWords =
  "At 1% and flickering, my last request: find which of my 47 tabs is playing that video, and tell it I forgive it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
