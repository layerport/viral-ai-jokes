# Viral AI One-Line Jokes

[![Bounty](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/layerport/viral-ai-jokes/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/layerport/viral-ai-jokes/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

A program that writes the single funniest one-line joke an AI can tell —
one original line about a chatbot hallucinating with total confidence —
to `/output/entry.txt`.

## Run

```sh
node main.ts
```

`main.ts` writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is deterministic: no network, no
randomness, no time dependence. Requires Node 22 or later, which runs
TypeScript directly.
