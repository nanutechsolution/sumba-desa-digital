# SumbaDesa Digital

**Sistem Informasi & Layanan Desa** — aplikasi web pendamping pemerintahan desa di Sumba.

SumbaDesa Digital membantu kantor desa mencatat data penduduk, antrian layanan surat,
keuangan desa (Dana Desa, PADes, BLT, operasional, infrastruktur), dan program desa.
Aplikasi ini adalah **pendamping** OpenSID (data kependudukan) dan Siskeudes (keuangan/APBDes),
bukan pengganti keduanya: data resmi tetap dikelola di OpenSID/Siskeudes, sedangkan aplikasi
ini cocok untuk pencatatan harian, pelatihan perangkat desa, dan persiapan impor/ekspor data.

> **Nama desa dalam aplikasi ini adalah contoh.**
> "Desa Contoh, Kecamatan Kodi, Sumba Barat Daya" adalah nama contoh pengganti nama desa asli.
> Silakan ganti nama desa, alamat, dan data-data lain melalui menu **Pengaturan** di aplikasi.

## Untuk Siapa

- Kepala desa, sekretaris desa, bendahara, dan kepala dusun di desa-desa Sumba
  (Kodi, Wewewa, Tambolaka, Waikabubak, dan sekitarnya).
- Operator desa yang sedang menyiapkan data untuk diimpor ke OpenSID,
  atau yang membutuhkan catatan harian pendamping Siskeudes.
- Pendamping desa, kecamatan, dan pihak yang melakukan pelatihan perangkat desa.

## Fitur

Aplikasi dibangun di atas engine generik SumbaSuite (`_template/app.js`) dengan konfigurasi
domain di `config.js`. Fiturnya:

- **Dashboard** — kartu ringkasan (penduduk Aktif, surat Menunggu, total Pemasukan, saldo kas
  desa), peringatan yang perlu ditindaklanjuti (surat menunggu; pengeluaran melebihi pemasukan),
  dan grafik total **Pemasukan per kategori**.
- **Penduduk** — nama, NIK tersamar, dusun, jenis kelamin, pekerjaan, status
  (Aktif/Pindah/Meninggal), dan telepon/WA. Ada tombol **Export CSV** untuk bahan impor ke OpenSID
  dan tombol **WA** per baris.
- **Surat & Layanan** — pemohon, kontak WA, jenis surat (Keterangan Domisili, Keterangan Usaha,
  Keterangan Tidak Mampu, Pengantar KTP/KK, Keterangan Kelahiran, Lainnya), tanggal, status
  (Menunggu → Diproses → Selesai/Ditolak), dan keterangan. Tombol **WA** mengirim notifikasi
  status surat ke nomor pemohon.
- **Keuangan Desa** — tanggal, uraian, kategori (Dana Desa, PADes, BLT / Bantuan Sosial,
  Operasional, Infrastruktur, Lainnya), jenis (Pemasukan/Pengeluaran), jumlah (Rp), dan bukti.
- **Program Desa** — nama program, tanggal, lokasi, anggaran, status
  (Perencanaan/Berjalan/Selesai), dan penanggung jawab. Contoh isinya: Posyandu & pencegahan
  stunting, perbaikan jalan desa, bantuan bibit jagung, musrenbangdes, dan air bersih.
- **Umum** — pencarian dan filter per menu, tambah/ubah/hapus data, cetak, ekspor CSV,
  backup & import JSON, serta penyimpanan otomatis di browser (localStorage).
  Aplikasi tetap dapat dipakai saat offline/sinyal hilang.

## Cara Menjalankan (Tanpa `npm install`)

Aplikasi ini hanya terdiri dari HTML, CSS, dan JavaScript biasa — **tidak perlu Node.js,
tidak perlu `npm install`, tidak perlu build**. Cukup:

1. Salin/letakkan file berikut dalam satu folder:
   `index.html` dan `app.js` dari `_template`, serta `config.js` dan `README.md` dari folder aplikasi ini.
2. Jalankan server statis lokal, salah satunya:
   - Pakai ekstensi **Live Server** di VS Code: klik kanan `index.html` → *Open with Live Server*; atau
   - Dari terminal di folder aplikasi: `python -m http.server 8000` lalu buka `http://localhost:8000`; atau
   - Dari terminal di folder aplikasi: `npx serve .` (bila Node.js sudah terpasang) lalu buka URL yang ditampilkan.
3. Buka alamat tersebut di browser. Data contoh akan langsung tampil dan tersimpan lokal
   di browser tersebut.

> Membuka `index.html` langsung dari file (`file://`) umumnya juga bisa untuk mencoba,
> tetapi server statis lokal lebih dianjurkan agar routing dan service worker berjalan normal.

## Alur Layanan Surat

1. Warga mengajukan permohonan surat di kantor desa (atau dicatatkan oleh operator).
2. Operator membuat data baru di menu **Surat & Layanan**: isi pemohon, kontak WA, jenis surat,
   tanggal, dan keterangan berkas. Status awal: **Menunggu**.
3. Sekretaris/kepala desa memeriksa kelengkapan berkas, lalu mengubah status menjadi **Diproses**
   (atau langsung **Selesai** bila berkas lengkap dan surat sudah ditandatangani).
4. Bila berkas kurang, status diubah menjadi **Ditolak** dan alasannya ditulis di kolom keterangan;
   pemohon diminta melengkapi berkas.
5. Petugas menekan tombol **WA** pada baris surat untuk memberitahu pemohon, misalnya:
   *"Surat Keterangan Domisili ... statusnya: Selesai. Surat dapat diambil di kantor desa..."*
