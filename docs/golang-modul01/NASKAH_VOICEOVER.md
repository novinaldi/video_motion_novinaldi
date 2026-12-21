# Naskah Voice-Over — Go Modul 01 (9 Scene Padat ~15 Menit)

Total 9 segmen (~2.035 kata, estimasi durasi ~14–15 menit pada tempo natural 135–145 kata/menit).
Teks bersih siap rekam/TTS juga tersimpan di `public/audio/golang_modul01/voice1.txt` s/d `voice9.txt`.

---

## Scene 01 — Pembukaan & Target Modul 01 (`voice1.txt` / `voice1.mp3`)
- **P1**: Halo, ketemu kembali bersama saya Novinaldi. Kita coba belajar yuk bahasa pemrograman Go di Modul 01, mulai dari instalasi mandiri di Windows, setup editor, sampai memahami mindset transisi dari PHP ke Go.
- **P2**: Sesuai kesepakatan belajar kita, Go tidak diinstal otomatis oleh sistem. Kita memasangnya sendiri langkah demi langkah agar teman-teman benar-benar memahami cara kerja toolchain Go, lokasi binary, serta bagaimana program dikompilasi.
- **P3**: Ada tiga target utama yang kita capai pada modul ini. Pertama, Go versi stabil 1.27 terinstal mandiri di Windows. Kedua, editor seperti Zed atau VS Code siap lengkap dengan autocomplete dan format otomatis. Ketiga, program Go pertama kita berjalan hingga menjadi file executable.
- **P4**: Siapkan Windows, koneksi internet, browser, dan PowerShell. Untuk menulis kode Go dan file JSON, kita gunakan editor, bukan terminal. Silakan jeda video kapan saja saat mempraktikkan setiap langkah. Yuk kita mulai dari alasan mengapa developer Laravel sangat cocok belajar Go.

---

## Scene 02 — Dari PHP/Laravel Menuju Go & Goravel (`voice2.txt` / `voice2.mp3`)
- **P1**: Jika teman-teman sudah terbiasa membangun aplikasi dengan PHP dan Laravel, sebenarnya kalian sudah memiliki modal besar. Kita sudah paham alur HTTP Request dan Response, Routing, Middleware, ORM, MVC, serta konsep OOP. Belajar Go berarti menambah pilihan alat di backend, bukan membuang keahlian lama.
- **P2**: Go hadir melengkapi keahlian itu lewat empat keunggulan utama. Pertama, dikompilasi ke binary tunggal .exe di Windows atau binary Linux tanpa perlu PHP-FPM, Apache, atau Nginx hanya untuk menjalankannya. Kedua, bertipe statis sehingga error tipe data langsung ketahuan saat kompilasi. Ketiga, memiliki Goroutine yang super ringan untuk menangani ribuan koneksi bersamaan. Keempat, tersedia framework Goravel yang mengadopsi arsitektur Laravel sehingga terasa seperti pulang ke rumah.
- **P3**: Mari lihat perbandingannya secara langsung. Dari sisi eksekusi, PHP atau Laravel berjalan secara interpreted per request, sedangkan Go dikompilasi menjadi native binary yang tetap hidup di memori. Dari manajemen paket, PHP memakai Composer dengan composer.json dan folder vendor, sedangkan Go memakai Go Modules lewat file go.mod dan go.sum.
- **P4**: Berikutnya dari tipe data, PHP bersifat dinamis dengan optional type-hinting, sedangkan Go menerapkan static typing yang ketat. Untuk merapikan gaya kode, PHP mengandalkan standar PSR-12 atau Laravel Pint eksternal, sementara Go sudah membawa alat resmi gofmt sebagai satu standar global.
- **P5**: Terakhir, dari sisi web server, PHP membutuhkan Nginx atau Apache bersama PHP-FPM atau Laravel Octane. Di sisi lain, Go sudah menyediakan HTTP server bawaan pada paket standar net/http yang siap dipakai untuk produksi.

---

