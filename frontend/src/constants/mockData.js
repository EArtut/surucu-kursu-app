// Sistem genelinde kullanılan sahte veriler (Mocks)

export const MOCK_STUDENTS = [
  { id: 1, ad: "Ahmet Yılmaz", tc: "12345678901", durum: "Aktif", kayit_tarihi: "2026-01-10", puan: 85, sinif: "B", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-20", arac: "34 ABC 001" },
  { id: 2, ad: "Ayşe Demir", tc: "23456789012", durum: "Aktif", kayit_tarihi: "2026-02-15", puan: 92, sinif: "A2", sinav_tipi: "Teorik", sinav_tarihi: "2026-06-18", arac: "-" },
  { id: 3, ad: "Mehmet Kaya", tc: "34567890123", durum: "Mezun", kayit_tarihi: "2025-11-05", puan: 100, sinif: "B", sinav_tipi: "Geçti", sinav_tarihi: "-", arac: "34 XYZ 999" },
  { id: 4, ad: "Fatma Çelik", tc: "45678901234", durum: "Pasif", kayit_tarihi: "2026-03-20", puan: 45, sinif: "D", sinav_tipi: "Teorik", sinav_tarihi: "2026-07-05", arac: "-" },
  { id: 5, ad: "Ali Veli", tc: "56789012345", durum: "Aktif", kayit_tarihi: "2026-05-01", puan: 78, sinif: "C", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-25", arac: "35 LMN 456" },
  { id: 6, ad: "Zeynep Aksoy", tc: "67890123456", durum: "Aktif", kayit_tarihi: "2026-05-12", puan: 0, sinif: "B", sinav_tipi: "Teorik", sinav_tarihi: "2026-07-10", arac: "-" },
  { id: 7, ad: "Burak Yücel", tc: "78901234567", durum: "Aktif", kayit_tarihi: "2026-05-18", puan: 65, sinif: "A2", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-28", arac: "-" },
  { id: 8, ad: "Merve Öztürk", tc: "89012345678", durum: "Mezun", kayit_tarihi: "2025-08-22", puan: 95, sinif: "B", sinav_tipi: "Geçti", sinav_tarihi: "-", arac: "34 DEF 222" },
  { id: 9, ad: "Caner Kılıç", tc: "90123456789", durum: "Aktif", kayit_tarihi: "2026-06-01", puan: 88, sinif: "B", sinav_tipi: "Direksiyon", sinav_tarihi: "2026-06-20", arac: "34 ABC 001" },
  { id: 10, ad: "Elif Can", tc: "01234567890", durum: "Aktif", kayit_tarihi: "2026-06-05", puan: 0, sinif: "C", sinav_tipi: "Teorik", sinav_tarihi: "2026-07-15", arac: "-" }
];

export const MOCK_VIDEOS = [
  { id: 1, seans: "#S-9942", ogrenci: "Ahmet Yılmaz", egitmen: "Mustafa Demir", araba: "34 ABC 001", tarih: "2026-06-14 14:30", boyut: "245 MB", sure: "45:12", durum: "İşlendi" },
  { id: 2, seans: "#S-9943", ogrenci: "Ayşe Demir", egitmen: "Elif Can", araba: "35 LMN 456", tarih: "2026-06-15 09:15", boyut: "180 MB", sure: "32:40", durum: "İşleniyor" },
  { id: 3, seans: "#S-9944", ogrenci: "Fatma Çelik", egitmen: "Ahmet Yılmaz", araba: "34 XYZ 999", tarih: "2026-06-15 11:00", boyut: "210 MB", sure: "38:05", durum: "İşlendi" }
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
  { id: 1, saniye: 2, zaman: "00:02", tip: "Sınır İhlali", desc: "Araç parkur dışına çıktı.", type: "danger", source: "sensor" },
  { id: 2, saniye: 5, zaman: "00:05", tip: "Hız Kuralı", desc: "Dar virajda 24 km/h hız (Limit: 10).", type: "warning", source: "sensor" },
  { id: 3, saniye: 8, zaman: "00:08", tip: "Kontrol Noktası", desc: "K1 noktasında tam duruş yapılmadı.", type: "danger", source: "sensor" }
];

export const ERROR_CATEGORIES = [
  {
    name: "Aracı çalıştırma ve kalkış hataları",
    items: [
      "Aynaları kontrol etmeden kalkmak",
      "Emniyet kemerini takmamak",
      "Sinyal vermeden çıkmak",
      "El frenini indirmeyi unutmak",
      "Debriyaj-gaz dengesini kuramayıp stop ettirmek",
      "Aracı sarsıntılı kaldırmak"
    ]
  },
  {
    name: "Direksiyon ve şerit hataları",
    items: [
      "Şeridi ortalayamamak",
      "Direksiyonu gereğinden fazla veya az çevirmek",
      "Virajlara hızlı girmek",
      "Şerit değiştirirken aynaya bakmamak",
      "Sinyalsiz şerit değiştirmek",
      "Sağ-sol dönüşlerde geniş ya da dar dönmek"
    ]
  },
  {
    name: "Trafik kuralı hataları",
    items: [
      "Dur tabelasında tamamen durmamak",
      "Yayaya yol vermemek",
      "Kırmızı ışık / sarı ışıkta hatalı davranmak",
      "Hız sınırını aşmak veya çok yavaş gitmek",
      "Takip mesafesini korumamak",
      "Öncelik hakkını yanlış kullanmak"
    ]
  },
  {
    name: "Vites ve pedal hataları",
    items: [
      "Yanlış viteste gitmek",
      "Vitesi geç ya da erken değiştirmek",
      "Debriyaja gereksiz basılı tutmak",
      "Ani fren yapmak",
      "Fren-gaz kullanımında sert davranmak",
      "Yokuşta geri kaçırmak"
    ]
  },
  {
    name: "Park ve manevra hataları",
    items: [
      "Paralel parkta kaldırıma çok yaklaşmak veya uzak kalmak",
      "Geri giderken aynaları ve çevreyi kontrol etmemek",
      "Dubalara çarpmak",
      "Park çizgisine düzgün girememek",
      "L park / geri park manevrasında direksiyon zamanlamasını kaçırmak"
    ]
  },
  {
    name: "Dikkat ve güvenlik hataları",
    items: [
      "Sürekli yola değil başka yere bakmak",
      "Kavşaklara kontrolsüz girmek",
      "Kör noktayı kontrol etmemek",
      "Panikleyip ani hareket yapmak",
      "Eğitmenin uyarılarına geç tepki vermek"
    ]
  }
];

export const INSTRUCTOR_BRANCHES = [
  "Trafik",
  "İlk Yardım",
  "Araç Tekniği",
  "Trafik Adabı",
  "Direksiyon Usta Öğreticiliği"
];

export const MOCK_INSTRUCTORS = [
  { id: 1, ad: "Mustafa Demir", tc: "10987654321", brans: "Direksiyon Usta Öğreticiliği", telefon: "555-123-4567", durum: "Aktif", kayit_tarihi: "2024-03-15" },
  { id: 2, ad: "Elif Can", tc: "21098765432", brans: "Trafik", telefon: "555-234-5678", durum: "Aktif", kayit_tarihi: "2024-05-12" },
  { id: 3, ad: "Ahmet Yılmaz", tc: "32109876543", brans: "İlk Yardım", telefon: "555-345-6789", durum: "Aktif", kayit_tarihi: "2025-01-10" },
  { id: 4, ad: "Fatma Kaya", tc: "43210987654", brans: "Araç Tekniği", telefon: "555-456-7890", durum: "Pasif", kayit_tarihi: "2024-11-20" },
  { id: 5, ad: "Canan Öz", tc: "54321098765", brans: "Trafik Adabı", telefon: "555-567-8901", durum: "Aktif", kayit_tarihi: "2025-02-18" }
];

export const MOCK_INSTRUCTOR_SCHEDULES = {
  1: [
    { id: 101, gun: "Pazartesi", baslangic: "09:00", bitis: "11:00", ogrenci: "Ahmet Yılmaz", ders: "Direksiyon Usta Öğreticiliği", durum: "Bekliyor" },
    { id: 102, gun: "Pazartesi", baslangic: "13:00", bitis: "15:00", ogrenci: "Caner Kılıç", ders: "Direksiyon Usta Öğreticiliği", durum: "Bekliyor" },
    { id: 103, gun: "Çarşamba", baslangic: "10:00", bitis: "12:00", ogrenci: "Ali Veli", ders: "Direksiyon Usta Öğreticiliği", durum: "Tamamlandı" }
  ],
  2: [
    { id: 201, gun: "Salı", baslangic: "18:00", bitis: "20:00", ogrenci: "A & B Sınıfları", ders: "Trafik", durum: "Bekliyor" },
    { id: 202, gun: "Perşembe", baslangic: "18:00", bitis: "20:00", ogrenci: "B & C Sınıfları", ders: "Trafik", durum: "Bekliyor" }
  ],
  3: [
    { id: 301, gun: "Cuma", baslangic: "14:00", bitis: "16:00", ogrenci: "Tüm Sınıflar", ders: "İlk Yardım", durum: "Bekliyor" }
  ],
  4: [
    { id: 401, gun: "Cumartesi", baslangic: "10:00", bitis: "12:00", ogrenci: "B Sınıfı", ders: "Araç Tekniği", durum: "Bekliyor" }
  ],
  5: [
    { id: 501, gun: "Salı", baslangic: "16:00", bitis: "18:00", ogrenci: "A2 & D Sınıfları", ders: "Trafik Adabı", durum: "Bekliyor" }
  ]
};
