import { useMemo, useState } from 'react'
import { FlaskConical, TrendingUp } from 'lucide-react'
import { beladyDemo } from '../algorithms/analysis.js'
import MiniMatrix from './MiniMatrix.jsx'
import './features.css'

export default function BeladyDemo({ onLoad }) {
  const [shown, setShown] = useState(false)
  const demo = useMemo(() => beladyDemo(), [])
  const { fifo3, fifo4, lru, optimal } = demo

  return (
    <div className="card">
      <h3><FlaskConical size={20} /> Demo Belady&apos;s Anomaly</h3>
      <p className="sub" style={{ marginTop: 0 }}>
        Biasanya makin banyak slot memori, makin sedikit page fault. Dengan FIFO dan urutan{' '}
        <b>{demo.pages.join(', ')}</b>, yang terjadi justru sebaliknya.
      </p>
      <div className="row">
        <button className="btn btn-primary" onClick={() => setShown(true)}>
          <TrendingUp size={16} /> Jalankan Demo (3 slot vs 4 slot)
        </button>
        <button className="btn btn-ghost" onClick={onLoad}>Muat ke Simulasi</button>
      </div>

      {shown && (
        <>
          <div className="belady-pair">
            <div className="belady-stat better">
              <span>FIFO · 3 slot</span>
              <b>{fifo3.faults}</b>
              <small>page fault dari {fifo3.total} permintaan</small>
            </div>
            <div className={'belady-stat ' + (demo.anomaly ? 'worse' : 'better')}>
              <span>FIFO · 4 slot</span>
              <b>{fifo4.faults}</b>
              <small>page fault dari {fifo4.total} permintaan</small>
            </div>
          </div>
          <div className="alert fault">
            <b>Anomali terjadi:</b> memori ditambah dari 3 ke 4 slot, tetapi page fault FIFO naik dari {fifo3.faults} menjadi {fifo4.faults}.
            Penyebabnya, FIFO hanya melihat urutan masuk, bukan seberapa sering atau seberapa baru sebuah data dipakai,
            sehingga data yang sebentar lagi diminta bisa ikut terbuang.
          </div>
          <div className="matrix-trio" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', marginTop: '1rem' }}>
            <MiniMatrix steps={fifo3.steps} cap={3} title="FIFO · 3 slot" color="#06b6d4" faults={fifo3.faults} />
            <MiniMatrix steps={fifo4.steps} cap={4} title="FIFO · 4 slot" color="#06b6d4" faults={fifo4.faults} />
          </div>
          <p className="belady-extra">
            <b>Pembanding:</b> LRU {lru[0].faults} → {lru[1].faults} fault dan Optimal {optimal[0].faults} → {optimal[1].faults} fault
            (3 → 4 slot). Keduanya tidak mengalami anomali karena menambah slot tidak pernah memperburuk hasilnya.
          </p>
        </>
      )}
    </div>
  )
}
