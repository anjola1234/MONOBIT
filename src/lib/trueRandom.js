/**
 * Generates `bitLength` bits using the browser's CSPRNG
 * (crypto.getRandomValues) — our "true" randomness source.
 */
export function trueRandomBits(bitLength) {
  const wordsNeeded = Math.ceil(bitLength / 32)
  const array = new Uint32Array(wordsNeeded)
  crypto.getRandomValues(array)

  let bits = ''
  for (const word of array) {
    bits += word.toString(2).padStart(32, '0')
  }

  return bits.slice(0, bitLength)
}