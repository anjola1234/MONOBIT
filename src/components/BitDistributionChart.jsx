function Bar({ heightPct, count, colorVar }) {
  return (
    <div
      className="flex max-w-[120px] flex-1 items-start justify-center rounded-t-lg transition-[height] duration-300 ease-out"
      style={{ height: `${heightPct}%`, background: colorVar }}
    >
      <span className="mt-1.5 text-xs font-semibold text-cream">{count}</span>
    </div>
  )
}

export default function BitDistributionChart({ trueAnalysis, lcgAnalysis, bitLength }) {
  const n = bitLength || 1
  const pct = (count) => Math.max(2, (count / n) * 100)

  return (
    <div className="rounded-md bg-surface p-5 shadow-sm">
      <h3 className="text-[17px]">Bit distribution</h3>
      <p className="mt-1 text-[13px] text-neutral-700 opacity-80">
        How many 0s and 1s each source produced, out of {bitLength} bits.
      </p>
      <div className="mt-3 flex h-[160px] items-end gap-6">
        <div className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <div className="flex h-full w-full items-end justify-center gap-2.5">
            <Bar heightPct={pct(trueAnalysis.zerosCount)} count={trueAnalysis.zerosCount} colorVar="var(--color-sage-500)" />
            <Bar heightPct={pct(lcgAnalysis.zerosCount)} count={lcgAnalysis.zerosCount} colorVar="var(--color-accent-500)" />
          </div>
          <span className="text-xs text-neutral-700">0s</span>
        </div>
        <div className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <div className="flex h-full w-full items-end justify-center gap-2.5">
            <Bar heightPct={pct(trueAnalysis.onesCount)} count={trueAnalysis.onesCount} colorVar="var(--color-sage-500)" />
            <Bar heightPct={pct(lcgAnalysis.onesCount)} count={lcgAnalysis.onesCount} colorVar="var(--color-accent-500)" />
          </div>
          <span className="text-xs text-neutral-700">1s</span>
        </div>
      </div>
      <div className="mt-2 flex gap-5">
        <span className="flex items-center gap-1.5 text-xs text-neutral-700">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-sage-500" />True RNG
        </span>
        <span className="flex items-center gap-1.5 text-xs text-neutral-700">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-accent-500" />LCG
        </span>
      </div>
    </div>
  )
}
