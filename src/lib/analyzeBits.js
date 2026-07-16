/**
 * Analyzes a bit string for the visualizations: how many 0s/1s, and the
 * length of every run (maximal streak of identical bits).
 */
export function analyzeBits(bits) {
  const zerosCount = [...bits].filter((b) => b === '0').length
  const onesCount = bits.length - zerosCount

  const runLengths = []
  if (bits.length > 0) {
    let current = bits[0]
    let length = 1
    for (let i = 1; i < bits.length; i++) {
      if (bits[i] === current) {
        length++
      } else {
        runLengths.push(length)
        current = bits[i]
        length = 1
      }
    }
    runLengths.push(length)
  }

  return { zerosCount, onesCount, runLengths }
}

/**
 * Buckets run lengths into chart-friendly categories: 1, 2, 3, 4, 5+.
 */
export function bucketRunLengths(runLengths) {
  const buckets = { '1': 0, '2': 0, '3': 0, '4': 0, '5+': 0 }
  for (const len of runLengths) {
    if (len >= 5) buckets['5+']++
    else buckets[String(len)]++
  }
  return Object.entries(buckets).map(([length, count]) => ({ length, count }))
}