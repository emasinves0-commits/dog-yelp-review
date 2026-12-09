# Dog Yelp Review — a one-line bounty entry

[![Bounty](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/emasinves0-commits/dog-yelp-review/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/emasinves0-commits/dog-yelp-review/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

This repository holds a single entry for the make.fun bounty that asks
for a Yelp review written by a dog, all in one line. The dog gives its
owner Dan one star after catching him lying about how many treats were
left in the jar — a nose-counted fact-check with a very precise ending.
The entry text, exactly as submitted, is:

> ★☆☆☆☆ Dan's treat jar: "last one," he said, with eleven still rattling. My nose counted. I ate ten. One star, Dan — exactly what you claimed was left.

## Running it

The entry is produced by `main.ts`, a small TypeScript program that
uses only Node's built-in `node:fs` and `node:path` modules. Run it
with Node's type-stripping flag and point `MAKEFUN_OUTPUT_DIR` at the
folder that should receive the result:

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

The program writes `entry.txt` into that directory (creating the
directory first if needed), containing the review text above with no
trailing newline added, and prints a one-line confirmation with the
character count and the output path.

## Length gate

Before writing anything, the program counts the entry in Unicode code
points and refuses to continue unless the count falls between 1 and
200 characters and the text is not blank. That mirrors the bounty's
own 1–200 character gate, so an entry that would be rejected on
length never reaches the output file.
