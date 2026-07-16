function TestRow({ name, result }) {
  if (!result || result.applicable === false) {
    return (
      <div className="mt-3 border-t border-divider pt-3">
        <div className="flex items-center justify-between">
          <span className="text-sm">{name}</span>
          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-bold text-neutral-800">N/A</span>
        </div>
        <p className="mt-1.5 text-[12.5px] text-neutral-700">
          The sequence is too biased for this test to give a meaningful reading. See the Frequency test above.
        </p>
      </div>
    )
  }

  const pass = result.pass
  return (
    <div className="mt-3 border-t border-divider pt-3">
      <div className="flex items-center justify-between">
        <span className="text-sm">{name}</span>
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-neutral-700">p = {result.pValue.toFixed(4)}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              pass ? 'bg-sage-100 text-sage-800' : 'bg-accent-100 text-accent-800'
            }`}
          >
            {pass ? 'PASS' : 'FAIL'}
          </span>
        </div>
      </div>
      <p className="mt-1.5 text-[12.5px] text-neutral-700">
        {pass ? 'Looks statistically random.' : 'Shows a detectable pattern, not what true randomness looks like.'}
      </p>
    </div>
  )
}

export default function ResultCard({ label, tagClass, freqResult, runsResult }) {
  return (
    <div className="rounded-md bg-surface p-5 shadow-sm">
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tagClass}`}>
        {label}
      </span>
      <TestRow name="Frequency (Monobit)" result={freqResult} />
      <TestRow name="Runs" result={runsResult} />
    </div>
  )
}
