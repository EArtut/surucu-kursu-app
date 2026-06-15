// Sistem genelinde kullanılan sahte veriler (Mocks)

export const MOCK_STUDENTS = [
  { id: 1, ad: "Ahmet Yılmaz", tc: "12345678901", durum: "Aktif", kayit_tarihi: "2026-01-10", puan: 85, sinif: "B", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-20", arac: "34 ABC 001" },
  { id: 2, ad: "Ayşe Demir", tc: "23456789012", durum: "Aktif", kayit_tarihi: "2026-02-15", puan: 92, sinif: "A2", sinav_tipi: "Teorik", sinav_tarihi: "2026-06-18", arac: "-" },
  { id: 3, ad: "Mehmet Kaya", tc: "34567890123", durum: "Mezun", kayit_tarihi: "2025-11-05", puan: 100, sinif: "B", sinav_tipi: "Geçti", sinav_tarihi: "-", arac: "34 XYZ 999" },
  { id: 4, ad: "Fatma Çelik", tc: "45678901234", durum: "Pasif", kayit_tarihi: "2026-03-20", puan: 45, sinif: "D", sinav_tipi: "Teorik", sinav_tarihi: "2026-07-05", arac: "-" },
  { id: 5, ad: "Ali Veli", tc: "56789012345", durum: "Aktif", kayit_tarihi: "2026-05-01", puan: 78, sinif: "C", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-25", arac: "35 LMN 456" }
];

export const MOCK_VIDEOS = [
  { id: 1, seans: "#S-9942", ogrenci: "Ahmet Yılmaz", tarih: "2026-06-14 14:30", boyut: "245 MB", sure: "45:12", durum: "İşlendi" },
  { id: 2, seans: "#S-9943", ogrenci: "Ayşe Demir", tarih: "2026-06-15 09:15", boyut: "180 MB", sure: "32:40", durum: "İşleniyor" },
  { id: 3, seans: "#S-9944", ogrenci: "Fatma Çelik", tarih: "2026-06-15 11:00", boyut: "210 MB", sure: "38:05", durum: "İşlendi" }
];

export const MOCK_VEHICLES = [
  { 
    id: 1, plaka: "34 ABC 001", cihaz_id: "DEV-1234", marka: "Renault Clio", 
    kategori: "Otomobil", sinif: "B",
    son_aktif: "Şimdi", sinyal: "Güçlü", durum: "Çevrimiçi",
    sigorta_bitis: "2026-06-18", bakim_km: "45000", guncel_km: "44850",
    muayene_bitis: "2027-01-10"
  },
  { 
    id: 2, plaka: "34 XYZ 999", cihaz_id: "DEV-1235", marka: "Honda CBR 250", 
    kategori: "Motosiklet", sinif: "A",
    son_aktif: "5 dk önce", sinyal: "Zayıf", durum: "Çevrimiçi",
    sigorta_bitis: "2026-10-15", bakim_km: "10000", guncel_km: "9500",
    muayene_bitis: "2026-12-05"
  },
  { 
    id: 3, plaka: "06 DEF 123", cihaz_id: "DEV-1236", marka: "Mercedes-Benz Tourismo", 
    kategori: "Otobüs", sinif: "D",
    son_aktif: "Dün", sinyal: "Yok", durum: "Çevrimdışı",
    sigorta_bitis: "2026-07-05", bakim_km: "120000", guncel_km: "120100",
    muayene_bitis: "2026-08-20"
  },
  { 
    id: 4, plaka: "35 LMN 456", cihaz_id: "DEV-1237", marka: "Ford Cargo", 
    kategori: "Kamyon", sinif: "C",
    son_aktif: "1 saat önce", sinyal: "Güçlü", durum: "Çevrimiçi",
    sigorta_bitis: "2026-12-30", bakim_km: "80000", guncel_km: "78000",
    muayene_bitis: "2027-05-15"
  },
  { 
    id: 5, plaka: "34 AAA 111", cihaz_id: "DEV-1238", marka: "Fiat Egea", 
    kategori: "Otomobil", sinif: "B",
    son_aktif: "Şimdi", sinyal: "Güçlü", durum: "Çevrimiçi",
    sigorta_bitis: "2027-03-22", bakim_km: "15000", guncel_km: "10000",
    muayene_bitis: "2028-02-11"
  }
];

export const MOCK_ERRORS = [
  { id: 1, saniye: 2, zaman: "00:02", tip: "Sınır İhlali", desc: "Araç parkur dışına çıktı.", type: "danger" },
  { id: 2, saniye: 5, zaman: "00:05", tip: "Hız Kuralı", desc: "Dar virajda 24 km/h hız (Limit: 10).", type: "warning" },
  { id: 3, saniye: 8, zaman: "00:08", tip: "Kontrol Noktası", desc: "K1 noktasında tam duruş yapılmadı.", type: "danger" }
];
