# Storyboard — Go Modul 01

## Ketentuan produksi

- Pasangan narasi: `NASKAH_VOICEOVER.md`. Tepat 20 segmen; label audio `voice1.mp3`–`voice20.mp3` merupakan rencana penamaan, bukan aset audio yang sudah tersedia.
- Semua bagian dokumen ini adalah arahan, bukan teks yang dibaca presenter. Gunakan teks baca dari naskah pasangan.
- Format: tutorial desktop Windows dengan presenter Novinaldi; dekatkan tampilan pada area yang sedang dijelaskan, gunakan pointer secukupnya, dan sediakan jeda praktik. Hindari tulisan terminal terlalu kecil.
- Durasi mengikuti rekaman narasi. Pada 125–145 kata per menit, sekitar 31–36 menit untuk narasi; jeda mengetik, unduhan, dan praktik dapat menambah durasi. Jangan mempercepat unduhan tanpa label percepatan.
- **Status demonstrasi:** seluruh langkah di bawah merupakan rencana. Tidak ada klaim instalasi atau command Go sudah dijalankan. Output yang ditulis adalah ilustrasi yang diharapkan, bukan log pengujian. Saat produksi, rekam hasil asli dan jangan menggantinya dengan ilustrasi berlabel hasil nyata.
- Sumber: PDF modul pada `public/Modul 01 — Instalasi Mandiri Go & Mindset PHP ke Go.pdf`. Tidak mengikuti angka versi terbaru pada PDF. Gunakan versi stabil di `https://go.dev/dl/`. Koreksi ekstraksi `:.` menjadi `:=` serta `/.` menjadi `//`. Judul output dinormalisasi menjadi `=== Profil Developer Golang ===` dan dibuat konsisten dengan kode.
- Perintah terminal menggunakan **Windows PowerShell**. Blok JSON dan Go masuk ke editor, bukan terminal. Jalankan perintah bertahap, periksa hasil setiap langkah, dan berhenti jika ada error.
- `$` pada contoh adalah sintaks variabel PowerShell yang benar; bukan prompt yang harus dihapus. Tidak ada placeholder path atau nomor versi yang perlu ditebak dalam perintah utama.
- Jalur latihan berada di Documents yang ditentukan Windows. Jalur drive E adalah alternatif eksplisit dan harus disesuaikan dengan perangkat. Jangan menjalankan kedua pilihan folder sekaligus.
- Jangan menimpa file latihan lama. Pembuatan `main.go`, perubahan settings editor, instalasi Go, dan perubahan PATH adalah instruksi bagi peserta saat praktik; bukan perubahan yang telah dilakukan pada proyek video ini.

## 01 — Pembukaan
**Audio:** `voice1.mp3`  
**Langkah:** Tampilkan tujuan dan persiapan.

- Visual: presenter, judul “Go Modul 01 — Instalasi Mandiri & Mindset PHP ke Go”.
- Tiga target: Go terpasang, editor siap, program pertama dipahami.
- Pembukaan harus sama persis dengan naskah, tanpa sapaan tambahan di depan.
- Overlay: “Windows • PowerShell • Zed / VS Code”.
- Jeda: setelah tiga target, beri ruang peserta menyiapkan alat.
- Transisi: bekal Laravel yang bisa dibawa ke Go.

## 02 — Motivasi Laravel ke Go
**Audio:** `voice2.mp3`  
**Langkah:** Petakan konsep yang tetap relevan.

- Visual: HTTP request–response, routing, middleware, database, pengujian → keterampilan backend yang tetap berguna.
- Overlay: “Menambah pilihan, bukan mengganti semua teknologi”.
- Keterangan: executable sederhana tidak memerlukan interpreter PHP; aplikasi nyata tetap dapat membutuhkan aset, layanan eksternal, konfigurasi, sertifikat, atau dependensi native.
- Sebut `net/http` sebagai pustaka server HTTP; reverse proxy tetap pilihan arsitektur/operasional yang sah.
- Goravel sebagai arah belajar selanjutnya, bukan dependency atau framework yang dipasang pada modul ini.
- Jeda interaktif: “Apa alasanmu belajar Go?”

