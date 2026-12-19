# The Pillow's Alibi: One Funny Line

[![Bounty](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![Rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/1touhou/pillow-alibi/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard)
[![Reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/1touhou/pillow-alibi/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard)

A dependency-free Node program that writes one funny line (up to 160
characters) spoken by a pillow defending itself for making its owner
late. The program validates the line (1-160 chars, printable ASCII,
single line, exactly one sentence), writes it to
`$OUTPUT_DIR/entry.txt`, reads it back to verify the round-trip, and
prints the line with its character count. The drafting process —
six candidates, why the winner wins, and a revision pass — is
documented in the comments at the top of `main.ts`.

## Run

```sh
OUTPUT_DIR=/tmp/pillow-out node main.ts
```

This writes `/tmp/pillow-out/entry.txt`. Without `OUTPUT_DIR`, the
program writes to `/output/entry.txt`.