## Scene 03 — Mindset Compiled, Runtime & 3 Konsep Kunci (`voice3.txt` / `voice3.mp3`)
- **P1**: Sekarang mari luruskan pemahaman tentang compiled dan runtime pada Go. Ketika kode sumber Go selesai ditulis, compiler memeriksa tipe data dan aturan bahasa terlebih dahulu, lalu mengemasnya menjadi file executable native. Namun, compiled bukan berarti tanpa runtime. Di dalam executable tersebut tetap ada runtime Go yang bertugas mengatur jadwal Goroutine dan mengelola memori lewat Garbage Collector.
- **P2**: Agar perbandingan dengan PHP tetap objektif, perlu diingat bahwa PHP juga memiliki tahapan kompilasi ke opcode yang bisa disimpan oleh OPcache, dan Laravel Octane bahkan mampu menjalankan worker berumur panjang. Jadi, perbedaannya bukan sekadar hitam-putih, melainkan bagaimana Go menyatukan aplikasi dan runtime ke dalam satu binary tunggal.
- **P3**: Sebelum mulai menginstal, pegang dulu dua konsep dasar ini. Pertama, saat kita menulis variabel dengan tanda titik dua sama dengan, tipe datanya tetap bersifat statis; compiler hanya menyimpulkan tipenya secara otomatis dari nilai awal lalu menguncinya. Kedua, concurrency melalui Goroutine membantu mengatur banyak pekerjaan sekaligus, tetapi tidak otomatis paralel atau bebas dari tabrakan data bila ada memori yang diakses bersamaan.
- **P4**: Konsep ketiga adalah Go Modules. File go.mod berfungsi sebagai identitas modul yang mencatat nama proyek, versi toolchain Go, serta daftar dependensi. Sementara file go.sum menyimpan checksum verifikasi keamanan ketika proyek mengunduh pustaka eksternal. Dengan Go Modules, proyek kita bebas disimpan di folder mana pun.

---

## Scene 04 — Instalasi Mandiri Go di Windows & Verifikasi (`voice4.txt` / `voice4.mp3`)
- **P1**: Kita masuk ke panduan instalasi mandiri Go di Windows. Langkah pertama, buka browser dan kunjungi situs resmi go.dev/dl. Sebelum memilih file unduhan, cek dulu tipe sistem komputer melalui menu Windows Settings, pilih System, lalu masuk ke About dan lihat bagian System type.
- **P2**: Pada halaman unduhan resmi, pilih rilis stabil terbaru seri Go 1.27 berformat .msi untuk Windows, misalnya go1.27.5.windows-amd64.msi bagi perangkat Intel atau AMD 64-bit. Pastikan selalu memilih versi stabil, bukan versi beta atau release candidate.
- **P3**: Langkah kedua, jalankan file installer .msi yang baru selesai diunduh. Klik Next, setujui perjanjian lisensi, dan biarkan lokasi pemasangan default berada di C:\Program Files\Go\. Tekan Install hingga proses selesai lalu klik Finish. Installer resmi ini akan otomatis mendaftarkan jalur Go ke dalam Windows PATH.
- **P4**: Langkah ketiga adalah verifikasi. Tutup terminal lama jika masih terbuka, lalu buka jendela PowerShell yang baru agar variabel PATH terbaru langsung terbaca. Ketikkan perintah go version dan lanjutkan dengan go env GOPATH GOROOT. Jika instalasi sukses, layar menampilkan versi seperti go version go1.27.5 windows/amd64 beserta lokasi folder lingkungan Go. Bila perintah belum dikenali, berhenti sejenak untuk memeriksa kembali instalasi dan PATH sebelum melangkah lebih jauh.

---

