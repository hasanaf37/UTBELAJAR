// ==============================================================================
// BANK SOAL RESMI STSI4206 - PROSES BISNIS (MODUL 1 - 6)
// Program Studi: Sistem Informasi
// Total: 120 Butir Soal (Modul 1-3: 60 Soal, Modul 4-6: 60 Soal)
// ==============================================================================

window.STSI4206_PACKAGES = [
  {
    id: "set-stsi4206-m1-3",
    course_id: "3de26977-f17a-4517-9448-5022acd3e452",
    title: "Latihan Mandiri Modul 1 - 3",
    description:
      "Paket latihan mandiri Modul 1 sampai 3 (Bisnis & Proses Bisnis, Siklus Proses Manajemen, serta Metodologi Manajemen Proyek).",
    difficulty: "Menengah",
    duration_minutes: 60,
    question_count: 60,
  },
  {
    id: "set-stsi4206-m4-6",
    course_id: "3de26977-f17a-4517-9448-5022acd3e452",
    title: "Latihan Mandiri Modul 4 - 6",
    description:
      "Paket latihan mandiri Modul 4 sampai 6 (Siklus Hidup Manajemen Proyek, Manajemen Proses untuk Pekerjaan Pengetahuan, serta Sistem Informasi Eksekutif).",
    difficulty: "Menengah",
    duration_minutes: 60,
    question_count: 60,
  },
];

