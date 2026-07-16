import { erfc } from './mathUtils'

/**
 * NIST SP 800-22 Frequency (Monobit) Test.
 * Checks whether a bit sequence has roughly equal numbers of 0s and 1s.
 *
 * @param {string} bits - a string of '0' and '1' characters
 */
export function frequencyTest(bits) {
  const n = bits.length

  let S = 0
  for (const bit of bits) {
    S += bit === '1' ? 1 : -1
  }

  const sObs = Math.abs(S) / Math.sqrt(n)
  const pValue = erfc(sObs / Math.sqrt(2))

  return {
    n,
    S,
    sObs,
    pValue,
    pass: pValue >= 0.01, // standard NIST significance level, alpha = 0.01
  }
}