-- SürücüPro Beta Veritabanı Şeması (PostgreSQL + PostGIS)

-- PostGIS eklentisi (Poligon kontrolleri için)
-- CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE araclar (
    id SERIAL PRIMARY KEY,
    plaka VARCHAR(20) NOT NULL UNIQUE,
    cihaz_id VARCHAR(100) UNIQUE,
    son_aktif_zaman TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sinyal_durumu VARCHAR(50) -- 'online', 'offline', 'zayif' vb.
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
