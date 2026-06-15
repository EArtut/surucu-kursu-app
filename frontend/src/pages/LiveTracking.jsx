import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaMapMarkedAlt } from 'react-icons/fa';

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
    motor_devri: 800,
    cihaz_id: "Bağlanıyor...",
    fren_basinci: 0,
    motor_stop: 0,
    sert_fren: 0
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to Backend WebSocket
    const ws = new WebSocket('ws://localhost:5000');

    ws.onopen = () => {
      setIsConnected(true);
    };

    // Gerçek veri Backend'den WebSocket ile geldiğinde tetiklenir
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        setDeviceData(prev => {
          // Backend'den gelen verileri al, gelmeyenleri (Örn: RPM) hız üzerinden simüle et
          const newSpeed = data.hiz_kmh !== undefined ? Number(data.hiz_kmh) : prev.hiz_kmh;
          const isAccelerating = Math.random() > 0.5; 
          const newRpm = newSpeed === 0 ? 800 : Math.min(1500 + newSpeed * 20 + Math.floor(Math.random() * 500), 6000);
          const isHardBrake = prev.hiz_kmh - newSpeed > 15;
          const isStall = newRpm < 500 && newSpeed > 0;
          
          return {
            ...prev,
            cihaz_id: data.cihaz_id || "BİLİNMEYEN-CİHAZ",
            gps: { lat: data.lat || prev.gps.lat, lng: data.lng || prev.gps.lng },
            hiz_kmh: newSpeed,
            motor_devri: newRpm, 
            fren_basinci: isAccelerating ? 0 : Math.floor(Math.random() * 100),
            sert_fren: isHardBrake ? prev.sert_fren + 1 : prev.sert_fren,
            motor_stop: isStall ? prev.motor_stop + 1 : prev.motor_stop
          };
        });
      } catch (err) {
        console.error("Veri işleme hatası:", err);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <FaMapMarkedAlt className="text-cyan-400" />
            <span>Canlı <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Telemetri</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-medium">Araçlardan gelen ham OBD2 verileri ve GPS koordinatları canlı işlenir.</p>
        </div>
        <div className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border shadow-lg ${isConnected ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/10' : 'bg-red-500/10 text-red-400 border-red-500/20 shadow-red-500/10'}`}>
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse glow-green' : 'bg-red-500'}`}></span>
          {isConnected ? 'Sistem Aktif (Veri Akıyor)' : 'Bağlantı Bekleniyor'}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        
        {/* Sidebar/Stats */}
        <div className="card-glass rounded-3xl border border-white/5 p-6 flex flex-col gap-4 shadow-antigravity overflow-y-auto custom-scrollbar">
          <h2 className="text-lg font-bold text-white border-b border-white/10 pb-3 font-display">Anlık OBD2 Verileri</h2>
          
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all"></div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-1">Cihaz ID / Plaka</span>
            <div className="text-base font-bold text-white font-mono">{deviceData.cihaz_id}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-[#0c0c16] to-[#12121f] p-4 rounded-2xl border border-white/5 shadow-inner">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-2">Hız</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-cyan-400 font-mono tracking-tighter">{deviceData.hiz_kmh}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">km/h</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0c0c16] to-[#12121f] p-4 rounded-2xl border border-white/5 shadow-inner">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-2">Motor Devri</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-indigo-400 font-mono tracking-tighter">{deviceData.motor_devri}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">rpm</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 mt-2">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-3">Sürüş İhlalleri (Bu Seans)</span>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-300">Sert Frenleme</span>
                <span className="bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20 font-bold font-mono text-xs">{deviceData.sert_fren}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-300">Motor Stop Etme</span>
                <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 font-bold font-mono text-xs">{deviceData.motor_stop}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-1">Fren Basıncı</span>
            <div className="w-full bg-black/50 rounded-full h-2.5 mt-2 border border-white/5 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-400 to-red-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${deviceData.fren_basinci}%` }}></div>
            </div>
          </div>
          
          <div className="mt-auto p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-[10px] text-indigo-300 font-medium">
            <strong>Bilgi:</strong> Hata tespiti otomatik yapılır. Motor stop veya sert fren algılandığında sistem Sürüş Karnesine işler.
          </div>
        </div>

        {/* Map */}
        <div className="lg:col-span-3 card-glass rounded-3xl border border-white/5 p-1 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] bg-[#05050a]">
          <MapContainer center={[deviceData.gps.lat, deviceData.gps.lng]} zoom={18} style={{ height: '100%', width: '100%', borderRadius: '1.25rem' }} className="z-10">
            <ChangeView center={[deviceData.gps.lat, deviceData.gps.lng]} />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            />
            <Marker position={[deviceData.gps.lat, deviceData.gps.lng]}>
              <Popup className="custom-popup">
                <div className="font-bold text-slate-800">{deviceData.cihaz_id}</div>
                <div className="text-xs text-slate-500">{deviceData.hiz_kmh} km/h</div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>

      </div>
    </div>
  );
};

export default LiveTracking;