window.STSI4206_QUESTIONS = [
  // ============================================================================
  // MODUL 1: BISNIS DAN PROSES BISNIS — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m1-tf1-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Seorang bisnis analis perlu melihat berjalannya proses-proses beserta komponennya dengan sangat teliti dan terperinci, karena ....",
    option_a:
      "adanya kemungkinan proses yang berjalan saat ini belum menggunakan prosedur ISO yang jelas",
    option_b:
      "ada kemungkinan bahwa proses apa adanya saat ini mungkin menggunakan terlalu banyak sumber daya, atau tidak efisien dikarenakan pemanfaatan teknologi yang ketinggalan zaman",
    option_c: "perlunya monitoring terhadap penggunaan sistem lama",
    option_d: "karena sistem yang berjalan sudah terlalu lama digunakan",
    correct_option: "B",
    explanation:
      "Bisnis analis memeriksa proses secara rinci untuk mendeteksi pemborosan sumber daya atau inefisiensi akibat pemanfaatan teknologi yang sudah ketinggalan zaman.",
  },
  {
    id: "q-stsi4206-m1-tf1-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Hal yang dapat membantu untuk mengidentifikasi area yang perlu ditingkatkan sebelum menjadi masalah besar, serta memberi kesempatan untuk mempertimbangkan bagaimana merespon perubahan adalah ....",
    option_a: "menilai kinerja karyawan",
    option_b: "menilai kinerja sistem",
    option_c: "menilai kinerja bisnis berkelanjutan",
    option_d: "menilai kinerja pimpinan berkelanjutan",
    correct_option: "C",
    explanation:
      "Menilai kinerja bisnis secara berkelanjutan membantu organisasi menemukan area perbaikan lebih awal dan merespon perubahan secara tepat.",
  },
  {
    id: "q-stsi4206-m1-tf1-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Seorang ahli yang menyatakan bahwa Manajemen Proses Bisnis akan membantu manajemen untuk mencapai keunggulan kompetitif dalam lingkungan yang bergejolak adalah ....",
    option_a: "Jeston & Nelis, 2014",
    option_b: "Hutton, 2011",
    option_c: "Satzinger, 2016",
    option_d: "Pressman, 2010",
    correct_option: "A",
    explanation:
      "Jeston & Nelis (2014) menyatakan bahwa Manajemen Proses Bisnis membantu manajemen mencapai keunggulan kompetitif di lingkungan bisnis yang dinamis dan bergejolak.",
  },
  {
    id: "q-stsi4206-m1-tf1-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Perusahaan membutuhkan biaya yang sangat tinggi terkait operasional perusahaan, namun ada satu cara untuk membuat perusahaan dapat menghemat biaya untuk produksi mereka, yaitu ....",
    option_a: "mendistribusikan di seluruh negeri",
    option_b: "globalisasi",
    option_c: "digitalisasi",
    option_d: "pemantauan teknologi terkini",
    correct_option: "B",
    explanation:
      "Globalisasi memungkinkan perusahaan mengoptimalkan rantai pasok dan lokasi produksi sehingga dapat menghemat biaya operasional serta produksi.",
  },
  {
    id: "q-stsi4206-m1-tf1-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Analisis Proses Bisnis sebagai inisiatif untuk perbaikan proses atau sebagai bagian dari implementasi ERP atau proyek BPR dinyatakan oleh ....",
    option_a: "Jeston & Nelis, 2014",
    option_b: "Hutton, 2011",
    option_c: "Satzinger, 2016",
    option_d: "Pressman, 2010",
    correct_option: "B",
    explanation:
      "Hutton (2011) menyatakan bahwa Analisis Proses Bisnis dilakukan sebagai inisiatif perbaikan proses maupun bagian dari implementasi ERP atau proyek Business Process Reengineering (BPR).",
  },
  {
    id: "q-stsi4206-m1-tf1-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Pengurangan pengeluaran dan resiko merupakan salah satu proses yang terencana dan strategis akan membantu usaha.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; proses bisnis yang terencana dan strategis berperan langsung dalam mengurangi pengeluaran dan meminimalkan risiko usaha.",
  },
  {
    id: "q-stsi4206-m1-tf1-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      '[Benar/Salah] Meningkatkan produktivitas departemen dengan memetakan hal yang harus dilakukan dan langkah relevan yang terbaik untuk bisnis merupakan salah satu proses yang terencana dan strategis akan membantu usaha untuk "mengurangi kesalahan manusia".',
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena pemetaan tugas dan langkah relevan untuk meningkatkan produktivitas departemen bukan semata-mata definisi dari pengurangan kesalahan manusia.",
  },
  {
    id: "q-stsi4206-m1-tf1-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Ketika teknologi dimanfaatkan dengan benar maka teknologi memiliki potensi untuk meningkatkan kesuksesan organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pemanfaatan teknologi yang tepat sasaran mampu meningkatkan efisiensi, efektivitas, dan kesuksesan organisasi.",
  },
  {
    id: "q-stsi4206-m1-tf1-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Khusus untuk organisasi berukuran kecil atau menengah, ada sebuah alat yang populer untuk mengukur keterlibatan dan loyalitas pengguna yaitu Business analityc.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena alat analitik untuk mengukur keterlibatan dan loyalitas pengguna tidak hanya dikhususkan bagi organisasi kecil/menengah dengan sebutan tersebut.",
  },
  {
    id: "q-stsi4206-m1-tf1-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Salah satu kunci kesuksesan dalam bisnis adalah dengan memfasilitasi layanan pelanggan yang baik.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; layanan pelanggan yang baik merupakan faktor kunci kepuasan, loyalitas, dan keberhasilan bisnis.",
  },

  // ============================================================================
  // MODUL 1: BISNIS DAN PROSES BISNIS — TES FORMATIF 2 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m1-tf2-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Identifikasi proses adalah serangkaian kegiatan yang bertujuan untuk secara sistematis mendefinisikan serangkaian Proses Bisnis perusahaan yang keluarannya adalah ....",
    option_a: "komunikasi proses",
    option_b: "arsitektur proses",
    option_c: "penetapan bisnis proses",
    option_d: "standar operasional proses",
    correct_option: "B",
    explanation:
      "Keluaran utama dari tahap identifikasi proses adalah arsitektur proses yang menggambarkan keseluruhan proses bisnis beserta keterkaitannya.",
  },
  {
    id: "q-stsi4206-m1-tf2-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Tidak semua bisnis telah meluangkan waktu dan upaya untuk mengidentifikasi, memetakan, dan menganalisis proses tersebut untuk efisiensi, namun yang pasti semua bisnis memiliki ....",
    option_a: "process",
    option_b: "input",
    option_c: "resources",
    option_d: "output",
    correct_option: "A",
    explanation:
      "Setiap bisnis pada dasarnya memiliki proses (process) dalam menjalankan operasionalnya, meskipun belum tentu semuanya sudah dipetakan dan dianalisis secara formal.",
  },
  {
    id: "q-stsi4206-m1-tf2-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Metrik terukur yang memungkinkan efisiensi dan efektivitas evaluasi Proses Bisnis dan dapat diukur secara langsung oleh data yang dihasilkan dalam aliran proses disebut dengan ....",
    option_a: "indikator kinerja proses",
    option_b: "indikator kinerja prosedur",
    option_c: "indikator kinerja karyawan",
    option_d: "indikator kinerja utama",
    correct_option: "A",
    explanation:
      "Indikator kinerja proses (process performance indicators) adalah metrik terukur untuk mengevaluasi efisiensi dan efektivitas suatu proses bisnis.",
  },
  {
    id: "q-stsi4206-m1-tf2-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Kegiatan yang mengidentifikasi area yang perlu ditingkatkan sebelum menjadi masalah besar, serta memberi kesempatan untuk mempertimbangkan bagaimana merespon perubahan dapat dilakukan melalui ....",
    option_a: "penilaian teman sejawat",
    option_b: "penilaian atasan dan pimpinan selevel",
    option_c: "penilaian kinerja proses berkelanjutan",
    option_d: "penilaian prosedur berkelanjutan",
    correct_option: "C",
    explanation:
      "Penilaian kinerja proses berkelanjutan memungkinkan identifikasi area perbaikan sejak dini serta kesiapan dalam merespon perubahan.",
  },
  {
    id: "q-stsi4206-m1-tf2-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Salah satu hal baik yang perlu dilakukan perusahaan yang dapat memberikan solusi teknologi cerdas bisnis dengan sentuhan manusiawi adalah ....",
    option_a: "asisten virtual",
    option_b: "CEO",
    option_c: "CTO",
    option_d: "leaders",
    correct_option: "A",
    explanation:
      "Asisten virtual memberikan solusi teknologi cerdas bagi interaksi bisnis sambil tetap menghadirkan pengalaman komunikasi yang terasa manusiawi.",
  },
  {
    id: "q-stsi4206-m1-tf2-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Identifikasi proses adalah serangkaian kegiatan yang bertujuan untuk secara sistematis mendefinisikan serangkaian Proses Bisnis perusahaan dan mempertimbangkan kriteria yang jelas untuk kemudahan komunikasi dengan stakeholder.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena tujuan utama identifikasi proses adalah menetapkan arsitektur proses bisnis perusahaan, bukan sekadar kemudahan komunikasi.",
  },
  {
    id: "q-stsi4206-m1-tf2-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Six Sigma adalah metodologi lima hingga tujuh langkah yang digunakan sebagian besar bisnis saat ini untuk menganalisis efisiensi dan pembatasan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai materi modul mengenai penggunaan metodologi Six Sigma dalam menganalisis efisiensi dan batasan proses.",
  },
  {
    id: "q-stsi4206-m1-tf2-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Lean adalah pendekatan kolaboratif yang berfokus pada menghilangkan tugas dan sumber daya yang tidak memberikan nilai yang ditentukan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pendekatan Lean berfokus pada eliminasi pemborosan (aktivitas atau sumber daya yang tidak memberi nilai tambah).",
  },
  {
    id: "q-stsi4206-m1-tf2-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Proses Bisnis adalah sekumpulan kegiatan yang saling mempengaruhi (interlocking activities) yang bekerjasama, antar fungsi organisasi (across the organisation), guna mencapai tujuan organisasi yang telah ditetapkan (predetermined goal).",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; proses bisnis terdiri atas aktivitas saling terkait lintas fungsi organisasi untuk mencapai tujuan yang ditetapkan.",
  },
  {
    id: "q-stsi4206-m1-tf2-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Proses Bisnis dapat juga didefinisikan sebagai suatu kumpulan pekerjaan yang saling terhubung untuk menyelesaikan suatu masalah dan cara mereka sendiri.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; proses bisnis merupakan rangkaian pekerjaan terhubung yang bekerja bersama untuk menyelesaikan tujuan atau masalah.",
  },

  // ============================================================================
  // MODUL 2: SIKLUS PROSES MANAJEMEN — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m2-tf1-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Berikut ini adalah beberapa pengertian tentang six sigma, kecuali ....",
    option_a:
      "Six Sigma mengacu pada seperangkat alat kontrol kualitas yang dapat digunakan bisnis untuk menghilangkan cacat dan meningkatkan proses untuk membantu meningkatkan keuntungan mereka",
    option_b:
      "Six Sigma adalah proses berbasis statistik dan data yang bekerja dengan meninjau kesalahan atau cacat batas namun dengan pertimbangan tertentu saja",
    option_c:
      "Six Sigma adalah ideologi manajemen yang berfokus pada perbaikan statistik untuk Proses Bisnis dan menganjurkan pengukuran kualitatif keberhasilan atas penanda kualitatif",
    option_d:
      "Statistik Six Sigma membuat daftar input potensial, yang dapat menyebabkan masalah dan membantu tim memahami kinerja benchmark proses",
    correct_option: "B",
    explanation:
      "Six Sigma bekerja berbasis statistik dan data secara menyeluruh terhadap kesalahan atau cacat batas, bukan hanya dengan pertimbangan tertentu saja.",
  },
  {
    id: "q-stsi4206-m2-tf1-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Ketika bisnis secara efektif menerapkan Six Sigma dan BPM ke tempat kerja maka perusahaan akan mendapatkan beberapa keuntungan dan manfaat seperti, kecuali ....",
    option_a: "penghematan biaya",
    option_b: "otomatisasi proses",
    option_c: "peningkatan kualitas dan kinerja",
    option_d: "semuanya benar",
    correct_option: "D",
    explanation:
      "Penghematan biaya, otomatisasi proses, serta peningkatan kualitas dan kinerja seluruhnya merupakan manfaat penerapan Six Sigma dan BPM.",
  },
  {
    id: "q-stsi4206-m2-tf1-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Six Sigma adalah praktik peningkatan berkelanjutan yang mengikuti metode yang dikembangkan di ....",
    option_a: "Samsung",
    option_b: "Motorola",
    option_c: "Nokia",
    option_d: "Apel",
    correct_option: "B",
    explanation:
      "Six Sigma pertama kali dikembangkan oleh Bill Smith di Motorola pada tahun 1986.",
  },
  {
    id: "q-stsi4206-m2-tf1-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text: "Metode six sigma terdiri dari dua, yaitu ....",
    option_a: "DMAIC dan DMADV",
    option_b: "DMIIN dan DMOUT",
    option_c: "DMMIN dan DMMAX",
    option_d: "DMACD dan DMACE",
    correct_option: "A",
    explanation:
      "Dua metodologi utama Six Sigma adalah DMAIC (Define, Measure, Analyze, Improve, Control) dan DMADV (Define, Measure, Analyze, Design, Verify).",
  },
  {
    id: "q-stsi4206-m2-tf1-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Untuk meningkatkan keandalan dan ketersediaan jaringannya di seluruh dunia, Microsoft menerapkan ....",
    option_a: "SDLC",
    option_b: "Scrum",
    option_c: "Six sigma",
    option_d: "7FE framework",
    correct_option: "C",
    explanation:
      "Microsoft menerapkan Six Sigma untuk meningkatkan keandalan dan ketersediaan infrastruktur jaringannya secara global.",
  },
  {
    id: "q-stsi4206-m2-tf1-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Microsoft (MSFT) adalah salah satu produsen perangkat lunak terkecil di dunia.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena Microsoft merupakan salah satu produsen perangkat lunak terbesar di dunia.",
  },
  {
    id: "q-stsi4206-m2-tf1-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Sigma adalah proses berbasis statistik dan data yang bekerja dengan meninjau kesalahan atau cacat batas.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pendekatan statistik Six Sigma meninjau tingkat kesalahan atau cacat hingga batas yang sangat minimal.",
  },
  {
    id: "q-stsi4206-m2-tf1-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Lean Sigma adalah pendekatan manajerial yang berfokus pada tim yang berupaya meningkatkan kinerja dengan menghilangkan pemborosan dan cacat sambil meningkatkan standarisasi kerja.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; Lean Six Sigma memadukan penghilangan pemborosan (Lean) dengan pengurangan cacat serta variasi (Six Sigma).",
  },
  {
    id: "q-stsi4206-m2-tf1-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Six Sigma adalah suatu alat manajemen baru yang digunakan untuk mengganti Total Quality Management (TQM) yang sangat terfokus terhadap pengendalian kualitas dengan mendalami sistem produksi perusahaan secara keseluruhan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai definisi perkembangan manajemen kualitas yang dibahas dalam modul.",
  },
  {
    id: "q-stsi4206-m2-tf1-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Model yang dikembangkan untuk menilai kematangan proses pengembangan perangkat lunak dan didasarkan pada konsep organisasi perangkat lunak yang belum matang dan matang disebut dengan model maturity CMM.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; Capability Maturity Model (CMM) menilai tingkat kematangan proses organisasi perangkat lunak.",
  },

  // ============================================================================
  // MODUL 2: SIKLUS PROSES MANAJEMEN — TES FORMATIF 2 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m2-tf2-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Manajemen Proses Bisnis berfokus pada menemukan, mengoptimalkan, memodelkan, memantau dan ....",
    option_a: "menganalisis aktivitas bisnis",
    option_b: "mengelola proses yang terjadi sebelumnya",
    option_c: "mengelola proses yang terjadi setelahnya",
    option_d: "A dan B benar",
    correct_option: "D",
    explanation:
      "BPM mencakup analisis aktivitas bisnis serta pengelolaan proses-proses yang telah berjalan sebelumnya agar terus optimal.",
  },
  {
    id: "q-stsi4206-m2-tf2-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Business Process Management mengarah ke langkah-langkah lain seperti ....",
    option_a: "desain Proses Bisnis dan pemodelan Proses Bisnis",
    option_b: "desain usulan bisnis proses",
    option_c: "analisis sistem lama dan desain sistem baru",
    option_d: "konsolidasi tim terkait perbaikan sistem",
    correct_option: "A",
    explanation:
      "Penerapan BPM mengarah langsung pada perancangan (desain) dan pemodelan proses bisnis.",
  },
  {
    id: "q-stsi4206-m2-tf2-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Hal penting lain untuk membuat Proses Bisnis menjadi lebih baik dan sesuai rencana yang dibuat sebelumnya adalah dengan ....",
    option_a:
      "memastikan semua bisnis proses berjalan dengan baik dan pengajuan anggaran yang disesuaikan",
    option_b:
      "memastikan akses data keuangan perusahaan untuk memastikan bahwa tidak akan kekurangan budget dalam menjalankan proses dan rencana usaha",
    option_c: "memastikan semua budget ditanggung perusahaan",
    option_d:
      "memastikan semua personel yang terlibat mendapatkan haknya terkait penambahan pekerjaan",
    correct_option: "B",
    explanation:
      "Ketersediaan dan akses data keuangan diperlukan agar pelaksanaan perbaikan proses bisnis tidak terhambat kekurangan anggaran.",
  },
  {
    id: "q-stsi4206-m2-tf2-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Siklus hidup Proses Bisnis Manajemen dicirikan oleh serangkaian aktivitas yang berulang namun dilakukan secara ....",
    option_a: "sekaligus",
    option_b: "bertahap",
    option_c: "menyesuaikan prioritas",
    option_d: "sesuai instruksi",
    correct_option: "B",
    explanation:
      "Siklus hidup BPM terdiri atas fase-fase yang berulang (iteratif) dan dijalankan secara bertahap.",
  },
  {
    id: "q-stsi4206-m2-tf2-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Manajemen proses dan peningkatannya membutuhkan sebuah acuan yaitu menghapus langkah-langkah perbaikan yang tidak diperlukan, seperti ....",
    option_a:
      "potensi penggunaan outsourcing, produksi bersama, atau otomatisasi",
    option_b: "pemangkasan sumberdaya yang berpotensi tidak perform",
    option_c: "penyederhanaan dan penyempurnaan langkah-langkah yang tersisa",
    option_d:
      "menyesuaikan kebutuhan dan melakukan perampingan SDM jika diperlukan",
    correct_option: "C",
    explanation:
      "Setelah langkah yang tidak diperlukan dihapus, acuan peningkatan proses berlanjut pada penyederhanaan dan penyempurnaan langkah yang tersisa.",
  },
  {
    id: "q-stsi4206-m2-tf2-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Penerapan beberapa Teknik untuk setiap langkah perbaikan proses ditunjukkan melalui analisis biaya.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah; pemilihan teknik perbaikan proses tidak semata-mata ditunjukkan oleh analisis biaya saja.",
  },
  {
    id: "q-stsi4206-m2-tf2-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] BPM saat ini diusulkan sebagai rentang disiplin yang sebagian besar mengintegrasikan dan melengkapi apa yang telah dicapai oleh disiplin sebelumnya.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; BPM mengintegrasikan berbagai pendekatan manajemen proses dan kualitas terdahulu.",
  },
  {
    id: "q-stsi4206-m2-tf2-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] SIPOC adalah singkatan dari Suppliers, Inputs, Process, Output, Correlation.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena huruf C pada SIPOC adalah Customers, bukan Correlation (Suppliers, Inputs, Process, Outputs, Customers).",
  },
  {
    id: "q-stsi4206-m2-tf2-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Empat jenis event-driven proses yaitu Manajemen, pengaruh pelanggan, primer (berkaitan dengan pengaruh pelanggan, misalnya, rekayasa desain), dan dukungan (misalnya, SDM, hukum, TI).",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai klasifikasi empat jenis proses dalam pendekatan event-driven pada modul.",
  },
  {
    id: "q-stsi4206-m2-tf2-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Model proses membantu memvisualisasikan langkah-langkah apa yang penting dalam suatu proses.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; model proses berfungsi memvisualisasikan urutan dan langkah penting dalam proses bisnis.",
  },

  // ============================================================================
  // MODUL 3: METODOLOGI MANAJEMEN PROYEK — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m3-tf1-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Elemen manajemen proyek diantaranya meliputi, kecuali ....",
    option_a: "siklus hidup proyek",
    option_b: "area pengetahuan manajemen proyek",
    option_c: "sertifikasi manajemen proyek",
    option_d: "perangkat keras manajemen proyek",
    correct_option: "D",
    explanation:
      "Elemen manajemen proyek mencakup siklus hidup proyek, area pengetahuan, dan sertifikasi, bukan perangkat keras manajemen proyek.",
  },
  {
    id: "q-stsi4206-m3-tf1-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Sebuah teknik yang ditujukan untuk mengidentifikasi langkah-langkah yang tidak perlu dalam suatu proses dengan tujuan untuk menghilangkannya dan dikenal dengan ....",
    option_a: "value-added analysis",
    option_b: "business process analysis",
    option_c: "identify process analysis",
    option_d: "business process management",
    correct_option: "A",
    explanation:
      "Value-added analysis digunakan untuk memetakan setiap langkah proses guna menemukan dan menghilangkan langkah yang tidak memberikan nilai tambah.",
  },
  {
    id: "q-stsi4206-m3-tf1-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Analisis nilai tambah adalah teknik dimana seorang analis mendekorasi model proses, mengekstrak setiap langkah dalam proses dan mengklasifikasikannya ke 1 dari 3 kategori, kecuali ....",
    option_a: "Non Value Added (NVA)",
    option_b: "Process Value Added (PVA)",
    option_c: "Business Value Added (BVA)",
    option_d: "Value Added (VA)",
    correct_option: "B",
    explanation:
      "Tiga kategori dalam analisis nilai tambah adalah Value Added (VA), Business Value Added (BVA), dan Non Value Added (NVA), bukan Process Value Added (PVA).",
  },
  {
    id: "q-stsi4206-m3-tf1-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Teknik lain untuk menganalisis penyebab efek negatif, seperti masalah dalam proses bisnis disebut dengan ....",
    option_a: "root cause diagram",
    option_b: "why-why diagram",
    option_c: "model diagram",
    option_d: "scrum diagram",
    correct_option: "B",
    explanation:
      "Why-why diagram digunakan untuk menelusuri akar penyebab suatu efek negatif atau masalah dalam proses bisnis secara bertingkat.",
  },
  {
    id: "q-stsi4206-m3-tf1-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Proses menganalisis secara numerik efek gabungan dari individu yang diidentifikasi risiko proyek dan sumber ketidakpastian lain pada tujuan proyek secara keseluruhan disebut dengan analisis ....",
    option_a: "proses kuantitatif",
    option_b: "proses kualitatif",
    option_c: "proses mix method",
    option_d: "campuran",
    correct_option: "A",
    explanation:
      "Analisis risiko kuantitatif (proses kuantitatif) menganalisis secara numerik dampak gabungan risiko terhadap keseluruhan tujuan proyek.",
  },
  {
    id: "q-stsi4206-m3-tf1-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] PMBOK adalah dokumen yang berisi kumpulan proses praktik, terminologi, dan pedoman yang menjadi standar dalam industri manajemen proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; PMBOK (Project Management Body of Knowledge) menjadi standar praktik dan terminologi manajemen proyek.",
  },
  {
    id: "q-stsi4206-m3-tf1-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Analisis pareto bersandar pada prinsip bahwa sejumlah besar faktor bertanggung jawab atas bagian terbesar dari efek yang diberikan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena prinsip Pareto (80/20) menyatakan bahwa sebagian kecil faktor (vital few) menyebabkan sebagian besar efek, bukan sejumlah besar faktor.",
  },
  {
    id: "q-stsi4206-m3-tf1-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Proses Analisis Risiko Kualitatif memiliki potensi signifikan untuk mempengaruhi tujuan proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; analisis risiko kualitatif memprioritaskan risiko berdasarkan potensi pengaruhnya terhadap tujuan proyek.",
  },
  {
    id: "q-stsi4206-m3-tf1-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Analisis risiko kuantitatif menggunakan model yang mensimulasikan efek gabungan dari risiko proyek individu dan sumber ketidakpastian lainnya untuk mengevaluasi dampak potensialnya terhadap pencapaian tujuan proyek, salah satunya dengan analisis Monte Carlo.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; simulasi Monte Carlo merupakan teknik populer dalam analisis risiko kuantitatif.",
  },
  {
    id: "q-stsi4206-m3-tf1-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Salah satu tampilan khas dari analisis sensitivitas adalah diagram big torpedo.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai materi modul yang menyebutkan diagram torpedo sebagai tampilan khas analisis sensitivitas.",
  },

  // ============================================================================
  // MODUL 3: METODOLOGI MANAJEMEN PROYEK — TES FORMATIF 2 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m3-tf2-01",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "PMBOK menggunakan lima kelompok proses untuk mengategorikan tahapan-tahapan yang diperlukan dalam manajemen proyek, salah satunya adalah ....",
    option_a: "monitoring and controlling",
    option_b: "adding",
    option_c: "analyze",
    option_d: "identification",
    correct_option: "A",
    explanation:
      "Lima kelompok proses PMBOK adalah initiating, planning, executing, monitoring and controlling, serta closing.",
  },
  {
    id: "q-stsi4206-m3-tf2-02",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Fase di mana organisasi membangun infrastruktur proyek yang memungkinkan organisasi untuk mencapai tujuan proyek dalam batasan waktu dan anggaran yang telah ditentukan disebut dengan ....",
    option_a: "initiating",
    option_b: "executing",
    option_c: "planning",
    option_d: "closing",
    correct_option: "C",
    explanation:
      "Pada fase planning, organisasi merencanakan infrastruktur, jadwal, biaya, dan sumber daya agar proyek berjalan sesuai batasan waktu dan anggaran.",
  },
  {
    id: "q-stsi4206-m3-tf2-03",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Pengetahuan dalam manajemen proyek yang mengacu pada jumlah total pekerjaan yang harus dilakukan untuk menghasilkan produk, layanan, atau hasil proyek lain dengan fungsi dan fitur yang telah ditentukan disebut dengan ....",
    option_a: "project integration management",
    option_b: "project scope management",
    option_c: "project time management",
    option_d: "project quality management",
    correct_option: "B",
    explanation:
      "Project scope management memastikan seluruh pekerjaan yang diperlukan (dan hanya pekerjaan yang diperlukan) dilakukan untuk menghasilkan deliverable sesuai spesifikasi.",
  },
  {
    id: "q-stsi4206-m3-tf2-04",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "Pada proyek besar, banyak manajer proyek menyatakan bahwa 90 persen pekerjaannya adalah ....",
    option_a: "mengomunikasikan dan mengelola perubahan",
    option_b: "mengelola sumber daya yang terlibat dalam proyek",
    option_c: "membantu pimpinan proyek dalam memutuskan inisiasi proyek",
    option_d:
      "mendiskusikan adanya permintaan tambahan dalam berjalannya proses",
    correct_option: "A",
    explanation:
      "Sebagian besar waktu manajer proyek pada proyek berskala besar dihabiskan untuk berkomunikasi dengan pemangku kepentingan dan mengelola perubahan.",
  },
  {
    id: "q-stsi4206-m3-tf2-05",
    question_set_id: "set-stsi4206-m1-3",
    question_text: "Generally recognized pada PMBOK Guide berarti ....",
    option_a:
      "sebagian besar orang setuju bahwa penerapan pengetahuan, keterampilan, alat, dan teknik yang dijelaskan dapat meningkatkan peluang keberhasilan dalam manajemen proyek",
    option_b:
      "pengetahuan dan praktik yang dijelaskan di dalamnya berlaku untuk berbagai proyek dan berlaku hampir sepanjang waktu",
    option_c:
      "salah satu dasar untuk memperoleh sertifikasi Project Management Professional",
    option_d:
      "menjelaskan pengetahuan dan sistem yang dapat diterapkan pada proyek",
    correct_option: "A",
    explanation:
      "Istilah 'generally recognized' berarti pengetahuan dan praktik tersebut diakui secara luas dapat meningkatkan peluang keberhasilan berbagai proyek.",
  },
  {
    id: "q-stsi4206-m3-tf2-06",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Rencana manajemen proyek adalah menyediakan dasar untuk mengidentifikasi dan mengendalikan perubahan proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; rencana manajemen proyek menjadi baseline acuan dalam mengidentifikasi dan mengendalikan perubahan.",
  },
  {
    id: "q-stsi4206-m3-tf2-07",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Salah satu dari tiga tujuan utama dari pengendalian perubahan terpadu adalah pengidentifikasian perubahan siklus hidup proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah; tiga tujuan utama pengendalian perubahan terpadu meliputi memengaruhi faktor penyebab perubahan, menentukan terjadinya perubahan, dan mengelola perubahan aktual.",
  },
  {
    id: "q-stsi4206-m3-tf2-08",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Proses terakhir dalam manajemen integrasi proyek adalah menutup proyek atau fase, yang mengharuskan penyelesaian semua aktivitas dan mentransfer pekerjaan yang telah selesai atau dibatalkan kepada orang yang tepat.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; proses Close Project or Phase menuntaskan seluruh aktivitas dan menyerahkan hasil proyek secara formal.",
  },
  {
    id: "q-stsi4206-m3-tf2-09",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Manajemen risiko proyek akan meningkatkan potensi dampak positif dari kejadian tak terduga terkait dengan biaya proyek, jadwal, atau sumber daya proyek lainnya.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah sesuai kunci jawaban modul terkait definisi dan fokus manajemen risiko proyek.",
  },
  {
    id: "q-stsi4206-m3-tf2-10",
    question_set_id: "set-stsi4206-m1-3",
    question_text:
      "[Benar/Salah] Manajemen proyek dapat mengakibatkan peningkatan risiko operasional di masa depan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai pembahasan dalam modul mengenai keterkaitan proyek dan risiko operasional masa depan.",
  },

  // ============================================================================
  // MODUL 4: SIKLUS HIDUP MANAJEMEN PROYEK — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m4-tf1-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Siklus hidup proyek adalah serangkaian fase yang dilalui proyek dari inisiasi hingga penutupan, hal ini dikutip dari ....",
    option_a: "Project Management Institute (2012)",
    option_b: "Project Management Institute (2013)",
    option_c: "Project Management Institute (2014)",
    option_d: "Project Management Institute (2015)",
    correct_option: "B",
    explanation:
      "Definisi siklus hidup proyek dari inisiasi hingga penutupan tersebut dikutip dari Project Management Institute (2013).",
  },
  {
    id: "q-stsi4206-m4-tf1-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Metodologi PMI adalah standar de facto untuk penyampaian proyek yang dapat ditemukan dalam Buku Pengetahuan Manajemen Proyek ....",
    option_a: "PMBOK",
    option_b: "PMBK",
    option_c: "MPM",
    option_d: "PMBK",
    correct_option: "A",
    explanation:
      "Standar metodologi PMI terdokumentasi dalam PMBOK (Project Management Body of Knowledge).",
  },
  {
    id: "q-stsi4206-m4-tf1-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Area pengetahuan manajemen proyek bertepatan dengan kelompok proses, yaitu inisiasi proyek, perencanaan proyek, pelaksanaan proyek, pemantauan dan pengendalian, dan penutupan proyek, hal ini adalah ....",
    option_a: "fase mutasi proyek",
    option_b: "fase kronologis yang dilalui setiap proyek",
    option_c: "fase keberlangsungan proyek",
    option_d: "fase penyelesaian proyek",
    correct_option: "B",
    explanation:
      "Kelima kelompok proses tersebut merupakan fase kronologis standar yang dilalui oleh setiap proyek.",
  },
  {
    id: "q-stsi4206-m4-tf1-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Proyek dapat selesai tepat waktu dan sesuai anggaran, tetapi jika kualitasnya tidak sesuai dengan standar yang ditetapkan maka yang akan terjadi adalah ....",
    option_a: "proyek dinyatakan gagal",
    option_b: "proyek tetap dinyatakan berhasil",
    option_c: "proyek perlu di re-design ulang",
    option_d: "proyek perlu perbaikan",
    correct_option: "A",
    explanation:
      "Keberhasilan proyek ditentukan oleh tiga batasan utama (waktu, biaya, dan kualitas/ruang lingkup); jika kualitas gagal memenuhi standar, proyek dinyatakan gagal.",
  },
  {
    id: "q-stsi4206-m4-tf1-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Siklus hidup proyek adalah serangkaian fase yang dilalui proyek dari inisiasi hingga penutupan, fase tersebut umumnya dilakukan secara ....",
    option_a: "random berdasarkan kebutuhan",
    option_b: "diambil secara acak",
    option_c: "berurutan",
    option_d: "terstruktur",
    correct_option: "C",
    explanation:
      "Fase-fase dalam siklus hidup proyek pada umumnya dijalankan secara berurutan (sekuensial) atau bertahap.",
  },
  {
    id: "q-stsi4206-m4-tf1-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Mengelola tim proyek adalah tanggung jawab berkelanjutan dari manajer proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pengelolaan tim proyek berlangsung terus-menerus sepanjang siklus hidup proyek.",
  },
  {
    id: "q-stsi4206-m4-tf1-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Rencana manajemen biaya akan menentukan metode untuk menetapkan anggaran, yang meliputi bagaimana dan jika akan berubah dan prosedur apa yang akan digunakan untuk mengendalikannya.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; rencana manajemen biaya mengatur cara penetapan, perubahan, dan pengendalian anggaran proyek.",
  },
  {
    id: "q-stsi4206-m4-tf1-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Area pengetahuan manajemen proyek bertepatan dengan kelompok proses, yaitu inisiasi proyek saja.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena area pengetahuan beririsan dengan seluruh lima kelompok proses, bukan hanya inisiasi.",
  },
  {
    id: "q-stsi4206-m4-tf1-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Siklus hidup proyek dapat ditentukan atau dibentuk oleh aspek unik dari kerjasama organisasi dengan industri.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah; siklus hidup proyek dibentuk oleh karakteristik unik organisasi, industri, atau teknologi yang digunakan, bukan sekadar kerjasama.",
  },
  {
    id: "q-stsi4206-m4-tf1-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Siklus hidup menyediakan kerangka dasar untuk mengelola proyek, terlepas dari pekerjaan spesifik yang terlibat.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; siklus hidup proyek memberikan kerangka kerja dasar yang berlaku umum bagi manajemen proyek.",
  },

  // ============================================================================
  // MODUL 4: SIKLUS HIDUP MANAJEMEN PROYEK — TES FORMATIF 2 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m4-tf2-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Status proyek perlu dilacak dan dipantau secara efektif menggunakan berbagai alat ....",
    option_a: "komunikasi",
    option_b: "pelacakan",
    option_c: "diskusi",
    option_d: "kerjasama",
    correct_option: "B",
    explanation:
      "Pemantauan status proyek dilakukan secara efektif dengan memanfaatkan berbagai alat pelacakan (tracking tools).",
  },
  {
    id: "q-stsi4206-m4-tf2-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Terdapat tiga faktor utama yang terkait dengan keberhasilan proyek teknologi informasi, kecuali ....",
    option_a: "keterlibatan pengguna",
    option_b: "manajemen eksekutif",
    option_c: "kerjasama stakeholder",
    option_d: "pernyataan persyaratan yang jelas",
    correct_option: "C",
    explanation:
      "Tiga faktor utama keberhasilan proyek TI menurut studi klasik meliputi keterlibatan pengguna, dukungan manajemen eksekutif, dan pernyataan persyaratan yang jelas.",
  },
  {
    id: "q-stsi4206-m4-tf2-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Kegiatan penting lainnya bagi tim mana pun dalam proyek adalah ....",
    option_a: "memberi informasi kepada pemangku kepentingan secara teratur",
    option_b: "mengelola tim proyek secara berkesinambungan",
    option_c: "melibatkan pemangku kepentingan dalam pengambilan keputusan",
    option_d: "menginisiasi jadwal yang tepat",
    correct_option: "A",
    explanation:
      "Menjaga pemangku kepentingan tetap memperoleh informasi perkembangan proyek secara teratur adalah aktivitas komunikasi yang krusial.",
  },
  {
    id: "q-stsi4206-m4-tf2-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text: "Tujuan manajemen komunikasi proyek adalah ....",
    option_a:
      "memastikan pengumpulan, penyimpanan, distribusi, dan pembuatan informasi proyek yang tepat waktu dan tepat",
    option_b:
      "memastikan setiap proyek harus menyertakan rencana manajemen komunikasi",
    option_c:
      "memastikan setiap proyek harus menyertakan dokumen yang memandu komunikasi proyek",
    option_d: "memastikan bagian dari rencana proyek secara keseluruhan",
    correct_option: "A",
    explanation:
      "Manajemen komunikasi proyek bertujuan menjamin pengumpulan, pembuatan, distribusi, penyimpanan, dan pengelolaan informasi proyek secara tepat waktu.",
  },
  {
    id: "q-stsi4206-m4-tf2-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Dengan menggunakan proses komunikasi dalam sebuah proyek maka seseorang dapat ....",
    option_a: "identifikasi dengan jelas pemangku kepentingan proyek",
    option_b: "identifikasi kebutuhan komunikasi pemangku kepentingan",
    option_c:
      "pastikan orang yang tepat menerima informasi yang tepat pada waktu yang tepat",
    option_d:
      "pastikan semua pemangku kepentingan memahami kebutuhan proyek dengan baik",
    correct_option: "D",
    explanation:
      "Proses komunikasi yang baik memastikan seluruh pemangku kepentingan memahami kebutuhan dan kondisi proyek dengan baik.",
  },
  {
    id: "q-stsi4206-m4-tf2-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Komunikasi adalah perekat yang menyatukan tim proyek karena Komunikasi tidak hanya berbicara namun juga mendengarkan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; komunikasi dua arah yang efektif (berbicara dan mendengarkan) menjaga kekompakan tim proyek.",
  },
  {
    id: "q-stsi4206-m4-tf2-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Proses Komunikasi, atau Proses Manajemen Komunikasi, adalah serangkaian kegiatan yang dilakukan bersama stakeholder disetiap komunikasi informal dalam suatu organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai pembahasan dalam modul mengenai proses komunikasi bersama pemangku kepentingan.",
  },
  {
    id: "q-stsi4206-m4-tf2-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Konflik dapat disebabkan oleh prioritas proyek, masalah teknis, masalah proyek, kepribadian staf, prosedur dan proses.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah sesuai kunci modul terkait daftar sumber utama penyebab konflik proyek (jadwal, prioritas, tenaga kerja, pendapat teknis, prosedur administrasi, biaya, kepribadian).",
  },
  {
    id: "q-stsi4206-m4-tf2-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Mode Kompromi adalah metode dimana manajer proyek akan langsung menghadapi konflik menggunakan pendekatan pemecahan masalah yang memungkinkan mereka mengatasi ketidaksepakatan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena pendekatan menghadapi konflik secara langsung melalui pemecahan masalah adalah mode konfrontasi (confrontation/problem solving), bukan kompromi.",
  },
  {
    id: "q-stsi4206-m4-tf2-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Dari berbagai mode yang ada, mode konfrontasi paling banyak digunakan untuk resolusi konflik diikuti oleh mode kompromi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; dalam praktik manajemen proyek, mode konfrontasi (pemecahan masalah) paling sering digunakan diikuti oleh kompromi.",
  },

  // ============================================================================
  // MODUL 4: SIKLUS HIDUP MANAJEMEN PROYEK — TES FORMATIF 3 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m4-tf3-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Seorang manajer proyek sedang menangani proyek teknologi informasi dengan 8 pemangku kepentingan utama. Berdasarkan formula perhitungan saluran komunikasi, jumlah potensial saluran komunikasi yang harus dikelola adalah ....",
    option_a: "16 saluran",
    option_b: "28 saluran",
    option_c: "36 saluran",
    option_d: "56 saluran",
    correct_option: "B",
    explanation:
      "Dengan formula N(N-1)/2 untuk N = 8, diperoleh 8 × 7 / 2 = 28 saluran komunikasi potensial.",
  },
  {
    id: "q-stsi4206-m4-tf3-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "PT. Maju Bersama sedang mengalami konflik antar departemen mengenai alokasi sumber daya untuk proyek baru. Sebagai manajer proyek yang menerapkan mode penyelesaian konflik paling efektif, tindakan yang tepat adalah ....",
    option_a:
      "menarik diri dari konflik dan membiarkan departemen menyelesaikannya sendiri",
    option_b:
      "memaksakan keputusan sebagai manajer proyek untuk menghemat waktu",
    option_c:
      "mengadakan pertemuan dengan kedua departemen untuk mengidentifikasi akar masalah dan mencari solusi bersama",
    option_d:
      "menekankan area kesepakatan dan menghindari diskusi tentang ketidaksepakatan",
    correct_option: "C",
    explanation:
      "Mode konfrontasi/pemecahan masalah (mengidentifikasi akar masalah dan mencari solusi bersama) merupakan cara penyelesaian konflik yang paling efektif.",
  },
  {
    id: "q-stsi4206-m4-tf3-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Dalam proyek pengembangan aplikasi, terjadi keterlambatan pada jalur kritis. Berdasarkan prinsip komunikasi proyek yang efektif, manajer proyek mendapatkan informasi tentang masalah tersebut seharusnya dengan cara ....",
    option_a:
      "mengirim email formal kepada seluruh tim untuk mendapatkan update status",
    option_b: "menunggu laporan status mingguan resmi dari tim",
    option_c:
      "melakukan MBWA (Managing By Walking Around) dan berkomunikasi langsung dengan tim",
    option_d: "mengadakan rapat darurat dengan seluruh pemangku kepentingan",
    correct_option: "C",
    explanation:
      "MBWA (Managing By Walking Around) dan komunikasi tatap muka/langsung membantu manajer proyek mendeteksi masalah jalur kritis lebih cepat dan akurat.",
  },
  {
    id: "q-stsi4206-m4-tf3-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Manajer proyek PT. Teknologi Maju ingin mengembangkan infrastruktur komunikasi yang efektif untuk tim virtual yang tersebar di beberapa kota. Berdasarkan prinsip infrastruktur komunikasi, urutan metode komunikasi dari yang paling efektif adalah ....",
    option_a: "email, instant messaging, telepon, konferensi video",
    option_b: "konferensi video, telepon, instant messaging, email",
    option_c: "telepon, email, konferensi video, instant messaging",
    option_d: "instant messaging, email, telepon, konferensi video",
    correct_option: "B",
    explanation:
      "Metode komunikasi paling kaya konteks ke paling rendah untuk tim virtual: konferensi video, lalu telepon, instant messaging, dan email.",
  },
  {
    id: "q-stsi4206-m4-tf3-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Dalam menerapkan Proses Komunikasi pada proyek sistem informasi akademik, manajer proyek telah mengidentifikasi pesan yang perlu dikirim dan audiens targetnya. Langkah berikutnya yang harus dilakukan adalah ....",
    option_a: "mengkomunikasikan pesan melalui saluran komunikasi",
    option_b: "menentukan format dan waktu pesan",
    option_c:
      "mengumpulkan umpan balik untuk meningkatkan proses komunikasi",
    option_d: "mendapatkan persetujuan dari sponsor proyek",
    correct_option: "B",
    explanation:
      "Setelah menentukan pesan dan audiens target, langkah berikutnya adalah menetapkan format serta waktu penyampaian pesan yang tepat.",
  },
  {
    id: "q-stsi4206-m4-tf3-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Menurut formula (N*(N-1))/2 untuk menghitung saluran komunikasi potensial, pada proyek dengan 5 pemangku kepentingan utama akan terdapat 10 saluran komunikasi yang perlu dikelola.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; untuk N = 5, jumlah saluran adalah (5 × 4) / 2 = 10 saluran.",
  },
  {
    id: "q-stsi4206-m4-tf3-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Menggunakan mode konfrontasi dalam penyelesaian konflik proyek berarti manajer proyek secara agresif menyerang pihak yang berselisih untuk memaksakan kewenangan mereka.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah; dalam manajemen proyek, mode konfrontasi berarti menghadapi masalah secara langsung dan kolaboratif untuk mencari solusi, bukan menyerang secara agresif.",
  },
  {
    id: "q-stsi4206-m4-tf3-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Dalam manajemen komunikasi proyek, penggunaan email sebagai metode komunikasi utama untuk tim yang bekerja di zona waktu yang berbeda adalah praktik yang paling efektif.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah; email kurang efektif dibandingkan komunikasi sinkron seperti konferensi video atau telepon untuk koordinasi tim yang kompleks.",
  },
  {
    id: "q-stsi4206-m4-tf3-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Mengotomatisasi laporan status proyek melalui sistem informasi manajemen proyek merupakan strategi yang efektif untuk mengelola tuntutan komunikasi yang banyak.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; otomatisasi pelaporan status melalui PMIS membantu menyederhanakan distribusi informasi ke banyak pemangku kepentingan.",
  },
  {
    id: "q-stsi4206-m4-tf3-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Menurut panduan PMBOK yang disebutkan dalam materi, manajer proyek menghabiskan sekitar 40-50% waktunya untuk komunikasi selama proyek.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena manajer proyek umumnya menghabiskan sekitar 90% waktunya untuk berkomunikasi selama proyek berlangsung.",
  },

  // ============================================================================
  // MODUL 5: MANAJEMEN PROSES UNTUK PEKERJAAN PENGETAHUAN — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m5-tf1-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Penggunaan kembali pengetahuan untuk mempromosikan efisiensi dan inovasi untuk memperkenalkan cara-cara yang lebih efektif dalam melakukan sesuatu merupakan tujuan dari ....",
    option_a: "knowledge management system",
    option_b: "knowledge management",
    option_c: "tacit knowledge",
    option_d: "explicit knowledge",
    correct_option: "B",
    explanation:
      "Knowledge management bertujuan memanfaatkan dan menggunakan kembali pengetahuan organisasi untuk meningkatkan efisiensi dan inovasi.",
  },
  {
    id: "q-stsi4206-m5-tf1-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Berikut adalah lima karakteristik utama yang ada pada sebagian besar Knowledge Worker, kecuali ....",
    option_a: "pengetahuan umum tentang suatu subjek",
    option_b: "kemampuan komunikasi yang baik",
    option_c: "kemampuan untuk menemukan dan mengakses informasi baru",
    option_d: "pola pikir yang termotivasi untuk berkembang",
    correct_option: "A",
    explanation:
      "Knowledge worker memiliki pengetahuan mendalam/khusus (bukan sekadar pengetahuan umum) pada suatu bidang, disertai kemampuan komunikasi, akses informasi baru, dan motivasi berkembang.",
  },
  {
    id: "q-stsi4206-m5-tf1-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Selama tiga dekade terakhir, hampir semua pertumbuhan pekerjaan berasal dari dua kategori pekerjaan yang tidak rutin, yaitu ....",
    option_a: "pekerjaan kesehatan dan pekerjaan pengetahuan",
    option_b: "pekerjaan pengetahuan dan pekerjaan jasa",
    option_c: "pekerjaan medis psikis dan pekerjaan pengetahuan",
    option_d: "pekerjaan jasa dan pekerjaan konsultan",
    correct_option: "B",
    explanation:
      "Pertumbuhan pekerjaan non-rutin selama tiga dekade terakhir didominasi oleh pekerjaan pengetahuan (knowledge work) dan pekerjaan jasa.",
  },
  {
    id: "q-stsi4206-m5-tf1-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Dunia teknologi bergerak dari model sumber daya komputasi ke salah satu pemrosesan dan data yang melimpah dengan memanfaatkan ....",
    option_a: "jaringan",
    option_b: "komunikasi dua arah",
    option_c: "konektivitas",
    option_d: "gratifikasi",
    correct_option: "B",
    explanation:
      "Perkembangan teknologi menuju pemrosesan dan data melimpah memanfaatkan komunikasi dua arah yang interaktif.",
  },
  {
    id: "q-stsi4206-m5-tf1-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Berikut ini beberapa hal terkait transformasi digital, kecuali ....",
    option_a: "transformasi digital melayani bisnis dengan memberdayakan orang",
    option_b:
      "transformasi digital menyesuaikan dengan cara sistem bekerja, bukan dengan orang bekerja",
    option_c:
      "orang, informasi, dan pengetahuan harus terhubung secara real time",
    option_d: "mobilitas adalah preferensi gaya kerja, bukan perangkat",
    correct_option: "B",
    explanation:
      "Transformasi digital seharusnya menyesuaikan dengan cara orang bekerja dan memberdayakan manusia, bukan memaksakan cara kerja sistem semata.",
  },
  {
    id: "q-stsi4206-m5-tf1-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Modal utama Knowledge Worker adalah pengetahuan mereka yang dibayar untuk apa yang mereka ketahui.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; nilai utama knowledge worker terletak pada keahlian dan pengetahuan yang mereka miliki.",
  },
  {
    id: "q-stsi4206-m5-tf1-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Knowledge Worker menggunakan pengetahuan sebagai modal untuk bekerja dan menggunakan kekuatan otot daripada kekuatan otak untuk menyelesaikan pekerjaan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena knowledge worker mengandalkan kekuatan otak/analisis (pengetahuan), bukan kekuatan otot.",
  },
  {
    id: "q-stsi4206-m5-tf1-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Teknologi tidak mengganggu bisnis namun orang-orang melakukannya.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai kutipan dalam modul mengenai disrupsi bisnis yang digerakkan oleh perubahan perilaku manusia/pengguna.",
  },
  {
    id: "q-stsi4206-m5-tf1-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Teknologi memungkinkan visi baru yang radikal tentang bagaimana pendidikan dapat terjadi di mana pengguna, atau siswa, memegang kendali dengan bantuan seorang guru.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; teknologi pembelajaran memungkinkan siswa lebih aktif memegang kendali dengan bimbingan pengajar.",
  },
  {
    id: "q-stsi4206-m5-tf1-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      '[Benar/Salah] Secara tradisional, praktisi TI berpikir dalam hal tumpukan aplikasi linier, dengan server "front-end" dan penyimpanan yang terhubung melalui server "back-end".',
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah sesuai kunci jawaban modul terkait arsitektur tumpukan aplikasi tradisional.",
  },

  // ============================================================================
  // MODUL 5: MANAJEMEN PROSES UNTUK PEKERJAAN PENGETAHUAN — TES FORMATIF 2 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m5-tf2-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Menurut Dalkir, 2017, manajemen pengetahuan pada awalnya didefinisikan sebagai proses penerapan pendekatan sistematis untuk knowledge, kecuali ....",
    option_a: "menangkap knowledge",
    option_b: "menyusun knowledge",
    option_c: "mengelola knowledge",
    option_d: "merubah knowledge",
    correct_option: "D",
    explanation:
      "Menurut Dalkir (2017), manajemen pengetahuan berfokus pada menangkap, menyusun, mengelola, dan berbagi pengetahuan, bukan merubah knowledge.",
  },
  {
    id: "q-stsi4206-m5-tf2-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Manajemen pengetahuan adalah manajemen sistematis yang merupakan ....",
    option_a: "aset pengetahuan organisasi",
    option_b: "aset yang harus dimiliki organisasi",
    option_c: "aset yang berubah menyesuaikan kebutuhan organisasi",
    option_d: "aset kebutuhan organisasi",
    correct_option: "A",
    explanation:
      "Manajemen pengetahuan merupakan pengelolaan sistematis terhadap aset pengetahuan organisasi untuk menciptakan nilai.",
  },
  {
    id: "q-stsi4206-m5-tf2-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Contoh bagaimana pengetahuan dapat diatur adalah ....",
    option_a: "business, data, information, storage",
    option_b: "data, information, knowledge, wisdom",
    option_c: "data, information, business, storage",
    option_d: "business, data, information, wisdom",
    correct_option: "B",
    explanation:
      "Hierarki DIKW (Data, Information, Knowledge, Wisdom) adalah contoh klasik bagaimana pengetahuan disusun dan dikelola.",
  },
  {
    id: "q-stsi4206-m5-tf2-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Jenis pengetahuan yang personal, dibawa orang dalam pikirannya, dan karenanya sulit untuk diakses disebut dengan knowledge ....",
    option_a: "tacit",
    option_b: "explicit",
    option_c: "implisit",
    option_d: "taxic",
    correct_option: "A",
    explanation:
      "Tacit knowledge adalah pengetahuan yang bersifat personal, berada dalam pikiran individu, dan sulit diformalkan atau diakses secara langsung.",
  },
  {
    id: "q-stsi4206-m5-tf2-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Kemampuan untuk mengatur, mensistematisasikan, menerjemahkan visi menjadi pernyataan misi, menjadi pedoman operasional merupakan salah satu ciri dari ....",
    option_a: "tacit knowledge",
    option_b: "explicit knowledge",
    option_c: "implisit knowledge",
    option_d: "taxic knowledge",
    correct_option: "B",
    explanation:
      "Explicit knowledge mudah diartikulasikan, disistematisasikan, dan dituangkan menjadi pedoman operasional tertulis.",
  },
  {
    id: "q-stsi4206-m5-tf2-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Manajemen pengetahuan ialah suatu rangkaian kegiatan yang digunakan oleh organisasi atau perusahaan untuk mengidentifikasi, menciptakan, menjelaskan, dan mendistribusikan pengetahuan untuk digunakan kembali, diketahui, dan dipelajari di dalam organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; siklus KM meliputi identifikasi, penciptaan, penyimpanan, distribusi, dan pembelajaran ulang di organisasi.",
  },
  {
    id: "q-stsi4206-m5-tf2-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Tujuan utama KM adalah untuk mempromosikan adanya keunggulan organisasi yang menjadi inovasi organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah sesuai rumusan tujuan utama KM pada modul yang menekankan efisiensi, inovasi, dan efektivitas pemanfaatan pengetahuan.",
  },
  {
    id: "q-stsi4206-m5-tf2-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Hierarki dalam domain manajemen pengetahuan ini pertama kalinya diperkenalkan oleh (Dalkir, 2017).",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena hierarki DIKW sudah dikenal jauh sebelum tahun 2017 (sering dikaitkan dengan Ackoff, 1989).",
  },
  {
    id: "q-stsi4206-m5-tf2-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Pengetahuan tacit dan eksplisit memiliki perbedaan utama, dimana mereka mewakili dua ekstrem yang berbeda dalam suatu spektrum yang mewakili seberapa baik pengetahuan dapat mengartikulasikan konten.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pengetahuan tacit dan eksplisit berada pada dua ujung spektrum kemudahan artikulasi konten.",
  },
  {
    id: "q-stsi4206-m5-tf2-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Salah satu alasan Organisasi menggunakan pengetahuan adalah karena Pengetahuan memainkan peran penting dalam kualitas layanan organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; pemanfaatan pengetahuan secara efektif meningkatkan mutu dan konsistensi layanan organisasi.",
  },

  // ============================================================================
  // MODUL 6: SISTEM INFORMASI EKSEKUTIF — TES FORMATIF 1 (10 Soal)
  // ============================================================================
  {
    id: "q-stsi4206-m6-tf1-01",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Informasi tidak dapat diklasifikasikan melalui klasifikasi ....",
    option_a: "berdasarkan karakteristik",
    option_b: "berdasarkan aplikasi",
    option_c: "berdasarkan struktur senioritas",
    option_d: "berdasarkan hirarki manajemen",
    correct_option: "C",
    explanation:
      "Informasi umumnya diklasifikasikan berdasarkan karakteristik, aplikasi, atau hierarki manajemen, bukan berdasarkan struktur senioritas.",
  },
  {
    id: "q-stsi4206-m6-tf1-02",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Berdasarkan klasifikasi Manajemen, Informasi yang digunakan dalam bisnis untuk pengambilan keputusan umumnya dikategorikan menjadi tiga jenis, tidak termasuk diantaranya adalah ....",
    option_a: "informasi strategis",
    option_b: "informasi taktis",
    option_c: "informasi operasional",
    option_d: "informasi deferensial",
    correct_option: "D",
    explanation:
      "Tiga jenis informasi menurut tingkat manajemen adalah informasi strategis, informasi taktis, dan informasi operasional.",
  },
  {
    id: "q-stsi4206-m6-tf1-03",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Yang bukan merupakan Transaction Processing Systems (TPS) adalah ....",
    option_a: "sistem penggajian",
    option_b: "sistem antrian dengan panggilan",
    option_c: "sistem pemrosesan pesanan",
    option_d: "sistem reservasi",
    correct_option: "D",
    explanation:
      "Sesuai kunci modul, sistem reservasi dikecualikan dari contoh TPS pada butir soal ini (sementara penggajian, antrian panggilan, dan pemrosesan pesanan termasuk TPS).",
  },
  {
    id: "q-stsi4206-m6-tf1-04",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "EIS harus memudahkan untuk melacak faktor-faktor penentu keberhasilan menggunakan critical success factors (CSF) perusahaan, yaitu ....",
    option_a: "beberapa indikator penting terkait bisnis proses perusahaan",
    option_b: "beberapa indikator penting dari kinerja perusahaan",
    option_c: "lintas komunikasi yang terintegrasi",
    option_d: "solusi terkait kemudahan pengambilan keputusan",
    correct_option: "B",
    explanation:
      "Critical Success Factors (CSF) pada Executive Information System (EIS) berfokus pada indikator-indikator penting kinerja perusahaan.",
  },
  {
    id: "q-stsi4206-m6-tf1-05",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "Metodologi pengembangan EIS mengambil perspektif strategi bisnis seluruh perusahaan untuk mengidentifikasi dan memprioritaskan tujuan dari ....",
    option_a: "strategi bisnis",
    option_b: "target perusahaan",
    option_c: "strategi operasional",
    option_d: "tujuan dan target kinerja bisnis",
    correct_option: "A",
    explanation:
      "Pengembangan EIS berangkat dari perspektif strategi bisnis keseluruhan untuk menyelaraskan dan memprioritaskan tujuan strategi bisnis.",
  },
  {
    id: "q-stsi4206-m6-tf1-06",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Klasifikasi hanyalah sebuah metode pengelompokan kategori sehingga dapat diperlakukan seolah-olah satu kesatuan.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; klasifikasi mengelompokkan objek atau informasi ke dalam kategori yang seragam agar mudah dianalisis.",
  },
  {
    id: "q-stsi4206-m6-tf1-07",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Sistem Pendukung Keputusan dapat dilihat sebagai sistem berbasis pengetahuan, yang digunakan oleh manajer senior, yang memfasilitasi penciptaan pengetahuan dan memungkinkan integrasi ke dalam organisasi.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar sesuai pembahasan peran Sistem Pendukung Keputusan (DSS) dalam modul.",
  },
  {
    id: "q-stsi4206-m6-tf1-08",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Sistem Informasi Eksekutif membantu leader dan manajer senior menganalisis lingkungan di mana organisasi beroperasi, untuk mengidentifikasi tren jangka pendek, dan untuk merencanakan tindakan yang tepat.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "B",
    explanation:
      "Pernyataan tersebut salah karena Sistem Informasi Eksekutif (EIS) berfokus pada tren jangka panjang dan keputusan strategis, bukan tren jangka pendek.",
  },
  {
    id: "q-stsi4206-m6-tf1-09",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Sistem Informasi Eksekutif menyediakan berbagai informasi internal dan eksternal kepada manajer puncak dalam bentuk yang sangat ringkas dan nyaman.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; EIS menyajikan ringkasan informasi internal dan eksternal secara intuitif bagi eksekutif puncak.",
  },
  {
    id: "q-stsi4206-m6-tf1-10",
    question_set_id: "set-stsi4206-m4-6",
    question_text:
      "[Benar/Salah] Fokus pada Sistem Informasi Eksekutif adalah pada antarmuka pengguna yang mudah digunakan dan tampilan grafis.",
    option_a: "Benar",
    option_b: "Salah",
    option_c: "-",
    option_d: "-",
    correct_option: "A",
    explanation:
      "Pernyataan tersebut benar; EIS menekankan antarmuka yang ramah pengguna serta visualisasi grafis untuk memudahkan eksekutif membaca tren.",
  },
];
