import { useMemo, useState } from 'react'
import { runAll, cumulativeFaults, firstBehind } from '../algorithms/analysis.js'
import ComparisonChart from '../components/ComparisonChart.jsx'
import CumulativeChart from '../components/CumulativeChart.jsx'
import MiniMatrix from '../components/MiniMatrix.jsx'
import '../components/features.css'
const f = (n) => `${Number.isInteger(n) ? n : n.toFixed(1)}%`

function conclusion(data) {
  const min = Math.min(...data.map((d) => d.faults))
  const best = data.filter((d) => d.faults === min).map((d) => d.name)
  if (best.length === data.length) return 'Pada urutan data ini, ketiga algoritma menghasilkan jumlah Page Fault yang sama.'
  const others = data.filter((d) => d.faults !== min).map((d) => d.name)
  return `Pada urutan data ini, algoritma ${best.join(' dan ')} menghasilkan Page Fault paling sedikit (${min}) dibandingkan ${others.join(' dan ')}.`
}

export default function Comparison({ config, go }) {
  // Jumlah slot bisa diubah di sini tanpa mengubah pengaturan di halaman Simulasi.
  const [cap, setCap] = useState(config.cap)
  const runs = useMemo(() => runAll(config.pages, cap), [config.pages, cap])
  const series = useMemo(() => cumulativeFaults(runs), [runs])
  const behind = useMemo(() => firstBehind(runs, series), [runs, series])
  const lagging = runs.filter((r) => behind[r.key] !== null)

  return (
    <section className="page">
      <h1>Perbandingan Algoritma</h1>
      <p className="sub">Input: <b>{config.pages.join(', ')}</b>. Ubah urutan data di halaman Simulasi.</p>

      <div className="compare-toolbar">
        <label>Jumlah Slot Memori{' '}
          <select value={cap} onChange={(e) => setCap(Number(e.target.value))}>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} Slot</option>)}
          </select>
        </label>
      </div>

      <div className="cards3">
        {runs.map((d) => (
          <div className="card" key={d.key} style={{ borderTop: `5px solid ${d.color}` }}>
            <h3>{d.name}</h3>
            <p>Page Fault: <b>{d.faults}</b> ({f(d.faultRatio)})</p>
            <p>Hit: <b>{d.hits}</b> ({f(d.hitRatio)})</p>
          </div>
        ))}
      </div>

      <div className="card"><h3>Grafik Page Fault</h3><ComparisonChart data={runs} /></div>

      <div className="card">
        <h3>Page Fault Kumulatif per Langkah</h3>
        <CumulativeChart series={series} runs={runs} />
        {lagging.length === 0 ? (
          <p>Ketiga algoritma selalu sama banyak page fault di setiap langkah.</p>
        ) : (
          <ul className="behind-list">
            {lagging.map((r) => (
              <li key={r.key}><b>{r.name}</b> mulai tertinggal (page fault lebih banyak dari yang terbaik) di langkah <b>{behind[r.key]}</b>.</li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h3>Matriks Ketiga Algoritma</h3>
        <p className="sub" style={{ marginTop: 0 }}>F = page fault, H = hit. Hijau: data baru masuk, ungu: data pengganti, biru: hit.</p>
        <div className="matrix-trio">
          {runs.map((r) => (
            <MiniMatrix key={r.key} steps={r.steps} cap={cap} title={r.name} color={r.color} faults={r.faults} />
          ))}
        </div>
      </div>

      <div className="alert info"><b>Kesimpulan:</b> {conclusion(runs)}</div>
      <button className="btn btn-primary" onClick={() => go('simulasi')}>Ubah Input Simulasi</button>
    </section>
  )
}
