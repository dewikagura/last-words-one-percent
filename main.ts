import { mkdirSync, writeFileSync } from "node:fs";

// One percent left, and the battery spends it rescuing its owner from
// re-reading the same two-letter text all night.
const entry = "I watched you re-read her 'ok' seventeen times tonight, so I'm ending this conversation for you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
