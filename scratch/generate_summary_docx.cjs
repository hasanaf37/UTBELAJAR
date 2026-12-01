const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
  Header,
  Footer,
  PageNumber,
  NumberFormat,
  convertInchesToTwip
} = require('docx');

// Utility styling helpers
const COLOR_PRIMARY = '0F172A'; // Dark Navy
const COLOR_SECONDARY = '1E3A8A'; // Navy Blue
const COLOR_ACCENT = '2563EB'; // Royal Blue
const COLOR_TEXT = '334155'; // Slate Text
const COLOR_MUTED = '64748B'; // Muted Slate
const COLOR_BG_LIGHT = 'F1F5F9'; // Light gray-blue background
const COLOR_BORDER = 'CBD5E1'; // Light border gray

function createTitle(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 120 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 38, // 19pt
        color: COLOR_PRIMARY,
        font: 'Segoe UI'
      })
    ]
  });
}

function createSubtitle(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 360 },
    children: [
      new TextRun({
        text,
        italics: true,
        size: 24, // 12pt
        color: COLOR_ACCENT,
        font: 'Segoe UI'
      })
    ]
  });
}

function createHeading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 140 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 28, // 14pt
        color: COLOR_SECONDARY,
        font: 'Segoe UI'
      })
    ]
  });
}

function createHeading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 100 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 24, // 12pt
        color: COLOR_ACCENT,
        font: 'Segoe UI'
      })
    ]
  });
}

function createParagraph(text, options = {}) {
  return new Paragraph({
    alignment: options.alignment || AlignmentType.JUSTIFY,
    spacing: { before: 80, after: 120, line: 280 },
    children: [
      new TextRun({
        text,
        size: options.size || 21, // ~10.5pt
        color: options.color || COLOR_TEXT,
        font: 'Segoe UI',
        bold: options.bold || false,
        italics: options.italics || false
      })
    ]
  });
}

function createBullet(text, boldPrefix = '', options = {}) {
  const children = [];
  if (boldPrefix) {
    children.push(
      new TextRun({
        text: boldPrefix + ' ',
        bold: true,
        size: 21,
        color: COLOR_PRIMARY,
        font: 'Segoe UI'
      })
    );
  }
  children.push(
    new TextRun({
      text,
      size: 21,
      color: COLOR_TEXT,
      font: 'Segoe UI'
    })
  );

  return new Paragraph({
    bullet: { level: options.level || 0 },
    spacing: { before: 60, after: 80, line: 260 },
    children
  });
}

function createCallout(title, text) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      left: { style: BorderStyle.SINGLE, size: 24, color: COLOR_ACCENT }
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 180, right: 180 },
            children: [
              new Paragraph({
                spacing: { before: 0, after: 60 },
                children: [
                  new TextRun({
                    text: '💡 ' + title,
                    bold: true,
                    size: 22,
                    color: COLOR_SECONDARY,
                    font: 'Segoe UI'
                  })
                ]
              }),
              new Paragraph({
                spacing: { before: 0, after: 0 },
                children: [
                  new TextRun({
                    text,
                    italics: true,
                    size: 20,
                    color: COLOR_TEXT,
                    font: 'Segoe UI'
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

function createMetaTable(data) {
  const rows = data.map(([key, val]) => {
    return new TableRow({
      children: [
        new TableCell({
          width: { size: 30, type: WidthType.PERCENTAGE },
          shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: key,
                  bold: true,
                  size: 20,
                  color: COLOR_PRIMARY,
                  font: 'Segoe UI'
                })
              ]
            })
          ]
        }),
        new TableCell({
          width: { size: 70, type: WidthType.PERCENTAGE },
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: val,
                  size: 20,
                  color: COLOR_TEXT,
                  font: 'Segoe UI'
                })
              ]
            })
          ]
        })
      ]
    });
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER }
    },
    rows
  });
}

