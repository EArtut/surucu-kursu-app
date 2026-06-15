import React, { useState, useRef, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaPlay, FaExclamationTriangle, FaPlus, FaTimes, FaCheckCircle, FaRobot, FaUserTie, FaVideo, FaArrowLeft } from 'react-icons/fa';
import { MOCK_ERRORS, ERROR_CATEGORIES } from '../constants/mockData';

const SessionReview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get video data from navigation state
  const videoData = location.state?.videoData;

  const videoRef = useRef(null);
  const [activeError, setActiveError] = useState(null);
  const [manualErrors, setManualErrors] = useState([]);
  
  // Modal states
  const [isAddingError, setIsAddingError] = useState(false);
  const [timeStr, setTimeStr] = useState('00:00');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubError, setSelectedSubError] = useState('');
  const [errorNote, setErrorNote] = useState('');
  const [showToast, setShowToast] = useState({ show: false, message: '' });

  // If no video is selected, show an empty state
  if (!videoData) {
    return (
      <div className="flex flex-col h-full p-6 items-center justify-center relative overflow-hidden">
        <div className="card-glass p-10 rounded-3xl shadow-antigravity border border-white/5 flex flex-col items-center max-w-md text-center">
          <div className="w-20 h-20 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mb-6 border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <FaVideo className="text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2 font-display">Seçili Video Yok</h2>
          <p className="text-slate-400 mb-8 text-sm">
            Hata incelemesi yapabilmek için lütfen önce Kayıtlar sekmesinden bir video seçin.
          </p>
          <button 
            onClick={() => navigate('/videos')}
            className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 text-sm"
          >
            <FaArrowLeft /> Kayıtlara Dön
          </button>
        </div>
      </div>
    );
  }

  const jumpToTime = (saniye, id) => {
    if (videoRef.current) {
      videoRef.current.currentTime = saniye;
      videoRef.current.play();
    }
    setActiveError(id);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleAddErrorClick = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setTimeStr(formatTime(videoRef.current.currentTime));
    } else {
      setTimeStr('00:00');
    }
    setIsAddingError(true);
    setSelectedCategory('');
    setSelectedSubError('');
    setErrorNote('');
  };

  const handleSaveError = () => {
    if (!selectedCategory || !selectedSubError.trim()) return;
    
    // Zamanı (MM:SS) saniyeye çevir
    let seconds = 0;
    const parts = timeStr.split(':');
    if (parts.length === 2) {
      seconds = parseInt(parts[0]) * 60 + parseInt(parts[1]);
    } else {
      seconds = parseInt(timeStr) || 0;
    }
    
    const newErr = {
      id: Date.now(),
      saniye: seconds,
      zaman: timeStr,
      tip: selectedCategory,
      desc: selectedSubError.trim() + (errorNote.trim() ? ` (Not: ${errorNote.trim()})` : ''),
      type: 'warning',
      source: 'instructor'
    };
    
    setManualErrors([...manualErrors, newErr]);
    setIsAddingError(false);
    
    setShowToast({ show: true, message: 'Hata başarıyla işaretlendi!' });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  // Merge and sort errors
  const allErrors = useMemo(() => {
    return [...MOCK_ERRORS, ...manualErrors].sort((a, b) => a.saniye - b.saniye);
  }, [manualErrors]);

  const categoryObj = ERROR_CATEGORIES.find(c => c.name === selectedCategory);
  const subErrors = categoryObj ? categoryObj.items : [];
  
  const isFormValid = selectedCategory && selectedSubError.trim() !== '';

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden">
      {/* Toast */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckCircle className="text-xl" /> {showToast.message}
        </div>
      )}

      <header className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <button onClick={() => navigate('/videos')} className="text-slate-400 hover:text-cyan-400 mr-2 transition-colors"><FaArrowLeft size={20}/></button>
            <FaSearch className="text-cyan-400" />
            <span>Hata <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">İnceleme Modeli</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-medium ml-10">Sunucunun (Hata Motoru) tespit ettiği ve eğitmenin işaretlediği hataları inceleyin.</p>
        </div>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-2 card-glass rounded-3xl border border-white/5 p-4 flex flex-col shadow-antigravity">
          <div className="flex-1 bg-[#05050a] rounded-2xl overflow-hidden relative border border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
            <video ref={videoRef} controls className="w-full h-full object-contain" src="https://www.w3schools.com/html/mov_bbb.mp4">
              Tarayıcınız video desteklemiyor.
            </video>
          </div>
          <div className="mt-4 flex justify-between items-center px-2">
            <div className="flex flex-wrap gap-3 items-center text-xs">
              <div className="px-3 py-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg font-bold border border-cyan-500/20">{videoData.seans}</div>
              <div className="px-3 py-1.5 bg-white/5 text-slate-300 rounded-lg border border-white/5"><span className="text-slate-500 mr-1 uppercase tracking-wider text-[10px]">Öğrenci:</span> {videoData.ogrenci}</div>
              <div className="px-3 py-1.5 bg-white/5 text-slate-300 rounded-lg border border-white/5"><span className="text-slate-500 mr-1 uppercase tracking-wider text-[10px]">Araç:</span> {videoData.araba}</div>
              <div className="px-3 py-1.5 bg-white/5 text-slate-300 rounded-lg border border-white/5"><span className="text-slate-500 mr-1 uppercase tracking-wider text-[10px]">Eğitmen:</span> {videoData.egitmen}</div>
            </div>
            <button 
              onClick={handleAddErrorClick}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all shrink-0 text-sm"
            >
              <FaPlus /> Hata İşaretle
            </button>
          </div>
        </div>
        
        <div className="card-glass rounded-3xl border border-white/5 p-6 flex flex-col min-h-0 shadow-antigravity">
          <h2 className="text-lg font-bold text-white border-b border-white/10 pb-4 mb-4 flex items-center gap-2 font-display">
            <FaExclamationTriangle className="text-amber-500" /> Tespit Edilen Hatalar
          </h2>
          
          <div className="overflow-y-auto pr-2 space-y-3 flex-1 custom-scrollbar">
            {allErrors.length === 0 && (
              <div className="text-center text-slate-500 py-8 text-sm font-medium">Kayıtlı hata bulunmuyor.</div>
            )}
            {allErrors.map(err => (
              <div 
                key={err.id}
                onClick={() => jumpToTime(err.saniye, err.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${activeError === err.id ? 'ring-1 ring-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] bg-white/5' : 'hover:bg-white/5 bg-white/2'} ${err.source === 'instructor' ? 'border-indigo-500/30' : (err.type === 'danger' ? 'border-red-500/30' : 'border-amber-500/30')}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-white flex items-center gap-1.5 text-sm">
                    {err.source === 'instructor' ? <FaUserTie className="text-indigo-400 text-xs" title="Eğitmen İşareti" /> : <FaRobot className="text-slate-400 text-xs" title="Sensör Tespiti" />}
                    {err.tip}
                  </span>
                  <span className="bg-black/50 text-cyan-400 text-[10px] px-2 py-1 rounded-lg border border-white/5 font-mono font-bold">{err.zaman}</span>
                </div>
                <p className="text-xs text-slate-400">{err.desc}</p>
                <button className="mt-3 text-[10px] font-bold text-cyan-400 flex items-center gap-1 hover:text-cyan-300 transition-colors uppercase tracking-wider">
                  <FaPlay /> Bu anı izle
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/10 text-[10px] text-slate-500 font-medium space-y-1.5">
            <div className="flex items-center gap-2"><FaRobot className="text-slate-400" /> Sistem tarafından tespit edilen hatalar</div>
            <div className="flex items-center gap-2"><FaUserTie className="text-indigo-400" /> Eğitmen tarafından manuel işaretlenen hatalar</div>
          </div>
        </div>
      </div>

      {/* Hata Ekleme Modalı */}
      {isAddingError && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 font-display">
                <FaExclamationTriangle className="text-amber-500" /> Hata İşaretle
              </h3>
              <button onClick={() => setIsAddingError(false)} className="text-slate-400 hover:text-white p-1 transition-colors"><FaTimes /></button>
            </div>
            
            <div className="p-6 space-y-5">
              <div className="bg-amber-500/10 text-amber-400 px-4 py-3 rounded-xl flex justify-between items-center font-bold border border-amber-500/20 text-sm">
                <span>İşaretlenen Zaman:</span>
                <input 
                  type="text" 
                  value={timeStr}
                  onChange={(e) => setTimeStr(e.target.value)}
                  className="font-mono font-bold text-lg bg-[#05050a] border border-amber-500/30 rounded-lg px-2 py-1 w-24 text-center outline-none focus:border-amber-400 text-white"
                  placeholder="00:00"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Hata Kategorisi <span className="text-amber-500">*</span></label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => { setSelectedCategory(e.target.value); setSelectedSubError(''); }}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-amber-500/30 transition-all cursor-pointer appearance-none"
                >
                  <option value="" className="bg-[#0c0c16] text-slate-400">Kategori seçin...</option>
                  {ERROR_CATEGORIES.map((cat, idx) => (
                    <option key={idx} value={cat.name} className="bg-[#0c0c16] text-white">{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Detaylı Hata <span className="text-amber-500">*</span></label>
                <input 
                  type="text"
                  list="subErrorsList"
                  value={selectedSubError} 
                  onChange={(e) => setSelectedSubError(e.target.value)}
                  disabled={!selectedCategory}
                  placeholder={selectedCategory ? "Listeden seçin veya yazın..." : "Önce kategori seçiniz..."}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-amber-500/30 transition-all disabled:opacity-50"
                />
                <datalist id="subErrorsList">
                  {subErrors.map((err, idx) => (
                    <option key={idx} value={err} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Eğitmen Notu (Opsiyonel)</label>
                <textarea 
                  value={errorNote}
                  onChange={(e) => setErrorNote(e.target.value)}
                  placeholder="Eklemek istediğiniz notlar..."
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-amber-500/30 transition-all h-20 resize-none custom-scrollbar"
                />
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-white/5 flex justify-end gap-3 bg-white/2">
              <button onClick={() => setIsAddingError(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:bg-white/5 text-xs transition-colors cursor-pointer">İptal</button>
              <button 
                onClick={handleSaveError} 
                disabled={!isFormValid}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg ${isFormValid ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-amber-500/20 active:scale-95 cursor-pointer' : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'}`}
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionReview;
