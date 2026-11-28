export interface Task {
  id: number
  judul: string
  mataKuliah: string
  selesai: boolean
}

export interface TaskForm {
  judul: string
  mataKuliah: string
}

export type StatusTugas = 'Belum Selesai' | 'Selesai'
export type ModeForm = 'tambah' | 'edit'

export function teksStatus(selesai: boolean): StatusTugas {
  return selesai ? 'Selesai' : 'Belum Selesai'
}