## 03 — Compiled dan runtime
**Audio:** `voice3.mp3`  
**Langkah:** Jelaskan alur eksekusi secara berimbang.

- Diagram: sumber Go → compiler → executable native → proses aplikasi.
- Catatan pada proses: runtime Go, goroutine, garbage collector.
- Diagram PHP: sumber → opcode → eksekusi; OPcache dapat menyimpan opcode.
- Catatan PHP-FPM: proses worker bisa tetap hidup; siklus aplikasi umumnya per request.
- Catatan Octane: worker aplikasi berumur panjang; jangan memakai klaim “semua PHP mulai dari nol setiap request”.
- Overlay: “Compiled ≠ bebas error runtime”.
- Transisi: tiga konsep Go yang akan ditemui.

## 04 — Static typing, concurrency, modules
**Audio:** `voice4.mp3`  
**Langkah:** Bangun kosakata dasar.

- Kartu tipe: “Tipe disimpulkan tetap merupakan tipe statis”.
- Kartu concurrency: “Goroutine ≠ otomatis parallel, aman, atau lebih cepat”. Tidak ada implementasi goroutine di latihan ini.
- Kartu modules: `go.mod` untuk deklarasi modul/toolchain/dependensi; `go.sum` untuk checksum modul ketika diperlukan.
- Jangan menyebut `go.sum` identik dengan lockfile Composer atau menjanjikan pasti dibuat pada proyek tanpa dependency eksternal.
- Jeda pertanyaan: “Kalau tipe tidak ditulis, apakah berarti dinamis?” Jawaban mengikuti narasi: tidak.

## 05 — Download Windows MSI
**Audio:** `voice5.mp3`  
**Langkah:** Pilih unduhan resmi yang sesuai.

1. Browser ke `https://go.dev/dl/`.
2. Pilih rilis stabil saat peserta mengunduh, bukan beta/RC. Jangan tempel nomor versi “terbaru” ke overlay permanen.
3. Buka Settings Windows → System → About, cocokkan system type.
4. Pilih Windows installer `.msi` yang tersedia untuk arsitektur perangkat; `amd64` untuk Windows x64 Intel/AMD. Untuk ARM, periksa ketersediaan dan panduan resmi saat praktik.
5. Tunggu unduhan selesai dan periksa asal berkas.

- Jangan menulis nama MSI dengan versi fiktif.
- Komputer organisasi: izin pemasangan mengikuti kebijakan setempat.
- Jeda: unduh installer sebelum melanjutkan.

## 06 — Instalasi dan verifikasi
**Audio:** `voice6.mp3`  
**Langkah:** Selesaikan installer lalu verifikasi dari proses baru.

