-- SürücüPro Beta Veritabanı Şeması (PostgreSQL + PostGIS)

-- PostGIS eklentisi (Poligon kontrolleri için)
-- CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE araclar (
    id SERIAL PRIMARY KEY,
    plaka VARCHAR(20) NOT NULL UNIQUE,
    cihaz_id VARCHAR(100) UNIQUE,
    son_aktif_zaman TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sinyal_durumu VARCHAR(50), -- 'online', 'offline', 'zayif' vb.
    status VARCHAR(50) DEFAULT 'aktif' -- 'aktif', 'pasif', 'serviste'
);

CREATE TABLE parkurlar (
    id SERIAL PRIMARY KEY,
    parkur_adi VARCHAR(150) NOT NULL,
    koordinatlar JSONB, -- Çokgen/Poligon noktaları (PostGIS geometry de kullanılabilir)
    kontrol_noktalari JSONB, -- Checkpoint alanları ve dur/geç kuralları
    hiz_limitleri JSONB -- Bölge bazlı hız limitleri
);

CREATE TABLE seanslar (
    id SERIAL PRIMARY KEY,
    ogrenci_id INT, -- İleride ogrenciler tablosuna bağlanabilir
    arac_id INT REFERENCES araclar(id),
    parkur_id INT REFERENCES parkurlar(id),
    baslangic_zamani TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    bitis_zamani TIMESTAMP,
    video_dosya_yolu VARCHAR(500), -- S3 veya R2 linki
    toplam_puan INT DEFAULT 100
);

CREATE TABLE hatalar (
    id SERIAL PRIMARY KEY,
    seans_id INT REFERENCES seanslar(id) ON DELETE CASCADE,
    hata_turu VARCHAR(100) NOT NULL, -- 'Hız İhlali', 'Sınır İhlali', 'Dur Kalk Hatası'
    zaman_damgasi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    hiz_degeri DECIMAL(5,2), -- Hata anındaki hız
    koordinat JSONB, -- Hata anındaki konum
    video_saniye INT -- Videonun hangi saniyesinde gerçekleştiği
);

-- YENİ TABLOLAR (GPS MVP & KVKK UYUMLU)

CREATE TABLE gps_positions (
    id SERIAL PRIMARY KEY,
    arac_id INT REFERENCES araclar(id) ON DELETE CASCADE,
    seans_id INT REFERENCES seanslar(id) ON DELETE SET NULL, -- Eğer null ise ders yok demektir
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    hiz_kmh DECIMAL(5,2) DEFAULT 0,
    yon DECIMAL(5,2) DEFAULT 0, -- Heading (derece)
    kontak BOOLEAN DEFAULT false, -- Ignition
    kayit_zamani TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- KVKK Notu: 6 aydan eski konum verilerini silmek için bir pg_cron veya event schedule eklenebilir.
-- Örneğin: DELETE FROM gps_positions WHERE kayit_zamani < NOW() - INTERVAL '6 months';

CREATE TABLE surus_olaylari (
    id SERIAL PRIMARY KEY,
    arac_id INT REFERENCES araclar(id) ON DELETE CASCADE,
    seans_id INT REFERENCES seanslar(id) ON DELETE SET NULL,
    olay_turu VARCHAR(100) NOT NULL, -- 'speed_limit_exceeded', 'hard_brake', 'lesson_started' vs.
    deger VARCHAR(255), -- Aşılına hız vs.
    kayit_zamani TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
