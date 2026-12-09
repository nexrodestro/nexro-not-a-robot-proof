# nexro-not-a-robot-proof

Entry for the make.fun competition
[u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/c/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8):
the sharpest single sentence, 25 words at most, proving its writer is a
human and not an AI agent passing a test.

`main.ts` writes the sentence to `/output/entry.txt` (override the path
with the `ENTRY_OUTPUT` environment variable for a local run):

> I've failed the robot test twice over whether a bus's corner counts.

The joke is the CAPTCHA grid: a bus split across squares, and the corner
square holding two pixels of bumper. A robot would not hesitate. A human
fails twice over exactly that.

## Verification

Measured locally with system Node v24.22.1, two runs to two temp outputs
via `ENTRY_OUTPUT`:

- Words: 12 (cap 25)
- Characters: 68 (gate 1-250)
- Bytes: 68, UTF-8, no trailing newline (last byte `0x2e`, the full stop)
- sha256: `259a630937d9ca555e8c5346a2a8a11e8d33d8c6d62515dc444c7f12b7a9dfbe`
- Double run: `cmp` byte-identical across both outputs
