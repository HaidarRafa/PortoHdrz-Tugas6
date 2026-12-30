import { appName } from './config'
import { pasangForm } from './form'
import { muatTugas, simpanTugas } from './storage'
import { pasangTema } from './theme'
import { formatDeadline, teksStatus, type Task } from './types'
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
      </div>
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Ganti tema">
        <svg
          class="theme-toggle__icon theme-toggle__icon--sun"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="3.5"></circle>
          <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"></path>
        </svg>
        <svg
          class="theme-toggle__icon theme-toggle__icon--moon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M20.2 14.1A8.3 8.3 0 0 1 9.9 3.8 8.3 8.3 0 1 0 20.2 14.1Z"></path>
        </svg>
      </button>
    </header>
    <main>
      <section id="form-tugas" class="panel"></section>
      <section class="panel">
        <div class="panel-header">
          <h2>Daftar Tugas</h2>
          <span id="jumlah" class="jumlah"></span>
        </div>
        <div id="daftar" class="daftar"></div>
      </section>
      <section class="panel catatan">
        <h2>Catatan Teknologi</h2>
        <p class="catatan-petunjuk">Klik topik untuk membuka penjelasan singkat.</p>
        <div class="catatan-list">
          <details>
            <summary>Git</summary>
            <p>Git menyimpan riwayat perubahan kode agar kita bisa membandingkan diff, kembali ke versi lama, dan bekerja lewat branch. Alur umumnya adalah <code>git add</code>, <code>git commit</code>, lalu <code>git push</code> sebelum membuat Pull Request. Contoh: <code>git commit -m "feat: tambah deadline tugas"</code>.</p>
          </details>
          <details>
            <summary>npm</summary>
            <p>npm adalah package manager sekaligus runner script untuk projek JavaScript. <code>npm install</code> mengunduh dependency dari <code>package.json</code>, sementara <code>npm run dev</code> dan <code>npm run build</code> menjalankan script yang sudah ditentukan. Di projek ini, dependency utamanya adalah TypeScript dan Vite.</p>
          </details>
          <details>
            <summary>TypeScript</summary>
            <p>TypeScript adalah JavaScript dengan sistem tipe, sehingga kesalahan seperti field <code>deadline</code> yang bertipe salah bisa terdeteksi sebelum aplikasi berjalan. Compiler <code>tsc</code> memeriksa tipe lalu mengubah berkas <code>.ts</code> menjadi JavaScript; karena keluarannya masih source code, perannya juga mirip transpiler. Contoh: <code>interface Task { deadline: string }</code>.</p>
          </details>
          <details>
            <summary>Vite</summary>
            <p>Vite berperan sebagai dev server sekaligus bundler. Saat development ia menyajikan modul ES dengan hot reload, sedangkan <code>npm run build</code> menggabungkan modul dan CSS menjadi asset di folder <code>dist/</code>. Jika transpiler menyiapkan bahasa, bundler merangkai semua berkas menjadi paket siap deploy.</p>
          </details>
          <details>
            <summary>Environment Variables</summary>
            <p>Environment variables menyimpan konfigurasi di luar kode, misalnya <code>VITE_APP_NAME</code>. Di Vite, variabel yang boleh dibaca frontend harus diawali <code>VITE_</code> dan diakses lewat <code>import.meta.env.VITE_APP_NAME</code>. Jangan menyimpan API key atau rahasia di sini karena nilainya ikut terkirim ke browser.</p>
          </details>
        </div>
      </section>
    </main>
  </div>
`

elemen<HTMLElement>('#nama-aplikasi').textContent = appName
pasangTema()

const daftar = elemen<HTMLDivElement>('#daftar')
const jumlah = elemen<HTMLSpanElement>('#jumlah')

const isiForm = pasangForm(
  elemen<HTMLElement>('#form-tugas'),
  (form) => {
    const idBaru = daftarTugas.reduce((terbesar, tugas) => Math.max(terbesar, tugas.id), 0) + 1
    daftarTugas = [...daftarTugas, { id: idBaru, ...form, selesai: false }]
    simpanDanRender()
  },
  (id, form) => {
    daftarTugas = daftarTugas.map((tugas) => (tugas.id === id ? { ...tugas, ...form } : tugas))
    simpanDanRender()
  },
)

function render(): void {
  const selesai = daftarTugas.filter((tugas) => tugas.selesai).length
  jumlah.textContent = `${selesai}/${daftarTugas.length} Selesai`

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

    const deadline = document.createElement('p')
    deadline.className = 'deadline'
    deadline.textContent = `Deadline: ${formatDeadline(tugas.deadline)}`

    const status = document.createElement('span')
    status.className = 'status'
    status.textContent = teksStatus(tugas.selesai)

    const aksi = document.createElement('div')
    aksi.className = 'aksi'

    const tombolUbah = document.createElement('button')
    tombolUbah.type = 'button'
    tombolUbah.dataset.aksi = 'edit'
    tombolUbah.dataset.id = String(tugas.id)
    tombolUbah.textContent = 'Ubah'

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

    aksi.append(tombolUbah, tombolStatus, tombolHapus)
    kartu.append(judul, matkul, deadline, status, aksi)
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

  if (aksi === 'edit') {
    const tugas = daftarTugas.find((item) => item.id === id)
    if (tugas !== undefined) isiForm(tugas)
    return
  }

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
