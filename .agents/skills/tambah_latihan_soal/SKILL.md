---
name: tambah_latihan_soal
description: >-
  Gunakan skill ini ketika pengguna meminta menambahkan atau membuat paket latihan soal baru dari file PDF modul atau daftar soal untuk mata kuliah tertentu di menu Latihan Soal UTBelajar.
---

# Tambah Latihan Soal UTBelajar

Panduan standar untuk mengekstrak soal (dari PDF atau teks), menyusun paket latihan per rentang modul, mengisolasi data antar mata kuliah, dan mengintegrasikannya ke halaman `latihan-soal.html` serta `js/latihan.js`.

## Langkah Kerja

1. **Cek ID Mata Kuliah & Program Studi di Supabase**
   - Baca kredensial dari `js/config.js` (`DEFAULT_SUPABASE_URL` dan `DEFAULT_SUPABASE_ANON_KEY`).
   - Query tabel `courses` (dan `study_programs` bila perlu) via REST API Supabase untuk memastikan `course_id` dan `code` mata kuliah target sudah tepat.

2. **Ekstrak & Susun Bank Soal (`js/<kode>_questions.js`)**
   - Baca seluruh halaman sumber soal (PDF/gambar scan) secara teliti; abaikan bagian non-soal seperti glosarium atau daftar pustaka.
   - Kelompokkan soal menjadi paket-paket modul secara berurutan (misalnya `Modul 1 - 3`, `Modul 4 - 6`, `Modul 7 - 9`).
   - Buat file `js/<kode>_questions.js` berisi dua global array:
     - `window.<KODE>_PACKAGES`: array objek `{ id, course_id, title, description, difficulty, duration_minutes, question_count }`. Gunakan prefix ID paket yang unik per mata kuliah, misalnya `set-<kode>-m1-3`, `set-<kode>-m4-6`.
     - `window.<KODE>_QUESTIONS`: array objek `{ id, question_set_id, question_text, option_a, option_b, option_c, option_d, correct_option, explanation }`.
   - Pastikan setiap `correct_option` bernilai `"A"`, `"B"`, `"C"`, atau `"D"`, serta sertakan `explanation` yang jelas dan akurat.

3. **Integrasikan ke `latihan-soal.html` dan `js/latihan.js`**
   - Tambahkan `<script src="js/<kode>_questions.js"></script>` di `latihan-soal.html` tepat sebelum `<script src="js/latihan.js"></script>`.
   - Di `js/latihan.js`:
     - Daftarkan `window.<KODE>_PACKAGES` di dalam `getCatalogSets()`.
     - Merge `window.<KODE>_QUESTIONS` di dalam `getCatalogQuestions()`.
     - Isolasikan di `getQuestionsForSet(setObj)` dengan mengecek `id.startsWith("set-<kode>-")` atau `courseId === "<course_id>"` agar soal tidak tertukar dengan mata kuliah lain yang judul paketnya sama (seperti `"Latihan Mandiri Modul 1 - 3"`).
     - Tambahkan pencocokan mata kuliah di `loadQuestionSets(course)` (berdasarkan `course.code` atau `course.name`) agar paket resmi otomatis tampil.

4. **Verifikasi Sebelum Selesai**
   - Jalankan pemeriksaan sintaks JS:
     `node --check js/<kode>_questions.js; node --check js/latihan.js`
   - Jalankan verifikasi integritas bank soal via Node (`vm.runInNewContext`) untuk memastikan:
     - Jumlah paket dan jumlah soal per paket sesuai target.
     - Seluruh `id` soal unik (tidak ada duplikat).
     - Tidak ada soal dengan `correct_option`, opsi A–D, atau `explanation` yang kosong (`Invalid: 0`).

5. **Aturan Git**
   - Jangan langsung menjalankan `git commit` atau `git push` ke GitHub; biarkan pengguna memeriksa perubahan di lokal terlebih dahulu kecuali pengguna meminta secara eksplisit.
