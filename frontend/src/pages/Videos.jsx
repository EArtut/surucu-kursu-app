import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaEdit, FaTrash, FaPlayCircle, FaCheckCircle, FaTimes, FaSearch, FaVideo } from 'react-icons/fa';
import { MOCK_VIDEOS } from '../constants/mockData';

const Videos = () => {
  const navigate = useNavigate();
  const [videos, setVideos] = useState(MOCK_VIDEOS);
  
  // Upload Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState({ show: false, message: '' });
  
  const [formData, setFormData] = useState({
    seans: '',
    ogrenci: '',
    egitmen: '',
    araba: '',
    file: null
  });

  const handleUpload = (e) => {
    e.preventDefault();
    if (!formData.seans || !formData.ogrenci || !formData.egitmen || !formData.araba) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    const newVideo = {
      id: Date.now(),
      seans: formData.seans,
      ogrenci: formData.ogrenci,
      egitmen: formData.egitmen,
      araba: formData.araba,
      tarih: new Date().toLocaleString('tr-TR', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute:'2-digit' }).replace(/\./g, '-'),
      boyut: formData.file ? `${(formData.file.size / (1024 * 1024)).toFixed(1)} MB` : '150 MB',
      sure: "00:00", // Default since it's mock
      durum: "İşlendi" // Normally would be "İşleniyor" but set to "İşlendi" so user can test Hata İncele immediately
    };

    setVideos([newVideo, ...videos]);
    setIsModalOpen(false);
    setFormData({ seans: '', ogrenci: '', egitmen: '', araba: '', file: null });
    
    setShowToast({ show: true, message: 'Video başarıyla yüklendi!' });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  const handleReviewClick = (vid) => {
    navigate('/review', { state: { videoData: vid } });
  };

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden">
      {/* Toast */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckCircle className="text-xl" /> {showToast.message}
        </div>
      )}

      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <FaVideo className="text-cyan-400" />
            <span>Kayıtlar & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Videolar</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-medium">S3 arşivindeki seans videolarını yönetin ve inceleyin.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-2.5 px-5 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 text-xs"
        >
          <FaCloudUploadAlt className="text-xl" /> Yeni Video Yükle
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto pb-10">
        {videos.map(vid => (
          <div key={vid.id} className="card-glass rounded-3xl border border-white/5 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-cyan-500/30">
            <div className="h-44 bg-[#05050a] relative flex items-center justify-center">
              <FaPlayCircle className="text-5xl text-white/50 group-hover:text-cyan-400 group-hover:scale-110 transition-all cursor-pointer" onClick={() => handleReviewClick(vid)} />
              <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-cyan-400 border border-cyan-500/20 text-[10px] px-2 py-1 rounded-lg font-mono font-bold">
                {vid.sure}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col bg-white/2">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-white text-lg font-display">{vid.seans}</h3>
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${vid.durum === 'İşlendi' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'}`}>
                  {vid.durum}
                </span>
              </div>
              
              <div className="space-y-2 mb-6 flex-1 text-xs">
                <p className="flex justify-between items-center"><span className="font-semibold text-slate-500 uppercase tracking-wider">Öğrenci:</span> <span className="font-medium text-slate-200">{vid.ogrenci}</span></p>
                <p className="flex justify-between items-center"><span className="font-semibold text-slate-500 uppercase tracking-wider">Eğitmen:</span> <span className="font-medium text-slate-200">{vid.egitmen}</span></p>
                <p className="flex justify-between items-center"><span className="font-semibold text-slate-500 uppercase tracking-wider">Araç:</span> <span className="font-medium text-slate-200">{vid.araba}</span></p>
                <p className="flex justify-between items-center"><span className="font-semibold text-slate-500 uppercase tracking-wider">Tarih:</span> <span className="font-medium text-slate-400">{vid.tarih}</span></p>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <button 
                  onClick={() => handleReviewClick(vid)}
                  disabled={vid.durum !== 'İşlendi'}
                  className={`flex-1 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-xs ${vid.durum === 'İşlendi' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.05)]' : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'}`}
                >
                  <FaSearch /> Hata İncele & Seç
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 font-display">
                <FaCloudUploadAlt className="text-cyan-400" /> Yeni Video Yükle
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1 transition-colors"><FaTimes /></button>
            </div>
            
            <form onSubmit={handleUpload} className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Seans / Seri No *</label>
                <input required type="text" value={formData.seans} onChange={(e) => setFormData({...formData, seans: e.target.value})} placeholder="Örn: #S-10050" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Öğrenci Adı *</label>
                <input required type="text" value={formData.ogrenci} onChange={(e) => setFormData({...formData, ogrenci: e.target.value})} placeholder="Öğrenci adı soyadı" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Eğitmen Adı *</label>
                <input required type="text" value={formData.egitmen} onChange={(e) => setFormData({...formData, egitmen: e.target.value})} placeholder="Eğitmen adı soyadı" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Araç Plakası *</label>
                <input required type="text" value={formData.araba} onChange={(e) => setFormData({...formData, araba: e.target.value})} placeholder="Örn: 34 ABC 001" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Video Dosyası (MP4) *</label>
                <input required type="file" accept="video/mp4,video/x-m4v,video/*" onChange={(e) => setFormData({...formData, file: e.target.files[0]})} className="w-full text-xs text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20 file:cursor-pointer transition-colors" />
              </div>
              
              <div className="pt-4 border-t border-white/5 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:bg-white/5 text-xs transition-colors cursor-pointer">İptal</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95">Yükle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Videos;
