import { erfc } from './mathUtils'

/**
 * NIST SP 800-22 Runs Test.
 * Checks whether the sequence switches between 0 and 1 at a rate
 * consistent with true randomness - not too rigid, not too chaotic.
 *
 * @param {string} bits
 */
export function runsTest(bits) {
  const n = bits.length
  const onesCount = [...bits].filter((b) => b === '1').length
  const pi = onesCount / n

  // Pre-test: only meaningful if the sequence isn't already heavily
  // biased (that's the Frequency test's job to catch).
  const tau = 2 / Math.sqrt(n)
  const applicable = Math.abs(pi - 0.5) < tau

  if (!applicable) {
    return { n, pi, applicable: false, vObs: null, pValue: null, pass: false }
  }

  // Count runs: a run is a maximal streak of identical bits.
  let vObs = 1
  for (let i = 1; i < n; i++) {
    if (bits[i] !== bits[i - 1]) vObs++
  }

  const expected = 2 * n * pi * (1 - pi)
  const denominator = 2 * Math.sqrt(2 * n) * pi * (1 - pi)
  const pValue = erfc(Math.abs(vObs - expected) / denominator)

  return {
    n,
    pi,
    applicable: true,
    vObs,
    pValue,
    pass: pValue >= 0.01,
  }
}