6. Warga mengambil surat di kantor desa dan menandatangani buku tanda terima.
   Arsip fisik (surat asli, formulir, tanda terima) tetap disimpan di map per dusun di kantor desa.

## Data Demo & Reset

- Seluruh data bawaan adalah **data contoh**: 8 penduduk (NIK tersamar, format
  `5332********0123`), 6 surat (sebagian berstatus Menunggu), 8 transaksi keuangan desa,
  dan 5 program desa.
- Data yang diubah/ditambah tersimpan di `localStorage` browser dengan kunci
  `sumba-desa-digital-v1`. Data hanya ada di browser/perangkat yang dipakai — bukan di server.
- Untuk kembali ke data contoh: buka menu **Pengaturan & Backup** → **Reset ke data contoh**.
- Sebelum reset atau berganti perangkat, klik **Download backup JSON** terlebih dahulu.
  File backup yang sama dapat diimpor kembali lewat menu Pengaturan.
- Profil di menu Pengaturan (nama desa, penanggung jawab, telepon, email, alamat)
  dapat diganti sesuai desa masing-masing.

## Privasi (Penting)

- **Data demo ini tersamar dan bukan data asli.** NIK penduduk contoh ditampilkan dalam format
  tersamar (`5332********0123`), nama dan nomor telepon penduduk bersifat contoh/fiktif,
  dan tidak ada data warga yang sebenarnya di dalam aplikasi/demo ini.
- **Jangan memasukkan data asli warga** (NIK/KK lengkap, alamat, nomor telepon) ke versi demo
  browser ini, karena data tersimpan hanya di localStorage perangkat dan tidak memiliki
  pengamanan server, enkripsi, maupun kontrol akses.
- Untuk produksi resmi, data kependudukan wajib dikelola di **OpenSID yang terpasang di
  server/laptop kantor desa**, dengan:
  - akun operator berbeda-beda (kepala desa, sekretaris, bendahara, kepala dusun),
  - hak akses terbatas sesuai tugas masing-masing,
  - komputer/server desa tidak dipakai bersama untuk keperluan pribadi,
  - backup terpusat dan arsip fisik surat tetap disimpan.
- Ekspor CSV penduduk dari aplikasi ini hanya dipakai sebagai bahan persiapan impor ke OpenSID.
  File CSV tersebut berisi data sensitif bila diisi data asli — simpan hanya di komputer kantor
  desa dan jangan dibagikan lewat grup pesan/chat pribadi.

## Tabel Integrasi

Konfigurasi integrasi tersedia di menu **Integrasi SaaS**. Versi demo hanya menyimpan penanda
konfigurasi di browser lokal (belum benar-benar terhubung ke layanan mana pun).

| Integrasi | Kategori | Kegunaan | URL |
| --- | --- | --- | --- |
| OpenSID | Sistem Informasi Desa (resmi) | Basis data penduduk resmi; CSV dari menu Penduduk diimpor ke OpenSID di server desa | — (dipasang di server desa) |
| Siskeudes | Keuangan & APBDes (resmi) | Pencatatan resmi APBDes; menu Keuangan Desa di sini hanya pendamping harian | — (aplikasi resmi pemerintah) |
| Google Workspace | Email & arsip dokumen desa | Email resmi desa dan arsip scan surat/APBDes di Drive | https://workspace.google.com |
| Qontak | Notifikasi WhatsApp layanan surat | Memberitahu warga bahwa surat selesai dan dapat diambil di kantor desa | https://qontak.com |

## Deploy GitHub Pages

1. Buat repositori GitHub baru, lalu unggah isi folder aplikasi ini
   (`index.html`, `app.js`, `config.js`, `README.md`, dan file pendukung `_template` bila ada)
   ke branch `main`.
2. Di GitHub, buka **Settings → Pages**.
3. Pada bagian *Build and deployment*, pilih **Deploy from a branch**,
   branch `main`, folder `/(root)`, lalu **Save**.
4. Tunggu beberapa saat, lalu buka URL `https://<username>.github.io/<repo>/` yang ditampilkan.
5. Ingat: bila halaman ini dipublikasikan, data tetap tersimpan hanya di browser pengunjung.
   Jangan isi dengan data asli warga — versi publik ini hanya untuk demo/pelatihan.

## Batasan Demo

- Belum ada login, server, database pusat, maupun kontrol akses per operator.
- Belum ada sinkronisasi nyata ke OpenSID/Siskeudes (hanya ekspor CSV dan backup JSON manual).
- Integrasi Google Workspace dan Qontak masih berupa penanda konfigurasi lokal di browser.
- Satu browser = satu salinan data. Menghapus data browser/cache dapat menghapus data lokal;
  gunakan **Backup JSON** secara berkala.
- Untuk rencana produksi (server desa, multi-operator, integrasi resmi, dan penawaran harga),
  silakan baca:

  - [docs/ROADMAP-PRODUKSI.md](docs/ROADMAP-PRODUKSI.md)
  - [docs/PRICING.md](docs/PRICING.md)

## Repo Saudara dalam SumbaSuite

SumbaDesa Digital adalah bagian dari keluarga aplikasi SumbaSuite untuk usaha dan layanan
lokal di Sumba. Repo saudaranya antara lain `sumba-stay-pms` (pengelolaan properti/penginapan),
`sumba-tour-booking` (pemesanan tur dan perjalanan), `sumba-tenun-pos` (kasir/POS untuk tenun ikat),
dan `sumba-ternak` (manajemen ternak). Semua aplikasi saudara memakai engine generik yang sama
dan dirancang hemat data serta tetap berjalan saat sinyal/interinternet tidak stabil.
