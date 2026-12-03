# Where the missing timestamp acts

Let $`A=\sum_i a_i`$ and $`\Omega=\sum_i\omega_i`$. The first arrival is $`m=\min_i t_i`$. Let $`j`$ be its path and let $`r_i=t_i-m`$ for $`i\ne j`$. Except on a set of measure zero, $`j`$ is unique. Each branch has Jacobian one and the transformation is independent of the parameters. The change of variables therefore defines a unitary coordinate identification with a common time mode and a direct sum of relative gap registers.

## Product decomposition

In branch $`j`$, the wavefunction factors as

```math
\psi_{A,\Omega}(m-t_0)\,\sqrt{\frac{a_j}{A}}\,
 \prod_{i\ne j}\psi_{a_i,\omega_i}(r_i),
\qquad
\psi_{a,\omega}(u)=\sqrt{2a}\,\mathbf{1}_{u\ge0}\,e^{-(a+i\omega)u}.
```

This follows by substituting $`t_i-t_0=(m-t_0)+r_i`$, with $`r_j=0`$, and factoring out the product of normalizations. The branch probabilities sum to one, so the relative factor is a normalized pure state $`\chi`$. Its branch label remains coherent. Measuring which photon came first is an extra choice and can discard frequency information.

A simultaneous time translation shifts $`m`$ and leaves $`j,r_i`$ fixed. With Fourier convention $`e^{iTm}`$, total angular frequency $`T`$ therefore resolves the translation spectrum. The Fourier probability density of the common mode is

```math
p(T\mid A,\Omega)=\frac{A}{\pi[(T-\Omega)^2+A^2]}.
```

## Exact invariant experiment

Multiplication by $`e^{iTs}`$ represents a translation by $`s`$. The spectral projections of $`T`$ generate this representation's commutative algebra. Its commutant in the direct integral consists of fiberwise operators. Thus every invariant POVM has outcome probabilities obtained by drawing $`T`$ from the density above and applying a possibly $`T`$-dependent POVM to the same state $`\chi`$. Conversely, those measurements are invariant. This is an equality of operational experiments and uses no uniform probability measure on translations.

In a laboratory with parameter-independent shared jitter, averaging translates acts only on the common mode and leaves the product with $`\chi`$ exact. On any submodel with fixed $`A,\Omega`$, every common-mode state is independent of the parameters of interest. Any joint measurement with a fixed state on that factor reduces, by taking its partial expectation there, to a POVM on the relative factor. An invariant receiver can execute any such POVM directly. Conversely every relative POVM is also available with the launch reference. This proves equivalence of outcome laws and decision risks on those submodels, including for finite numbers of copies. The conclusion concerns emitter parameters with fixed sums. The coordinate $`m`$ can still carry information about the launch time itself.

## Quantum Fisher information

The normalized tangent of a pure exponential has squared norm $`1/(4a^2)`$ in both the linewidth and frequency directions. This follows from $`\mathrm{Var}(u)=1/(4a^2)`$ for the intensity distribution. The real cross term vanishes because the two centered derivatives differ by a factor of $`i`$. The calibrated information metric of the aggregate mode is therefore $`((dA)^2+(d\Omega)^2)/A^2`$. The location–scale Cauchy observation has half that metric, as derived in the [Fisher frontier](fisher-frontier.md).

The pure product before removal of the clock has an additive metric. The invariant experiment is a classical Cauchy observation and a parameter-dependent pure relative factor, so its quantum Fisher metric is additive as well. The exact loss is

```math
\mathcal I_{\mathrm{cal}}-\mathcal I_{\mathrm{inv}}
 =\frac{(dA)^2+(d\Omega)^2}{2A^2}.
```

This form has rank two on the full heterogeneous parameter model. Sum-zero changes lose no information. This comparison of scalar-direction information limits does not grant simultaneous attainment of all quantum Fisher entries. The next page gives the simultaneous result for identical emitters.

## Why the exponential matters

For a nonvanishing continuous causal envelope, an exact product decomposition of two identical inputs in the first-arrival and gap coordinates requires $`f(m+r)/f(m)`$ to depend only on $`r`$, where amplitudes are evaluated within the positive half-line. The dependence on $`m`$ cancels by comparing with $`r=0`$. Taking consecutive increments gives the multiplicative functional equation. Continuity and square integrability then give an exponentially decaying envelope with a linear phase. This argument identifies what enforces the exact product law within this class and this coordinate transform. It leaves open approximate or alternative decompositions for other pulse families.

## Positive-frequency approximation for finite-shot decisions

For the ideal Cauchy spectrum of path $`i`$ with physical center $`\omega_i>0`$, projecting onto positive frequencies and renormalizing removes probability $`q_i=\arctan(a_i/\omega_i)/\pi`$. The half-trace-distance between the product of projected states and the ideal product is $`\sqrt{1-\prod_i(1-q_i)}`$, at most $`\sqrt{\sum_i q_i}`$. The projectors commute with translations, making this bound uniform in the unknown launch epoch. It bounds the total variation for every invariant POVM and applies by the same product calculation across independent copies. It does not establish local Fisher convergence, which also requires control of parameter derivatives.

## Small relative onset mismatch

Let path $`i`$ start at $`t_0+\delta_i`$, retaining the same exponential waveform. The squared overlap with the same pulse shifted by a relative time $`d`$ is $`\exp(-2a_i|d|)`$. Choose any comparison epoch $`t_0+c`$ for the aligned model. The product squared overlap is $`\exp[-2\sum_i a_i|\delta_i-c|]`$. A weighted median of the $`\delta_i`$ with weights $`a_i`$ minimizes the exponent. Thus the outcome-law change of any invariant measurement is bounded in total variation by $`\sqrt{1-\exp[-2\min_c\sum_i a_i|\delta_i-c|]}`$. A common deterministic shift contributes zero. This gives a finite-shot sensitivity bound and does not claim continuity of the local Fisher frontier for unknown offsets.
