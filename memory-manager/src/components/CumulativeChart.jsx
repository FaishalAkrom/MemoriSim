import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// Garis dibuat berbeda ketebalannya supaya tetap terlihat saat saling menimpa.
const WIDTH = { FIFO: 5, LRU: 3.5, Optimal: 2 }

export default function CumulativeChart({ series, runs }) {
  return (
    <div style={{ width: '100%', height: 320 }}>
      <ResponsiveContainer>
        <LineChart data={series} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
          <XAxis dataKey="step" stroke="#94a3b8" tick={{ fill: '#94a3b8' }}
            label={{ value: 'Langkah ke-', position: 'insideBottom', offset: -2, fill: '#94a3b8' }} />
          <YAxis allowDecimals={false} stroke="#94a3b8" tick={{ fill: '#94a3b8' }}
            label={{ value: 'Page Fault kumulatif', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
          <Tooltip
            labelFormatter={(v) => `Langkah ${v}`}
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              borderColor: 'rgba(139, 92, 246, 0.4)',
              borderRadius: '12px',
              color: '#f8fafc',
            }}
          />
          <Legend />
          {runs.map((r) => (
            <Line key={r.key} type="stepAfter" dataKey={r.key} name={r.name} stroke={r.color}
              strokeWidth={WIDTH[r.key] || 3} dot={{ r: 3 }} animationDuration={600} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