1. Buka MSI; ikuti wizard, baca lisensi, gunakan lokasi default bila sesuai.
2. Lokasi default yang umum: `C:\Program Files\Go\`.
3. Tutup lalu buka ulang PowerShell; restart editor jika terminal berasal dari editor yang telah terbuka sebelum instalasi.
4. Jalankan satu per satu:

```powershell
go version
go env GOPATH GOROOT
Get-Command go
```

- Output yang diharapkan: informasi versi terpasang dan pasangan OS/arsitektur; tidak ditentukan angkanya di sini.
- `Get-Command go` membantu melihat executable yang dipilih PATH, khususnya jika ada beberapa instalasi.
- Jika `go` tidak ditemukan, berhenti sebelum instalasi tool. Periksa installer, proses terminal baru, dan entri PATH.
- Jangan mencentang “berhasil” sebelum rekaman aktual menunjukkan hasilnya.

## 07 — PATH, GOPATH, GOROOT
**Audio:** `voice7.mp3`  
**Langkah:** Temukan direktori yang benar, bukan menebak akun Windows.

| Nama | Makna dalam latihan |
| --- | --- |
| PATH Windows | Daftar direktori pencarian executable |
| GOROOT | Distribusi/toolchain Go; biasanya tidak perlu diatur manual |
| GOPATH | Workspace/cache; bukan kewajiban lokasi proyek modules |
| GOBIN | Direktori binary hasil `go install` jika diisi |
| GOPATH + `bin` | Default binary tool ketika GOBIN kosong, untuk konfigurasi GOPATH tunggal |

```powershell
go env GOBIN GOPATH GOROOT
```

**Pemeriksaan lokasi binary tool — blok PowerShell utuh:**

```powershell
$goBin = (go env GOBIN).Trim()
if ($LASTEXITCODE -ne 0) { throw 'go env GOBIN gagal. Periksa instalasi Go.' }
if ([string]::IsNullOrWhiteSpace($goBin)) {
    $goPath = (go env GOPATH).Trim()
    if ($LASTEXITCODE -ne 0) { throw 'go env GOPATH gagal.' }
    if ($goPath.Contains(';')) {
        throw 'GOPATH berisi beberapa entri. Tinjau konfigurasi atau tentukan GOBIN sesuai kebijakan lingkungan.'
    }
    $goBin = Join-Path $goPath 'bin'
}
Write-Output $goBin
```

- Tambahkan **hasil path aktual** tersebut ke entri User Path di Environment Variables Windows jika belum ada. Jangan mengganti semua nilai Path.
- Folder binary tool belum tentu sudah ada sebelum tool pertama dipasang.
- Direktori toolchain yang umum adalah `C:\Program Files\Go\bin`; ini berbeda dari direktori binary tool di atas.
- Jangan mengatur `GOROOT` manual sebagai langkah wajib.
- Restart terminal/editor sesudah perubahan. Tidak perlu menjanjikan tool dapat ditemukan oleh proses lama.

## 08 — Zed dan tools
**Audio:** `voice8.mp3`  
**Langkah:** Siapkan language server dan debugger.

- Gunakan Zed dari `https://zed.dev/`, ikuti dukungan Windows dan petunjuk instalasi resminya.
- Jalankan satu per satu di PowerShell; periksa keberhasilan sebelum lanjut:

```powershell
go install golang.org/x/tools/gopls@latest
go install github.com/go-delve/delve/cmd/dlv@latest
```

- Ini mengunduh dan mengompilasi tool; memerlukan jaringan. Versi `@latest` dapat memiliki kebutuhan minimum toolchain dan memicu pengunduhan toolchain tergantung konfigurasi Go. Lingkungan tim bisa memakai versi yang dipatok sesuai kebijakan.
- Setelah PATH benar dan terminal diperbarui:

```powershell
gopls version
dlv version
Get-Command gopls
Get-Command dlv
```

- Jika instalasi berhasil tetapi perintah tidak ditemukan, tinjau segmen 07; jangan langsung memasang ulang Go.
- Gopls: navigasi, pelengkapan, diagnostik. Delve: debugging, tidak wajib untuk hello world.
- Dukungan LSP/editor tidak menjamin debugger otomatis siap tanpa konfigurasi tambahan.

## 09 — Settings Zed
**Audio:** `voice9.mp3`  
**Langkah:** Gabungkan pengaturan kenyamanan, jangan timpa settings lama.

- Buka command palette Zed, cari tindakan untuk membuka settings JSON. Nama/pintasan mengikuti versi dan keymap; jangan menganggap satu pintasan universal.
- **Blok ini JSON untuk settings editor, bukan PowerShell.** Gabungkan kunci dengan objek yang telah ada, hindari kunci duplikat:

```json
{
  "format_on_save": "on",
  "inlay_hints": {
    "enabled": true
  },
  "lsp": {
    "gopls": {
      "initialization_options": {
        "hints": {
          "assignVariableTypes": true,
          "parameterNames": true,
          "rangeVariableTypes": true
        }
      }
    }
  }
}
```

