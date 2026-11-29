import type { Task } from './types'

const KUNCI_TUGAS = 'daftar-tugas-kuliah:v1'

export function baca<T>(kunci: string, fallback: T): T {
  try {
    const teks = localStorage.getItem(kunci)
    if (teks === null) return fallback
    return JSON.parse(teks) as T
  } catch {
    return fallback
  }
}

export function simpan<T>(kunci: string, nilai: T): void {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai))
  } catch {
    return
  }
}

export function muatTugas(): Task[] {
  const hasil = baca<Task[]>(KUNCI_TUGAS, [])
  return Array.isArray(hasil)
    ? hasil.map((tugas) => ({ ...tugas, deadline: tugas.deadline ?? '' }))
    : []
}

export function simpanTugas(tugas: Task[]): void {
  simpan(KUNCI_TUGAS, tugas)
}
