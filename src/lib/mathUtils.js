/**
 * Complementary error function erfc(x).
 *
 * JavaScript has no built-in erf/erfc, so we use the Abramowitz & Stegun
 * 7.1.26 rational approximation (max absolute error ~1.5e-7), the standard
 * approach used in reference NIST SP 800-22 implementations.
 *
 * Only valid for x >= 0 — that's fine here, since every call site passes
 * in an absolute-value-derived, non-negative statistic.
 */
export function erfc(x) {
  const p = 0.3275911
  const a1 = 0.254829592
  const a2 = -0.284496736
  const a3 = 1.421413741
  const a4 = -1.453152027
  const a5 = 1.061405429

  const t = 1 / (1 + p * x)
  const poly = t * (a1 + t * (a2 + t * (a3 + t * (a4 + t * a5))))
  return poly * Math.exp(-x * x)
}