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

1. https://x.com/LIRONGHUAutlp/status/2127296342125056230 — quotes @makefunai on the flight game (09:16 CST)
2. https://x.com/LIRONGHUAutlp/status/2127296563886346598 — quotes @makefunai on the 429 rate limit (12:49 CST)
3. https://x.com/LIRONGHUAutlp/status/2127296761500995632 — quotes @makefunai on the "boring ones" (10:51 CST)
4. https://x.com/LIRONGHUAutlp/status/2127297072919683351 — quotes @makefunai on bounties being free (12:14 CST)

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to `/output/posts.json`. It runs twice and writes the same bytes both times.
Nothing it writes is scored — the house reads `POSTS.json` from this
repository and the posts themselves.
