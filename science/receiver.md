# Two-photon receivers

## Read linewidth from total frequency and delay

For two equal emitters, let $`\tau=t_2-t_1`$. Total angular frequency $`T`$ and $`|\tau|`$ commute because a common translation leaves $`\tau`$ fixed. Their joint law factors into a Cauchy observation and an exponential gap of rate $`2a`$. The ideal combined linewidth Fisher information is $`3/(2a^2)`$ per detected pair. Measuring the two spectra independently, with the same number of photons and independently unknown launches, gives $`1/a^2`$.

If gaps are reported in bins of width $`h`$ from zero, their index is geometric with parameter $`1-e^{-2ah}`$. The gap linewidth Fisher information is $`h^2/\sinh^2(ah)`$. Keeping the total-frequency measurement exact, the joint receiver still beats the ideal independent spectra when $`ah<1.4914335679`$, the unique positive crossing of $`\sinh(ah)=\sqrt{2}ah`$. This resolution test pertains to timing quantization after ideal routing and excludes timing offsets or missed events that alter the gap distribution.

The total-frequency information can also be bounded for bin width $`b_T`$. The common-width score has absolute derivative at most $`3\sqrt{3}/(8a^2)`$ with respect to $`T`$. Conditioning on the bin subtracts the within-bin score variance. The linewidth information of the coarse spectral measurement is therefore at least $`\max\{0,1/(2a^2)-27b_T^2/(256a^4)\}`$. This bound assumes the coarse spectral record leaves the gap receiver unchanged.

## Read signed line center at a nominal setting

In the first-arrival Fourier convention, the normalized two-path relative state is $`f_0(\tau)=\sqrt{a}\exp[-(a+i\omega)|\tau|]`$. At a nominal $`a,\omega`$, define $`f_1=(1-2a|\tau|)f_0`$. These modes are orthonormal. The two projectors onto $`(f_0\pm e^{i\phi} f_1)/\sqrt2`$ and their complement define a complete POVM with equal nonzero probabilities for the two signals at the working point. The induced relative Fisher matrix is $`vv^\mathsf{T}/a^2`$ with $`v=(\cos\phi,\sin\phi)`$. It follows from differentiating the mode overlap and using the centered tangent $`f_1/(2a)`$ for linewidth and $`i f_1/(2a)`$ for frequency.

Two broad relative-delay windows also suffice for a smaller signed line-center gain. Split $`|\tau|`$ at $`R`$, set $`x=2aR`$, and let $`E,L`$ be the normalized restrictions of $`f_0`$ to the early and late windows. Write $`p=e^{-x}`$ and $`u=\sqrt p E-\sqrt{1-p}L`$. The quadrature projectors onto $`(f_0\pm i u)/\sqrt2`$, together with their complement, give relative line-center information

```math
\frac{|\langle u,f_1\rangle|^2}{a^2}
=\frac{x^2}{a^2(e^x-1)}.
```

The unique positive maximum satisfies $`x=2(1-e^{-x})`$, giving $`x\approx1.5936242600`$. With the total spectrum retained, the resulting center information is $`1.1476102379/a^2`$, about 14.8% above two independent spectra. Coherence between the windows is essential. Recording the window label alone has no sensitivity to the common center. A laboratory Fourier transform in mean arrival time, instead of first arrival time, multiplies these relative modes by the known factor $`e^{iT|\tau|/2}`$. A coherent receiver in those coordinates must include this phase in its mode definition.

A distinct task is signed differential frequency. Take equal half-widths and let $`\Delta=\omega_1-\omega_2`$ vary at fixed sum. Conditional on the measured absolute gap $`r`$, the earlier-path label has amplitudes proportional to $`e^{\pm i\Delta r/2}`$. A quadrature projection gives $`(1\pm\sin(\Delta r))/2`$ up to the output label. Its local information at zero contrast is $`r^2`$, with positive outcome probabilities. Averaging yields $`1/(2a^2)`$, the calibrated differential quantum Fisher information. Measuring the earlier-path label directly loses the interference phase. Even if the gap mode remains coherent after the label is measured, each branch then depends on the contrast through a frequency shift of magnitude one half. Its quantum Fisher information is # Two-photon receivers

## Read linewidth from total frequency and delay

For two equal emitters, let $`\tau=t_2-t_1`$. Total angular frequency $`T`$ and $`|\tau|`$ commute because a common translation leaves $`\tau`$ fixed. Their joint law factors into a Cauchy observation and an exponential gap of rate $`2a`$. The ideal combined linewidth Fisher information is $`3/(2a^2)`$ per detected pair. Measuring the two spectra independently, with the same number of photons and independently unknown launches, gives $`1/a^2`$.

