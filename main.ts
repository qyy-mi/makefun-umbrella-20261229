import { writeFileSync } from "node:fs";

const excuse =
  "I flipped inside out on purpose: after a hundred drizzles shielding your laptop and your dignity";
const line = excuse + ", that gust was my first chance to see the sky I'd been taking the rain for.";

writeFileSync("/output/entry.txt", line + "\n");
