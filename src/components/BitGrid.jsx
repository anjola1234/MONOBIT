export default function BitGrid({ bits, label, labelClass, fillClass }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className={`font-mono text-xs uppercase tracking-wider ${labelClass}`}>
          {label}
        </span>
        <span className="font-mono text-xs text-fg-muted">{bits.length} bits</span>
      </div>
      <div className="flex flex-wrap gap-0.5 rounded-md border border-panel bg-ink p-2">
        {bits.split('').map((bit, i) => (
          <span
            key={i}
            title={`bit ${i}: ${bit}`}
            className={`inline-block h-2.5 w-2.5 rounded-xs ${bit === '1' ? fillClass : 'bg-panel'}`}
          />
        ))}
      </div>
    </div>
  )
}