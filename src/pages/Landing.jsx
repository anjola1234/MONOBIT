import { useMemo } from 'react'
import { trueRandomBits } from '../lib/trueRandom'
import { lcgBits, LCG_MODES } from '../lib/lcg'
import BitstreamTicker from '../components/BitstreamTicker'

const steps = [
  {
    n: 1,
    ml: 'ml-0 sm:ml-0',
    title: 'Generate',
    copy: "Pick a bit length, an LCG seed, and exactly which bits get exposed from the weak generator: its full 32-bit output, just the last byte, or only its last bit.",
  },
  {
    n: 2,
    ml: 'ml-0 sm:ml-11',
    title: 'Test',
    copy: 'Both sequences run through the Frequency (Monobit) and Runs tests, the same statistical family used to vet cryptographic RNGs before they ship.',
  },
  {
    n: 3,
    ml: 'ml-0 sm:ml-[88px]',
    title: 'Compare',
    copy: "See pass/fail and p-values side by side, then isolate the weak generator's low bit and watch it fail outright: the exact weakness a real attacker would target first.",
  },
]

export default function Landing({ onEnter }) {
  const trueBits = useMemo(() => trueRandomBits(120), [])
  const lcgLsbBits = useMemo(() => lcgBits(120, 42, LCG_MODES.LSB), [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream px-4 py-10 sm:px-6 sm:py-[72px]">
      <div
        className="pointer-events-none absolute right-[-90px] top-[-110px] h-[220px] w-[220px] rounded-full sm:right-[-170px] sm:top-[-190px] sm:h-[400px] sm:w-[400px]"
        style={{ background: 'var(--color-sage-200)' }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-16 flex items-baseline justify-between gap-4">
          <span className="font-display text-[34px]">Monobit</span>
        </div>

        <h1 className="text-[clamp(34px,5.6vw,50px)] leading-[1.1] tracking-tight">
          <span className="block">Not all randomness</span>
          <span className="block">is random.</span>
        </h1>
        <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-neutral-800">
          Below are two live bit streams. The top row comes from your browser's real entropy source, the same one
          behind your passwords and session keys. The bottom row comes from a generator textbooks still call
          "random," with its weakest bit exposed. Watch both for a few seconds; you don't need statistics to spot
          which one is faking it.
        </p>

        <BitstreamTicker trueBits={trueBits} lcgBits={lcgLsbBits} />

        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-neutral-800">
          Look at the bottom row: it's just <strong>1, 0, 1, 0, 1, 0…</strong> forever, the same seed always
          produces the same predictable flip. The top row never settles into a pattern like that, no matter how
          long you watch. That's the entire idea behind Monobit, prove the difference with math, not just a hunch.
        </p>

        <h2 className="mt-24 text-2xl">How it works</h2>
        <div className="mt-8 flex flex-col gap-9">
          {steps.map((s) => (
            <div key={s.n} className={`flex items-start gap-5 ${s.ml}`}>
              <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-sage-500 font-display text-base text-cream">
                {s.n}
              </span>
              <div className="pt-0.5">
                <h3 className="mb-2 text-lg">{s.title}</h3>
                <p className="max-w-[52ch] text-[14.5px] leading-relaxed text-neutral-800">{s.copy}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onEnter}
          className="mt-[88px] inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-7 py-3.5 text-[15px] text-cream transition hover:bg-accent-600"
        >
          Run the tests
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
