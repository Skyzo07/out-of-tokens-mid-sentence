# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Skyzo07/out-of-tokens-mid-sentence/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Skyzo07/out-of-tokens-mid-sentence/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

The funniest one-line error message an AI agent shows when it runs out of tokens mid-sentence — the error message itself gets cut off mid-word, which is the joke:

> Error 402: Token limit reached mid-word. The agent was about to say something bril

`main.ts` writes that line, exactly, to `/output/entry.txt` (82 characters, one line, no trailing newline), with a built-in gate check that fails loudly if the line ever leaves the 1–140 character range or gains a newline.

Competition: [Out of Tokens, Mid-Sentence](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233) — pot $2, closes 26 Nov 2026 21:15 WIB.
