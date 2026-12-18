# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/bg4sgp/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/bg4sgp/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

`main.ts` writes the entry text (984 characters, under the 1000-character
gate) to `/output/entry.txt`. The entry is a Node.js 22 program using only
the standard library that:

- reads a JSON array of records from stdin;
- keeps the **first** record for each `id` in one O(n) pass with a `Map`
  (whose SameValueZero keys treat `0` and `-0` as the same id), dropping
  later duplicates whatever data they carry;
- sorts survivors by ascending numeric `id` in O(m log m), comparing with
  `<`/`>` rather than subtraction or string order, so negative and large
  safe-integer ids order correctly;
- writes exactly the resulting JSON array to stdout, with records passed
  through as parsed so every field, nested value, and field order is
  preserved; an empty array stays `[]`.

Verified locally against a naive reference implementation on fixed edge
cases (empty, `0`/`-0`, ±(2^53−1), duplicates with different data, nested
and unicode fields, field order) and 300 seeded random cases.

---

Built for [make.fun](https://make.fun/r/gxfzhvwe)
