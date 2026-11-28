import { appName, appVersion } from './config'
import { muatTugas, simpanTugas } from './storage'
import { teksStatus, type Task } from './types'
import './style.css'

function elemen<T extends Element>(selector: string): T {
  const hasil = document.querySelector<T>(selector)
  if (hasil === null) throw new Error(`Elemen ${selector} tidak ditemukan`)
  return hasil
}

let daftarTugas: Task[] = muatTugas()

const app = elemen<HTMLDivElement>('#app')

app.innerHTML = `
  <div class="wrapper">
    <header class="header">
      <div>
        <h1 id="nama-aplikasi"></h1>
        <p class="subjudul">Catatan sederhana untuk tugas kuliah kamu.</p>
      </div>
      <span id="versi" class="versi"></span>
    </header>
    <main>
      <section id="form-tugas" class="panel"></section>
      <section class="panel">
        <div class="panel-header">
          <h2>Daftar tugas</h2>
          <span id="jumlah" class="jumlah"></span>
        </div>
        <div id="daftar" class="daftar"></div>
      </section>
    </main>
  </div>
`

elemen<HTMLElement>('#nama-aplikasi').textContent = appName
elemen<HTMLElement>('#versi').textContent = `v${appVersion}`

const daftar = elemen<HTMLDivElement>('#daftar')
const jumlah = elemen<HTMLSpanElement>('#jumlah')

function render(): void {
  const selesai = daftarTugas.filter((tugas) => tugas.selesai).length
  jumlah.textContent = `${selesai}/${daftarTugas.length} selesai`

  if (daftarTugas.length === 0) {
    daftar.innerHTML = '<p class="kosong">Belum ada tugas. Tambahkan tugas pertamamu.</p>'
    return
  }

  daftar.replaceChildren()

  for (const tugas of daftarTugas) {
    const kartu = document.createElement('article')
    kartu.className = tugas.selesai ? 'tugas selesai' : 'tugas'

    const judul = document.createElement('h3')
    judul.textContent = tugas.judul

    const matkul = document.createElement('p')
    matkul.className = 'matkul'
    matkul.textContent = tugas.mataKuliah

    const status = document.createElement('span')
    status.className = 'status'
    status.textContent = teksStatus(tugas.selesai)

    const aksi = document.createElement('div')
    aksi.className = 'aksi'

    const tombolStatus = document.createElement('button')
    tombolStatus.type = 'button'
    tombolStatus.dataset.aksi = 'status'
    tombolStatus.dataset.id = String(tugas.id)
    tombolStatus.textContent = tugas.selesai ? 'Tandai belum selesai' : 'Tandai selesai'

    const tombolHapus = document.createElement('button')
    tombolHapus.type = 'button'
    tombolHapus.className = 'hapus'
    tombolHapus.dataset.aksi = 'hapus'
    tombolHapus.dataset.id = String(tugas.id)
    tombolHapus.textContent = 'Hapus'

    aksi.append(tombolStatus, tombolHapus)
    kartu.append(judul, matkul, status, aksi)
    daftar.append(kartu)
  }
}

function simpanDanRender(): void {
  simpanTugas(daftarTugas)
  render()
}

daftar.addEventListener('click', (event) => {
  const target = event.target
  if (!(target instanceof HTMLButtonElement)) return

  const aksi = target.dataset.aksi
  const id = Number(target.dataset.id)
  if (!Number.isFinite(id)) return

  if (aksi === 'status') {
    daftarTugas = daftarTugas.map((tugas) =>
      tugas.id === id ? { ...tugas, selesai: !tugas.selesai } : tugas,
    )
    simpanDanRender()
  }

  if (aksi === 'hapus') {
    daftarTugas = daftarTugas.filter((tugas) => tugas.id !== id)
    simpanDanRender()
  }
})

render()
