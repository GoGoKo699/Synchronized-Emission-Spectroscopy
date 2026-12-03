# Sharp Fisher information frontier

Consider identical emitters with common half-width $`a>0`$ and center $`\omega`$. In relative coordinates the earliest label has a parameter-independent uniform superposition. Relabeling each branch's gap axes in their original path order leaves $`n-1`$ pure exponential factors with these same parameters.

## Total frequency

For a Cauchy observation of center $`\Omega`$, scale $`A`$ and standardized value $`x=(T-\Omega)/A`$, the two scores, in scale–center order, are

```math
s_A=\frac{x^2-1}{A(1+x^2)},\qquad
s_\Omega=\frac{2x}{A(1+x^2)}.
```

Under the density, $`x=\tan\theta`$ for a uniformly distributed $`\theta`$ on $`(-\pi/2,\pi/2)`$. The scores are sinusoidal in $`2\theta`$ with zero means, equal second moments $`1/(2A^2)`$ and zero cross moment. Changing variables from $`(A,\Omega)=(na,n\omega)`$ to $`(a,\omega)`$ leaves information $`I/(2a^2)`$. With independently unknown time origins only individual frequency observations survive, giving $`n I/(2a^2)`$.

## Relative-state information and attainability

At a fixed working point, write the normalized relative state as $`\chi`$, and let $`d`$ be its linewidth derivative projected perpendicular to $`\chi`$. The projected frequency derivative is $`i d`$ and $`4\|d\|^2=(n-1)/a^2`$. The latter identity follows by summing independent gap score variances. For an effect $`E_y`$, set $`p_y=\langle\chi,E_y\chi\rangle`$ and $`z_y=\langle\chi,E_y d\rangle`$. The sum of the two squared probability derivatives is $`4|z_y|^2`$. For $`p_y>0`$,

```math
\frac{4|z_y|^2}{p_y}\le 4\langle d,E_y d\rangle.
```

Summing or integrating gives a trace cap $`4\|d\|^2`$ on regular local classical Fisher information. The bound applies to continuous outcomes by taking the effect densities relative to a common dominating scalar measure on the tangent subspace. Positive effects with zero probability have zero first derivatives. The frontier is attained with positive-probability outcomes at the working point: for direction $`v=(\cos\phi,\sin\phi)`$, use the eigenvectors of the two-dimensional symmetric logarithmic derivative on $`\mathrm{span}\{\chi,d\}`$, merging the orthogonal complement into one outcome. This gives $`4\|d\|^2 vv^{\mathsf T}`$. Parameter-independent randomization with the setting recorded attains every positive semidefinite matrix of trace at most the cap. For $`n=1`$ that matrix is zero.

## Joint region

For a readout that reports exact total frequency and the relative outcome, conditional scores have mean zero for each $`T`$. The complete Fisher matrix is

```math
J=\frac{I}{2a^2}+C,\qquad
 C\succeq 0,\qquad \mathrm{Tr}(C)\le\frac{n-1}{a^2}.
```

Choosing a relative receiver independent of $`T`$ attains every displayed matrix. Every invariant POVM can be refined to report $`T`$, so the region dominates all invariant readouts by data processing. A coarsened measurement may have smaller information than the $`I/(2a^2)`$ baseline. This result is a regular local Fisher frontier with known nominal settings for the coherent receiver. It is not a global finite-sample estimation guarantee for unknown working points.

The independent-epoch score is the balanced point of the maximal boundary. The optimal scalar information in either direction rises from $`n/(2a^2)`$ to $`(n-\tfrac12)/a^2`$ with a shared epoch. The second eigenvalue stays at $`1/(2a^2)`$ at those extremes. Relative time counting implements the linewidth extreme when combined with total-frequency measurement because each recorded gap has exponential rate $`2a`$.

## Allowing coarsened total-frequency output

The exact region without the requirement to report total frequency is

```math
J\succeq 0,\qquad \mathrm{Tr}\!\left[(J-bI)_+\right]\le \frac{n-1}{a^2},
\qquad b=\frac{1}{2a^2}.
```

Necessity follows by taking the trace against the positive spectral projector of $`J-bI`$ and applying frequency refinement. For sufficiency, decompose $`J=B+C`$, with $`B=\min(J,bI)`$ in the eigenbasis of $`J`$ and $`C=(J-bI)_+`$. The relative receiver attains $`C`$. For the Cauchy part, its nominal two-dimensional score is uniformly distributed on a circle of radius $`1/a`$. Reporting its projection along a unit vector $`u`$ leaves the orthogonal score's conditional mean zero by reflection, yielding $`buu^\mathsf{T}`$. Full and constant reports yield $`bI`$ and zero. Labeled mixtures of these options realize any $`0\preceq B\preceq bI`$. For example, for eigenvalues $`b\ge\beta_1\ge\beta_2\ge0`$, use full, rank-one along the first eigenvector and constant output with probabilities $`\beta_2/b`$, $`(\beta_1-\beta_2)/b`$ and $`1-\beta_1/b`$. Take this readout independently of the chosen relative measurement and add the two Fisher matrices.