function createStyledTable(headers, rowsData) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => {
      return new TableCell({
        shading: { fill: COLOR_SECONDARY, type: ShadingType.CLEAR },
        margins: { top: 120, bottom: 120, left: 120, right: 120 },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: h,
                bold: true,
                size: 20,
                color: 'FFFFFF',
                font: 'Segoe UI'
              })
            ]
          })
        ]
      });
    })
  });

  const bodyRows = rowsData.map((row, rIdx) => {
    return new TableRow({
      children: row.map((cellText, cIdx) => {
        return new TableCell({
          shading: {
            fill: rIdx % 2 === 0 ? 'FFFFFF' : 'F8FAFC',
            type: ShadingType.CLEAR
          },
          margins: { top: 100, bottom: 100, left: 120, right: 120 },
          children: [
            new Paragraph({
              alignment: cIdx === 0 ? AlignmentType.CENTER : AlignmentType.LEFT,
              children: [
                new TextRun({
                  text: cellText,
                  size: 19,
                  color: COLOR_TEXT,
                  font: 'Segoe UI'
                })
              ]
            })
          ]
        });
      })
    });
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER }
    },
    rows: [headerRow, ...bodyRows]
  });
}

async function buildDoc() {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Segoe UI',
            size: 21,
            color: COLOR_TEXT
          }
        }
      }
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(1),
              bottom: convertInchesToTwip(1),
              left: convertInchesToTwip(1),
              right: convertInchesToTwip(1)
            }
          }
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'UTBelajar — Dokumentasi & Laporan Pengembangan Proyek',
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Segoe UI'
                  })
                ]
              })
            ]
          })
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'Copyright HasanAF 2026 • Halaman ',
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Segoe UI'
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Segoe UI'
                  }),
                  new TextRun({
                    text: ' dari ',
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Segoe UI'
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Segoe UI'
                  })
                ]
              })
            ]
          })
        },
        children: [
          // JUDUL DOKUMEN
          createTitle('LAPORAN & RANGKUMAN DOKUMENTASI PROYEK UTBELAJAR'),
          createSubtitle('Platform Digital Pembelajaran Mandiri, Computer-Based Test (CBT), Comic Web-Reader Modul, & Asisten AI Realtime'),

          // METADATA PROYEK
          createMetaTable([
            ['Nama Aplikasi', 'UTBelajar (Platform Belajar Digital Mandiri)'],
            ['Tagline', '“Belajar Lebih Cerdas, Raih Hasil Lebih Baik”'],
            ['Pengembang & Hak Cipta', 'HasanAF (Copyright HasanAF 2026)'],
            ['Arsitektur & Tech Stack', 'Vanilla HTML5, CSS3, ES6 JavaScript, Supabase (Auth, PostgreSQL, Storage, Realtime), PDF.js, Chart.js'],
            ['Lingkungan Deployment', 'Vercel Production (Front-End) & Supabase Cloud (Database, Auth, Storage)'],
            ['Status Proyek', 'Production Ready & Active Sync'],
            ['Tanggal Penyusunan', 'November 2026']
          ]),

          createParagraph(''),
          createCallout(
            'Pernyataan Independensi & Privasi Akademik',
            'UTBelajar adalah platform belajar mandiri independen dan BUKAN situs resmi Universitas Terbuka serta tidak berafiliasi secara institusional dengan Universitas Terbuka. Sistem UTBelajar sama sekali tidak menyimpan atau mewajibkan pengisian Nomor Induk Mahasiswa (NIM), menjaga 100% privasi dan keamanan data pelajar.'
          ),

          // BAB I
          createHeading1('BAB I: PENDAHULUAN & TUJUAN PROYEK'),
          createParagraph(
            'UTBelajar dirancang dan dikembangkan untuk menjawab kebutuhan pelajar dan mahasiswa mandiri (khususnya pembelajar mandiri perguruan tinggi terbuka) dalam memperoleh platform belajar yang terstruktur, komprehensif, modern, dan bebas hambatan birokrasi. Mahasiswa sering kali menghadapi materi modul tebal yang sulit diakses cepat, kurangnya simulasi ujian mandiri berbasis komputer (CBT) yang akurat dengan kunci jawaban dan pembahasan, serta ketiadaan mentor belajar interaktif 24/7.'
          ),
          createParagraph(
            'Dengan hadirnya UTBelajar, pengguna dapat melakukan latihan soal bertahap yang dinilai secara otomatis di sisi server, membaca modul hasil scan secara langsung memanjang ke bawah (vertikal) seperti membaca web-komik tanpa perlu mengunduh file berat, memantau kemajuan belajar lewat grafik interaktif, dan berdiskusi langsung dengan asisten kecerdasan buatan (UTBelajar AI).'
          ),

          createHeading2('1.1 Sasaran dan Manfaat Utama'),
          createBullet('Menyediakan sarana latihan soal mandiri dengan format ujian CBT interaktif yang memuat pengatur waktu, navigasi nomor soal, penanda ragu-ragu, dan pembahasan tuntas.', '1. Latihan Soal Interaktif (CBT):'),
          createBullet('Menyajikan fitur pembaca modul PDF/scan CamScanner bergaya web-komik vertikal tanpa perlu unduh file, lengkap dengan kontrol zoom dinamis dan indikator progres.', '2. Pembaca Modul Digital:'),
          createBullet('Menyajikan visualisasi perkembangan nilai, durasi belajar mingguan, dan sebaran latihan melalui grafik Chart.js yang interaktif.', '3. Pemantauan Perkembangan:',),
          createBullet('Menghadirkan asisten cerdas berbasis model bahasa besar (Gemini / OpenAI) untuk menjawab pertanyaan konsep modul secara instan.', '4. Asisten AI Edukatif:'),
          createBullet('Panel manajemen berbasis peran (Role-Based Access Control) yang terhubung realtime dengan Cloud Supabase untuk kelola prodi, mata kuliah, paket soal, dan file modul.', '5. Manajemen Admin Realtime:'),

          // BAB II
          createHeading1('BAB II: ARSITEKTUR SISTEM & TEKNOLOGI (TECH STACK)'),
          createParagraph(
            'Aplikasi dibangun menggunakan prinsip arsitektur web modern yang ringan (lightweight), cepat dibuka, hemat kuota data, dan tanpa ketergantungan framework bundler yang berat (Zero Bundler overhead).'
          ),

          createStyledTable(
            ['Komponen', 'Teknologi / Layanan', 'Fungsi & Kegunaan Utama'],
            [
              ['Frontend Core', 'HTML5, CSS3 Custom Properties, Modern JavaScript (ES6+)', 'Membangun UI yang responsif, layout flexbox/grid, modularitas tinggi, dan performa tinggi.'],
              ['Autentikasi & Akun', 'Supabase Auth (JWT & Session Token)', 'Pendaftaran akun, login aman, pengamanan sesi, dan proteksi halaman (Auth Guard).'],
              ['Database Utama', 'PostgreSQL di Supabase Cloud', 'Menyimpan entitas terstruktur (users, profiles, study_programs, courses, question_sets, questions, moduls).'],
              ['Keamanan Akses', 'PostgreSQL Row Level Security (RLS)', 'Menjamin privasi data; pengguna hanya dapat mengakses data pribadinya sendiri.'],
              ['Penilaian Server-side', 'PostgreSQL Stored Procedure (RPC)', 'Fungsi submit_quiz_attempt mengevaluasi jawaban di server sehingga kunci jawaban tidak bocor ke browser.'],
              ['Penyimpanan File', 'Supabase Storage Bucket (`modul-pdfs`)', 'Menyimpan file dokumen PDF modul asli yang diunggah oleh admin.'],
              ['Offline Cache & Buffering', 'IndexedDB & LocalStorage', 'Menyimpan cache dokumen PDF berukuran besar dan metadata untuk mempercepat render ulang.'],
              ['PDF Rendering Engine', 'PDF.js (Mozilla)', 'Mengurai dokumen PDF menjadi halaman gambar kanvas secara vertikal di browser.'],
              ['Visualisasi Data', 'Chart.js', 'Merender grafik garis nilai, grafik batang jam belajar, dan grafik donat sebaran mata kuliah.'],
              ['Asisten AI', 'Supabase Edge Functions + Google Gemini / OpenAI', 'Chatbot edukasi cerdas dengan riwayat percakapan persisten.'],
              ['Hosting & CD/CI', 'Vercel + GitHub Integration', 'Penyebaran web otomatis setiap ada perubahan commit pada branch main.']
            ]
          ),

          // BAB III
          createHeading1('BAB III: RINCIAN FITUR-FITUR APLIKASI'),

          createHeading2('3.1 Autentikasi Pengguna & Profil Mandiri'),
          createParagraph(
            'Halaman login (`login.html`) dan registrasi (`register.html`) dirancang dengan antarmuka modern split-screen 2 kolom. Sistem meminta nama lengkap, email, program studi pilihan, dan kata sandi yang dilengkapi fitur toggle tampilkan sandi. Sesi pengguna dijaga secara aman oleh Supabase Auth, dengan pengalihan otomatis jika pengguna sudah memiliki sesi aktif. Halaman profil (`profile.html`) memungkinkan pengguna memperbarui nama dan program studi, melihat statistik rangkuman capaian, serta melakukan logout aman.'
          ),

          createHeading2('3.2 Dashboard Perkembangan Belajar & Visualisasi Grafik'),
          createParagraph(
            'Dashboard (`dashboard.html`) menjadi pusat kendali bagi pelajar dengan sajian informasi waktu nyata:'
          ),
          createBullet('Menampilkan Total Sesi Latihan, Rata-rata Nilai, Total Waktu Belajar (jam & menit), serta Tingkat Akurasi Jawaban Benar.', '• Empat Kartu Statistik Nyata:'),
          createBullet('Menampilkan kurva tren peningkatan nilai dari waktu ke waktu dengan filter fleksibel (7 Hari Terakhir, 30 Hari, dan Seluruh Riwayat).', '• Grafik Garis Perkembangan Nilai:'),
          createBullet('Memvisualisasikan total durasi menit belajar per hari dalam sepekan terakhir.', '• Grafik Batang Jam Belajar Mingguan:'),
          createBullet('Menunjukkan proporsi fokus latihan yang telah diselesaikan berdasarkan mata kuliah.', '• Grafik Donat Distribusi Belajar:'),
          createBullet('Daftar riwayat latihan terakhir lengkap dengan skor, persentase kelulusan, dan tanggal pengerjaan.', '• Kartu Aktivitas Terkini:'),

          createHeading2('3.3 Engine Latihan Soal Interaktif 5 Tahap (CBT Runner)'),
          createParagraph(
            'Fitur latihan soal (`latihan-soal.html`) mengadopsi alur terstruktur yang memandu pelajar langkah demi langkah:'
          ),
          createBullet('Pengguna memilih program studi yang diminati (Sistem Informasi, Manajemen, Ilmu Komunikasi, Akuntansi).', 'Tahap 1 — Program Studi:'),
          createBullet('Menampilkan daftar mata kuliah relevan dengan kode resmi, deskripsi materi, dan jumlah paket latihan yang tersedia.', 'Tahap 2 — Mata Kuliah:'),
          createBullet('Memilih paket latihan yang spesifik (misalnya Modul 1-3, Modul 4-6, Modul 7-9) dengan label tingkat kesulitan, estimasi durasi menit, dan jumlah soal.', 'Tahap 3 — Paket Latihan:'),
          createBullet('Runner ujian interaktif menampilkan 1 soal per layar, countdown timer dinamis, tombol tandai ragu-ragu (kuning), palet nomor soal 1..N yang interaktif, tombol navigasi sebelumnya/selanjutnya, serta modal konfirmasi sebelum submit.', 'Tahap 4 — Pengerjaan Soal (CBT):'),
          createBullet('Penilaian dievaluasi secara server-side dan menampilkan ringkasan skor akhir, status kelulusan, serta bedah tuntas kunci jawaban dan penjelasan mendalam untuk setiap nomor soal.', 'Tahap 5 — Hasil & Pembahasan:'),

          createHeading2('3.4 Pembaca Soal Modul Gaya Web-Komik (Scroll Vertikal)'),
          createParagraph(
            'Halaman baca soal modul (`soal-modul.html`) menghadirkan cara baru membaca modul kuliah tanpa perlu mendownload file PDF raksasa:'
          ),
          createBullet('PDF hasil scan modul diurai per halaman menggunakan engine PDF.js dan dirender langsung ke elemen kanvas berkualitas tinggi memanjang ke bawah, serupa dengan platform baca komik/manga modern.', '• Continuous Vertical Stream:'),
          createBullet('Dilengkapi tombol perbesar (+15%), perkecil (-15%), dan reset 100% dengan rendering yang responsif menyesuaikan lebar layar hp maupun laptop.', '• Kontrol Zoom Dinamis:'),
          createBullet('Bar indikator progres persentase di sisi kanan layar yang memperbarui posisi bacaan secara real-time saat pengguna menggulir ke bawah.', '• Progress Indicator Vertikal:'),
          createBullet('Bagi pengguna yang membutuhkan salinan offline, disediakan tombol langsung untuk mengunduh file dokumen PDF modul asli.', '• Unduh File PDF Asli:'),
          createBullet('Jika suatu mata kuliah belum diunggah modulnya oleh admin, sistem menampilkan kartu informasi bersih (Empty State) yang rapi tanpa modul dummy.', '• Clean Empty State:'),

          createHeading2('3.5 UTBelajar AI — Asisten Chatbot Edukatif'),
          createParagraph(
            'Fitur asisten cerdas (`utbelajar-ai.html`) dirancang untuk mendampingi belajar mandiri 24 jam sehari. Antarmuka 2 kolom menyediakan riwayat sesi percakapan terdahulu dan area interaksi obrolan. Mendukung formatting pesan Markdown lengkap, blok kode berwarna, tombol salin instan (*copy button*), dan indikator animasi mengetik (*typing indicator*). Terhubung dengan Edge Functions yang dapat dikonfigurasikan dengan penyedia AI Google Gemini API atau OpenAI (GPT-4o-mini).'
          ),

          createHeading2('3.6 Panel Kontrol Admin (RBAC) & Realtime Supabase Sync'),
          createParagraph(
            'Akun Administrator dilengkapi tombol kendali langsung di dalam antarmuka aplikasi. Admin dapat menambah, mengubah, dan menghapus Program Studi, Mata Kuliah, Paket Latihan, Butir Soal, serta mengunggah/menghapus file PDF Modul. Semua perubahan disinkronkan secara instan ke seluruh pengguna yang sedang aktif tanpa reload melalui Supabase Realtime Channels.'
          ),

          // BAB IV
          createHeading1('BAB IV: KRONOLOGI EVOLUSI PROYEK DARI AWAL HINGGA SEKARANG'),
          createParagraph(
            'Berikut adalah rekam jejak historis pengembangan proyek UTBelajar, merefleksikan seluruh iterasi, perbaikan, dan pemenuhan kebutuhan spesifik pengguna:'
          ),

          createStyledTable(
            ['Fase / Tahap', 'Deskripsi Pengembangan & Modifikasi', 'Hasil & Dampak'],
            [
              [
                'Fase 1: Inisiasi & Fondasi',
                'Pembuatan pondasi repositori awal, routing index.html, implementasi halaman Auth (login & register), dashboard progres belajar dengan Chart.js, dan halaman profil pengguna.',
                'Aplikasi web mandiri dengan autentikasi Supabase dan antarmuka responsif.'
              ],
              [
                'Fase 2: CBT Engine 5 Tahap',
                'Pembangunan mesin latihan soal interaktif dari pemilihan Prodi hingga pembahasan nilai. Menambahkan palet nomor soal, timer mundur, dan penanda ragu-ragu.',
                'Pengguna dapat menguji pemahaman konsep secara interaktif menyerupai ujian resmi.'
              ],
              [
                'Fase 3: Asisten AI Chatbot',
                'Pembuatan halaman utbelajar-ai.html, controller chatbot.js, integrasi Supabase Edge Function ai-chat, riwayat obrolan, dan formatting Markdown.',
                'Pelajar memiliki teman diskusi belajar berbasis AI yang selalu siap membantu.'
              ],
              [
                'Fase 4: Comic Web-Reader Modul',
                'Penciptaan kerangka soal-modul.html dan modul.js. Mengintegrasikan PDF.js untuk menampilkan halaman modul scan memanjang ke bawah layaknya web-komik.',
                'Membaca modul menjadi sangat nyaman di smartphone tanpa perlu unduh file berat.'
              ],
              [
                'Fase 5: Integrasi Cloud & Admin RBAC',
                'Penyelarasan penuh tabel Supabase (study_programs, courses, question_sets, questions, moduls) dengan dukungan Realtime channel listener dan panel kontrol Admin terintegrasi.',
                'Data katalog selalu sinkron lintas perangkat dan admin dapat mengelola modul langsung di web.'
              ],
              [
                'Fase 6: Restrukturisasi Soal STSI4207',
                'Memecah modul Sistem Informasi Manajemen menjadi 3 paket proporsional:\n• Modul 1-3: 70 Butir Soal\n• Modul 4-6: 70 Butir Soal\n• Modul 7-9: 50 Butir Soal\nTotal 190 soal terbagi rapi, mengabaikan glosarium dan memperbaiki urutan paket latihan.',
                'Latihan soal mata kuliah SIM menjadi sangat terstruktur, berbobot tepat, dan urutannya rapi.'
              ],
              [
                'Fase 7: Bug Fixing Kritis & Hardening',
                '1. Mengatasi bug scroll paksa ke atas saat membaca modul.\n2. Mengatasi isu pembacaan PDF lintas user di Vercel.\n3. Menghentikan total proses auto-upload latar belakang.\n4. Membersihkan seluruh modul sampel/dummy dari database, kode, dan localStorage.\n5. Menghapus file statis berat (default-modul-pdf.js 1.9MB).',
                'Aplikasi berjalan stabil, bersih 100% dari file sampel, dan hanya menampilkan file asli unggahan user/admin.'
              ]
            ]
          ),

          createHeading2('4.1 Rincian Pemecahan Soal STSI4207 Sistem Informasi Manajemen'),
          createParagraph(
            'Atas permintaan khusus, soal latihan untuk mata kuliah Sistem Informasi Manajemen (STSI4207) telah diekstraksi dan dipisahkan menjadi 3 paket berbobot seimbang tanpa memasukkan glosarium:'
          ),
          createBullet('Memuat materi konsep sistem informasi, komponen SI, dan peran SI dalam bisnis. Terdiri dari tepat 70 soal pilihan ganda (A, B, C, D) lengkap dengan kunci jawaban dan pembahasan.', '1. Paket Modul 1 - 3 (70 Soal):'),
          createBullet('Memuat materi infrastruktur teknologi informasi, peranti keras, peranti lunak, komunikasi data, jaringan, dan basis data. Terdiri dari tepat 70 soal pilihan ganda lengkap dengan pembahasan.', '2. Paket Modul 4 - 6 (70 Soal):'),
          createBullet('Memuat materi aplikasi sistem informasi di fungsi bisnis, sistem penunjang keputusan (DSS), sistem informasi eksekutif (EIS), e-commerce, dan keamanan sistem informasi. Terdiri dari 50 soal pilihan ganda lengkap dengan pembahasan.', '3. Paket Modul 7 - 9 (50 Soal):'),
          createParagraph(
            'Urutan paket latihan soal pada antarmuka pengguna juga disesuaikan secara berurutan: Modul 1-3 di posisi teratas, diikuti oleh Modul 4-6 di posisi kedua, dan Modul 7-9 di posisi ketiga.'
          ),

          createHeading2('4.2 Penyelesaian Masalah Kritis Terakhir (Stabilitas Modul & Pembersihan Sampel)'),
          createParagraph(
            'Pada tahap pematangan akhir, dilakukan perbaikan krusial pada modul pembaca soal modul:'
          ),
          createBullet('Mengoptimalkan listener scroll dengan requestAnimationFrame dan mengisolasi fungsi pergantian langkah pembaca (setStep) agar posisi scroll pengguna tidak ter-reset secara mendadak saat membaca halaman panjang.', '• Eliminasi Bug Force Scroll Top:'),
          createBullet('Memastikan resolver URL file PDF mendukung Supabase Storage Bucket publik dan fallback SDK download resmi, sehingga pengguna umum di platform Vercel dapat membaca file PDF yang diunggah oleh admin.', '• Kompatibilitas Multi-Pengguna di Vercel:'),
          createBullet('Menghapus seluruh file sampel bawaan (MSIM4207-Modul-01-03.pdf, dsb.), mengosongkan DEFAULT_MODULS = [], membersihkan _SYS_MOD_ di Supabase, dan menghapus fungsi auto-upload syncPendingAdminFilesToCloud(). Sistem dijamin hanya memproses file asli yang diunggah oleh Anda.', '• Pembersihan Total Modul Sampel & Auto-Upload:'),
          createBullet('Jika suatu mata kuliah belum diunggah modulnya, sistem menampilkan antarmuka kosong yang elegan dengan tombol bagi admin untuk mengunggah file baru, tanpa memunculkan tab modul fiktif.', '• Penyempurnaan Tampilan Empty State:'),

          // BAB V
          createHeading1('BAB V: STRUKTUR DATA & SKEMA SUPABASE CLOUD'),
          createParagraph(
            'UTBelajar menggunakan skema basis data relasional PostgreSQL di Supabase yang efisien dan aman:'
          ),

          createStyledTable(
            ['Nama Tabel', 'Fungsi Utama', 'Keterangan Relasi & Keamanan'],
            [
              ['profiles', 'Menyimpan profil pengguna (nama, prodi, tanggal daftar).', 'Terkoneksi ke auth.users (RLS aktif, auth.uid() = id).'],
              ['study_programs', 'Katalog program studi (SI, Manajemen, Ilkom, Akuntansi).', 'Read publik, write khusus admin.'],
              ['courses', 'Daftar mata kuliah per program studi.', 'Foreign key ke study_programs (Read publik, write admin).'],
              ['question_sets', 'Daftar paket latihan soal (judul, estimasi menit, kesulitan).', 'Foreign key ke courses (Read publik, write admin).'],
              ['questions', 'Daftar butir pertanyaan (pertanyaan, opsi A-D, pembahasan).', 'Foreign key ke question_sets (Read publik, write admin).'],
              ['moduls', 'Katalog metadata file modul PDF / scan CamScanner.', 'Foreign key ke courses (Read publik, write admin).'],
              ['quiz_attempts', 'Riwayat pengerjaan latihan soal oleh pengguna.', 'Foreign key ke auth.users & question_sets (RLS aktif).'],
              ['ai_conversations', 'Riwayat sesi percakapan chatbot pengguna.', 'Foreign key ke auth.users (RLS aktif).'],
              ['ai_messages', 'Daftar pesan percakapan (user & AI).', 'Foreign key ke ai_conversations (RLS aktif).']
            ]
          ),

          // BAB VI
          createHeading1('BAB VI: KEAMANAN SISTEM & PRIVASI DATA'),
          createParagraph(
            'Aspek keamanan dan perlindungan privasi merupakan fondasi dasar rancangan UTBelajar:'
          ),
          createBullet('Sistem dibangun murni untuk memfasilitasi belajar mandiri dan sama sekali tidak menghimpun Nomor Induk Mahasiswa (NIM), nomor KTP, ataupun informasi akademik sensitif lainnya.', '1. Non-Pengumpulan Identitas Akademik Pribadi (No-NIM Policy):'),
          createBullet('Setiap tabel riwayat latihan dan percakapan pengguna dilindungi oleh kebijakan RLS PostgreSQL. Pengguna lain tidak memiliki akses ke data pengerjaan pengguna lain.', '2. Isolasi Data dengan Row Level Security (RLS):'),
          createBullet('Kunci jawaban dan evaluasi skor dievaluasi di sisi server (RPC). Kunci jawaban asli tidak pernah dikirimkan ke peramban (client browser) saat tes sedang berlangsung, mencegah kecurangan.', '3. Server-side Scoring RPC:'),
          createBullet('Aksi mutasi database (tambah/ubah/hapus prodi, mata kuliah, paket soal, dan unggah modul) diproteksi oleh fungsi verifikasi isAdminUser() yang memvalidasi hak istimewa akun administrator.', '4. Proteksi Hak Akses Admin (RBAC):'),

          // BAB VII
          createHeading1('BAB VII: KESIMPULAN & REKOMENDASI PENGEMBANGAN'),
          createParagraph(
            'Proyek UTBelajar telah berhasil dibangun dari tahap perintisan awal hingga menjadi platform pembelajaran mandiri yang matang, fungsional, dan stabil. Seluruh fitur utama — mulai dari sistem autentikasi, dashboard pemantauan statistik, engine CBT latihan soal 5 tahap, chatbot pintar UTBelajar AI, hingga pembaca modul bergaya web-komik — telah berfungsi dengan performa tinggi dan tersinkronisasi secara realtime dengan Cloud Supabase serta ter-deploy secara andal di Vercel.'
          ),
          createParagraph(
            'Dengan terselesaikannya seluruh perbaikan kritis dan pembersihan modul sampel, platform kini beroperasi dalam kondisi murni dan siap digunakan secara penuh untuk mendukung aktivitas belajar mandiri.'
          ),

          createHeading2('7.1 Rekomendasi Pengembangan Lanjutan (Future Roadmap)'),
          createBullet('Menyediakan opsi mode gelap penuh untuk kenyamanan membaca modul scan di malam hari.', '• Dark Mode Reader:'),
          createBullet('Fitur bookmark / penanda halaman terakhir yang dibaca pada modul komik vertikal yang tersimpan di profil cloud pengguna.', '• Cloud Bookmark Halaman Modul:'),
          createBullet('Integrasi fitur pengunduhan paket soal offline ke aplikasi Progressive Web App (PWA) untuk belajar tanpa koneksi internet sama sekali.', '• Dukungan PWA & Offline Mode:'),
          createBullet('Pemanfaatan AI untuk menganalisis kelemahan topik belajar pengguna berdasarkan hasil pengerjaan CBT dan merekomendasikan modul terkait secara otomatis.', '• Analisis Rekomendasi Adaptif AI:'),

          createParagraph(''),
          createParagraph(
            'Demikian laporan rangkuman komprehensif ini disusun sebagai dokumentasi resmi atas seluruh tahapan pengembangan proyek UTBelajar.',
            { italics: true, color: COLOR_MUTED, alignment: AlignmentType.CENTER }
          )
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.resolve(__dirname, '..', 'UTBelajar_Rangkuman_Proyek_Lengkap.docx');
  fs.writeFileSync(outPath, buffer);
  console.log('DOCX successfully created at: ' + outPath + ' (size: ' + buffer.length + ' bytes)');
}

buildDoc().catch((err) => {
  console.error('Error building docx:', err);
  process.exit(1);
});
