import { mkdirSync, writeFileSync } from "node:fs";

const line = "Your sock isn't missing; it's lint-trap royalty now, and I spin like the drum section owes me money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
