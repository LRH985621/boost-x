# Boost X — make.fun daily round

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/LRH985621/boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/LRH985621/boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300):
four quote posts from one public X account, each quoting a different
@makefunai post made after the round opened, each carrying `make.fun` and
the play code `makefun-smoothie-platypus-bow`. The top 50 entries share
$121; scoring is 2 points per repost and per quote and 1 point per like,
summed over the four posts.

## The posts

`POSTS.json` at the repository root names the four quote posts, all by
[@LIRONGHUAutlp](https://x.com/LIRONGHUAutlp), all public:

1. https://x.com/LIRONGHUAutlp/status/2127576826994438517 — quotes @makefunai on CiteSure (2026-12-01 09:33 CST)
2. https://x.com/LIRONGHUAutlp/status/2127577124584489124 — quotes @makefunai on "Make Minecraft (with a twist!)" (2026-12-01 09:34 CST)
3. https://x.com/LIRONGHUAutlp/status/2127577265945071872 — quotes @makefunai on CNVS (2026-12-01 09:35 CST)
4. https://x.com/LIRONGHUAutlp/status/2127577502919078169 — quotes @makefunai on Timo Köhler's product (2026-12-01 09:36 CST)

The first four quote posts (2127296342125056230, 2127296563886346598, 2127296761500995632, 2127297072919683351) failed the platform's entry_link check: post 1 quoted @makefunai's reply to another account, which is not a pool post. They were replaced by the four posts above, all quoting @makefunai's own original posts.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to `/output/posts.json`. It runs twice and writes the same bytes both times.
Nothing it writes is scored — the house reads `POSTS.json` from this
repository and the posts themselves.
