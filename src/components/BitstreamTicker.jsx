function BitRow({ bits, label, colorClass }) {
  const doubled = bits + bits // duplicated for a seamless scroll loop

  return (
    <div className="relative overflow-hidden border-b border-divider py-3.5 last:border-b-0">
      <div className="pointer-events-none absolute left-0 top-0 z-10 flex h-full w-[96px] items-center overflow-hidden bg-gradient-to-r from-surface from-60% to-transparent pl-4 sm:w-[165px]">
        <span className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-wide ${colorClass}`}>
          {label}
        </span>
      </div>
      <div className="ticker-scroll flex w-max whitespace-nowrap pl-[108px] font-mono text-[15px] sm:pl-[180px]">
        {doubled.split('').map((bit, i) => (
          <span key={i} className={`inline-block w-[18px] text-center ${colorClass}`}>
            {bit}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function BitstreamTicker({ trueBits, lcgBits }) {
  return (
    <div className="mt-12 overflow-hidden rounded-lg bg-surface shadow-sm">
      <BitRow bits={trueBits} label="True RNG" colorClass="text-sage-800" />
      <BitRow bits={lcgBits} label="LCG · low bit" colorClass="text-accent-700" />
    </div>
  )
}
