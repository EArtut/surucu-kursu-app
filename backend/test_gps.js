const axios = require('axios');

const API_URL = 'http://localhost:5000/api/gps';

// Simülasyon başlangıç koordinatları (İstanbul - Taksim çevresi)
let lat = 41.0369;
let lng = 28.9850;
let speed = 0;

console.log("GPS Simülasyonu başlatılıyor...");
console.log("Veriler 'http://localhost:5000/api/gps' adresine gönderilecek.");

setInterval(async () => {
  // Küçük rastgele hareketler oluştur (Araç gidiyormuş gibi)
  lat += (Math.random() - 0.5) * 0.0005;
  lng += (Math.random() - 0.5) * 0.0005;
  
  // Hız simülasyonu
  const isAccelerating = Math.random() > 0.4;
  speed = isAccelerating ? Math.min(speed + Math.floor(Math.random() * 10), 80) : Math.max(speed - Math.floor(Math.random() * 15), 0);

  const payload = {
    cihaz_id: "TEST-PHONE-001",
    lat: lat.toFixed(6),
    lng: lng.toFixed(6),
    hiz_kmh: speed,
    yon: Math.floor(Math.random() * 360),
    kontak: true
  };

  try {
    const response = await axios.post(API_URL, payload);
    console.log(`[BAŞARILI] Hız: ${speed} km/h | Konum: ${lat.toFixed(4)}, ${lng.toFixed(4)} | Sunucu Cevabı: ${response.data.message}`);
  } catch (error) {
    console.error(`[HATA] Sunucuya ulaşılamadı. Backend çalışıyor mu? (${error.message})`);
  }

}, 2000); // 2 saniyede bir veri gönder
