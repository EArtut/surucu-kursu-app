import React, { useState } from 'react';
import { FaPlay, FaVideo, FaCheckCircle, FaUserGraduate, FaCarSide, FaRoute, FaChartLine, FaExclamationCircle } from 'react-icons/fa';
import StatCard from './ui/StatCard';
import MapWidget from './ui/MapWidget';
import { MOCK_VEHICLES } from '../constants/mockData';

const Dashboard = () => {
  const [selectedArac, setSelectedArac] = useState('');
  const [selectedParkur, setSelectedParkur] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleStartSession = (e) => {
    e.preventDefault();
    if(!selectedArac || !selectedParkur) return alert('Lütfen araç ve parkur seçin!');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const mapMarkers = [
    { position: [41.0082, 28.9784], popupText: '34 ABC 001 (Otomobil)' },
    { position: [41.0182, 28.9884], popupText: '34 XYZ 999 (Motosiklet)' }
  ];

  // Sigortası yaklaşan veya bakımı gelen araçları bulma
  const warnings = MOCK_VEHICLES.map(v => {
    const diff = new Date(v.sigorta_bitis) - new Date('2026-06-15');
    const sigortaDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
    const isBakim = parseInt(v.guncel_km) >= parseInt(v.bakim_km);
    return { ...v, sigortaDays, isBakim };
  }).filter(v => v.sigortaDays <= 15 || v.isBakim);

  // Filo özeti hesaplama
  const fleetSummary = MOCK_VEHICLES.reduce((acc, v) => {
    acc[v.kategori] = (acc[v.kategori] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex flex-col h-full bg-slate-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Panel / Özet</h1>
          <p className="text-slate-500 mt-1">Sistemin genel durumu ve hızlı işlemler.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <StatCard icon={FaUserGraduate} value="124" label="Aktif Öğrenci" iconBgClass="bg-blue-100" iconColorClass="text-blue-600" />
        <StatCard icon={FaCarSide} value={MOCK_VEHICLES.length} label="Toplam Araç" iconBgClass="bg-purple-100" iconColorClass="text-purple-600" />
        <StatCard icon={FaRoute} value="32" label="Bugünkü Seans" iconBgClass="bg-emerald-100" iconColorClass="text-emerald-600" />
        <StatCard icon={FaChartLine} value="%85" label="Ortalama Başarı" iconBgClass="bg-amber-100" iconColorClass="text-amber-600" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
        {/* Filo Dağılımı */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-4">Filo Dağılımı</h2>
          <div className="space-y-4">
            {Object.entries(fleetSummary).map(([kategori, count]) => (
              <div key={kategori} className="flex justify-between items-center">
                <span className="font-semibold text-slate-600">{kategori}</span>
                <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full font-bold">{count} Adet</span>
              </div>
            ))}
          </div>
        </div>

        {/* Yaklaşan İşlemler & Uyarılar */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-4 flex items-center gap-2">
            <FaExclamationCircle className="text-amber-500"/> Yaklaşan İşlemler ve Uyarılar
          </h2>
          <div className="overflow-y-auto max-h-48 space-y-3">
            {warnings.length === 0 ? (
              <p className="text-slate-500">Şu an için yaklaşan bir bakım veya sigorta işlemi yok.</p>
            ) : (
              warnings.map(w => (
                <div key={w.id} className="flex items-center justify-between p-3 rounded-xl border border-red-100 bg-red-50">
                  <div>
                    <span className="font-bold text-slate-800">{w.plaka}</span> <span className="text-sm text-slate-500">({w.kategori})</span>
                  </div>
                  <div className="flex gap-2">
                    {w.sigortaDays <= 15 && (
                      <span className="text-xs font-bold px-2 py-1 bg-red-200 text-red-800 rounded">
                        Sigortaya {w.sigortaDays < 0 ? 'Geçti' : `${w.sigortaDays} Gün`}
                      </span>
                    )}
                    {w.isBakim && (
                      <span className="text-xs font-bold px-2 py-1 bg-amber-200 text-amber-800 rounded">
                        Bakım Zamanı
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 flex-1">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-700 border-b pb-4">
            <FaPlay className="text-blue-500" /> Hızlı Seans Başlat
          </h2>
          {showSuccess && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-700 animate-pulse">
              <FaCheckCircle className="text-xl" />
              <span className="font-semibold">Seans başarıyla başlatıldı ve kayıt alınmaya başlandı!</span>
            </div>
          )}
          <form onSubmit={handleStartSession} className="space-y-5 flex-1">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Araç Seçimi *</label>
              <select value={selectedArac} onChange={(e) => setSelectedArac(e.target.value)} required className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">-- Araç Seçin --</option>
                {MOCK_VEHICLES.map(v => (
                  <option key={v.id} value={v.id}>{v.plaka} - {v.kategori}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Parkur Seçimi *</label>
              <select value={selectedParkur} onChange={(e) => setSelectedParkur(e.target.value)} required className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">-- Parkur Seçin --</option>
                <option value="A1">Ana Parkur - A1</option>
              </select>
            </div>
            <div className="pt-4">
              <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2">
                <FaVideo /> {isSubmitting ? 'Bağlantı Kuruluyor...' : 'Seansı Başlat'}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-6">Harita Önizlemesi</h2>
          <div className="flex-1 rounded-xl overflow-hidden border border-slate-200 min-h-[300px]">
            <MapWidget center={[41.0082, 28.9784]} markers={mapMarkers} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
