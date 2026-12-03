# Experiment and assumptions

A batch contains one photon in each of $`n`$ separately labeled paths. Path $`i`$ has linewidth half-width $`a_i>0`$ and line center $`\omega_i`$, expressed in angular-frequency units relative to a fixed frequency origin. The input is a product over paths. In a rotating-frame envelope model the amplitude of path $`i`$ is

```math
\psi_i(t_i\mid t_0)=\sqrt{2a_i}\,\mathbf{1}_{t_i\ge t_0}
 \exp[-(a_i+i\omega_i)(t_i-t_0)].
```

The excitation time $`t_0`$ is common to all paths and is unavailable to the receiver. The trigger aligns the inputs, even though its timestamp is withheld. The time unit, frequency calibration, labeled paths and joint measurement access are supplied resources. The perfectly transform-limited envelope has an abrupt front and two-sided detuning spectrum. It represents the exponential Markov envelope near an optical carrier, with no exact finite-band or positive-frequency extrapolation.

## Readout models

- **Calibrated launch.** The receiver may refer measurements to the launch epoch.
- **Shared unknown launch.** Every POVM effect commutes with simultaneous translations of all arrival coordinates. This implements epoch-independent readout without introducing a uniform prior on the real line.
- **Independent unknown launches.** The effect commutes with translations independently for every path. Spectral detection on each path retains the entire accessible experiment in this benchmark.
- **Shared timing jitter.** When a laboratory clock is available and the common launch offset is sampled from a parameter-independent distribution, the state is a mixture of common time translates. This model retains any usable coherence of the collective mode.

One batch is the estimation unit. Product use of separate batch readouts adds Fisher information. A joint receiver across batches with one common epoch should apply the factorization to the whole block. Independent unknown offsets per batch and a single offset shared across batches define different resources.

The principal result concerns the information about radiative half-widths and line centers. It makes no use of a Fisher matrix for $`t_0`$, whose abrupt front is generally nonregular. The receiver comparison assumes ideal detection unless loss is expressly included. Imperfect source synchronization, independently varying onset times, time calibration error, pure dephasing and nonexponential line shapes require a separate input model.
