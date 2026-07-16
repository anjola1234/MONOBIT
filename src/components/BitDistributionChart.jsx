import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function BitDistributionChart({ trueAnalysis, lcgAnalysis }) {
  const data = [
    { bit: '0', 'True RNG': trueAnalysis.zerosCount, LCG: lcgAnalysis.zerosCount },
    { bit: '1', 'True RNG': trueAnalysis.onesCount, LCG: lcgAnalysis.onesCount },
  ]

  return (
    <div className="rounded-lg border border-panel bg-panel/40 p-5">
      <h3 className="font-mono text-xs uppercase tracking-wider text-fg-muted">
        Bit distribution
      </h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F2430" />
            <XAxis dataKey="bit" stroke="#8B93A7" fontSize={12} />
            <YAxis stroke="#8B93A7" fontSize={12} />
            <Tooltip contentStyle={{ background: '#131722', border: '1px solid #1F2430', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="True RNG" fill="#5FD4C4" radius={[4, 4, 0, 0]} />
            <Bar dataKey="LCG" fill="#E8A33D" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}