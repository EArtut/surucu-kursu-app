import React, { useState, useRef } from 'react';
import { FaUserPlus, FaTrash, FaSave, FaCheckCircle, FaUserGraduate, FaIdCard, FaCalendarAlt, FaStar, FaInfoCircle, FaFileDownload, FaFileUpload, FaFileExcel, FaFilePdf, FaTimes, FaSearch, FaChartBar, FaCarCrash } from 'react-icons/fa';
import { MOCK_STUDENTS } from '../constants/mockData';

const Students = () => {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [showToast, setShowToast] = useState({ show: false, message: '' });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const fileInputRef = useRef(null);

  // Column Filters State
  const [filters, setFilters] = useState({
    ad: '', tc: '', sinif: '', sinav_tipi: '', sinav_tarihi: '', kayit_tarihi: '', puan: '', durum: ''
  });

  // Modals
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState(null);
  
  const [newData, setNewData] = useState({
    ad: '', tc: '', sinif: 'B', sinav_tipi: 'Teorik', sinav_tarihi: '', kayit_tarihi: '', puan: 0, durum: 'Aktif'
  });

  const displayToast = (msg) => {
    setShowToast({ show: true, message: msg });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  const handleInputChange = (id, field, value) => {
    setStudents(students.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleDelete = (id) => {
    if(window.confirm('Bu öğrenciyi silmek istediğinize emin misiniz?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const handleAddSave = (e) => {
    if (e) e.preventDefault();
    const newStudent = {
      ...newData,
      id: Date.now()
    };
    setStudents([newStudent, ...students]);
    setIsAddingNew(false);
    displayToast('Yeni öğrenci sisteme başarıyla eklendi!');
    setNewData({
      ad: '', tc: '', sinif: 'B', sinav_tipi: 'Teorik', sinav_tarihi: '', kayit_tarihi: '', puan: 0, durum: 'Aktif'
    });
  };

  const saveAll = () => {
    displayToast('Değişiklikler sisteme başarıyla kaydedildi!');
  };

  const exportToExcel = () => {
    const headers = ['Ad Soyad', 'TC Kimlik', 'Sinif', 'Sinav Tipi', 'Sinav Tarihi', 'Kayit Tarihi', 'Puan', 'Durum'];
    const rows = students.map(s => [s.ad, s.tc, s.sinif, s.sinav_tipi, s.sinav_tarihi, s.kayit_tarihi, s.puan, s.durum]);
    
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + headers.join(";") + "\n" 
      + rows.map(e => e.join(";")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Ogrenciler_Listesi.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportMenu(false);
  };

  const exportToPDF = () => {
    window.print();
    setShowExportMenu(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if(!file) return;
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split('\n').filter(line => line.trim() !== '');
      if (lines.length <= 1) {
         displayToast('Dosya boş veya format hatalı!');
         return;
      }
      
      const newStudents = lines.slice(1).map((line, idx) => {
        const cols = line.split(/[;,]/); 
        return {
          id: Date.now() + idx,
          ad: cols[0] ? cols[0].trim() : '',
          tc: cols[1] ? cols[1].trim() : '',
          sinif: cols[2] ? cols[2].trim() : 'B',
          sinav_tipi: cols[3] ? cols[3].trim() : 'Teorik',
          sinav_tarihi: cols[4] ? cols[4].trim() : '',
          kayit_tarihi: cols[5] ? cols[5].trim() : '',
          puan: parseInt(cols[6]) || 0,
          durum: cols[7] ? cols[7].trim() : 'Aktif'
        };
      });
      
      setStudents(newStudents);
      displayToast('Liste dosyadan başarıyla içeri aktarıldı!');
    };
    reader.readAsText(file);
    e.target.value = null; // reset input
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10';
    return 'text-rose-400 bg-rose-500/10';
  };

  const getStatusColor = (status) => {
    if (status === 'Aktif') return 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/20';
    if (status === 'Mezun') return 'text-cyan-400 bg-cyan-500/10 ring-cyan-500/20';
    return 'text-slate-400 bg-slate-500/10 ring-slate-500/20';
  };

  const getExamColor = (type) => {
    if (type === 'Direksiyon') return 'text-indigo-400 bg-indigo-500/10';
    if (type === 'Geçti') return 'text-emerald-400 bg-emerald-500/10';
    return 'text-purple-400 bg-purple-500/10';
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const filteredStudents = students.filter(s => {
    return (
      (s.ad || '').toLowerCase().includes(filters.ad.toLowerCase()) &&
      (s.tc || '').includes(filters.tc) &&
      (filters.sinif === '' || s.sinif === filters.sinif) &&
      (filters.sinav_tipi === '' || s.sinav_tipi === filters.sinav_tipi) &&
      (filters.sinav_tarihi === '' || (s.sinav_tarihi || '').includes(filters.sinav_tarihi)) &&
      (filters.kayit_tarihi === '' || (s.kayit_tarihi || '').includes(filters.kayit_tarihi)) &&
      (filters.puan === '' || s.puan.toString().includes(filters.puan)) &&
      (filters.durum === '' || s.durum === filters.durum)
    );
  });

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden print:bg-white print:p-0" onClick={() => setShowExportMenu(false)}>
      
      <header className="flex justify-between items-center mb-6 print:hidden">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <FaUserGraduate className="text-cyan-400" />
            <span>Öğrenciler <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">& Sınavlar</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-medium flex items-center gap-1.5">
            <FaInfoCircle className="text-indigo-400"/>
            Tablo içi hızlı düzenleme aktiftir. Her kolondan filtreleme yapabilirsiniz.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          
          {/* İçe Aktar (Import) */}
          <input type="file" accept=".csv" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
          <button onClick={() => fileInputRef.current.click()} className="bg-white/5 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer">
            <FaFileUpload /> İçe Aktar
          </button>

          {/* Dışa Aktar Dropdown */}
          <div className="relative">
            <button onClick={(e) => { e.stopPropagation(); setShowExportMenu(!showExportMenu); }} className="bg-white/5 text-slate-300 border border-white/5 hover:bg-white/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer">
              <FaFileDownload /> Dışa Aktar
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-[#0c0c16] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden text-xs">
                <button onClick={exportToExcel} className="w-full text-left px-4 py-2.5 hover:bg-cyan-500/10 text-cyan-400 font-semibold flex items-center gap-2 transition-colors cursor-pointer">
                  <FaFileExcel /> CSV / Excel Olarak
                </button>
                <button onClick={exportToPDF} className="w-full text-left px-4 py-2.5 hover:bg-rose-500/10 text-rose-400 font-semibold border-t border-white/5 flex items-center gap-2 transition-colors cursor-pointer">
                  <FaFilePdf /> PDF Yazdır
                </button>
              </div>
            )}
          </div>

          <button onClick={() => setIsAddingNew(true)} className="bg-white/5 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer">
            <FaUserPlus /> Yeni Öğrenci
          </button>
          <button onClick={saveAll} className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-2 px-4 text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-300 flex items-center gap-2 cursor-pointer">
            <FaSave /> Kaydet
          </button>
        </div>
      </header>

      {/* Yazdırma Başlığı */}
      <div className="hidden print:block mb-6 text-center text-black">
        <h1 className="text-2xl font-bold">Öğrenci ve Sınav Listesi</h1>
        <p className="text-gray-500">{new Date().toLocaleDateString('tr-TR')}</p>
      </div>

      {/* Toast Notification */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckCircle className="text-xl" /> {showToast.message}
        </div>
      )}

      <div className="card-glass rounded-3xl shadow-antigravity border border-white/5 overflow-hidden flex-1 relative print:shadow-none print:border-black print:rounded-none">
        <div className="overflow-x-auto h-full">
          <table className="w-full min-w-[1200px] text-left border-collapse whitespace-nowrap table-fixed text-xs">
            <thead>
              {/* Header Titles */}
              <tr className="bg-white/2 border-b border-white/5 text-slate-400 uppercase tracking-wider font-bold">
                <th className="py-2.5 px-3 w-[15%]"><div className="flex items-center gap-1.5"><FaUserGraduate/> Ad Soyad</div></th>
                <th className="py-2.5 px-2 w-[12%]"><div className="flex items-center gap-1.5"><FaIdCard/> TC Kimlik</div></th>
                <th className="py-2.5 px-2 text-center w-[8%]">Sınıf</th>
                <th className="py-2.5 px-2 w-[10%]">Sınav Tipi</th>
                <th className="py-2.5 px-2 w-[10%]"><div className="flex items-center gap-1.5"><FaCalendarAlt/> Sınav Tarihi</div></th>
                <th className="py-2.5 px-2 w-[10%]"><div className="flex items-center gap-1.5"><FaCalendarAlt/> Kayıt Tarihi</div></th>
                <th className="py-2.5 px-2 text-center w-[8%]"><div className="flex justify-center items-center gap-1.5"><FaStar/> Puan</div></th>
                <th className="py-2.5 px-2 text-center w-[9%]">Durum</th>
                <th className="py-2.5 px-2 text-center w-[12%] print:hidden">Telemetri</th>
                <th className="py-2.5 px-2 text-center w-[6%] print:hidden">İşlem</th>
              </tr>
              {/* Filter Row */}
              <tr className="bg-white/5 border-b border-white/10 text-slate-400">
                <td className="p-1.5 px-3"><input type="text" placeholder="Ad Filtrele..." value={filters.ad} onChange={e => handleFilterChange('ad', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white" /></td>
                <td className="p-1.5 px-2"><input type="text" placeholder="TC Filtrele..." value={filters.tc} onChange={e => handleFilterChange('tc', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white font-mono" /></td>
                <td className="p-1.5 px-2">
                  <select value={filters.sinif} onChange={e => handleFilterChange('sinif', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white cursor-pointer appearance-none text-center">
                    <option value="">Tümü</option>
                    <option value="B">B</option>
                    <option value="A2">A2</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </td>
                <td className="p-1.5 px-2">
                  <select value={filters.sinav_tipi} onChange={e => handleFilterChange('sinav_tipi', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white cursor-pointer appearance-none">
                    <option value="">Tümü</option>
                    <option value="Direksiyon">Direksiyon</option>
                    <option value="Teorik">Teorik</option>
                    <option value="Geçti">Geçti</option>
                  </select>
                </td>
                <td className="p-1.5 px-2"><input type="date" value={filters.sinav_tarihi} onChange={e => handleFilterChange('sinav_tarihi', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white" /></td>
                <td className="p-1.5 px-2"><input type="date" value={filters.kayit_tarihi} onChange={e => handleFilterChange('kayit_tarihi', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white" /></td>
                <td className="p-1.5 px-2"><input type="text" placeholder="Puan..." value={filters.puan} onChange={e => handleFilterChange('puan', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white text-center" /></td>
                <td className="p-1.5 px-2">
                  <select value={filters.durum} onChange={e => handleFilterChange('durum', e.target.value)} className="w-full bg-[#0c0c16] border border-white/10 rounded px-2 py-1 outline-none focus:border-cyan-500/50 text-[10px] text-white cursor-pointer appearance-none text-center">
                    <option value="">Tümü</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Mezun">Mezun</option>
                    <option value="Pasif">Pasif</option>
                  </select>
                </td>
                <td className="p-1.5 px-2"></td>
                <td className="p-1.5 px-2"></td>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-slate-500 font-medium">Arama kriterinize uygun öğrenci bulunamadı.</td>
                </tr>
              )}
              {filteredStudents.map((student) => (
                <tr 
                  key={student.id} 
                  onMouseEnter={() => setHoveredRow(student.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className="hover:bg-white/2 transition-colors duration-200 group print:border-b print:border-gray-200"
                >
                  <td className="p-0 border-r border-white/5 pl-3">
                    <input 
                      type="text" 
                      value={student.ad} 
                      onChange={e => handleInputChange(student.id, 'ad', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent hover:bg-white/5 focus:bg-white/5 outline-none font-bold text-white placeholder-slate-600 print:p-0 print:border-none print:font-normal" 
                      placeholder="Ad Soyad" 
                    />
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <input 
                      type="text" 
                      value={student.tc} 
                      onChange={e => handleInputChange(student.id, 'tc', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent hover:bg-white/5 focus:bg-white/5 outline-none font-mono text-slate-300 placeholder-slate-600 print:p-0 print:border-none" 
                      placeholder="TC" 
                    />
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <select 
                      value={student.sinif} 
                      onChange={e => handleInputChange(student.id, 'sinif', e.target.value)} 
                      className="w-full h-8 px-1 bg-transparent hover:bg-white/5 focus:bg-white/5 outline-none cursor-pointer font-bold text-slate-300 text-center print:bg-transparent print:font-normal print:appearance-none appearance-none"
                    >
                      <option value="B" className="bg-[#0c0c16]">B</option>
                      <option value="A2" className="bg-[#0c0c16]">A2</option>
                      <option value="C" className="bg-[#0c0c16]">C</option>
                      <option value="D" className="bg-[#0c0c16]">D</option>
                    </select>
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <select 
                      value={student.sinav_tipi} 
                      onChange={e => handleInputChange(student.id, 'sinav_tipi', e.target.value)} 
                      className={`w-full h-8 px-2 outline-none cursor-pointer font-bold print:bg-transparent print:text-black print:appearance-none appearance-none ${getExamColor(student.sinav_tipi)}`}
                    >
                      <option value="Direksiyon" className="bg-[#0c0c16] text-slate-300">Direksiyon</option>
                      <option value="Teorik" className="bg-[#0c0c16] text-slate-300">Teorik</option>
                      <option value="Geçti" className="bg-[#0c0c16] text-slate-300">Geçti</option>
                    </select>
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <input 
                      type="date" 
                      value={student.sinav_tarihi !== '-' ? student.sinav_tarihi : ''} 
                      onChange={e => handleInputChange(student.id, 'sinav_tarihi', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent hover:bg-white/5 focus:bg-white/5 outline-none font-medium text-slate-300 cursor-pointer print:p-0" 
                    />
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <input 
                      type="date" 
                      value={student.kayit_tarihi} 
                      onChange={e => handleInputChange(student.id, 'kayit_tarihi', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent hover:bg-white/5 focus:bg-white/5 outline-none font-medium text-slate-300 cursor-pointer print:p-0" 
                    />
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <input 
                      type="number" 
                      value={student.puan} 
                      onChange={e => handleInputChange(student.id, 'puan', e.target.value)} 
                      className={`w-full h-8 px-1 outline-none font-bold text-center print:bg-transparent print:text-black ${getScoreColor(student.puan)}`} 
                    />
                  </td>
                  <td className="p-1 border-r border-white/5 text-center">
                    <select 
                      value={student.durum} 
                      onChange={e => handleInputChange(student.id, 'durum', e.target.value)} 
                      className={`h-6 px-1.5 rounded-lg outline-none cursor-pointer font-bold print:ring-0 print:bg-transparent print:text-black print:appearance-none appearance-none border text-[10px] ${getStatusColor(student.durum)}`}
                    >
                      <option value="Aktif" className="bg-[#0c0c16] text-emerald-400">Aktif</option>
                      <option value="Mezun" className="bg-[#0c0c16] text-cyan-400">Mezun</option>
                      <option value="Pasif" className="bg-[#0c0c16] text-slate-500">Pasif</option>
                    </select>
                  </td>
                  <td className="p-1 border-r border-white/5 text-center print:hidden">
                    <button 
                      onClick={() => setSelectedStudentForReport(student)}
                      className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/20 text-indigo-400 rounded-lg font-bold cursor-pointer transition-all duration-200 active:scale-95 shadow-[0_0_10px_rgba(99,102,241,0.05)] hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] flex items-center gap-1.5 w-full justify-center text-[10px] uppercase tracking-wider"
                      title="Sürüş Karnesini Görüntüle"
                    >
                      <FaChartBar /> Sürüş Karnesi
                    </button>
                  </td>
                  <td className="p-0 text-center print:hidden">
                    <button 
                      onClick={() => handleDelete(student.id)} 
                      className={`w-full h-8 flex items-center justify-center transition-all duration-200 ${hoveredRow === student.id ? 'bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white' : 'text-slate-600'}`}
                      title="Sistemden Kaldır"
                    >
                      <FaTrash size={11} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sürüş Karnesi Modal */}
      {selectedStudentForReport && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden" onClick={(e) => { if(e.target === e.currentTarget) setSelectedStudentForReport(null); }}>
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-900/20 to-transparent">
              <h2 className="text-xl font-black text-white flex items-center gap-2 font-display">
                <FaChartBar className="text-indigo-400" /> Sürüş Karnesi & Analiz
              </h2>
              <button onClick={() => setSelectedStudentForReport(null)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-colors"><FaTimes /></button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                  {selectedStudentForReport.ad.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedStudentForReport.ad}</h3>
                  <p className="text-slate-400 text-xs font-mono">{selectedStudentForReport.tc} • Sınıf: {selectedStudentForReport.sinif}</p>
                </div>
                <div className="ml-auto text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Telemetri Puanı</div>
                  <div className={`text-3xl font-black ${selectedStudentForReport.puan >= 80 ? 'text-emerald-400' : selectedStudentForReport.puan >= 60 ? 'text-amber-400' : 'text-rose-400'} font-mono`}>
                    {selectedStudentForReport.puan}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-white/5 pb-2">Telemetri İhlal Raporu (Son 5 Ders)</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#05050a] border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center group hover:border-red-500/30 transition-all">
                    <FaCarCrash className="text-3xl text-red-500/50 group-hover:text-red-400 mb-2 transition-colors" />
                    <span className="text-2xl font-black text-white font-mono">{Math.floor(Math.random() * 5)}</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-1">Ani Fren Tespiti</span>
                  </div>
                  <div className="bg-[#05050a] border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center group hover:border-amber-500/30 transition-all">
                    <FaInfoCircle className="text-3xl text-amber-500/50 group-hover:text-amber-400 mb-2 transition-colors" />
                    <span className="text-2xl font-black text-white font-mono">{Math.floor(Math.random() * 3)}</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-1">Motor Stop Etme</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
                <p className="text-xs text-indigo-300 leading-relaxed font-medium">
                  <strong>Yapay Zeka Analizi:</strong> {selectedStudentForReport.ad}, direksiyon hakimiyetinde genel olarak başarılı ancak panik frenlemeleri ortalamanın üzerinde. Bir sonraki derste dur-kalk egzersizlerine ağırlık verilmesi tavsiye edilir.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/5 bg-white/2 flex justify-end gap-3">
              <button onClick={() => setSelectedStudentForReport(null)} className="px-6 py-2.5 rounded-xl font-bold bg-white/5 hover:bg-white/10 text-white text-xs transition-colors">Kapat</button>
            </div>
          </div>
        </div>
      )}

      {/* Yeni Öğrenci Ekleme Modalı */}
      {isAddingNew && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden" onClick={(e) => { if(e.target === e.currentTarget) setIsAddingNew(false); }}>
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 font-display">
                <FaUserPlus className="text-cyan-400" /> Yeni Öğrenci Kaydı
              </h2>
              <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-colors"><FaTimes /></button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Ad Soyad</label>
                  <input type="text" placeholder="Ad Soyad" value={newData.ad} onChange={(e) => setNewData({...newData, ad: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">TC Kimlik No</label>
                  <input type="text" placeholder="11 Haneli TC" value={newData.tc} onChange={(e) => setNewData({...newData, tc: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans font-mono"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sınıf</label>
                  <select value={newData.sinif} onChange={(e) => setNewData({...newData, sinif: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all appearance-none cursor-pointer">
                    <option value="B" className="bg-[#0c0c16]">B Sınıfı</option>
                    <option value="A2" className="bg-[#0c0c16]">A2 Sınıfı</option>
                    <option value="C" className="bg-[#0c0c16]">C Sınıfı</option>
                    <option value="D" className="bg-[#0c0c16]">D Sınıfı</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sınav Tipi</label>
                  <select value={newData.sinav_tipi} onChange={(e) => setNewData({...newData, sinav_tipi: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all appearance-none cursor-pointer">
                    <option value="Direksiyon" className="bg-[#0c0c16]">Direksiyon</option>
                    <option value="Teorik" className="bg-[#0c0c16]">Teorik</option>
                    <option value="Geçti" className="bg-[#0c0c16]">Geçti</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sınav Tarihi</label>
                  <input type="date" value={newData.sinav_tarihi} onChange={(e) => setNewData({...newData, sinav_tarihi: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all cursor-pointer"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Kayıt Tarihi</label>
                  <input type="date" value={newData.kayit_tarihi} onChange={(e) => setNewData({...newData, kayit_tarihi: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all cursor-pointer"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Puan</label>
                  <input type="number" placeholder="0" value={newData.puan} onChange={(e) => setNewData({...newData, puan: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Durum</label>
                  <select value={newData.durum} onChange={(e) => setNewData({...newData, durum: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white outline-none focus:border-cyan-500/30 transition-all appearance-none cursor-pointer">
                    <option value="Aktif" className="bg-[#0c0c16]">Aktif</option>
                    <option value="Mezun" className="bg-[#0c0c16]">Mezun</option>
                    <option value="Pasif" className="bg-[#0c0c16]">Pasif</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/5 bg-white/2 flex justify-end gap-3">
              <button onClick={() => setIsAddingNew(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:bg-white/5 text-xs transition-colors cursor-pointer">İptal</button>
              <button onClick={handleAddSave} className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95">Öğrenciyi Kaydet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
