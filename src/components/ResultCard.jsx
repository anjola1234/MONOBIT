function StatusPill({ pass }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 font-mono text-xs ${
        pass
          ? 'bg-true-signal/15 text-true-signal'
          : 'bg-weak-signal/15 text-weak-signal'
      }`}
    >
      {pass ? 'PASS' : 'FAIL'}
    </span>
  )
}

function TestRow({ name, result }) {
  if (!result || result.applicable === false) {
    return (
      <div className="flex items-center justify-between border-t border-panel py-3 first:border-t-0">
        <span className="text-sm text-fg-muted">{name}</span>
        <span className="font-mono text-xs text-fg-muted">not applicable</span>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between border-t border-panel py-3 first:border-t-0">
      <span className="text-sm text-fg-muted">{name}</span>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-fg-muted">
          p = {result.pValue.toFixed(4)}
        </span>
        <StatusPill pass={result.pass} />
      </div>
    </div>
  )
}

export default function ResultCard({ label, colorClass, freqResult, runsResult }) {
  return (
    <div className="rounded-lg border border-panel bg-panel/40 p-5">
      <h3 className={`font-mono text-sm uppercase tracking-wider ${colorClass}`}>
        {label}
      </h3>
      <div className="mt-2">
        <TestRow name="Frequency (Monobit)" result={freqResult} />
        <TestRow name="Runs" result={runsResult} />
      </div>
    </div>
  )
}