## Scene 05 — Memahami PATH, GOROOT, GOPATH & GOBIN (`voice5.txt` / `voice5.mp3`)
- **P1**: Setelah melihat output go env, mari pahami empat istilah lingkungan kerja Go agar tidak tertukar saat membaca dokumentasi maupun memperbaiki kendala. Keempat komponen itu adalah PATH, GOROOT, GOPATH, dan GOBIN.
- **P2**: Pertama, PATH adalah daftar direktori milik sistem operasi Windows untuk mencari file program setiap kali kita mengetik perintah di terminal. Kedua, GOROOT menunjuk langsung ke lokasi pemasangan toolchain utama Go, biasanya terisi otomatis ke C:\Program Files\Go.
- **P3**: Ketiga, GOPATH berfungsi sebagai lokasi workspace dan cache modul yang diunduh. Pada Go modern berbasis Go Modules, Anda tidak lagi wajib menaruh folder proyek di dalam GOPATH/src. Kita bebas menyimpan kode di mana saja, misalnya di E:\Novinaldi\Belajar Golang.
- **P4**: Keempat, GOBIN menentukan tempat menyimpan file executable tool pihak ketiga hasil perintah go install. Jika GOBIN kosong, secara default Go memakai folder bin di dalam GOPATH, yaitu %USERPROFILE%\go\bin. Pastikan folder bin tersebut masuk ke User Path Windows melalui menu Edit environment variables for your account, agar nanti tool seperti gopls, debugger dlv, hingga installer Goravel bisa dipanggil langsung dari PowerShell.

---

## Scene 06 — Setup Zed IDE & Alternatif Visual Studio Code (`voice6.txt` / `voice6.mp3`)
- **P1**: Sekarang kita siapkan editor kode. Rekomendasi utama pada modul ini adalah Zed IDE karena sangat cepat dan sudah memiliki integrasi Language Server Protocol untuk Go secara bawaan.
- **P2**: Agar fitur autocomplete, auto-import, format saat simpan, dan debugging berjalan maksimal di Windows, buka PowerShell lalu pasang dua tool wajib setelah Go terinstal: jalankan go install golang.org/x/tools/gopls@latest dan go install github.com/go-delve/delve/cmd/dlv@latest. Setelah selesai, tutup lalu buka ulang PowerShell dan verifikasi dengan perintah gopls version.
- **P3**: Berikutnya di dalam Zed, tekan Ctrl + Shift + X untuk memasang tiga ekstensi pendukung yang sangat membantu: golangci-lint untuk pemeriksaan kualitas kode secara langsung, serta ekstensi Env dan SQL yang kelak sangat berguna saat kita mengerjakan proyek Goravel.
- **P4**: Lalu tekan Ctrl + koma untuk membuka file settings.json di Zed. Aktifkan format_on_save bernilai "on", nyalakan inlay_hints, dan aktifkan hints pada lsp gopls untuk assignVariableTypes, parameterNames, serta rangeVariableTypes agar petunjuk tipe data tampil otomatis di editor. Setelah itu buka folder proyek lewat File Open Folder, dan ingat shortcut Ctrl + backtick untuk membuka terminal bawaan Zed kapan saja.
- **P5**: Jika teman-teman lebih nyaman memakai Visual Studio Code sebagai alternatif, caranya juga mudah. Buka folder proyek, tekan Ctrl + Shift + X untuk menginstal ekstensi resmi Go dari Go Team at Google dengan ID golang.go, lalu tekan Ctrl + Shift + P, jalankan Go: Install/Update Tools, dan centang gopls, dlv, serta staticcheck.

---

## Scene 07 — 6 Perintah CLI Dasar & Inisialisasi Modul (`voice7.txt` / `voice7.mp3`)
- **P1**: Sebelum masuk ke kode program, mari kenali enam perintah CLI dasar Go yang menjadi teman kerja harian kita, supaya alurnya terasa akrab seperti memakai Composer dan Artisan di Laravel.
- **P2**: Pertama, go mod init diikuti nama modul untuk membuat file go.mod baru, mirip dengan composer init. Kedua, go run titik atau go run main.go untuk mengompilasi sementara dan langsung menjalankan program selama proses belajar. Ketiga, go build untuk mengompilasi proyek menjadi file executable mandiri .exe di Windows.
- **P3**: Keempat, go mod tidy untuk merapikan daftar dependensi, mengunduh yang kurang dan menghapus yang tidak lagi terpakai. Kelima, go fmt titik slash titik tiga untuk memformat kode secara otomatis sesuai standar resmi Go. Keenam, go vet titik slash titik tiga untuk menganalisis kode dan mendeteksi potensi bug sebelum program dijalankan.
- **P4**: Sekarang kita mulai Praktikum Terbimbing 01 Langkah A: menyiapkan folder dan inisialisasi modul. Buka terminal bawaan Zed dengan Ctrl + backtick atau gunakan PowerShell, masuk ke folder latihan-01-hello di dalam direktori Belajar Golang Anda, lalu jalankan perintah go mod init latihan-hello. Jika file go.mod sudah pernah dibuat sebelumnya, lewati perintah ini agar tidak menimpa konfigurasi yang ada.

