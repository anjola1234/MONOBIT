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
  { value: LCG_MODES.FULL, label: 'Every bit', help: 'Uses the full generated number, which usually looks fine even though the generator is weak underneath.' },
  { value: LCG_MODES.LOW_BYTE, label: 'Last 8 bits', help: 'Uses only the tail end of each number, where the weakness starts to show.' },
  { value: LCG_MODES.LSB, label: 'Last bit', help: 'Uses only the very last bit of each number, the weak spot, clearly visible.' },
]

const MIN_BITS = 8
const MAX_BITS = 2048

function Stepper({ value, onChange, dec, inc, colorClass }) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={dec}
        aria-label="Decrease"
        className={`flex h-5 w-5 flex-none items-center justify-center rounded-full text-cream ${colorClass}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
      </button>
      <input
        type="number"
        value={value}
        onChange={onChange}
        className="w-full rounded-full border border-divider bg-surface px-3.5 py-1.5 text-center text-sm outline-none focus-visible:border-accent-500"
      />
      <button
        type="button"
        onClick={inc}
        aria-label="Increase"
        className={`flex h-5 w-5 flex-none items-center justify-center rounded-full text-cream ${colorClass}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
      </button>
    </div>
  )
}

export default function Tester({ onBack }) {
  const [bitLength, setBitLength] = useState(256)
  const [seed, setSeed] = useState(42)
  const [mode, setMode] = useState(LCG_MODES.FULL)
  const [results, setResults] = useState(null)

  const isShortLength = bitLength >= MIN_BITS && bitLength < 100
  const isInvalidLength = !Number.isFinite(bitLength) || bitLength < MIN_BITS || bitLength > MAX_BITS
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
    <div className="min-h-screen bg-cream px-6 py-14">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <button onClick={onBack} className="flex items-center gap-1.5 font-display text-[22px] text-ink">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
            Monobit
          </button>
          <span className="text-xs uppercase tracking-wide text-neutral-700">tester</span>
        </div>

        <h1 className="text-[30px]">Generate &amp; compare</h1>
        <p className="mt-2 max-w-[60ch] text-sm text-neutral-800">
          Generate a bit sequence from both sources, see the actual bits, and run the same randomness tests on each.
        </p>

        <div className="mt-7 grid gap-5 rounded-md bg-surface p-5 shadow-sm sm:grid-cols-3">
          <div>
            <label className="block text-sm">How many bits</label>
            <div className="mt-2">
              <Stepper
                value={bitLength}
                onChange={(e) => setBitLength(Number(e.target.value))}
                dec={() => setBitLength((v) => Math.max(MIN_BITS, (Number(v) || 0) - 8))}
                inc={() => setBitLength((v) => Math.min(MAX_BITS, (Number(v) || 0) + 8))}
                colorClass="bg-accent-800"
              />
            </div>
            <span className="mt-1.5 block text-xs text-neutral-700">More bits = more reliable results.</span>
            {isShortLength && (
              <span className="mt-1 block text-xs font-semibold text-accent-700">Below 100 bits, results aren't statistically meaningful.</span>
            )}
          </div>

          <div>
            <label className="block text-sm">LCG seed</label>
            <div className="mt-2">
              <Stepper
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                dec={() => setSeed((v) => (Number(v) || 0) - 1)}
                inc={() => setSeed((v) => (Number(v) || 0) + 1)}
                colorClass="bg-accent-800"
              />
            </div>
            <span className="mt-1.5 block text-xs text-neutral-700">Same seed always produces the same output.</span>
          </div>

          <div>
            <label className="block text-sm">Bits used from LCG</label>
            <div className="mt-2 flex overflow-hidden rounded-full border border-divider">
              {MODE_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex flex-1 cursor-pointer items-center justify-center px-3 py-1.5 text-[13px] ${
                    mode === opt.value ? 'bg-accent-500 text-cream' : 'hover:bg-black/5'
                  }`}
                >
                  <input
                    type="radio"
                    name="mode"
                    className="sr-only"
                    checked={mode === opt.value}
                    onChange={() => setMode(opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            <span className="mt-1.5 block text-xs text-neutral-700">{activeMode.help}</span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isInvalidLength}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-[15px] text-cream transition hover:bg-accent-600 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-700"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M8 16H3v5" />
          </svg>
          Generate &amp; run tests
        </button>
        {isInvalidLength && (
          <p className="mt-2 text-xs font-semibold text-accent-700">Enter a bit length between {MIN_BITS} and {MAX_BITS}.</p>
        )}

        {!results && (
          <p className="mt-10 text-sm text-neutral-700">
            No results yet. Set your parameters and generate to see both sources compared.
          </p>
        )}

        {results && (
          <div className="mt-10 flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <BitGrid bits={results.trueBits} label="True RNG" tagClass="bg-sage-100 text-sage-800" dotOnColor="var(--color-sage-500)" />
              <BitGrid bits={results.lcgBits} label="LCG" tagClass="bg-accent-100 text-accent-800" dotOnColor="var(--color-accent-500)" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ResultCard label="True RNG" tagClass="bg-sage-100 text-sage-800" freqResult={results.trueFreq} runsResult={results.trueRuns} />
              <ResultCard label="LCG" tagClass="bg-accent-100 text-accent-800" freqResult={results.lcgFreq} runsResult={results.lcgRuns} />
            </div>

            <BitDistributionChart trueAnalysis={results.trueAnalysis} lcgAnalysis={results.lcgAnalysis} bitLength={bitLength} />
          </div>
        )}
      </div>
    </div>
  )
}
