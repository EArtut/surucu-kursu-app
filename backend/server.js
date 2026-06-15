const express = require('express');
const cors = require('cors');
const { WebSocketServer } = require('ws');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basit bir test rotası
app.get('/api/ping', (req, res) => {
  res.json({ message: 'Backend is running!', status: 'success' });
});

// Express sunucusunu başlat
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// WebSocket Sunucusu Kurulumu (Cihaz Ham Veri Simülasyonu)
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Client connected to WebSocket.');

  // Saniyede 2 kez (500ms) sahte ham veri (Araç simülasyonu) gönderelim
  // Bu veriler cihazdan (GPS, İvme, OBD-II) geliyormuş gibi düşünün
  let lat = 41.0082;
  let lng = 28.9784;
  
  const interval = setInterval(() => {
    // Küçük rastgele hareketler
    lat += (Math.random() - 0.5) * 0.0001;
    lng += (Math.random() - 0.5) * 0.0001;
    
    const mockDeviceData = {
      cihaz_id: "DEV-1234",
      zaman: new Date().toISOString(),
      gps: { lat, lng },
      hiz_kmh: Math.floor(Math.random() * 60), // 0-60 km/h arası rastgele hız
      ivme: { x: Math.random(), y: Math.random(), z: Math.random() },
      fren_basinci: Math.random() > 0.8 ? 50 : 0 // %20 ihtimalle fren
    };

    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(mockDeviceData));
    }
  }, 500);

  ws.on('close', () => {
    clearInterval(interval);
    console.log('Client disconnected from WebSocket.');
  });
});
