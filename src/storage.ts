import type { Task } from './types'

const data: Record<string, unknown> = {}

export function baca<T>(kunci: string, fallback: T): T {
  const nilai = data[kunci]
  return nilai === undefined ? fallback : (nilai as T)
}

export function simpan<T>(kunci: string, nilai: T): void {
  data[kunci] = nilai
}

export function muatTugas(): Task[] {
  return baca<Task[]>('daftar-tugas', [])
}

export function simpanTugas(tugas: Task[]): void {
  simpan('daftar-tugas', tugas)
}
