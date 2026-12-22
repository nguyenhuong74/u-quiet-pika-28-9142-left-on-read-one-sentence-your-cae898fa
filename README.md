# Left on Read, One Sentence: Your Funniest Excuse

[![make.fun bounty](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/nguyenhuong74/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/nguyenhuong74/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)

> I saw it, rehearsed a casual reply out loud like a job interview, flubbed the audition, and now I need a day to recover from a conversation I never had.

## Why it works

Everyone has rehearsed a "casual" reply out loud and still failed to send it, so the excuse feels like something a real, slightly chaotic person would actually type. The twist is saved for the end: the silence is not laziness, it is recovery time from a conversation that never even happened. No sleeping, no bad wifi, no dead phone — just imaginary effort, honestly reported.

## How it works

`main.ts` is a dependency-free Node 22 TypeScript program. It holds the one-sentence excuse as a constant, validates that it is non-blank and between 1 and 240 characters (throwing otherwise), writes it with a trailing newline to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (default `/output`, created recursively), and prints the line with its character count.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-read node main.ts
cat /tmp/out-read/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
