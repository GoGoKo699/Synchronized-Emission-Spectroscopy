# Study map

## Background and preliminaries

| Milestone | Central question | Understanding target | Dependencies and role | Reading |
| --- | --- | --- | --- | --- |
| M01 | What is supplied on each path? | Identify the complex temporal envelope of one photon. | The label gives the tensor-product path factor. | [Read](../science/model.md) |
| M02 | What does exponential decay describe? | Relate amplitude decay a, arrival rate 2a and onset. | M01 supplies the normalized mode. | [Read](../science/model.md) |
| M03 | What does its spectrum reveal? | Identify the Cauchy center and half-width. | Fourier transform M02. | [Read](../science/factorization.md) |
| M04 | What phase survives a time count? | Separate gap intensity from temporal phase. | M02–M03 compare two detection bases. | [Read](../science/model.md) |
| M05 | What timing resource is missing? | Distinguish the launch epoch from calibrated units. | M01–M04 fix the measurement interface. | [Read](BRIDGE.md) |
| M06 | Which effects respect time translation? | Write the common shift and its commutant. | M05 turns clock access into an operator rule. | [Read](BRIDGE.md) |
| M07 | What is a spectral sector? | Distinguish total frequency from the relative fiber. | M06 gives the group generator to resolve. | [Read](BRIDGE.md) |
| M08 | How do independent launches differ? | Compare common and independent translation groups. | M05–M07 set the independent-epoch comparator. | [Read](../science/model.md) |
| M09 | What does the Fisher matrix measure? | Interpret score covariance and directional information. | M02–M03 give explicit distributions. | [Read](../science/fisher-frontier.md) |
| M10 | How is a pure-state tangent normalized? | Remove the phase term and compute the tangent norm. | M04 and M09 connect phase with information. | [Read](../science/fisher-frontier.md) |
| M11 | What changes when a record is discarded? | Use conditional scores to compare information. | M07 and M09 identify frequency refinement. | [Read](../science/fisher-frontier.md) |
| M12 | When are whole experiments equivalent? | Simulate measurement decisions by appending or discarding fixed states. | M07 and M11 go beyond one metric. | [Read](../science/factorization.md) |
| M13 | How are the three clock benchmarks matched? | Compare known, shared and independent epochs at fixed photon count. | M05–M12 assemble the comparison. | [Read](../science/model.md) |

## Narrative and innovation

| Milestone | Central question | Understanding target | Dependencies and role | Reading |
| --- | --- | --- | --- | --- |
| M14 | Which coordinates expose the clock? | Define first arrival, path label and positive gaps. | M02 and M08 locate the translated coordinate. | [Read](../science/factorization.md) |
| M15 | Why does this coordinate change preserve amplitudes? | Compute the Jacobian and the direct sum over branches. | M14 moves from arrival data to the quantum state. | [Read](../science/factorization.md) |
| M16 | Why does the minimum carry the sums? | Factor out an exponential at summed width and center. | M02 and M15 expose the memoryless structure. | [Read](../science/factorization.md) |
| M17 | What happens to the earliest path? | Derive the coherent branch amplitudes. | M16 explains the dependence on each source. | [Read](../science/factorization.md) |
| M18 | How do identical emitters simplify the gaps? | Separate the uniform order label and n−1 equal modes. | M17 yields the identical-source tangent model. | [Read](../science/fisher-frontier.md) |
| M19 | How does total frequency become a classical record? | Fourier transform the minimum time. | M03, M07 and M16 give the Cauchy observation. | [Read](../science/factorization.md) |
| M20 | What remains coherent after that record? | Show that every frequency has the same relative state. | M17 and M19 prove the product experiment. | [Read](../science/factorization.md) |
| M21 | Which parameter combinations lose information? | Identify the two sum directions in the loss metric. | M09–M10 and M19–M20 compare the aggregate contributions. | [Read](../science/factorization.md) |
| M22 | Why does a fixed-sum contrast retain every decision risk? | Simulate an anchored measurement on the relative state. | M12 and M20 prove more than equal Fisher information. | [Read](../science/factorization.md) |
| M23 | What changes under common timing jitter? | Apply the timing mixture only to the aggregate. | M16 and M22 establish exact fixed-sum robustness. | [Read](../science/factorization.md) |
| M24 | Why do common linewidth and line center compete? | Express both relative derivatives as quadratures of one tangent. | M10 and M18 give the tangent geometry. | [Read](../science/fisher-frontier.md) |
| M25 | What bounds simultaneous information? | Apply the positive-effect Cauchy–Schwarz bound. | M11 and M24 give the trace cap. | [Read](../science/fisher-frontier.md) |
| M26 | Which measurements fill the frontier? | Use tangent projections, labeled randomization and spectrum coarsening. | M25 gives the bound to attain. | [Read](../science/fisher-frontier.md) |
| M27 | How do we read the linewidth endpoint? | Measure total frequency and gap together. | M19 and M26 yield the two-photon gain. | [Read](../science/receiver.md) |
| M28 | How do we resolve a signed frequency contrast? | Measure an order-register quadrature at fixed gap. | M17 and M22 expose a phase sensitive to the sign. | [Read](../science/receiver.md) |
| M29 | Which detector losses can the receiver tolerate? | Evaluate resolution, success and visibility in a matched model. | M23 and M27–M28 connect the ideal proof to resources. | [Read](../science/receiver.md) |
| M30 | When can a shared launch substitute for a clock? | Distinguish fixed-sum equivalence, optimal scalar gain and the balanced joint point. | M21–M29 assemble the final claim. | [Read](WORKED_EXAMPLE.md) |
