// One Packet, One Genius Upgrade — make.fun bounty entry.
// Writes one vivid sentence naming the single best real-world upgrade
// for a packet of instant noodles to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Bloom the spice sachet in foaming brown butter with smashed garlic, then splash in black vinegar so the noodles drink up a nutty, tangy gloss that tastes like a night-market stall.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const sentences = (text.match(/[.!?]+/g) ?? []).length;
  const problems: string[] = [];
  if (chars < 1 || chars > 180) problems.push(`char count ${chars} outside 1-180`);
  if (text.trim().length === 0) problems.push("only white space");
  if (sentences !== 1) problems.push(`${sentences} sentences, expected exactly 1`);
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, 1 sentence, UTF-8`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...LINE].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
