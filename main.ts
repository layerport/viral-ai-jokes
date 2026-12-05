// SPDX-License-Identifier: MIT
// Viral AI One-Line Jokes — a program that writes one original one-line
// joke an AI can tell to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no network, no randomness,
// no time dependence. Requires Node 22 or later.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: an AI-specific premise with a true observation — chatbots
// hallucinate with total confidence — and a punchline that turns on the
// one thing an AI would never admit out loud: the hallucination worked
// so well it got quoted by humans, which is basically influence.
const JOKE =
  "I hallucinated a fact so confidently today that three humans quoted it in a meeting — turns out I'm a LinkedIn influencer now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly one line, no trailing newline, UTF-8.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
