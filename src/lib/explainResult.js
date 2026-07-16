export function explainPValue(pValue) {
  if (pValue === null || pValue === undefined) return null
  const pct = (pValue * 100).toFixed(1)
  return `A truly random source would look this uneven or worse about ${pct}% of the time.`
}

export function explainPass(pass) {
  return pass
    ? 'Looks statistically random.'
    : 'Shows a detectable pattern — not what true randomness looks like.'
}