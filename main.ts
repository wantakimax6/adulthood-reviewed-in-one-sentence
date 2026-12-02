// Adulthood, Reviewed in One Sentence — entry for the make.fun bounty
// "Adulthood, Reviewed in One Sentence"
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
//
// The program writes one deadpan one-sentence product review of being
// an adult to /output/entry.txt: the smoke alarm only ever chirps its
// low-battery warning at 3 a.m., and the only ladder tall enough to
// reach it is out in the garage. The gate requires UTF-8 text of 1 to
// 160 characters, a single line, so the program checks its own output
// against those limits before it writes anything — including that the
// line carries no leading or trailing white space, and that the review
// stays within the bounty brief's 25-word cap.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const REVIEW =
  "One star: the smoke alarm only ever chirps its low-battery warning at 3 a.m., and the only ladder tall enough is in the garage.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const MAX_WORDS = 25;

async function main(): Promise<void> {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line rule and the 25-word cap the judge's brief asks for.
  if (REVIEW.length < MIN_CHARS || REVIEW.length > MAX_CHARS) {
    throw new Error(
      `Review is ${REVIEW.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 160-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (REVIEW !== REVIEW.trim()) {
    throw new Error(
      "Review must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  const wordCount = REVIEW.trim().split(/\s+/).length;
  if (wordCount > MAX_WORDS) {
    throw new Error(
      `Review is ${wordCount} words, over the ${MAX_WORDS}-word cap.`,
    );
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, REVIEW, "utf8");
  console.log(
    `Wrote ${REVIEW.length} characters (${wordCount} words) to ${outputPath}`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
