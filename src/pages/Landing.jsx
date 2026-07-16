import BitstreamTicker from '../components/BitstreamTicker'

export default function Landing({ onEnter }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 flex items-baseline justify-between">
        <span className="font-mono text-sm uppercase tracking-wider text-fg-muted">
          Monobit
        </span>
        <span className="font-mono text-xs text-fg-muted">
          randomness &amp; entropy testing
        </span>
      </div>

      <BitstreamTicker />

      <p className="mt-4 text-center font-mono text-xs text-fg-muted">
        Two bit streams above — one is a browser CSPRNG, the other is a classic
        weak generator with its low bit exposed. You shouldn't need a
        statistics course to tell which is which.
      </p>

      <h1 className="mt-16 font-display text-4xl font-medium leading-tight text-fg sm:text-5xl">
        Not all randomness is random.
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
        Monobit runs real statistical randomness tests — the same family used
        to vet cryptographic RNGs — against your browser's true entropy
        source and a textbook weak pseudo-random generator, side by side.
      </p>

      <div className="mt-14 grid gap-8 sm:grid-cols-3">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-true-signal">
            What it checks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">
            The Frequency (Monobit) test checks for bias between 0s and 1s.
            The Runs test checks whether the sequence switches at a rate
            consistent with true randomness.
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-true-signal">
            Why it matters
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">
            Cryptographic keys, tokens, and nonces all depend on unpredictable
            bits. A generator that "looks random" can still fail these tests
            — and a generator that passes can still be structurally weak.
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-true-signal">
            What you'll see
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">
            Generate both sources at any length, compare pass/fail and
            p-values directly, and control exactly which bits get pulled
            from the weak generator to watch it pass — or fail.
          </p>
        </div>
      </div>

      <button
        onClick={onEnter}
        className="mt-16 rounded-md border border-true-signal/40 bg-true-signal/10 px-6 py-3 font-mono text-sm text-true-signal transition hover:bg-true-signal/20"
      >
        Run the tests →
      </button>
    </div>
  )
}