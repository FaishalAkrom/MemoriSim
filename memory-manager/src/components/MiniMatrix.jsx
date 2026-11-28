import './features.css'

// Matriks ringkas (read-only) untuk ditampilkan berdampingan. Memakai kelas warna dari matriks utama.
export default function MiniMatrix({ steps, cap, title, color, faults }) {
  return (
    <div className="mini-matrix">
      <div className="mini-matrix-head" style={{ borderTopColor: color }}>
        <b>{title}</b>
        <span>{faults} page fault</span>
      </div>
      <div className="matrix-scroll">
        <table className="matrix-table mini">
          <thead>
            <tr>
              <th className="sticky-col">Data</th>
              {steps.map((s) => (
                <th key={s.step}><span className="matrix-page-badge mini-badge">{s.page}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: cap }).map((_, slotIdx) => (
              <tr key={slotIdx}>
                <td className="sticky-col">S{slotIdx + 1}</td>
                {steps.map((s) => {
                  const val = s.memory[slotIdx]
                  const target = s.slot === slotIdx
                  let cls = 'matrix-cell'
                  if (val === null) cls += ' cell-empty'
                  else if (target && !s.hit) cls += s.evicted !== null ? ' cell-replaced' : ' cell-fresh'
                  else if (target && s.hit) cls += ' cell-hit'
                  else cls += ' cell-keep'
                  return <td key={s.step} className={cls}>{val === null ? '–' : val}</td>
                })}
              </tr>
            ))}
            <tr className="status-row">
              <td className="sticky-col">Ket.</td>
              {steps.map((s) => (
                <td key={s.step}>
                  <span className={`status-pill mini-pill ${s.hit ? 'hit' : 'fault'}`}>{s.hit ? 'H' : 'F'}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
