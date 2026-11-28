// Preset contoh data + generator urutan acak untuk halaman Simulasi.
export const BELADY_SEQUENCE = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]

export const PRESETS = [
  {
    id: 'buku',
    label: 'Contoh Buku',
    cap: 3,
    text: '1, 2, 3, 1, 4, 1, 2, 5',
    hint: 'Contoh sederhana dari materi kuliah.',
  },
  {
    id: 'belady',
    label: "Belady's Anomaly",
    cap: 3,
    text: BELADY_SEQUENCE.join(', '),
    hint: 'Dengan FIFO, 4 slot justru lebih banyak page fault daripada 3 slot.',
  },
  {
    id: 'locality',
    label: 'Locality Tinggi',
    cap: 3,
    text: '1, 2, 3, 1, 2, 4, 1, 2, 5, 1, 2, 3, 1, 2, 4, 1, 2, 5, 1, 2',
    hint: 'Data 1 dan 2 sering dipakai ulang, jadi LRU jauh lebih sedikit page fault daripada FIFO.',
  },
]

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// Urutan acak: panjang 10-20, nilai 1..maxPage (maxPage 5-9).
export function randomSequence() {
  const length = randInt(10, 20)
  const maxPage = randInt(5, 9)
  return Array.from({ length }, () => randInt(1, maxPage))
}
