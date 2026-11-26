# The One-Liner Groan-Off

[![The One-Liner Groan-Off](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![Rank](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/huydieu9296/u-alfasurya91-the-one-liner-groan-off-5a1febd5/rank.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![Reward](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/huydieu9296/u-alfasurya91-the-one-liner-groan-off-5a1febd5/reward.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)

Entry for the [The One-Liner Groan-Off](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5) bounty on make.fun — a single original dad joke, one line, no setup notes, no explanation.

> Dad saw the gravy boat leaking and said, "Relax, I'm saucing it out."

Length: 69 characters (limit: 1–140 characters, single line).

## How it works

`main.ts` is a zero-dependency TypeScript program (Node 22/24, no network). It locates `entry.txt` sitting next to itself using an absolute path derived from `import.meta.url`, reads the raw bytes, decodes them as strict UTF-8, and validates the entry: exactly one line (no CR or LF), 1–140 characters counted in Unicode code points, and not empty or whitespace-only. It then creates the output directory from the `MAKEFUN_OUTPUT_DIR` environment variable (falling back to `/output`), writes the raw bytes unchanged to `entry.txt` inside it, reads the output back, and verifies it is byte-identical to the source before printing the output path, character count, byte count, and the entry text.

## Run

```sh
node main.ts
```

To write the entry elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-groan node main.ts
```
