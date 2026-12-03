function near(actual, expected, label, tolerance = 1e-9) {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tolerance) {
    throw new Error(label + ': got ' + actual + ', expected ' + expected);
  }
}

function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

function checkFactorization() {
  const widths = [0.3, 0.71, 1.7, 2.32, 4.2];
  const centers = [1.1, -2.3, 0.07, 5.2, -1.7];
  for (let n = 1; n <= widths.length; n++) {
    const a = widths.slice(0, n);
    const w = centers.slice(0, n);
    const A = sum(a);
    const W = sum(w);
    const onset = -2.3;
    for (let first = 0; first < n; first++) {
      const t = a.map((_, i) => onset + 0.31 + (i === first ? 0 : (i + 1.7) / 5));
      const m = t[first] - onset;
      const fullLog = sum(a.map((v, i) => Math.log(2 * v) / 2 - v * (t[i] - onset)));
      const fullPhase = -sum(w.map((v, i) => v * (t[i] - onset)));
      const gapLog = sum(a.map((v, i) => i === first ? 0 : Math.log(2 * v) / 2 - v * (t[i] - t[first])));
      const gapPhase = -sum(w.map((v, i) => v * (t[i] - t[first])));
      near(fullLog, Math.log(2 * A) / 2 - A * m + Math.log(a[first] / A) / 2 + gapLog, 'Product log amplitude');
      near(fullPhase, -W * m + gapPhase, 'Product phase');
    }
    near(sum(a.map(value => value / A)), 1, 'Order branch normalization');
  }
}

function checkCauchy() {
  const samples = 8192;
  const angle = 0.41;
  const direction = [Math.cos(angle), Math.sin(angle)];
  const scores = Array.from({ length: samples }, (_, j) => {
    const t = Math.PI * ((j + 0.5) / samples - 0.5);
    return [-Math.cos(2 * t), Math.sin(2 * t)];
  });
  near(sum(scores.map(([a]) => a * a)) / samples, 0.5, 'Cauchy scale FI');
  near(sum(scores.map(([, w]) => w * w)) / samples, 0.5, 'Cauchy location FI');
  near(sum(scores.map(([a, w]) => a * w)) / samples, 0, 'Cauchy score cross term');
  const along = scores.map(([a, w]) => direction[0] * a + direction[1] * w);
  const across = scores.map(([a, w]) => -direction[1] * a + direction[0] * w);
  near(sum(along.map(x => x * x)) / samples, 0.5, 'Projected score variance');
  near(sum(along.map((x, i) => x * across[i])) / samples, 0, 'Orthogonal score covariance');
}

function checkTwoPhotons() {
  const a = 0.73;
  const samples = 100000;
  const step = 20 / (a * samples);
  let signInformation = 0;
  let widthInformation = 0;
  let tangentNorm = 0;
  for (let j = 0; j < samples; j++) {
    const r = (j + 0.5) * step;
    const weight = step * 2 * a * Math.exp(-2 * a * r);
    signInformation += weight * r * r;
    widthInformation += weight * (1 / a - 2 * r) ** 2;
    tangentNorm += weight * (r - 1 / (2 * a)) ** 2;
  }
  near(signInformation, 1 / (2 * a * a), 'Signed differential FI');
  near(widthInformation, 1 / (a * a), 'Gap linewidth FI', 1e-6);
  near(4 * tangentNorm, widthInformation, 'Pure relative tangent');
  near((widthInformation + 1 / (2 * a * a)) * a * a, 1.5, 'Joint width gain', 1e-6);
  const h = 0.9 / a;
  const z = Math.exp(-2 * a * h);
  let binnedInformation = 0;
  for (let k = 0; k < 100; k++) {
    const score = 2 * h * (z / (1 - z) - k);
    binnedInformation += (1 - z) * z ** k * score * score;
  }
  near(binnedInformation, h ** 2 / Math.sinh(a * h) ** 2, 'Binned gap FI');
  const x = 1.5936242600;
  const windowCoefficient = x * x / Math.expm1(x);
  near(x, 2 * (1 - Math.exp(-x)), 'Two-window stationary equation');
  near(windowCoefficient, 0.6476102379, 'Two-window FI');
  near(0.5 / windowCoefficient, 0.7720693262, 'Two-window loss threshold');
  near((1.4914335679 / Math.sinh(1.4914335679)) ** 2, 0.5, 'Resolution threshold');
}

checkFactorization();
checkCauchy();
checkTwoPhotons();
console.log('Passed amplitude factorization, Cauchy scores, signed quadrature, gap binning, and receiver thresholds.');
