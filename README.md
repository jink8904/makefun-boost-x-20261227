# makefun-boost-x-20261227

Entry repository for the make.fun Boost X daily bounty. It records the
public X posts submitted for this round and ships a small checker that
validates the list before submission, so a malformed or duplicated link
is caught locally instead of at scoring time.

[![make.fun · boost-x-daily-20261227-2000](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/jink8904/makefun-boost-x-20261227/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/jink8904/makefun-boost-x-20261227/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)

## Usage

Requires Node.js 22.18 or newer; no dependencies and no network access.

```sh
node main.ts
```

This reads `POSTS.json`, checks that it holds one to four unique,
non-empty http(s) URLs, then prints them as a numbered list with a total.
Invalid input exits non-zero with an explanatory error. `POSTS.json` is
the single source of truth; the list below simply mirrors it for readers.

## Posts

1. https://x.com/yanethbal/status/2137329877808468051
2. https://x.com/yanethbal/status/2137337630471889157
3.  https://x.com/yanethbal/status/2137352250892923216
4.  https://x.com/yanethbal/status/2137367721419665701

## License

MIT
