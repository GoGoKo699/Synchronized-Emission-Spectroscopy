# A two-photon measurement

Two emitters with equal half-width $`a`$ start together and supply one photon per path. The launch trigger is unavailable. Measure the total angular frequency and the absolute gap between arrivals. The two records commute because total frequency generates common time translations and the arrival gap is invariant under them. Their laws factor into a Cauchy distribution of center $`2\omega`$ and scale $`2a`$, and an exponential of rate $`2a`$.

The gap's linewidth score is $`1/a-2r`$, whose variance is $`1/a^2`$. The Cauchy record adds $`1/(2a^2)`$ for both common parameters. This gives

```math
J_{\mathrm{joint}}=a^{-2}\,\mathrm{diag}(3/2,1/2),\qquad
J_{\mathrm{ind}}=a^{-2}I.
```

The joint measurement concentrates more information on the linewidth at the same detected photon count. For example, if the two-photon setting can resolve only gap bins of width $`h=1/a`$, it retains about $`1.224/a^2`$ in linewidth with ideal total-frequency resolution. [Receiver and loss conditions](../science/receiver.md)

For a different use of the same receiver algebra, hold the summed frequency fixed and vary the difference $`\Delta`$. At gap $`r`$, a coherent projection on the two possible arrival orders gives probabilities $`(1\pm\sin(\Delta r))/2`$. Both outcomes occur at zero difference. The sensitivity comes from the phase between the arrival orders. Recording the earlier path as a classical label gives up that phase. [Relative-state proof](../science/factorization.md)
