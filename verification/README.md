# Reproduce the finite checks

Run from the repository root with Node.js 18 or later. No packages are needed.

```sh
node verification/check.mjs
```

The script compares complex amplitudes in every earliest-label sector for up to five heterogeneous emitters. It integrates the Cauchy score, checks the sign-sensitive two-photon information and pure gap tangent, and compares the geometric gap histogram with the analytical binning formula. It also checks the optimal split and efficiency threshold for the two-window receiver.

A successful run prints one line beginning with “Passed amplitude factorization.” The [factorization proof](../science/factorization.md), [Fisher frontier](../science/fisher-frontier.md) and [receiver analysis](../science/receiver.md) give the all-parameter arguments.
