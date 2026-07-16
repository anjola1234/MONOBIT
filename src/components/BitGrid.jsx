export default function BitGrid({ bits, label, tagClass, dotOnColor }) {
  return (
    <div className="rounded-md bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tagClass}`}>
          {label}
        </span>
        <span className="text-[11px] text-neutral-700">{bits.length} bits</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-0.5 rounded-sm bg-cream p-2.5">
        {bits.split('').map((bit, i) => (
          <span
            key={i}
            title={`bit ${i}: ${bit}`}
            className="inline-block h-[7px] w-[7px] rounded-[2px]"
            style={{ background: bit === '1' ? dotOnColor : 'var(--color-neutral-300)' }}
          />
        ))}
      </div>
    </div>
  )
}
