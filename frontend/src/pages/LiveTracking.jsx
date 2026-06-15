import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// A component to automatically pan the map to the car's location
const ChangeView = ({ center }) => {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

const LiveTracking = () => {
  const [deviceData, setDeviceData] = useState({
    gps: { lat: 41.0082, lng: 28.9784 },
    hiz_kmh: 0,
    cihaz_id: "Bağlanıyor...",
    fren_basinci: 0
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to Backend WebSocket
    const ws = new WebSocket('ws://localhost:5000');

    ws.onopen = () => {
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setDeviceData(data);
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Canlı Takip (Yönetim Paneli)</h1>
          <p className="text-slate-500 mt-1">Araçlardan gelen ham veriler WebSocket üzerinden saniyede 2 kez işlenir.</p>
        </div>
        <div className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 border ${isConnected ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
          {isConnected ? 'Sistem Aktif (Veri Akıyor)' : 'Bağlantı Bekleniyor'}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        
        {/* Sidebar/Stats */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6">
          <h2 className="text-xl font-bold text-slate-700 border-b pb-4">Araç Durumu</h2>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Cihaz ID</span>
            <div className="text-lg font-semibold text-slate-800 mt-1">{deviceData.cihaz_id}</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Anlık Hız</span>
            <div className="text-3xl font-black text-blue-600 mt-1">{deviceData.hiz_kmh} <span className="text-base font-medium text-slate-500">km/h</span></div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Fren Durumu</span>
            <div className={`text-lg font-semibold mt-1 ${deviceData.fren_basinci > 0 ? 'text-red-500' : 'text-slate-800'}`}>
              {deviceData.fren_basinci > 0 ? 'Frene Basıldı' : 'Serbest'}
            </div>
          </div>
          
          <div className="mt-auto p-4 bg-yellow-50 rounded-xl border border-yellow-200 text-sm text-yellow-800">
            <strong>Bilgi:</strong> Hata tespiti burada yapılmaz. Cihaz sadece ham veriyi sunucuya atar. Sunucu kural motoru ihlal saptarsa veritabanına yazar.
          </div>
        </div>

        {/* Map */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-200 p-2 relative overflow-hidden">
          <MapContainer center={[deviceData.gps.lat, deviceData.gps.lng]} zoom={18} style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}>
            <ChangeView center={[deviceData.gps.lat, deviceData.gps.lng]} />
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[deviceData.gps.lat, deviceData.gps.lng]}>
              <Popup>{deviceData.cihaz_id}</Popup>
            </Marker>
          </MapContainer>
        </div>

      </div>
    </div>
  );
};

export default LiveTracking;
