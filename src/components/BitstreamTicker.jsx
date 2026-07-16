import { useMemo } from 'react'
import { trueRandomBits } from '../lib/trueRandom'
import { lcgBits, LCG_MODES } from '../lib/lcg'

function BitRow({ bits, colorClass, label }) {
  const doubled = bits + bits // duplicated for a seamless scroll loop

  return (
    <div className="relative overflow-hidden border-b border-panel py-3 last:border-b-0">
      <div className="pointer-events-none absolute left-0 top-0 z-10 flex h-full w-44 items-center overflow-hidden bg-gradient-to-r from-ink via-ink/95 to-transparent pl-4">
        <span className="truncate font-mono text-xs uppercase tracking-wide text-fg-muted">
          {label}
        </span>
      </div>
      <div className="ticker-scroll flex w-max whitespace-nowrap pl-48 font-mono text-lg">
        {doubled.split('').map((bit, i) => (
          <span key={i} className={`inline-block w-5 text-center ${colorClass}`}>
            {bit}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function BitstreamTicker() {
  const trueBits = useMemo(() => trueRandomBits(120), [])
  const lcgLsbBits = useMemo(() => lcgBits(120, 42, LCG_MODES.LSB), [])

  return (
    <div className="rounded-lg border border-panel bg-panel/40">
      <BitRow bits={trueBits} colorClass="text-true-signal" label="True RNG" />
      <BitRow bits={lcgLsbBits} colorClass="text-weak-signal" label="LCG · low bit" />
    </div>
  )
}