import { ALGORITHMS, summarize } from './index.js'
import { fifo } from './fifo.js'
import { lru } from './lru.js'
import { optimal } from './optimal.js'
import { BELADY_SEQUENCE } from './presets.js'

// Jalankan ketiga algoritma sekaligus dan simpan langkah-langkahnya.
export function runAll(pages, cap) {
  return Object.entries(ALGORITHMS).map(([key, a]) => {
    const steps = a.run(pages, cap)
    return { key, name: a.label, color: a.color, steps, ...summarize(steps) }
  })
}

// Data grafik garis: jumlah page fault kumulatif di tiap langkah.
export function cumulativeFaults(runs) {
  const total = runs[0].steps.length
  const running = Object.fromEntries(runs.map((r) => [r.key, 0]))
  return Array.from({ length: total }, (_, i) => {
    const row = { step: i + 1 }
    runs.forEach((r) => {
      if (!r.steps[i].hit) running[r.key] += 1
      row[r.key] = running[r.key]
    })
    return row
  })
}

// Langkah pertama saat sebuah algoritma punya fault lebih banyak daripada yang terbaik.
export function firstBehind(runs, series) {
  return Object.fromEntries(
    runs.map((r) => {
      const row = series.find((s) => s[r.key] > Math.min(...runs.map((x) => s[x.key])))
      return [r.key, row ? row.step : null]
    }),
  )
}

// Demo Belady: FIFO pada 3 vs 4 slot (pembanding: LRU dan Optimal).
export function beladyDemo(pages = BELADY_SEQUENCE) {
  const make = (algo, run, cap) => {
    const steps = run(pages, cap)
    return { algo, cap, steps, ...summarize(steps) }
  }
  const fifo3 = make('FIFO', fifo, 3)
  const fifo4 = make('FIFO', fifo, 4)
  return {
    pages,
    fifo3,
    fifo4,
    anomaly: fifo4.faults > fifo3.faults,
    lru: [make('LRU', lru, 3), make('LRU', lru, 4)],
    optimal: [make('Optimal', optimal, 3), make('Optimal', optimal, 4)],
  }
}
