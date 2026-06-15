import React, { useState } from 'react';
import { FaCar, FaPlus, FaWifi, FaTools, FaMotorcycle, FaBus, FaTruck, FaTimes, FaShieldAlt, FaWrench, FaCheckCircle, FaTrash } from 'react-icons/fa';
import { MOCK_VEHICLES } from '../constants/mockData';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Düzenleme state'leri
  const [editData, setEditData] = useState({});

  // Ekleme state'leri
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newData, setNewData] = useState({
    plaka: '', marka: '', kategori: 'Otomobil', sinif: 'B', cihaz_id: '',
    sigorta_bitis: '', muayene_bitis: '', guncel_km: '', bakim_km: '',
    durum: 'Çevrimdışı', sinyal: 'Yok', son_aktif: 'Hiç'
  });

  const handleAddSave = (e) => {
    if (e) e.preventDefault();
    const newVehicle = {
      ...newData,
      id: Date.now()
    };
    setVehicles([...vehicles, newVehicle]);
    setIsAddingNew(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    // Formu sıfırla
    setNewData({
      plaka: '', marka: '', kategori: 'Otomobil', sinif: 'B', cihaz_id: '',
      sigorta_bitis: '', muayene_bitis: '', guncel_km: '', bakim_km: '',
      durum: 'Çevrimdışı', sinyal: 'Yok', son_aktif: 'Hiç'
    });
  };

  const categories = ['Tümü', 'Otomobil', 'Motosiklet', 'Otobüs', 'Kamyon'];

  const filteredVehicles = activeCategory === 'Tümü' 
    ? vehicles 
    : vehicles.filter(v => v.kategori === activeCategory);

  const getIconForCategory = (kategori) => {
    switch(kategori) {
      case 'Motosiklet': return <FaMotorcycle className="text-2xl" />;
      case 'Otobüs': return <FaBus className="text-2xl" />;
      case 'Kamyon': return <FaTruck className="text-2xl" />;
      default: return <FaCar className="text-2xl" />;
    }
  };

  const openModal = (veh) => {
    setSelectedVehicle(veh);
    setEditData({ ...veh });
    setIsEditing(false);
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    const updatedVehicles = vehicles.map(v => v.id === editData.id ? editData : v);
    setVehicles(updatedVehicles);
    setSelectedVehicle(editData);
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleDelete = () => {
    if(window.confirm('Bu aracı sistemden tamamen kaldırmak istediğinize emin misiniz?')) {
      const updatedVehicles = vehicles.filter(v => v.id !== selectedVehicle.id);
      setVehicles(updatedVehicles);
      setSelectedVehicle(null);
      setIsEditing(false);
    }
  };

  const getWarningDays = (dateString) => {
    if (!dateString) return 999;
    const diff = new Date(dateString) - new Date('2026-06-15');
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return isNaN(days) ? 999 : days;
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 p-8 relative">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Araçlar & Filo</h1>
          <p className="text-slate-500 mt-1">Tüm motorlu taşıtlar, cihazlar ve sigorta/bakım yönetimi.</p>
        </div>
        <button onClick={() => setIsAddingNew(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow transition-all flex items-center gap-2">
          <FaPlus /> Yeni Taşıt Ekle
        </button>
      </header>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-xl font-bold flex items-center gap-2 z-[9999] animate-bounce">
          <FaCheckCircle /> İşlem başarıyla kaydedildi!
        </div>
      )}

      {/* Sekmeler (Tabs) */}
      <div className="flex gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-slate-200 inline-flex">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeCategory === cat ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVehicles.map(veh => {
          const sigortaDays = getWarningDays(veh.sigorta_bitis);
          const isBakimGecmis = parseInt(veh.guncel_km || 0) >= parseInt(veh.bakim_km || 999999);

          return (
            <div 
              key={veh.id} 
              onClick={() => openModal(veh)}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col relative overflow-hidden cursor-pointer hover:shadow-md transition-shadow hover:border-blue-300 group"
            >
              <div className={`absolute top-0 left-0 w-2 h-full ${veh.durum === 'Çevrimiçi' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
              
              <div className="flex justify-between items-start mb-4 pl-4">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-100 p-3 rounded-full text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                    {getIconForCategory(veh.kategori)}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-800">{veh.plaka || 'Plakasız'}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-500">{veh.marka || 'Marka Yok'}</span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-bold border border-slate-200">{veh.sinif || '-'} Sınıfı</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Uyarılar */}
              <div className="pl-4 mb-4 flex gap-2 flex-wrap">
                {sigortaDays <= 15 && (
                  <span className={`px-2 py-1 text-xs font-bold rounded ${sigortaDays < 0 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                    Sigorta: {sigortaDays < 0 ? 'Geçti' : `${sigortaDays} gün kaldı`}
                  </span>
                )}
                {isBakimGecmis && (
                  <span className="px-2 py-1 text-xs font-bold rounded bg-red-100 text-red-700">
                    Bakım Zamanı Geldi!
                  </span>
                )}
              </div>

              <div className="pl-4 space-y-3 mt-auto pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Sinyal:</span>
                  <span className={`flex items-center gap-1 font-semibold ${veh.sinyal === 'Güçlü' ? 'text-emerald-600' : veh.sinyal === 'Zayıf' ? 'text-amber-500' : 'text-red-500'}`}>
                    <FaWifi /> {veh.sinyal || 'Yok'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detay ve Düzenleme Modalı */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={(e) => { if(e.target === e.currentTarget) setSelectedVehicle(null); }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {getIconForCategory(selectedVehicle.kategori)} {selectedVehicle.plaka || 'Plakasız'}
              </h2>
              <button onClick={() => setSelectedVehicle(null)} className="p-2 hover:bg-slate-200 rounded-full text-slate-500"><FaTimes /></button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {!isEditing ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="text-sm font-bold text-slate-500 mb-1">Marka / Sınıf</div>
                      <div className="text-lg font-semibold text-slate-800">{selectedVehicle.marka || '-'} ({selectedVehicle.sinif || '-'} Sınıfı)</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="text-sm font-bold text-slate-500 mb-1">Cihaz ID & Durum</div>
                      <div className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                        {selectedVehicle.cihaz_id || '-'} <span className={`w-3 h-3 rounded-full ${selectedVehicle.durum === 'Çevrimiçi' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-700 border-b pb-2 flex items-center gap-2"><FaShieldAlt className="text-blue-500"/> Resmi İşlemler</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Sigorta Bitiş Tarihi</div>
                      <div className="font-semibold text-slate-800">{selectedVehicle.sigorta_bitis || '-'}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Muayene Bitiş Tarihi</div>
                      <div className="font-semibold text-slate-800">{selectedVehicle.muayene_bitis || '-'}</div>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-700 border-b pb-2 flex items-center gap-2 mt-6"><FaWrench className="text-amber-500"/> Bakım Durumu</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Güncel Kilometre</div>
                      <div className="font-semibold text-slate-800">{selectedVehicle.guncel_km || '0'} km</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Sonraki Bakım Hedefi</div>
                      <div className="font-semibold text-slate-800">{selectedVehicle.bakim_km || '0'} km</div>
                    </div>
                  </div>
                </div>
              ) : (
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 border-b pb-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Plaka</label>
                      <input type="text" value={editData.plaka} onChange={(e) => setEditData({...editData, plaka: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Marka / Model</label>
                      <input type="text" value={editData.marka} onChange={(e) => setEditData({...editData, marka: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Kategori</label>
                      <select value={editData.kategori} onChange={(e) => setEditData({...editData, kategori: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none bg-white">
                        <option value="Otomobil">Otomobil</option>
                        <option value="Motosiklet">Motosiklet</option>
                        <option value="Otobüs">Otobüs</option>
                        <option value="Kamyon">Kamyon</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Cihaz ID (IoT)</label>
                      <input type="text" value={editData.cihaz_id} onChange={(e) => setEditData({...editData, cihaz_id: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Sigorta Bitiş Tarihi</label>
                      <input type="date" value={editData.sigorta_bitis} onChange={(e) => setEditData({...editData, sigorta_bitis: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Muayene Bitiş Tarihi</label>
                      <input type="date" value={editData.muayene_bitis} onChange={(e) => setEditData({...editData, muayene_bitis: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Güncel Kilometre</label>
                      <input type="number" value={editData.guncel_km} onChange={(e) => setEditData({...editData, guncel_km: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Bakım Hedefi (KM)</label>
                      <input type="number" value={editData.bakim_km} onChange={(e) => setEditData({...editData, bakim_km: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-between gap-3 items-center">
              <div>
                 {!isEditing ? (
                    <button onClick={handleDelete} className="text-red-500 hover:text-red-700 font-bold text-sm flex items-center gap-1">
                      <FaTrash /> Aracı Sistemden Kaldır
                    </button>
                 ) : <div></div>}
              </div>
              <div className="flex gap-3">
                {!isEditing ? (
                  <>
                    <button onClick={() => setSelectedVehicle(null)} className="px-6 py-2 rounded-lg font-bold text-slate-600 hover:bg-slate-200">Kapat</button>
                    <button onClick={() => setIsEditing(true)} className="px-6 py-2 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700">Bilgileri Düzenle</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-lg font-bold text-slate-600 hover:bg-slate-200">İptal</button>
                    <button onClick={handleSave} className="px-6 py-2 rounded-lg font-bold bg-emerald-600 text-white hover:bg-emerald-700">Kaydet</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Yeni Taşıt Ekleme Modalı */}
      {isAddingNew && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsAddingNew(false); }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <FaCar className="text-blue-500" /> Yeni Taşıt Ekle
              </h2>
              <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-slate-200 rounded-full text-slate-500"><FaTimes /></button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Plaka</label>
                  <input type="text" placeholder="34 ABC 123" value={newData.plaka} onChange={(e) => setNewData({...newData, plaka: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Marka / Model</label>
                  <input type="text" placeholder="Renault Clio" value={newData.marka} onChange={(e) => setNewData({...newData, marka: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Kategori</label>
                  <select value={newData.kategori} onChange={(e) => setNewData({...newData, kategori: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none bg-white">
                    <option value="Otomobil">Otomobil</option>
                    <option value="Motosiklet">Motosiklet</option>
                    <option value="Otobüs">Otobüs</option>
                    <option value="Kamyon">Kamyon</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Ehliyet Sınıfı</label>
                  <input type="text" placeholder="B" value={newData.sinif} onChange={(e) => setNewData({...newData, sinif: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Cihaz ID (IoT)</label>
                  <input type="text" placeholder="DEV-0000" value={newData.cihaz_id} onChange={(e) => setNewData({...newData, cihaz_id: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Güncel Kilometre</label>
                  <input type="number" placeholder="0" value={newData.guncel_km} onChange={(e) => setNewData({...newData, guncel_km: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Sigorta Bitiş Tarihi</label>
                  <input type="date" value={newData.sigorta_bitis} onChange={(e) => setNewData({...newData, sigorta_bitis: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Muayene Bitiş Tarihi</label>
                  <input type="date" value={newData.muayene_bitis} onChange={(e) => setNewData({...newData, muayene_bitis: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setIsAddingNew(false)} className="px-6 py-2 rounded-lg font-bold text-slate-600 hover:bg-slate-200">İptal</button>
              <button onClick={handleAddSave} className="px-6 py-2 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700">Taşıtı Sisteme Ekle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vehicles;
