/* SumbaDesa Digital — konfigurasi aplikasi (engine generik: _template/app.js).
   Pendamping OpenSID & Siskeudes untuk pemerintahan desa di Sumba.
   PENTING: seluruh nama desa, penduduk, dan data di file ini adalah DATA CONTOH.
   NIK sengaja ditampilkan tersamar. Jangan pakai file ini untuk data asli. */
"use strict";

/* Tanggal relatif terhadap hari ini (dipakai untuk data contoh surat/keuangan/program). */
function rel(n) {
  var d = new Date();
  d.setDate(d.getDate() + n);
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

window.APP_CONFIG = {
  slug: "sumba-desa-digital",
  name: "SumbaDesa Digital",
  tagline: "Sistem Informasi & Layanan Desa",
  description:
    "Pendamping OpenSID & Siskeudes untuk administrasi desa di Sumba: data penduduk, layanan surat, keuangan desa, dan program pembangunan.",
  intro:
    "Selamat datang di SumbaDesa Digital, aplikasi pendamping OpenSID (data kependudukan) dan Siskeudes (keuangan/APBDes) untuk kantor desa di Sumba. " +
    "PERHATIAN: \"Desa Contoh, Kecamatan Kodi, Sumba Barat Daya\" adalah nama CONTOH pengganti nama desa asli — ganti dengan desa Anda di menu Pengaturan. " +
    "Seluruh data bawaan (penduduk, surat, keuangan, program) adalah data contoh/dummy; NIK ditampilkan tersamar dan nomor telepon bukan nomor warga yang sebenarnya. " +
    "Versi demo ini berjalan lokal di browser (localStorage) untuk uji coba dan pelatihan perangkat desa. Untuk pemakaian resmi, data penduduk wajib dikelola di OpenSID di server desa dengan hak akses per operator — lihat penjelasan privasi di README dan menu Integrasi.",
  chartTitle: "Total Pemasukan per Kategori (hanya Pemasukan)",
  accent: "#6d28d9",
  accentDark: "#5b21b6",
  storageKey: "sumba-desa-digital-v1",

  profile: {
    business: "Desa Contoh, Kecamatan Kodi, Sumba Barat Daya",
    owner: "Kepala Desa Contoh (nama contoh)",
    phone: "0812-3456-7890",
    email: "kantor.desa.contoh@example.id",
    address: "Kantor Desa Contoh, Kecamatan Kodi, Kabupaten Sumba Barat Daya, Nusa Tenggara Timur"
  },

  collections: [
    {
      key: "residents",
      title: "Penduduk",
      icon: "W",
      desc:
        "Data warga per dusun. DATA CONTOH: NIK ditampilkan tersamar (format 5332********0123) dan bukan NIK asli — data penduduk yang sebenarnya bersifat sensitif dan wajib disimpan di OpenSID/server desa, bukan di demo browser ini. Ekspor CSV dari menu ini untuk bahan impor ke OpenSID.",
      fields: [
        { name: "nama", label: "Nama", type: "text", required: true },
        { name: "nik", label: "NIK (contoh tersamar)", type: "text" },
        { name: "dusun", label: "Dusun", type: "text" },
        { name: "jenis_kelamin", label: "Jenis Kelamin", type: "select", options: ["Laki-laki", "Perempuan"] },
        { name: "pekerjaan", label: "Pekerjaan", type: "text" },
        { name: "status", label: "Status", type: "select", options: ["Aktif", "Pindah", "Meninggal"] },
        { name: "telepon", label: "Telepon / WA", type: "tel" }
      ],
      seed: [
        { id: "res-001", nama: "Umbu Rehi Maramba", nik: "5332********0123", dusun: "Homba Rade", jenis_kelamin: "Laki-laki", pekerjaan: "Petani Jagung", status: "Aktif", telepon: "081234510123" },
        { id: "res-002", nama: "Rambu Ana Ngaka", nik: "5332********0456", dusun: "Wejala", jenis_kelamin: "Perempuan", pekerjaan: "Penenun Ikat", status: "Aktif", telepon: "081234510456" },
        { id: "res-003", nama: "Yohanis Lobo Konda", nik: "5332********0789", dusun: "Kodi Karuni", jenis_kelamin: "Laki-laki", pekerjaan: "Peternak Sapi", status: "Aktif", telepon: "081234510789" },
        { id: "res-004", nama: "Maria Lede Horo", nik: "5332********1011", dusun: "Ana Kalada", jenis_kelamin: "Perempuan", pekerjaan: "Guru SD", status: "Aktif", telepon: "081234511011" },
        { id: "res-005", nama: "Dominggus Njurumana", nik: "5332********1213", dusun: "Rade Manu", jenis_kelamin: "Laki-laki", pekerjaan: "Kepala Dusun", status: "Aktif", telepon: "081234511213" },
        { id: "res-006", nama: "Marta Ina Loli", nik: "5332********1516", dusun: "Mangguali", jenis_kelamin: "Perempuan", pekerjaan: "Bidan Desa", status: "Aktif", telepon: "081234511516" },
        { id: "res-007", nama: "Stefanus Bili Lado", nik: "5332********1718", dusun: "Wora", jenis_kelamin: "Laki-laki", pekerjaan: "Pedagang di Tambolaka", status: "Pindah", telepon: "081234511718" },
        { id: "res-008", nama: "Yosefina Deta Lodo", nik: "5332********1920", dusun: "Kapaka", jenis_kelamin: "Perempuan", pekerjaan: "Petani", status: "Meninggal", telepon: "" }
      ]
    },
    {
      key: "letters",
      title: "Surat & Layanan",
      icon: "S",
      desc:
        "Antrian layanan surat keterangan dari warga. Alur: Menunggu -> Diproses -> Selesai (atau Ditolak). Tombol WA di baris data memakai nomor pemohon untuk memberitahu status surat. Tanggal data contoh dihitung relatif dari hari ini.",
      fields: [
        { name: "pemohon", label: "Pemohon", type: "text", required: true },
        { name: "kontak", label: "Kontak WA", type: "tel" },
        { name: "jenis_surat", label: "Jenis Surat", type: "select", options: ["Keterangan Domisili", "Keterangan Usaha", "Keterangan Tidak Mampu", "Pengantar KTP/KK", "Keterangan Kelahiran", "Lainnya"] },
        { name: "tanggal", label: "Tanggal", type: "date" },
        { name: "status", label: "Status", type: "select", options: ["Menunggu", "Diproses", "Selesai", "Ditolak"] },
        { name: "keterangan", label: "Keterangan", type: "textarea" }
      ],
      seed: [
        { id: "let-001", pemohon: "Umbu Rehi Maramba", kontak: "081234510123", jenis_surat: "Keterangan Domisili", tanggal: rel(-6), status: "Selesai", keterangan: "Untuk keperluan melamar pekerjaan di Tambolaka. Sudah diambil pemohon." },
        { id: "let-002", pemohon: "Rambu Ana Ngaka", kontak: "081234510456", jenis_surat: "Keterangan Usaha", tanggal: rel(-4), status: "Selesai", keterangan: "Usaha tenun ikat rumahan. Sudah diambil pemohon." },
        { id: "let-003", pemohon: "Yohanis Lobo Konda", kontak: "081234510789", jenis_surat: "Keterangan Tidak Mampu", tanggal: rel(-2), status: "Diproses", keterangan: "Menunggu tanda tangan Kepala Desa dan camat." },
        { id: "let-004", pemohon: "Maria Lede Horo", kontak: "081234511011", jenis_surat: "Pengantar KTP/KK", tanggal: rel(-1), status: "Menunggu", keterangan: "Perubahan KK karena pernikahan. Berkas sudah lengkap." },
        { id: "let-005", pemohon: "Dominggus Njurumana", kontak: "081234511213", jenis_surat: "Keterangan Kelahiran", tanggal: rel(-1), status: "Menunggu", keterangan: "Kelahiran anak, perlu dibuatkan akta di Dukcapil." },
        { id: "let-006", pemohon: "Stefanus Bili Lado", kontak: "081234511718", jenis_surat: "Lainnya", tanggal: rel(-9), status: "Ditolak", keterangan: "Ditolak: dokumen pendukung kurang. Pemohon diminta melengkapi berkas." }
      ]
    },
    {
      key: "finances",
      title: "Keuangan Desa",
      icon: "K",
      desc:
        "Catatan pendamping harian pemasukan/pengeluaran kas desa (Dana Desa, PADes, BLT, operasional, infrastruktur). DATA CONTOH dengan nominal wajar belanja desa. Pencatatan resmi APBDes tetap dilakukan di Siskeudes oleh bendahara desa.",
      fields: [
        { name: "tanggal", label: "Tanggal", type: "date" },
        { name: "uraian", label: "Uraian", type: "text", required: true },
        { name: "kategori", label: "Kategori", type: "select", options: ["Dana Desa", "PADes", "BLT / Bantuan Sosial", "Operasional", "Infrastruktur", "Lainnya"] },
        { name: "jenis", label: "Jenis", type: "select", options: ["Pemasukan", "Pengeluaran"] },
        { name: "jumlah", label: "Jumlah (Rp)", type: "money", required: true },
        { name: "bukti", label: "Bukti / Referensi", type: "text" }
      ],
      seed: [
        { id: "fin-001", tanggal: rel(-120), uraian: "Pencairan Dana Desa Tahap I ke rekening kas desa", kategori: "Dana Desa", jenis: "Pemasukan", jumlah: 285000000, bukti: "SP2D Tahap I (contoh)" },
        { id: "fin-002", tanggal: rel(-75), uraian: "Pencairan Dana Desa Tahap II ke rekening kas desa", kategori: "Dana Desa", jenis: "Pemasukan", jumlah: 170000000, bukti: "SP2D Tahap II (contoh)" },
        { id: "fin-003", tanggal: rel(-60), uraian: "PADes: sewa tanah kasar desa musim tanam jagung", kategori: "PADes", jenis: "Pemasukan", jumlah: 45000000, bukti: "Kwitansi Bendahara 011/2026 (contoh)" },
        { id: "fin-004", tanggal: rel(-55), uraian: "Siltap perangkat desa dan tunjangan Kepala Dusun", kategori: "Operasional", jenis: "Pengeluaran", jumlah: 32500000, bukti: "Nota pencairan siltap (contoh)" },
        { id: "fin-005", tanggal: rel(-45), uraian: "Penyaluran BLT Dana Desa kepada 45 KK penerima", kategori: "BLT / Bantuan Sosial", jenis: "Pengeluaran", jumlah: 40500000, bukti: "Daftar penerima bertanda tangan (contoh)" },
        { id: "fin-006", tanggal: rel(-30), uraian: "Perbaikan jalan desa ruas Kodi - Wejala (gorong-gorong)", kategori: "Infrastruktur", jenis: "Pengeluaran", jumlah: 67500000, bukti: "Nota material + upah tukang (contoh)" },
        { id: "fin-007", tanggal: rel(-14), uraian: "Operasional Posyandu: PMT stunting dan vitamin anak", kategori: "BLT / Bantuan Sosial", jenis: "Pengeluaran", jumlah: 7500000, bukti: "Kwitansi kader Posyandu (contoh)" },
        { id: "fin-008", tanggal: rel(-7), uraian: "Operasional kantor desa: ATK, tinta, dan listrik", kategori: "Operasional", jenis: "Pengeluaran", jumlah: 5250000, bukti: "Nota toko ATK (contoh)" }
      ]
    },
    {
      key: "programs",
      title: "Program Desa",
      icon: "P",
      desc:
        "Rencana dan pelaksanaan program desa dari APBDes/RKPDes: posyandu & stunting, jalan desa, bibit jagung, musrenbangdes, hingga air bersih. DATA CONTOH.",
      fields: [
        { name: "nama_program", label: "Nama Program", type: "text", required: true },
        { name: "tanggal", label: "Tanggal", type: "date" },
        { name: "lokasi", label: "Lokasi", type: "text" },
        { name: "anggaran", label: "Anggaran (Rp)", type: "money" },
        { name: "status", label: "Status", type: "select", options: ["Perencanaan", "Berjalan", "Selesai"] },
        { name: "penanggung_jawab", label: "Penanggung Jawab", type: "text" }
      ],
      seed: [
        { id: "prg-001", nama_program: "Posyandu & Pencegahan Stunting", tanggal: rel(-10), lokasi: "Posyandu Desa Contoh, Dusun Homba Rade", anggaran: 25000000, status: "Berjalan", penanggung_jawab: "Marta Ina Loli (Bidan Desa)" },
        { id: "prg-002", nama_program: "Perbaikan Jalan Desa Ruas Kodi - Wejala", tanggal: rel(-30), lokasi: "Ruas jalan desa menuju Wewewa", anggaran: 95000000, status: "Berjalan", penanggung_jawab: "Dominggus Njurumana (Kaur Pembangunan)" },
        { id: "prg-003", nama_program: "Bantuan Bibit Jagung untuk Kelompok Tani", tanggal: rel(-20), lokasi: "Dusun Mangguali dan Kapaka", anggaran: 38000000, status: "Berjalan", penanggung_jawab: "Yohanis Lobo Konda (Ketua Kelompok Tani)" },
        { id: "prg-004", nama_program: "Musrenbangdes Penyusunan RKPDes Tahun Depan", tanggal: rel(-5), lokasi: "Balai Desa Contoh", anggaran: 8500000, status: "Selesai", penanggung_jawab: "Umbu Rehi Maramba (Sekretaris Desa)" },
        { id: "prg-005", nama_program: "Pengadaan Air Bersih (Sumur Bor Dusun Wora)", tanggal: rel(21), lokasi: "Dusun Wora", anggaran: 120000000, status: "Perencanaan", penanggung_jawab: "Maria Lede Horo (Kaur Perencanaan)" }
      ]
    }
  ],

  integrations: [
    {
      name: "OpenSID",
      category: "Sistem Informasi Desa (resmi)",
      desc:
        "Sistem informasi desa resmi untuk data kependudukan. PRIVASI: data penduduk (NIK, KK, alamat, pekerjaan) adalah data pribadi yang sensitif — JANGAN pernah memasukkan data asli warga ke demo browser ini. NIK di aplikasi ini sengaja tersamar. Untuk produksi, kelola data asli hanya di OpenSID yang terpasang di server/laptop kantor desa, dengan akun operator berbeda-beda dan hak akses terbatas (kepala desa, sekretaris, operator).",
      steps: [
        "Di menu Penduduk aplikasi ini, klik Export CSV untuk mengunduh data penduduk.",
        "Tinjau isi CSV di komputer kantor desa dan pastikan hanya dibagikan ke perangkat internal desa.",
        "Impor CSV tersebut ke OpenSID melalui menu impor data penduduk di server OpenSID desa.",
        "Alternatif yang disarankan: pasang OpenSID langsung di server/laptop kantor desa agar data penduduk tidak keluar dari jaringan desa.",
        "Buat akun operator OpenSID per perangkat desa (login berbeda, hak akses terbatas) dan nonaktifkan akun yang sudah tidak bertugas."
      ],
      keyLabel: "URL server OpenSID desa (demo lokal — hanya penanda tersimpan di browser ini)"
    },
    {
      name: "Siskeudes",
      category: "Keuangan & APBDes (resmi)",
      desc:
        "Aplikasi keuangan desa resmi untuk penatausahaan APBDes. Menu Keuangan Desa di aplikasi ini hanya catatan pendamping harian; pencatatan resmi (kode rekening, SPP, SPJ) tetap dilakukan bendahara di Siskeudes.",
      steps: [
        "Catat APBDes dan realisasinya di Siskeudes sesuai kode rekening resmi bersama bendahara desa.",
        "Gunakan menu Keuangan Desa di aplikasi ini untuk mencatat pemasukan/pengeluaran harian secara cepat.",
        "Bandingkan saldo kas di aplikasi ini dengan saldo Siskeudes setiap akhir bulan sebelum musyawarah dusun.",
        "Ekspor laporan pendamping dari aplikasi ini (Export CSV / cetak) untuk lampiran pemeriksaan internal.",
        "Serahkan laporan resmi dari Siskeudes kepada camat/Inspektorat bila diminta — jangan kirim data asli lewat demo ini."
      ],
      keyLabel: "Nama operator Siskeudes (demo lokal — hanya penanda tersimpan di browser ini)"
    },
    {
      name: "Google Workspace",
      category: "Email & arsip dokumen desa",
      desc:
        "Email resmi desa dan Google Drive untuk mengarsipkan scan surat, APBDes, dan dokumen program agar tidak hilang saat perangkat rusak atau sinyal terputus di desa.",
      steps: [
        "Buat akun Google Workspace resmi desa (email @nama-desa, dikelola sekretaris desa).",
        "Buat folder Drive terstruktur: Surat Masuk/Keluar, APBDes, Program, dan Penduduk (akses terbatas).",
        "Unggah scan dokumen kertas dan batasi hak berbagi hanya untuk perangkat desa terkait.",
        "Pakai email desa untuk korespondensi resmi dengan kecamatan dan dinas, bukan email pribadi operator.",
        "Tinjau daftar pengguna aktif tiap pergantian perangkat/operator desa."
      ],
      url: "https://workspace.google.com",
      keyLabel: "Email desa Google Workspace (demo lokal — hanya penanda tersimpan di browser ini)"
    },
    {
      name: "Qontak",
      category: "Notifikasi WhatsApp layanan surat",
      desc:
        "Layanan WhatsApp Business untuk memberitahu warga bahwa suratnya sudah selesai dan dapat diambil di kantor desa, tanpa memeriksa ponsel satu per satu.",
      steps: [
        "Daftar Qontak dan hubungkan nomor WhatsApp resmi kantor desa.",
        "Buat template pesan status surat: Menunggu, Diproses, Selesai (dapat diambil di kantor desa), Ditolak.",
        "Ubah status surat di menu Surat & Layanan aplikasi ini, lalu kirim notifikasi ke nomor kontak pemohon.",
        "Simpan bukti chat/screenshot notifikasi sebagai bagian dari arsip layanan desa.",
        "Evaluasi template pesan bersama kepala desa agar tidak ada data pribadi warga yang berlebihan di isi pesan."
      ],
      url: "https://qontak.com",
      keyLabel: "ID/nomor WA Qontak kantor desa (demo lokal — hanya penanda tersimpan di browser ini)"
    }
  ],

  tips: [
    "Blank spot sinyal: di wilayah Kodi dan Wewewa sinyal sering hilang di sebagian dusun. Catat surat, penduduk, dan keuangan secara offline di aplikasi ini terlebih dahulu, lalu sinkronkan/export CSV saat sampai di titik bersinyal (mis. Tambolaka/Waikabubak) atau jam-jam sinyal kuat. Uji dulu provider yang paling stabil di lokasi kantor desa (umumnya Telkomsel paling kuat di pedalaman Sumba).",
    "Musyawarah dusun sebelum data dibagikan: verifikasi perubahan penduduk (pindah, meninggal, kelahiran, pernikahan) lewat musyawarah dusun dan laporan kepala dusun, baru perbarui data lalu ekspor ke OpenSID. Jangan langsung mengubah data kependudukan hanya dari laporan lisan satu orang.",
    "Arsip fisik tetap wajib disimpan: aplikasi ini bukan pengganti buku register surat dan map arsip kertas. Simpan surat asli, formulir bertanda tangan/stempel, dan tanda terima per dusun di kantor desa; catat nomor urut arsipnya di kolom keterangan.",
    "Backup terjadwal: unduh Backup JSON dari Pengaturan setiap minggu (laptop sekretaris desa + satu flashdisk terpisah di rumah bendahara) dan uji membuka kembali file tersebut. Perangkat desa bisa rusak/rusuh, browser bisa terhapus — tanpa backup, data demo maupun catatan kerja hilang."
  ],

  roadmap: [
    "Fase 1 — Server desa & kontrol akses: pasang OpenSID dan database terpusat di server/laptop kantor desa (LAN lokal, tetap bisa jalan saat internet putus), buat akun per operator (kepala desa, sekretaris, bendahara, kepala dusun) dengan hak akses berbeda, dan aktifkan pencatatan log perubahan data.",
    "Fase 2 — Sinkronisasi resmi: impor/ekspor terjadwal ke OpenSID & Siskeudes, validasi NIK terhadap data Dukcapil, serta laporan APBDes dan realisasi program bulanan yang dapat dicetak untuk musyawarah desa.",
    "Fase 3 — Layanan surat online: formulir pengajuan surat dari ponsel warga, antrian dan pelacakan status surat, serta notifikasi WhatsApp otomatis (mis. melalui Qontak) saat surat selesai dan dapat diambil di kantor desa.",
    "Fase 4 — Dasbor kecamatan & pendampingan: dasbor agregat untuk kecamatan (tanpa data pribadi perorangan), pelatihan perangkat desa, dan pendampingan operator di Kodi, Wewewa, dan desa-desa lain di Sumba Barat Daya dan Sumba secara umum."
  ],

  dashboardCards: function (state, H) {
    var residents = state.collections.residents || [];
    var letters = state.collections.letters || [];
    var finances = state.collections.finances || [];
    var aktif = residents.filter(function (r) { return r.status === "Aktif"; }).length;
    var menunggu = letters.filter(function (r) { return r.status === "Menunggu"; });
    var pemasukan = finances
      .filter(function (r) { return r.jenis === "Pemasukan"; })
      .reduce(function (a, r) { return a + H.num(r.jumlah); }, 0);
    var pengeluaran = finances
      .filter(function (r) { return r.jenis === "Pengeluaran"; })
      .reduce(function (a, r) { return a + H.num(r.jumlah); }, 0);
    return [
      { label: "Penduduk Aktif", value: aktif, sub: "Warga berstatus Aktif di data contoh" },
      {
        label: "Surat Menunggu",
        value: menunggu.length,
        sub: menunggu.length
          ? "Pemohon pertama: " + (menunggu[0].pemohon || "-")
          : "Tidak ada antrian surat"
      },
      { label: "Total Pemasukan", value: H.fmtMoney(pemasukan), sub: "Dana Desa, PADes, dan lainnya" },
      { label: "Saldo Kas Desa", value: H.fmtMoney(pemasukan - pengeluaran), sub: "Pemasukan dikurangi Pengeluaran" }
    ];
  },

  getAlerts: function (state, H) {
    var letters = state.collections.letters || [];
    var finances = state.collections.finances || [];
    var menunggu = letters.filter(function (r) { return r.status === "Menunggu"; });
    var pemasukan = finances
      .filter(function (r) { return r.jenis === "Pemasukan"; })
      .reduce(function (a, r) { return a + H.num(r.jumlah); }, 0);
    var pengeluaran = finances
      .filter(function (r) { return r.jenis === "Pengeluaran"; })
      .reduce(function (a, r) { return a + H.num(r.jumlah); }, 0);
    var alerts = [];
    if (menunggu.length) {
      alerts.push(
        "Ada " + menunggu.length + " surat berstatus Menunggu. Pemohon pertama: " +
        (menunggu[0].pemohon || "-") + " (" + (menunggu[0].jenis_surat || "-") + "). Segera proses agar warga tidak bolak-balik ke kantor desa."
      );
    }
    if (pengeluaran > pemasukan) {
      alerts.push(
        "Peringatan keuangan: total Pengeluaran (" + H.fmtMoney(pengeluaran) +
        ") melebihi total Pemasukan (" + H.fmtMoney(pemasukan) +
        "). Periksa kembali pencatatan APBDes bersama bendahara desa."
      );
    }
    return alerts;
  },

  chartData: function (state, H) {
    var finances = state.collections.finances || [];
    var urutan = ["Dana Desa", "PADes", "BLT / Bantuan Sosial", "Operasional", "Infrastruktur", "Lainnya"];
    var hasil = [];
    urutan.forEach(function (kategori) {
      var total = finances
        .filter(function (r) { return r.jenis === "Pemasukan" && r.kategori === kategori; })
        .reduce(function (a, r) { return a + H.num(r.jumlah); }, 0);
      if (total > 0) hasil.push({ label: kategori, value: total });
    });
    return hasil;
  },

  whatsappMessage: function (row, col, H) {
    if (col && col.key === "letters") {
      return (
        "Halo " + (row.pemohon || "Bapak/Ibu") + ", pemberitahuan dari Kantor Desa Contoh (SumbaDesa Digital). " +
        "Surat " + (row.jenis_surat || "-") + " atas nama " + (row.pemohon || "-") +
        " statusnya: " + (row.status || "-") +
        (row.tanggal ? " (tanggal " + H.fmtDate(row.tanggal) + ")" : "") +
        ". Surat dapat diambil di kantor desa pada jam layanan. Terima kasih."
      );
    }
    return (
      "Halo " + (row.nama || "Bapak/Ibu") + ", terkait data kependudukan Anda di " +
      "SumbaDesa Digital (Desa Contoh). Mohon konfirmasi bila ada perubahan data (pindah, pekerjaan, atau nomor WA). Terima kasih."
    );
  }
};