---

## Scene 08 — Praktikum 01: Menulis & Menjalankan `main.go` (`voice8.txt` / `voice8.mp3`)
- **P1**: Masuk ke Langkah B: membuat file main.go di dalam folder latihan-01-hello. Setiap program Go yang ingin dieksekusi langsung wajib diawali deklarasi package main, mengimpor paket pustaka standar "fmt", dan memiliki satu fungsi utama bernama func main().
- **P2**: Di dalam fungsi main, kita buat tiga variabel menggunakan deklarasi singkat titik dua sama dengan, yaitu nama berisi "Novinaldi", pengalaman berisi "PHP & Laravel", dan target berisi "Membangun aplikasi web dengan Goravel". Hati-hati bila menyalin dari PDF; pastikan operatornya benar-benar titik dua sama dengan dan komentar satu baris ditulis memakai dua garis miring.
- **P3**: Selanjutnya, gunakan fungsi fmt.Println untuk mencetak header Profil Developer Golang beserta nilai ketiga variabel tadi. Sama seperti echo ditambah pergantian baris di PHP, Println otomatis menambahkan baris baru di akhir. Lalu di bagian bawah, tambahkan fmt.Printf dengan placeholder persen s dan karakter baris baru backslash n untuk mencetak sapaan personal: Halo Novinaldi! Selamat datang di dunia Golang.
- **P4**: Sekarang Langkah C: simpan file main.go lalu jalankan perintah go run titik di terminal. Perintah ini mengompilasi kode secara sementara dan langsung mencetak seluruh output profil ke terminal tanpa meninggalkan file executable.
- **P5**: Terakhir, coba kompilasi menjadi aplikasi mandiri dengan mengetik go build, lalu jalankan hasilnya menggunakan perintah titik backslash latihan-hello.exe. Kini kita sudah memiliki file executable native yang berdiri sendiri. Ingat kebiasaan penting: setiap kali kode sumber diubah, jalankan go build ulang agar file executable ikut diperbarui.

---

## Scene 09 — Tugas Mandiri Mahasiswa & Penutup (`voice9.txt` / `voice9.mp3`)
- **P1**: Sebelum mengakhiri Modul 01, mari tuntaskan empat checklist Tugas Mandiri Mahasiswa di perangkat masing-masing. Pertama, pastikan perintah go version dan gopls version sama-sama berhasil dijalankan di terminal tanpa pesan error.
- **P2**: Kedua, jalankan ulang kode Praktikum 01 dan cocokan hasilnya dengan tampilan output terminal yang diharapkan. Ketiga, lakukan eksperimen modifikasi pada main.go: tambahkan satu variabel bertipe angka, misalnya tahunPengalaman titik dua sama dengan 3, lalu cetak menggunakan fmt.Printf dengan placeholder persen d untuk angka bulat.
- **P3**: Keempat, uji langsung fitur strict compiler Go yang menjaga kebersihan kode. Buat satu variabel lokal baru di dalam fungsi main tanpa pernah dipakai atau dicetak, lalu jalankan go run titik. Amati bagaimana compiler Go langsung menolak build dengan pesan declared and not used. Setelah memahami mekanismenya, hapus atau gunakan variabel tersebut, lalu rapikan kembali proyek dengan go fmt dan go vet.
- **P4**: Selamat, fondasi lingkungan kerja Golang dan pola pikir transisi dari PHP ke Go sudah berhasil dibangun. Saya Novinaldi, terima kasih sudah belajar bersama, terus praktikkan langsung dengan profil Anda sendiri, dan sampai jumpa pada modul Go berikutnya!
