-- ==============================================================================
-- SKRIP PEMBUATAN TABEL COVER MODUL (modul_covers) & STORAGE BUCKET DI SUPABASE
-- Jalankan di menu SQL Editor pada Dashboard Supabase Anda -> Klik Run
-- ==============================================================================

-- 1. Buat Tabel `modul_covers` (Cover Buku / Modul per Mata Kuliah)
CREATE TABLE IF NOT EXISTS public.modul_covers (
    id TEXT PRIMARY KEY,
    course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
    course_code VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    image_url TEXT NOT NULL,
    storage_path TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_modul_covers_course_code ON public.modul_covers(course_code);
CREATE INDEX IF NOT EXISTS idx_modul_covers_course_id ON public.modul_covers(course_id);

ALTER TABLE public.modul_covers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow full access to modul_covers" ON public.modul_covers;
CREATE POLICY "Allow full access to modul_covers"
    ON public.modul_covers
    FOR ALL
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

-- 2. Buat Bucket Supabase Storage `modul-covers` untuk menyimpan gambar cover (opsional untuk upload via Dashboard/Admin)
INSERT INTO storage.buckets (id, name, public)
VALUES ('modul-covers', 'modul-covers', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 3. Izin RLS pada Storage untuk Bucket `modul-covers` (Baca, Upload, Ubah, Hapus)
DROP POLICY IF EXISTS "Public read modul-covers" ON storage.objects;
CREATE POLICY "Public read modul-covers"
    ON storage.objects FOR SELECT
    TO anon, authenticated
    USING (bucket_id = 'modul-covers');

DROP POLICY IF EXISTS "Allow upload modul-covers" ON storage.objects;
CREATE POLICY "Allow upload modul-covers"
    ON storage.objects FOR INSERT
    TO anon, authenticated
    WITH CHECK (bucket_id = 'modul-covers');

DROP POLICY IF EXISTS "Allow update modul-covers" ON storage.objects;
CREATE POLICY "Allow update modul-covers"
    ON storage.objects FOR UPDATE
    TO anon, authenticated
    USING (bucket_id = 'modul-covers');

DROP POLICY IF EXISTS "Allow delete modul-covers" ON storage.objects;
CREATE POLICY "Allow delete modul-covers"
    ON storage.objects FOR DELETE
    TO anon, authenticated
    USING (bucket_id = 'modul-covers');

-- 4. Isi awal 6 Cover Modul Resmi UT (otomatis menautkan `course_id` jika mata kuliah sudah ada di `public.courses`, termasuk alias MSIM4207/STSI4207)
INSERT INTO public.modul_covers (id, course_id, course_code, title, author, image_url, storage_path)
SELECT
    v.id,
    (
        SELECT c.id
        FROM public.courses c
        WHERE UPPER(TRIM(c.code)) = v.course_code
           OR (
               v.course_code = 'MSIM4207'
               AND (
                   UPPER(TRIM(c.code)) = 'STSI4207'
                   OR LOWER(c.name) LIKE '%sistem informasi manajemen%'
               )
           )
        LIMIT 1
    ),
    v.course_code,
    v.title,
    v.author,
    v.image_url,
    v.storage_path
FROM (VALUES
    ('cov-embs4207', 'EMBS4207', 'Perilaku Organisasi', 'Achmad Sobirin', 'assets/images/covers/embs4207-perilaku-organisasi.jpg', 'covers/embs4207-perilaku-organisasi.jpg'),
    ('cov-stsi4206', 'STSI4206', 'Proses Bisnis', 'Dina Fitria Murad', 'assets/images/covers/stsi4206-proses-bisnis.jpg', 'covers/stsi4206-proses-bisnis.jpg'),
    ('cov-msim4310', 'MSIM4310', 'Analisis dan Visualisasi Data', 'Dewi Juliah Ratnaningsih & R. Bagus Fajriya Hakim', 'assets/images/covers/msim4310-analisis-dan-visualisasi-data.jpg', 'covers/msim4310-analisis-dan-visualisasi-data.jpg'),
    ('cov-msim4207', 'MSIM4207', 'Sistem Informasi Manajemen', 'Universitas Terbuka', 'assets/images/covers/msim4207-sistem-informasi-manajemen.jpg', 'covers/msim4207-sistem-informasi-manajemen.jpg'),
    ('cov-msim4309', 'MSIM4309', 'Pemrograman Berbasis Web', 'Lutfi Gani Al Achmad', 'assets/images/covers/msim4309-pemrograman-berbasis-web.jpg', 'covers/msim4309-pemrograman-berbasis-web.jpg'),
    ('cov-mkwi4203', 'MKWI4203', 'Kewirausahaan di Era Digital', 'Hetty Karunia Tunjungsari & Ginta Ginting', 'assets/images/covers/mkwi4203-kewirausahaan-di-era-digital.jpg', 'covers/mkwi4203-kewirausahaan-di-era-digital.jpg')
) AS v(id, course_code, title, author, image_url, storage_path)
ON CONFLICT (course_code) DO UPDATE SET
    course_id = COALESCE(EXCLUDED.course_id, public.modul_covers.course_id),
    title = EXCLUDED.title,
    author = EXCLUDED.author,
    image_url = EXCLUDED.image_url,
    storage_path = EXCLUDED.storage_path,
    updated_at = NOW();
