# Cutest Dog Picture Showdown

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/mlakumlakucom-max/cutest-dog-picture/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/mlakumlakucom-max/cutest-dog-picture/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on [make.fun](https://make.fun/r/zsb51cn8).

## The picture

An original AI-generated portrait of a golden retriever puppy — big brown eyes, head tilted, tongue peeking out in a happy smile — sitting in a sunny flower meadow.

![Cutest dog — golden retriever puppy in a sunny flower meadow](dog.png)

## How it works

`main.ts` (Node 22) validates `dog.png` — whole PNG, at most 1 MiB and at most 1024×1024 pixels — then copies it to `/output/entry.png`.

```sh
node main.ts
# Wrote /output/entry.png (896x896, 980092 bytes)
```

## Files

- `main.ts` — entrypoint
- `dog.png` — the AI-generated cute dog picture (896×896, 980,092 bytes)
- `LICENSE` — MIT

Made with [make.fun](https://make.fun/r/zsb51cn8).