- Gunakan validasi settings bawaan dan dokumentasi versi Zed/gopls yang terpasang jika suatu kunci ditolak.
- Inlay hints adalah dekorasi editor, bukan karakter sumber.
- Golangci-lint, dukungan environment, dan SQL hanya opsi lanjutan; tidak menjanjikan nama ekstensi/katalog tertentu atau instalasinya pada modul ini.
- Folder proyek akan dibuka setelah dibuat di segmen 12.

## 10 — VS Code alternatif
**Audio:** `voice10.mp3`  
**Langkah:** Sediakan jalur alternatif, bukan kewajiban memakai dua editor.

1. Buka VS Code dari instalasi resminya (`https://code.visualstudio.com/`).
2. Extensions → cari Go, identitas `golang.go`, penerbit Go Team at Google.
3. Command palette → `Go: Install/Update Tools`.
4. Pilih tool yang tersedia dan relevan pada versi ekstensi: gopls, dlv, serta staticcheck bila ditawarkan/diperlukan.
5. Di terminal terintegrasi PowerShell:

```powershell
go version
```

- Jika berhasil di terminal luar tetapi gagal di editor, restart seluruh editor.
- Jangan memasang ulang Go hanya karena berganti editor.
- Buka folder latihan segmen 12 yang sama; pilih salah satu editor untuk praktik selanjutnya.

## 11 — CLI overview
**Audio:** `voice11.mp3`  
**Langkah:** Tampilkan referensi; **jangan eksekusi tabel ini dari folder acak**.

| Perintah | Tujuan |
| --- | --- |
| `go mod init latihan-hello` | Inisialisasi modul baru satu kali |
| `go run .` | Kompilasi sementara, lalu jalankan paket saat ini |
| `go build -o latihan-hello.exe .` | Hasilkan executable bernama eksplisit |
| `go fmt ./...` | Ubah format berkas Go pada paket yang cocok |
| `go mod tidy` | Selaraskan kebutuhan dependensi |
| `go vet ./...` | Analisis konstruksi yang berpotensi salah |

- Overlay: “Lokasi terminal menentukan paket yang diproses”.
- Jeda: minta peserta membedakan membangun program dan merapikan kode.

## 12 — Folder dan mod init
**Audio:** `voice12.mp3`  
**Langkah:** Siapkan direktori baru yang bisa ditulis, periksa isi, lalu init.

**Pilihan utama — blok PowerShell utuh, memakai Documents aktual:**

```powershell
$documents = [Environment]::GetFolderPath('MyDocuments')
if ([string]::IsNullOrWhiteSpace($documents)) {
    throw 'Lokasi Documents tidak tersedia. Pilih folder yang dapat ditulis secara eksplisit.'
}
$project = Join-Path $documents 'Belajar Golang\02-latihan-mandiri\latihan-01-hello'
New-Item -ItemType Directory -Path $project -Force | Out-Null
Set-Location -LiteralPath $project
Get-Location
Get-ChildItem -Force
```

