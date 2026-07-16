import { useState } from 'react'
import { trueRandomBits } from '../lib/trueRandom'
import { lcgBits, LCG_MODES } from '../lib/lcg'
import { frequencyTest } from '../lib/frequencyTest'
import { runsTest } from '../lib/runsTest'
import { analyzeBits } from '../lib/analyzeBits'
import ResultCard from '../components/ResultCard'
import BitGrid from '../components/BitGrid'
import BitDistributionChart from '../components/BitDistributionChart'

const MODE_OPTIONS = [
  {
    value: LCG_MODES.FULL,
    label: 'Every bit',
    help: 'Uses the full generated number — usually looks fine even though the generator is weak underneath.',
  },
  {
    value: LCG_MODES.LOW_BYTE,
    label: 'Last 8 bits only',
    help: 'Uses only the tail end of each number — the weakness starts to show.',
  },
  {
    value: LCG_MODES.LSB,
    label: 'Last bit only',
    help: 'Uses only the very last bit of each number — the weak spot, clearly visible.',
  },
]

export default function Tester({ onBack }) {
  const [bitLength, setBitLength] = useState(256)
  const [seed, setSeed] = useState(42)
  const [mode, setMode] = useState(LCG_MODES.FULL)
  const [results, setResults] = useState(null)

  const MIN_BITS = 8
  const MAX_BITS = 2048

  const isShortLength = bitLength >= MIN_BITS && bitLength < 100
  const isInvalidLength =
    !Number.isFinite(bitLength) || bitLength < MIN_BITS || bitLength > MAX_BITS
  const activeMode = MODE_OPTIONS.find((m) => m.value === mode)

  function handleGenerate() {
    if (isInvalidLength) return

    const trueBits = trueRandomBits(bitLength)
    const lcgBitsStr = lcgBits(bitLength, seed, mode)

    setResults({
      trueBits,
      lcgBits: lcgBitsStr,
      trueAnalysis: analyzeBits(trueBits),
      lcgAnalysis: analyzeBits(lcgBitsStr),
      trueFreq: frequencyTest(trueBits),
      trueRuns: runsTest(trueBits),
      lcgFreq: frequencyTest(lcgBitsStr),
      lcgRuns: runsTest(lcgBitsStr),
    })
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-10 flex items-baseline justify-between">
        <button onClick={onBack} className="font-mono text-xs text-fg-muted hover:text-fg">
          ← Monobit
        </button>
        <span className="font-mono text-xs text-fg-muted">tester</span>
      </div>

      <h1 className="font-display text-2xl font-medium text-fg">Generate &amp; compare</h1>
      <p className="mt-2 text-sm text-fg-muted">
        Generate a bit sequence from both sources, see the actual bits, and run the same
        randomness tests on each.
      </p>

      <div className="mt-8 grid gap-6 rounded-lg border border-panel bg-panel/40 p-5 sm:grid-cols-3">
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            How many bits
          </span>
          <input
            type="number"
            min={MIN_BITS}
            max={MAX_BITS}
            value={bitLength}
            onChange={(e) => setBitLength(Number(e.target.value))}
            className="mt-2 w-full rounded-md border border-panel bg-ink px-3 py-2 font-mono text-sm text-fg outline-none focus:border-true-signal"
          />
          <span className="mt-1 block text-xs text-fg-muted">More bits = more reliable results.</span>
          {isShortLength && (
            <span className="mt-1 block text-xs text-weak-signal">
              Below 100 bits, results aren't statistically meaningful.
            </span>
          )}
        </label>

        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            LCG seed
          </span>
          <input
            type="number"
            value={seed}
            onChange={(e) => setSeed(Number(e.target.value))}
            className="mt-2 w-full rounded-md border border-panel bg-ink px-3 py-2 font-mono text-sm text-fg outline-none focus:border-true-signal"
          />
          <span className="mt-1 block text-xs text-fg-muted">
            Same seed always produces the same LCG output.
          </span>
        </label>

        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            Bits used from LCG
          </span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="mt-2 w-full rounded-md border border-panel bg-ink px-3 py-2 font-mono text-sm text-fg outline-none focus:border-true-signal"
          >
            {MODE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <span className="mt-1 block text-xs text-fg-muted">{activeMode.help}</span>
        </label>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isInvalidLength}
        className="mt-6 rounded-md border border-true-signal/40 bg-true-signal/10 px-6 py-3 font-mono text-sm text-true-signal transition hover:bg-true-signal/20 disabled:cursor-not-allowed disabled:border-panel disabled:bg-panel/40 disabled:text-fg-muted"
      >
        Generate &amp; run tests
      </button>
      {isInvalidLength && (
        <p className="mt-2 text-xs text-weak-signal">
          Enter a bit length between {MIN_BITS} and {MAX_BITS}.
        </p>
      )}

      {!results && (
        <p className="mt-10 text-sm text-fg-muted">
          No results yet — set your parameters and generate to see both sources compared.
        </p>
      )}

      {results && (
        <div className="mt-10 space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <BitGrid
              bits={results.trueBits}
              label="True RNG"
              labelClass="text-true-signal"
              fillClass="bg-true-signal"
            />
            <BitGrid
              bits={results.lcgBits}
              label="LCG"
              labelClass="text-weak-signal"
              fillClass="bg-weak-signal"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <ResultCard
              label="True RNG"
              colorClass="text-true-signal"
              freqResult={results.trueFreq}
              runsResult={results.trueRuns}
            />
            <ResultCard
              label="LCG"
              colorClass="text-weak-signal"
              freqResult={results.lcgFreq}
              runsResult={results.lcgRuns}
            />
          </div>

          <BitDistributionChart trueAnalysis={results.trueAnalysis} lcgAnalysis={results.lcgAnalysis} />
        </div>
      )}
    </div>
  )
}