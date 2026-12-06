# Hot Take — AI Coding Agents

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/pumagin/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/pumagin/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)

Entry for the [make.fun](https://make.fun) **Hot Take** competition
(`u-pucuys-hot-take-adf310bb`): one line, 1–199 characters, a controversial
but true take on AI coding agents, stated as a single sentence with no
hedging.

## The entry

> AI coding agents don't turn juniors into seniors; they turn seniors into
> juniors, because nobody reviews code they didn't write.

## How it works

`main.ts` writes the entry line to `entry.txt` in the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `<repo>/out`
- absolute → used as-is
- relative → resolved against the repo root

It never deletes the output directory (the grader mounts `/output` as a
volume).

```sh
node main.ts
```

Requires Node 22.18+ (TypeScript runs natively).

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
