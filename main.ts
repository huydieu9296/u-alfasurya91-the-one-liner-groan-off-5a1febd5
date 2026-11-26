// The One-Liner Groan-Off entry runner.
// Reads entry.txt next to this file, validates it against the bounty gate
// (UTF-8 text, 1-140 characters, exactly one line, not only whitespace),
// and copies it byte-for-byte into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  // Resolve entry.txt relative to this file, never relative to the CWD.
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.txt");

  let raw: Buffer;
  try {
    raw = await readFile(sourcePath);
  } catch (err) {
    fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
  }

  // Decode as strict UTF-8: invalid sequences must fail loudly, not be
  // silently replaced.
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  } catch {
    fail(`${sourcePath} is not valid UTF-8`);
  }

  // Round-trip check: the decoded text must re-encode to the same bytes,
  // so no odd UTF-8 sequence slips through.
  if (!Buffer.from(text, "utf-8").equals(raw)) {
    fail(`${sourcePath} does not round-trip as UTF-8`);
  }

  // Gate: exactly one line, 1-140 characters, not blank, no stray
  // leading/trailing whitespace (a padded line would still pass the gate
  // but reads worse and wastes the economy the judge scores on).
  if (text.includes("\r") || text.includes("\n")) {
    fail("entry must be exactly one line (no CR or LF characters)");
  }
  if (text !== text.trim()) {
    fail("entry must not have leading or trailing whitespace");
  }
  const length = [...text].length;
  if (length < 1 || length > 140) {
    fail(`entry must be 1-140 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    fail("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  await mkdir(outDir, { recursive: true });
  await writeFile(outPath, raw);

  // Verify the output is byte-identical to the source before reporting.
  const back = await readFile(outPath);
  if (!back.equals(raw)) {
    fail(`${outPath} differs from ${sourcePath} after writing`);
  }

  console.log(`wrote ${outPath} (${length} characters, ${raw.length} bytes)`);
  console.log(text);
}

await main();