**Alternatif drive E — hanya jika `E:\` ada, dapat ditulis, dan memang lokasi pilihan peserta:**

```powershell
if (-not (Test-Path -LiteralPath 'E:\')) {
    throw 'Drive E tidak tersedia. Gunakan pilihan Documents atau sesuaikan lokasi.'
}
$project = 'E:\Novinaldi\Belajar Golang\02-latihan-mandiri\latihan-01-hello'
New-Item -ItemType Directory -Path $project -Force | Out-Null
Set-Location -LiteralPath $project
Get-Location
Get-ChildItem -Force
```

- Pilih **satu** blok. Nama `Novinaldi` pada alternatif bukan asumsi akun Windows; ubah path itu jika lokasi peserta berbeda.
- Jika folder berisi pekerjaan lama, periksa dan pilih folder latihan baru sebelum menulis kode. `New-Item -Force` di sini membuat direktori; tidak mengosongkan isi direktori.
- Setelah posisi benar, jalankan:

```powershell
if (Test-Path -LiteralPath '.\go.mod') {
    Get-Content -LiteralPath '.\go.mod'
    Write-Output 'go.mod sudah ada; lewati init dan periksa identitas modul.'
} else {
    go mod init latihan-hello
    if ($LASTEXITCODE -ne 0) { throw 'Inisialisasi modul gagal.' }
}
```

- Nama `latihan-hello` dipakai untuk latihan lokal. Modul yang dibagikan membutuhkan module path sesuai repositorinya.
- Buka folder ini lewat Open Folder/Open pada editor. Tampilkan breadcrumb dan `Get-Location` berdampingan.

## 13 — Package, import, main
**Audio:** `voice13.mp3`  
**Langkah:** Buat `main.go` baru lewat editor, tanpa menimpa berkas lama.

**Tahap kerangka — kode Go, bukan perintah PowerShell:**

```go
package main

func main() {
}
```

- Pastikan nama bukan `main.go.txt`.
- Sorot `package main` dan `func main()` sebagai paket executable dan titik masuk setelah inisialisasi.
- Paket pustaka tidak wajib memiliki `main`.
- Kenalkan `import "fmt"` secara visual, tetapi tambahkan ke berkas saat pemakaiannya juga ditambahkan di segmen 14. Import yang belum digunakan menghasilkan error.
- Pustaka `fmt` sudah bagian standard library; tidak perlu `go get fmt`.

## 14 — Variabel dan Println
**Audio:** `voice14.mp3`  
**Langkah:** Isi program profil; semua variabel lokal digunakan.

```go
package main

import "fmt"

func main() {
    // Deklarasi singkat: tipe string disimpulkan dari nilai.
    nama := "Novinaldi"
    pengalaman := "PHP & Laravel"
    target := "Membangun aplikasi web dengan Goravel"

    fmt.Println("=== Profil Developer Golang ===")
    fmt.Println("Nama       :", nama)
    fmt.Println("Latar Blkg :", pengalaman)
    fmt.Println("Target     :", target)
}
```

- Ketik/gabungkan dalam `main.go` latihan, bukan file proyek video.
- Close-up `:=` dan `//`. Bandingkan dengan artefak ekstraksi PDF, lalu segera tampilkan bentuk benar.
- Jelaskan `:=` untuk deklarasi singkat di dalam fungsi; jangan menggambarkannya sebagai operator assignment umum di semua lokasi.
- `Println` menambahkan spasi antarargumen dan newline akhir. Go case-sensitive.
- Simpan; periksa diagnostik editor. Jangan buru-buru lanjut jika kurung atau tanda kutip rusak.

## 15 — Printf dan output
**Audio:** `voice15.mp3`  
**Langkah:** Tambahkan sapaan; prediksi hasil sebelum eksekusi.

**Keadaan lengkap `main.go` sebelum eksperimen segmen 19:**

```go
package main

import "fmt"

func main() {
    // Deklarasi singkat: tipe string disimpulkan dari nilai.
    nama := "Novinaldi"
    pengalaman := "PHP & Laravel"
    target := "Membangun aplikasi web dengan Goravel"

    fmt.Println("=== Profil Developer Golang ===")
    fmt.Println("Nama       :", nama)
    fmt.Println("Latar Blkg :", pengalaman)
    fmt.Println("Target     :", target)

    fmt.Printf("\nHalo %s! Selamat datang di dunia Golang.\n", nama)
}
```

**Output yang diharapkan — ilustrasi, bukan log eksekusi:**

```text
=== Profil Developer Golang ===
Nama       : Novinaldi
Latar Blkg : PHP & Laravel
Target     : Membangun aplikasi web dengan Goravel

Halo Novinaldi! Selamat datang di dunia Golang.
```

- Sorot `%s` → `nama`, `\n` → pergantian baris. `Printf` tidak otomatis menambah newline.
- Jika peserta mengganti data, ilustrasi output juga harus disesuaikan.
- Jeda: minta prediksi baris kosong dan urutan pencetakan.

## 16 — Go run dan troubleshooting
**Audio:** `voice16.mp3`  
**Langkah:** Simpan, pastikan posisi, lalu jalankan.

```powershell
Get-Location
Get-ChildItem -Force
go run .
```

- Jalankan dari root modul latihan dengan `go.mod` dan `main.go`, bukan root `video_remotion`.
- `go run .` mengompilasi dan mengeksekusi hasil sementara; tidak menghasilkan executable distribusi di root latihan. Cache build tetap dapat digunakan.
- `go run main.go` valid untuk contoh satu file, tetapi memilih daftar file eksplisit; tidak otomatis mencakup file saudara seperti mode paket `go run .`.

| Gejala | Langkah pemeriksaan |
| --- | --- |
| `go` tidak dikenali | Instalasi, PATH, terminal/editor baru, `Get-Command go` |
| Modul tidak ditemukan | `Get-Location`, keberadaan `go.mod`, masuk ke folder yang benar |
| Tidak ada file Go | Folder salah, file belum disimpan, atau ekstensi `.go.txt` |
| Error sintaks | Nomor baris, `:=`, `//`, tanda kutip biasa, kurung |
| Import/variabel lokal tidak digunakan | Gunakan sesuai tujuan atau hapus deklarasi yang tidak diperlukan |
| Output berbeda | Nilai data berbeda, file belum disimpan, atau folder tidak sama |

- Rekam pesan asli jika demo gagal; jangan menyisipkan hasil ilustratif seolah sukses.
- Jeda praktik sampai peserta dapat menjelaskan hasilnya.

## 17 — Build executable
**Audio:** `voice17.mp3`  
**Langkah:** Bangun nama output eksplisit; jangan menjalankan binary lama jika build gagal.

**Jalankan sebagai satu blok dari root modul latihan:**

```powershell
go build -o latihan-hello.exe .
if ($LASTEXITCODE -ne 0) {
    throw 'Build gagal. Jangan jalankan executable lama sebagai hasil terbaru.'
}
Get-Item -LiteralPath '.\latihan-hello.exe'
.\latihan-hello.exe
if ($LASTEXITCODE -ne 0) { throw 'Program mengembalikan status gagal.' }
```

- Ini memakai lingkungan build Windows native default. Jika pernah mengatur target cross-compilation, periksa `go env GOOS GOARCH` dan gunakan konfigurasi target yang cocok dengan mesin Windows peserta sebelum mengikuti latihan.
- Build dapat menimpa **hasil build latihan** bernama sama; jangan memilih nama berkas milik pekerjaan lain.
- Tidak ada pesan build bukan satu-satunya bukti sukses: periksa exit code dan hasil file.
- Sorot `.\` untuk menjalankan executable direktori saat ini di PowerShell.
- Ubah sumber → simpan → build ulang → jalankan. Binary lama tidak berubah sendiri.
- Executable ditujukan untuk OS/arsitektur target; jangan menyebut file Windows langsung kompatibel dengan Linux.

## 18 — Fmt, tidy, vet
**Audio:** `voice18.mp3`  
**Langkah:** Jalankan terpisah, tinjau dampak setiap perintah.

```powershell
go fmt ./...
go mod tidy
go vet ./...
```

- Ketik satu per satu dan periksa hasil sebelum lanjut; jangan menganggap keberhasilan perintah terakhir membuktikan semuanya berhasil.
- `go fmt ./...`: dapat mengubah sumber; pola mencakup paket cocok dalam modul latihan saat ini, bukan klaim semua folder tanpa pengecualian.
- `go mod tidy`: dapat mengubah `go.mod`/`go.sum`, mengunduh kebutuhan yang kurang, dan menghapus referensi dependency yang tidak dibutuhkan. Tidak menghapus semua cache modul global.
- Hanya `fmt` standard library: `go.sum` tidak wajib muncul.
- `go vet ./...`: pemeriksaan statis atas pola mencurigakan, termasuk sejumlah kesalahan format cetak; bukan pengganti test dan bukan pembuktian bebas bug.
- Output kosong mungkin normal bila tidak ada perubahan/laporan; gunakan status perintah bila meragukan.

## 19 — Angka dan unused variable
**Audio:** `voice19.mp3`  
**Langkah:** Tiga tahap yang terlihat jelas: valid → error disengaja → pulih.

**A. Tambahkan dua baris ini di dalam `main`, setelah sapaan dan sebelum kurung penutup:**

```go
tahunPengalaman := 3
fmt.Printf("Pengalaman PHP: %d tahun\n", tahunPengalaman)
```

```powershell
go run .
```

**Tambahan output yang diharapkan — ilustrasi:**

```text
Pengalaman PHP: 3 tahun
```

- Literal `3` tanpa kutip disimpulkan sebagai `int` pada deklarasi ini. `%d` untuk cetak integer desimal.

**B. Tambahkan di dalam `main`, sengaja tanpa pemakaian:**

```go
catatan := "Sedang belajar Go"
```

```powershell
go run .
```

- Overlay: “Error disengaja: variabel lokal belum digunakan”.
- Diagnostik yang diharapkan memuat makna `declared and not used: catatan`; detail file/baris/pesan mengikuti toolchain. Jangan menjanjikan nomor baris tertentu.
- Program tidak berjalan ketika kompilasi gagal. Tidak ada output profil dari eksekusi yang gagal tersebut.
- Aturan eksperimen adalah **variabel lokal**; jangan menyatakan semua deklarasi tingkat paket yang tidak dipakai pasti ditolak.

**C. Pulihkan:** hapus deklarasi `catatan` saja, atau tambahkan pemakaian nyata `fmt.Println(catatan)` setelah deklarasinya. Pilih hapus jika ingin kembali ke output profil plus angka di atas. Jangan memakai blank identifier hanya untuk menyembunyikan tujuan eksperimen.

```powershell
go fmt ./...
go vet ./...
go run .
```

- Periksa setiap hasil secara terpisah. Jika ingin binary mengikuti penambahan angka, ulangi build segmen 17.
- Akhiri demo pada keadaan valid, bukan error disengaja yang tertinggal.

## 20 — Checklist penutup
**Audio:** `voice20.mp3`  
**Langkah:** Peserta memverifikasi hasil di perangkat sendiri.

- [ ] `go version` menunjukkan instalasi yang diharapkan.
- [ ] Dapat menjelaskan PATH, GOPATH, GOROOT, serta GOBIN/default GOPATH bin.
- [ ] Editor membuka folder modul yang benar; `gopls version` dapat dipanggil.
- [ ] Jika Delve dipasang, `dlv version` dikenali; debugger tidak wajib untuk hello world.
- [ ] `go.mod` ada dan identitas modul dipahami.
- [ ] `main.go` memakai `:=` dan `//` yang benar, bukan karakter rusak dari PDF.
- [ ] Dapat memprediksi output `Println`, `Printf`, `%s`, `%d`, dan `\n`.
- [ ] `go run .` berhasil pada komputer peserta setelah error latihan dipulihkan.
- [ ] Build executable dan `.\latihan-hello.exe` dipahami; sumber berubah memerlukan build ulang.
- [ ] `go fmt ./...`, `go mod tidy`, `go vet ./...` telah dicoba dengan memahami efeknya.
- [ ] Eksperimen angka selesai; variabel lokal sengaja tidak digunakan sudah dihapus atau digunakan.

Jangan mencentang daftar secara otomatis dalam versi generik video. Tampilkan sebagai pertanyaan pemeriksaan mandiri. Jika ada kendala, minta peserta mencatat perintah, pesan lengkap, lokasi folder, dan versi tool; jangan menampilkan data pribadi yang tidak diperlukan.

Penutup: presenter mengajak mengulang latihan dengan profil sendiri. Tidak menjanjikan aplikasi web sudah dibuat. Modul berakhir pada instalasi, fondasi bahasa, dan alur compile/run/build.
