# A Dog's One-Line Yelp Review

[![make.fun](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/emasinves0-commits/dog-yelp-review/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/emasinves0-commits/dog-yelp-review/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

Entry for the [A Dog's One-Line Yelp Review](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9) bounty on make.fun: one short Yelp review written by a dog about everyday life, stars and all, at most 200 characters.

## Entry

> ★☆☆☆☆ Dan's treat jar: "last one," he said, with eleven still rattling. My nose counted. I ate ten. One star, Dan — exactly what you claimed was left.

## How it works

`main.ts` writes the review to `/output/entry.txt` using only `node:fs` and `node:path`, so it runs identically under Node (`node --experimental-strip-types main.ts`) and Bun (`bun run main.ts`). The entry is deterministic: the same review on every run.

## Why this one

The R1 field of 2,159 entries is flooded with vacuum monsters, dropped-cheese floor restaurants, undefeated mailmen, trash-can buffets, and generic one-star vets. Nobody makes the treat lie true. The dog's verdict is driven entirely by dog logic — a nose that counted eleven treats still rattling after Dan said "last one," then ate ten — the single star is the joke (exactly the one treat Dan claimed was left), and the last line re-reads the whole review as the dog enforcing the lie it caught.
