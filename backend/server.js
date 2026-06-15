const express = require('express');
const cors = require('cors');
const { WebSocketServer } = require('ws');
require('dotenv').config();
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API: Cihazlardan / Mobil Uygulamadan GPS Verisi Alma (KVKK Uyumlu)
app.post('/api/gps', async (req, res) => {
  const { cihaz_id, lat, lng, hiz_kmh, yon, kontak } = req.body;
  
  if (!cihaz_id || !lat || !lng) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    // 1. Cihaz ID'sine göre aracı bul
    // KVKK KURALI: Yalnızca aktif bir seans varsa konumu kaydet.
    /* 
      Gerçek DB entegrasyonu mantığı:
      const arac = await db.query("SELECT id FROM araclar WHERE cihaz_id = $1 AND status = 'aktif'", [cihaz_id]);
      if (arac.rows.length > 0) {
        const aktifSeans = await db.query("SELECT id FROM seanslar WHERE arac_id = $1 AND bitis_zamani IS NULL", [arac.rows[0].id]);
        if (aktifSeans.rows.length > 0) {
          // KVKK Uyumu: Sadece ders varsa veritabanına kalıcı kayıt atılır
          await db.query("INSERT INTO gps_positions (arac_id, seans_id, lat, lng, hiz_kmh, yon, kontak) VALUES ($1, $2, $3, $4, $5, $6, $7)", ...);
        }
      }
    */
    
    // WebSocket üzerinden canlı veri akışını broadcast ediyoruz (Haritada canlı göstermek için)
    const gpsData = { cihaz_id, lat, lng, hiz_kmh, yon, kontak, zaman: new Date().toISOString() };
    
    // Tüm WebSocket client'lara (Frontend - LiveTracking.jsx) gönder
    if (wss && wss.clients) {
      wss.clients.forEach(client => {
        if (client.readyState === 1) { // 1 = OPEN
          client.send(JSON.stringify(gpsData));
        }
      });
    }

    res.status(200).json({ success: true, message: 'GPS data received.' });
  } catch (error) {
    console.error("GPS API Error:", error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

// Basit bir test rotası
app.get('/api/ping', (req, res) => {
  res.json({ message: 'Backend is running!', status: 'success' });
});

// Express sunucusunu başlat
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// WebSocket Sunucusu Kurulumu (Dashboard Canlı Takip İçin)
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Client connected to WebSocket (Dashboard).');

  ws.on('close', () => {
    console.log('Client disconnected from WebSocket.');
  });
});
