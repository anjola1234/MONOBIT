const A = 1664525
const C = 1013904223
const M = 4294967296 // 2^32

export const LCG_MODES = {
  FULL: 'full',       // all 32 bits per call — looks statistically fine in aggregate
  LOW_BYTE: 'low-byte', // lowest 8 bits per call
  LSB: 'lsb',          // lowest 1 bit per call — where the real weakness shows
}

/**
 * Generates `bitLength` bits from a Linear Congruential Generator.
 *
 * `mode` controls which bits of each 32-bit output get kept. LCGs are
 * known to be structurally weak specifically in their low-order bits —
 * 'full' extraction dilutes that weakness across a whole word (often
 * passes statistical tests); 'lsb' isolates it (reliably fails).
 *
 * Constants (a, c, m) are the well-known "Numerical Recipes" LCG values.
 * Same seed always produces the exact same bit sequence.
 */
export function lcgBits(bitLength, seed, mode = LCG_MODES.FULL) {
  const bitsPerCall =
    mode === LCG_MODES.FULL ? 32 : mode === LCG_MODES.LOW_BYTE ? 8 : 1

  let x = seed >>> 0
  let bits = ''

  while (bits.length < bitLength) {
    x = (A * x + C) % M
    const chunk = bitsPerCall === 32 ? x : x & ((1 << bitsPerCall) - 1)
    bits += (chunk >>> 0).toString(2).padStart(bitsPerCall, '0')
  }

  return bits.slice(0, bitLength)
}