import type { ModeForm, Task, TaskForm } from './types'

type TambahTugas = (form: TaskForm) => void
type UbahTugas = (id: number, form: TaskForm) => void
type IsiForm = (tugas: Task | null) => void

export function pasangForm(
  area: HTMLElement,
  tambah: TambahTugas,
  ubah: UbahTugas,
): IsiForm {
  area.innerHTML = `
    <h2 id="judul-form"></h2>
    <form id="formulir" class="formulir" novalidate>
      <div class="form-grid">
        <label>
          <span>Judul Tugas</span>
          <input id="input-judul" type="text" maxlength="100" autocomplete="off" />
        </label>
        <label>
          <span>Mata Kuliah</span>
          <input id="input-matkul" type="text" maxlength="60" autocomplete="off" />
        </label>
        <label class="deadline-field">
          <span>Deadline Tugas</span>
          <input id="input-deadline" type="datetime-local" />
        </label>
      </div>
      <p id="pesan-form" class="pesan" role="alert"></p>
      <div class="form-aksi">
        <button id="tombol-simpan" type="submit"></button>
        <button id="tombol-batal" type="button" class="batal">Batal</button>
      </div>
    </form>
  `

  function ambil<T extends Element>(selector: string): T {
    const hasil = area.querySelector<T>(selector)
    if (hasil === null) throw new Error(`Elemen ${selector} tidak ditemukan`)
    return hasil
  }

  const judulForm = ambil<HTMLHeadingElement>('#judul-form')
  const formulir = ambil<HTMLFormElement>('#formulir')
  const inputJudul = ambil<HTMLInputElement>('#input-judul')
  const inputMatkul = ambil<HTMLInputElement>('#input-matkul')
  const inputDeadline = ambil<HTMLInputElement>('#input-deadline')
  const pesan = ambil<HTMLParagraphElement>('#pesan-form')
  const tombolSimpan = ambil<HTMLButtonElement>('#tombol-simpan')
  const tombolBatal = ambil<HTMLButtonElement>('#tombol-batal')

  let mode: ModeForm = 'tambah'
  let idEdit: number | null = null

  function isiForm(tugas: Task | null): void {
    mode = tugas === null ? 'tambah' : 'edit'
    idEdit = tugas === null ? null : tugas.id
    inputJudul.value = tugas === null ? '' : tugas.judul
    inputMatkul.value = tugas === null ? '' : tugas.mataKuliah
    inputDeadline.value = tugas === null ? '' : tugas.deadline
    judulForm.textContent = mode === 'tambah' ? 'Tambah Tugas Baru' : 'Ubah tugas'
    tombolSimpan.textContent = mode === 'tambah' ? 'Tambah Tugas' : 'Simpan perubahan'
    tombolBatal.hidden = mode === 'tambah'
    pesan.textContent = ''
  }

  formulir.addEventListener('submit', (event) => {
    event.preventDefault()

    const form: TaskForm = {
      judul: inputJudul.value.trim(),
      mataKuliah: inputMatkul.value.trim(),
      deadline: inputDeadline.value,
    }

    if (form.judul === '' || form.mataKuliah === '' || form.deadline === '') {
      pesan.textContent = 'Judul, mata kuliah, dan deadline wajib diisi.'
      return
    }

    if (mode === 'edit' && idEdit !== null) {
      ubah(idEdit, form)
    } else {
      tambah(form)
    }

    isiForm(null)
  })

  tombolBatal.addEventListener('click', () => {
    isiForm(null)
  })

  isiForm(null)
  return isiForm
}
