import React, { useState, useRef } from 'react';
import { FaUserPlus, FaTrash, FaSave, FaCheckCircle, FaUserGraduate, FaIdCard, FaCalendarAlt, FaStar, FaInfoCircle, FaFileDownload, FaFileUpload, FaFileExcel, FaFilePdf, FaTimes, FaSearch } from 'react-icons/fa';
import { MOCK_STUDENTS } from '../constants/mockData';

const Students = () => {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [showToast, setShowToast] = useState({ show: false, message: '' });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef(null);

  // Yeni öğrenci ekleme modal state'leri
  const [isAddingNew, setIsAddingNew] = useState(false);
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
        // virgül veya noktalı virgül desteği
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
    if (score >= 80) return 'text-emerald-600 bg-emerald-50';
    if (score >= 60) return 'text-amber-600 bg-amber-50';
    return 'text-rose-600 bg-rose-50';
  };

  const getStatusColor = (status) => {
    if (status === 'Aktif') return 'text-emerald-700 bg-emerald-100 ring-emerald-500/20';
    if (status === 'Mezun') return 'text-blue-700 bg-blue-100 ring-blue-500/20';
    return 'text-slate-700 bg-slate-100 ring-slate-500/20';
  };

  const getExamColor = (type) => {
    if (type === 'Direksiyon') return 'text-indigo-700 bg-indigo-50';
    if (type === 'Geçti') return 'text-emerald-700 bg-emerald-50';
    return 'text-purple-700 bg-purple-50';
  };

  const filteredStudents = students.filter(s => 
    s.ad.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.tc.includes(searchTerm)
  );

  return (
    <div className="flex flex-col h-full bg-slate-50/50 p-3 relative overflow-hidden print:bg-white print:p-0" onClick={() => setShowExportMenu(false)}>
      
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-100/50 to-transparent -z-10 pointer-events-none print:hidden"></div>
      <div className="absolute top-0 right-0 w-1/3 h-96 bg-gradient-to-bl from-indigo-100/40 to-transparent -z-10 pointer-events-none rounded-full blur-3xl print:hidden"></div>

      <header className="flex justify-between items-center mb-4 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <FaUserGraduate className="text-blue-600" />
            Öğrenciler <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">& Sınavlar</span>
          </h1>
          <p className="text-slate-500 mt-1 text-xs font-medium flex items-center gap-1">
            <FaInfoCircle className="text-indigo-400"/>
            Tablo içi hızlı düzenleme aktiftir.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          
          {/* Arama Çubuğu */}
          <div className="relative mr-2 w-48 lg:w-64">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Öğrenci Adı veya TC Ara..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-md shadow-sm border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>

          {/* İçe Aktar (Import) */}
          <input type="file" accept=".csv" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
          <button onClick={() => fileInputRef.current.click()} className="bg-white text-emerald-600 border border-emerald-100 hover:bg-emerald-50 hover:border-emerald-200 font-bold py-1.5 px-3 text-sm rounded-md shadow-sm transition-all duration-300 flex items-center gap-1.5">
            <FaFileUpload /> İçe Aktar
          </button>

          {/* Dışa Aktar Dropdown */}
          <div className="relative">
            <button onClick={(e) => { e.stopPropagation(); setShowExportMenu(!showExportMenu); }} className="bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-bold py-1.5 px-3 text-sm rounded-md shadow-sm transition-all duration-300 flex items-center gap-1.5">
              <FaFileDownload /> Dışa Aktar
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-1 w-40 bg-white border border-slate-100 rounded-lg shadow-xl z-50 overflow-hidden text-sm">
                <button onClick={exportToExcel} className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-emerald-700 font-semibold flex items-center gap-2 transition-colors">
                  <FaFileExcel /> CSV / Excel Olarak
                </button>
                <button onClick={exportToPDF} className="w-full text-left px-3 py-2 hover:bg-rose-50 text-rose-700 font-semibold border-t border-slate-100 flex items-center gap-2 transition-colors">
                  <FaFilePdf /> PDF Yazdır
                </button>
              </div>
            )}
          </div>

          <button onClick={() => setIsAddingNew(true)} className="bg-white text-indigo-600 border border-indigo-100 hover:bg-indigo-50 hover:border-indigo-200 font-bold py-1.5 px-3 text-sm rounded-md shadow-sm transition-all duration-300 flex items-center gap-1.5">
            <FaUserPlus /> Yeni Öğrenci
          </button>
          <button onClick={saveAll} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-1.5 px-3 text-sm rounded-md shadow-lg shadow-blue-500/30 transition-all duration-300 flex items-center gap-1.5">
            <FaSave /> Kaydet
          </button>
        </div>
      </header>

      {/* Yazdırma Başlığı */}
      <div className="hidden print:block mb-6 text-center">
        <h1 className="text-2xl font-bold text-black">Öğrenci ve Sınav Listesi</h1>
        <p className="text-gray-500">{new Date().toLocaleDateString()}</p>
      </div>

      {/* Toast Notification */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckCircle className="text-xl" /> {showToast.message}
        </div>
      )}

      <div className="bg-white/90 backdrop-blur-xl rounded-xl shadow-md border border-slate-200 overflow-hidden flex-1 relative print:shadow-none print:border-black print:rounded-none">
        <div className="overflow-x-auto h-full">
          <table className="w-full text-left border-collapse whitespace-nowrap h-full text-sm">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 text-xs uppercase tracking-wider font-bold print:bg-white print:text-black">
                <th className="py-1.5 px-2 pl-3"><div className="flex items-center gap-1"><FaUserGraduate/> Ad Soyad</div></th>
                <th className="py-1.5 px-2"><div className="flex items-center gap-1"><FaIdCard/> TC Kimlik</div></th>
                <th className="py-1.5 px-1 text-center">Sınıf</th>
                <th className="py-1.5 px-2">Sınav Tipi</th>
                <th className="py-1.5 px-2"><div className="flex items-center gap-1"><FaCalendarAlt/> Sınav Tarihi</div></th>
                <th className="py-1.5 px-2"><div className="flex items-center gap-1"><FaCalendarAlt/> Kayıt Tarihi</div></th>
                <th className="py-1.5 px-1 text-center"><div className="flex justify-center items-center gap-1"><FaStar/> Puan</div></th>
                <th className="py-1.5 px-2 text-center">Durum</th>
                <th className="py-1.5 px-2 text-center print:hidden">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="9" className="py-8 text-center text-slate-500 font-medium">Arama kriterinize uygun öğrenci bulunamadı.</td>
                </tr>
              )}
              {filteredStudents.map((student) => (
                <tr 
                  key={student.id} 
                  onMouseEnter={() => setHoveredRow(student.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className="hover:bg-blue-50/50 transition-colors duration-75 group print:border-b print:border-gray-200"
                >
                  <td className="p-0 border-r border-slate-100 last:border-0 pl-2">
                    <input 
                      type="text" 
                      value={student.ad} 
                      onChange={e => handleInputChange(student.id, 'ad', e.target.value)} 
                      className="w-full h-7 px-1.5 bg-transparent hover:bg-white focus:bg-white focus:ring-1 focus:ring-indigo-400 outline-none font-semibold text-slate-800 placeholder-slate-300 print:p-0 print:border-none print:font-normal" 
                      placeholder="Ad Soyad" 
                    />
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <input 
                      type="text" 
                      value={student.tc} 
                      onChange={e => handleInputChange(student.id, 'tc', e.target.value)} 
                      className="w-full h-7 px-1.5 bg-transparent hover:bg-white focus:bg-white focus:ring-1 focus:ring-indigo-400 outline-none font-mono text-sm text-slate-600 placeholder-slate-300 print:p-0 print:border-none" 
                      placeholder="TC" 
                    />
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <select 
                      value={student.sinif} 
                      onChange={e => handleInputChange(student.id, 'sinif', e.target.value)} 
                      className="w-full h-7 px-1 bg-transparent hover:bg-slate-200 focus:bg-white focus:ring-1 focus:ring-indigo-400 outline-none cursor-pointer font-bold text-slate-700 text-center print:bg-transparent print:font-normal print:appearance-none"
                    >
                      <option value="B">B</option>
                      <option value="A2">A2</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <select 
                      value={student.sinav_tipi} 
                      onChange={e => handleInputChange(student.id, 'sinav_tipi', e.target.value)} 
                      className={`w-full h-7 px-1 outline-none cursor-pointer font-semibold print:bg-transparent print:text-black print:appearance-none focus:ring-1 focus:ring-indigo-400 ${getExamColor(student.sinav_tipi)}`}
                    >
                      <option value="Direksiyon">Direksiyon</option>
                      <option value="Teorik">Teorik</option>
                      <option value="Geçti">Geçti</option>
                    </select>
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <input 
                      type="date" 
                      value={student.sinav_tarihi !== '-' ? student.sinav_tarihi : ''} 
                      onChange={e => handleInputChange(student.id, 'sinav_tarihi', e.target.value)} 
                      className="w-full h-7 px-1.5 bg-transparent hover:bg-white focus:bg-white focus:ring-1 focus:ring-indigo-400 outline-none font-medium text-slate-600 cursor-pointer print:p-0" 
                    />
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <input 
                      type="date" 
                      value={student.kayit_tarihi} 
                      onChange={e => handleInputChange(student.id, 'kayit_tarihi', e.target.value)} 
                      className="w-full h-7 px-1.5 bg-transparent hover:bg-white focus:bg-white focus:ring-1 focus:ring-indigo-400 outline-none font-medium text-slate-600 cursor-pointer print:p-0" 
                    />
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0 w-14">
                    <input 
                      type="number" 
                      value={student.puan} 
                      onChange={e => handleInputChange(student.id, 'puan', e.target.value)} 
                      className={`w-full h-7 px-1 outline-none font-bold text-center print:bg-transparent print:text-black focus:ring-1 focus:ring-indigo-400 ${getScoreColor(student.puan)}`} 
                    />
                  </td>
                  <td className="p-0 border-r border-slate-100 last:border-0">
                    <select 
                      value={student.durum} 
                      onChange={e => handleInputChange(student.id, 'durum', e.target.value)} 
                      className={`w-full h-7 px-1.5 outline-none cursor-pointer font-semibold print:ring-0 print:bg-transparent print:text-black print:appearance-none focus:ring-1 focus:ring-indigo-400 ${getStatusColor(student.durum)}`}
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Mezun">Mezun</option>
                      <option value="Pasif">Pasif</option>
                    </select>
                  </td>
                  <td className="p-0 text-center print:hidden">
                    <button 
                      onClick={() => handleDelete(student.id)} 
                      className={`w-full h-7 flex items-center justify-center transition-all duration-200 ${hoveredRow === student.id ? 'bg-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white' : 'text-slate-300'}`}
                      title="Sistemden Kaldır"
                    >
                      <FaTrash size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Yeni Öğrenci Ekleme Modalı */}
      {isAddingNew && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden" onClick={(e) => { if(e.target === e.currentTarget) setIsAddingNew(false); }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <FaUserGraduate className="text-indigo-500" /> Yeni Öğrenci Ekle
              </h2>
              <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-slate-200 rounded-full text-slate-500"><FaTimes /></button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Ad Soyad</label>
                  <input type="text" placeholder="Ad Soyad" value={newData.ad} onChange={(e) => setNewData({...newData, ad: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">TC Kimlik No</label>
                  <input type="text" placeholder="11 Haneli TC" value={newData.tc} onChange={(e) => setNewData({...newData, tc: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Sınıf</label>
                  <select value={newData.sinif} onChange={(e) => setNewData({...newData, sinif: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none bg-white">
                    <option value="B">B Sınıfı</option>
                    <option value="A2">A2 Sınıfı</option>
                    <option value="C">C Sınıfı</option>
                    <option value="D">D Sınıfı</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Sınav Tipi</label>
                  <select value={newData.sinav_tipi} onChange={(e) => setNewData({...newData, sinav_tipi: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none bg-white">
                    <option value="Direksiyon">Direksiyon</option>
                    <option value="Teorik">Teorik</option>
                    <option value="Geçti">Geçti</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Sınav Tarihi</label>
                  <input type="date" value={newData.sinav_tarihi} onChange={(e) => setNewData({...newData, sinav_tarihi: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Kayıt Tarihi</label>
                  <input type="date" value={newData.kayit_tarihi} onChange={(e) => setNewData({...newData, kayit_tarihi: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Puan</label>
                  <input type="number" placeholder="0" value={newData.puan} onChange={(e) => setNewData({...newData, puan: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Durum</label>
                  <select value={newData.durum} onChange={(e) => setNewData({...newData, durum: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 outline-none bg-white">
                    <option value="Aktif">Aktif</option>
                    <option value="Mezun">Mezun</option>
                    <option value="Pasif">Pasif</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setIsAddingNew(false)} className="px-6 py-2 rounded-lg font-bold text-slate-600 hover:bg-slate-200">İptal</button>
              <button onClick={handleAddSave} className="px-6 py-2 rounded-lg font-bold bg-indigo-600 text-white hover:bg-indigo-700">Öğrenciyi Kaydet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
