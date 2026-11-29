export interface Task {
  id: number
  judul: string
  mataKuliah: string
  deadline: string
  selesai: boolean
}

export interface TaskForm {
  judul: string
  mataKuliah: string
  deadline: string
}

export type StatusTugas = 'Belum Selesai' | 'Selesai'
export type ModeForm = 'tambah' | 'edit'

export function teksStatus(selesai: boolean): StatusTugas {
  return selesai ? 'Selesai' : 'Belum Selesai'
}

export function formatDeadline(nilai: string): string {
  if (nilai === '') return '-'

  const tanggal = new Date(nilai)
  if (Number.isNaN(tanggal.getTime())) return '-'

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(tanggal)
}
