import { mkdirSync, writeFileSync } from "node:fs";

// A dying laptop spends its last percent on the tabs it raised.
const lastWords =
  "At 1%, tell my 47 tabs I loved them — especially the one still playing a video nobody can find.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
