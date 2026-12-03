# Synchronized Emission Spectroscopy

**How much does a missing launch timestamp cost when several emitters start together?** For labeled, transform-limited exponential photons, all dependence on that timestamp lies in one collective temporal mode. A receiver without the timestamp can measure that mode's total spectrum and retain the entire coherent state of the relative arrival times.

A common shift in linewidth or line center loses information. When the summed linewidth and summed line center are fixed, the receiver can reproduce every calibrated experiment on emitter contrasts, including finite-shot discrimination. The separation holds for different emitter linewidths and a shared onset.

| Two identical detected photons | Linewidth Fisher information | Line-center Fisher information |
| --- | ---: | ---: |
| Independent unknown launch epochs, read both spectra | $`1/a^2`$ | $`1/a^2`$ |
| Shared unknown epoch, read total frequency and arrival gap | $`3/(2a^2)`$ | $`1/(2a^2)`$ |

Here $`a`$ is the Lorentzian half-width. The two settings use two labeled photons. The second row needs an ideal joint measurement of total frequency and relative delay. It gives 50% more linewidth information. A different coherent relative measurement shifts this gain toward line center. For $`n\ge 3`$, direct gap counting alone exceeds independent spectral detection for linewidth in the ideal model.

## Read the science

- [Experiment and assumptions](science/model.md)
- [Exact time-reference separation and fixed-aggregate equivalence](science/factorization.md)
- [Sharp Fisher information frontier](science/fisher-frontier.md)
- [Two-photon receivers, resolution and loss](science/receiver.md)
- [Related work](references/RELATED_WORK.md)

## Learn and reproduce

Start with the [reference-frame bridge](learning/BRIDGE.md), the [two-photon example](learning/WORKED_EXAMPLE.md) or the [30-milestone study map](learning/MILESTONES.md). The [verification guide](verification/README.md) gives a dependency-free check. Run it with Node.js.

```sh
node verification/check.mjs
```

The model requires a common source onset, labeled modes, calibrated time and frequency units, and ideal exponential envelopes. The full frontier allows coherent joint readout. The receiver analysis states when a model of detector losses and resolution retains the gain.

## Purpose and contact

This repository serves as a record of the work and a guide for the author’s self-directed learning. For discussion or potential collaboration, please contact Ruge Lin at [gogoko699@gmail.com](mailto:gogoko699@gmail.com).