If gaps are reported in bins of width $`h`$ from zero, their index is geometric with parameter $`1-e^{-2ah}`$. The gap linewidth Fisher information is $`h^2/\sinh^2(ah)`$. Keeping the total-frequency measurement exact, the joint receiver still beats the ideal independent spectra when $`ah<1.4914335679`$, the unique positive crossing of $`\sinh(ah)=\sqrt{2}ah`$. This resolution test pertains to timing quantization after ideal routing and excludes timing offsets or missed events that alter the gap distribution.

The total-frequency information can also be bounded for bin width $`b_T`$. The common-width score has absolute derivative at most $`3\sqrt{3}/(8a^2)`$ with respect to $`T`$. Conditioning on the bin subtracts the within-bin score variance. The linewidth information of the coarse spectral measurement is therefore at least $`\max\{0,1/(2a^2)-27b_T^2/(256a^4)\}`$. This bound assumes the coarse spectral record leaves the gap receiver unchanged.

## Read signed line center at a nominal setting

In the first-arrival Fourier convention, the normalized two-path relative state is $`f_0(\tau)=\sqrt{a}\exp[-(a+i\omega)|\tau|]`$. At a nominal $`a,\omega`$, define $`f_1=(1-2a|\tau|)f_0`$. These modes are orthonormal. The two projectors onto $`(f_0\pm e^{i\phi} f_1)/\sqrt2`$ and their complement define a complete POVM with equal nonzero probabilities for the two signals at the working point. The induced relative Fisher matrix is $`vv^\mathsf{T}/a^2`$ with $`v=(\cos\phi,\sin\phi)`$. It follows from differentiating the mode overlap and using the centered tangent $`f_1/(2a)`$ for linewidth and $`i f_1/(2a)`$ for frequency.

Two broad relative-delay windows also suffice for a smaller signed line-center gain. Split $`|\tau|`$ at $`R`$, set $`x=2aR`$, and let $`E,L`$ be the normalized restrictions of $`f_0`$ to the early and late windows. Write $`p=e^{-x}`$ and $`u=\sqrt p E-\sqrt{1-p}L`$. The quadrature projectors onto $`(f_0\pm i u)/\sqrt2`$, together with their complement, give relative line-center information

```math
\frac{|\langle u,f_1\rangle|^2}{a^2}
=\frac{x^2}{a^2(e^x-1)}.
```

The unique positive maximum satisfies $`x=2(1-e^{-x})`$, giving $`x\approx1.5936242600`$. With the total spectrum retained, the resulting center information is $`1.1476102379/a^2`$, about 14.8% above two independent spectra. Coherence between the windows is essential. Recording the window label alone has no sensitivity to the common center. A laboratory Fourier transform in mean arrival time, instead of first arrival time, multiplies these relative modes by the known factor $`e^{iT|\tau|/2}`$. A coherent receiver in those coordinates must include this phase in its mode definition.

A distinct task is signed differential frequency. Take equal half-widths and let $`\Delta=\omega_1-\omega_2`$ vary at fixed sum. Conditional on the measured absolute gap $`r`$, the earlier-path label has amplitudes proportional to $`e^{\pm i\Delta r/2}`$. A quadrature projection gives $`(1\pm\sin(\Delta r))/2`$ up to the output label. Its local information at zero contrast is $`r^2`$, with positive outcome probabilities. Averaging yields $`1/(2a^2)`$, the calibrated differential quantum Fisher information. 1/(4a^2)`$, half the coherent-label value. Time-resolved two-photon interference is a [prior approach to differential frequency](../references/RELATED_WORK.md#prior-optical-readouts).

## Charge loss per initialized batch

Assume parameter-independent pair analysis success $`q`$ and binary symmetric outcome visibility $`V`$. If total frequency remains available on failed relative analysis, the ideal relative directional information is multiplied by $`qV^2`$. With ideal total spectrum and the full quadrature, beating independent spectra in the selected direction requires $`qV^2>1/2`$. For the optimal two-window analyzer the threshold is $`qV^2>0.7720693262`$.

If failure removes both records, the full quadrature instead requires $`q(1/2+V^2)>1`$, since a failure flag contributes zero Fisher information under this model. For a linewidth gap histogram with a destructive failure that loses total frequency, the corresponding threshold is $`q[1/2+(ah/\sinh(ah))^2]>1`$ against lossless independent spectral readout.

Now include common upstream, independent per-photon transmission of probability $`\lambda`$ for both schemes. With labeled loss events and the same one-spectrum fallback for singleton events, each scheme receives identical information from those events. The difference between the pair scores is multiplied by $`\lambda^2`$ per initialized batch. Sensor conversion losses should be charged explicitly if they change the pair or singleton paths. If success depends on the unknown parameters, the flag can carry information and these scalar formulas do not apply.

Liu and Helmy's sum-frequency proposal supplies a physical route toward joint $`T,\tau`$ readout. It operates with a relative-delay window and can scan static delays. It does not demonstrate a deterministic joint histogram or the relative coherent projections here. The proofs state what those measurements would achieve and which measured efficiencies and resolutions would keep the gain.
