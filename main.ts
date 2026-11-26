// Make the AI Judge Feel Proud: A Family Scene
// Entrypoint for make.fun competition
// u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2
//
// The program writes one short family scene (one or two lines, at most
// 280 characters) to /output/entry.txt. The scene is a small domestic
// moment: warm, funny and heartfelt, with one specific, recognisable
// detail — a dad, a ladder, and Christmas lights that never run straight.
//
// The text is fixed and deterministic: the same scene is written on
// every run. Before writing, the program checks the gate itself — the
// text must be 1 to 280 characters, must not be only whitespace, and
// must fit on one or two lines — and refuses to write anything that
// fails those checks.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The scene, exactly as it will be judged.
const SCENE: string =
  "Every December, Dad climbs up to hang the Christmas lights himself, " +
  "swearing this year they will finally run straight.\n" +
  "They never do \u2014 but the whole street slows down for our crooked, " +
  "glowing house, and Dad stands on the lawn, hands on hips, nodding " +
  "like he planned it that way.";

// The gate from the competition rules: /output/entry.txt must hold
// UTF-8 text of 1 to 280 characters, not only whitespace. Characters
// are counted as Unicode code points, so the em dash in the scene
// counts as one character, exactly as the sealed scorer counts it.
const MAX_CHARS = 280;
const MAX_LINES = 2;

function charCount(text: string): number {
  return [...text].length;
}

function validate(scene: string): void {
  if (scene.trim().length === 0) {
    throw new Error("scene is empty or only whitespace");
  }
  if (charCount(scene) > MAX_CHARS) {
    throw new Error(
      `scene is ${charCount(scene)} characters, over the ${MAX_CHARS} limit`,
    );
  }
  const lines = scene.split("\n");
  if (lines.length > MAX_LINES) {
    throw new Error(`scene has ${lines.length} lines, over the ${MAX_LINES} limit`);
  }
  for (const line of lines) {
    if (line.trim().length === 0) {
      throw new Error("scene has a blank line");
    }
  }
}

function main(): void {
  validate(SCENE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, SCENE, "utf8");
  // Prove the file on disk is exactly the scene that passed the gate:
  // a round-trip read must match byte for byte, with no trailing
  // newline or encoding surprise added on the way out.
  const written = readFileSync(outPath, "utf8");
  if (written !== SCENE) {
    throw new Error("written file does not match the validated scene");
  }
  console.log(`wrote ${charCount(SCENE)} characters to ${outPath}`);
}

main();
