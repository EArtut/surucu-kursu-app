import React, { useState, useRef } from 'react';
import { 
  FaUserTie, FaTrash, FaSave, FaCheckCircle, 
  FaCalendarAlt, FaInfoCircle, 
  FaFileDownload, FaFileUpload, FaFileExcel, FaFilePdf, 
  FaTimes, FaSearch, FaPhoneAlt, FaGraduationCap, FaClock, FaBookReader
} from 'react-icons/fa';
import { MOCK_INSTRUCTORS, INSTRUCTOR_BRANCHES, MOCK_INSTRUCTOR_SCHEDULES, MOCK_STUDENTS } from '../constants/mockData';

const Instructors = () => {
  const [instructors, setInstructors] = useState(MOCK_INSTRUCTORS);
  const [schedules, setSchedules] = useState(MOCK_INSTRUCTOR_SCHEDULES);
  const [showToast, setShowToast] = useState({ show: false, message: '' });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef(null);

  // New Instructor Form Modal State
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newData, setNewData] = useState({
    ad: '', brans: 'Direksiyon Usta Öğreticiliği', telefon: '', durum: 'Aktif'
  });

  // Schedule Modal State
  const [selectedInstructorForSchedule, setSelectedInstructorForSchedule] = useState(null);
  const [newScheduleData, setNewScheduleData] = useState({
    tarih: new Date().toISOString().split('T')[0], baslangic: '09:00', bitis: '11:00', ogrenci: MOCK_STUDENTS[0]?.ad || '', ders: ''
  });

  // Mock Auth State
  const [userRole, setUserRole] = useState('admin'); // 'admin' or 'teacher'

  const displayToast = (msg) => {
    setShowToast({ show: true, message: msg });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  const handleInputChange = (id, field, value) => {
    setInstructors(instructors.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const handleDelete = (id) => {
    if (window.confirm('Bu eğitmeni silmek istediğinize emin misiniz?')) {
      setInstructors(instructors.filter(i => i.id !== id));
      // Clean up schedule references
      const newSchedules = { ...schedules };
      delete newSchedules[id];
      setSchedules(newSchedules);
    }
  };

  const handleAddSave = (e) => {
    if (e) e.preventDefault();
    if (!newData.ad) {
      alert("Lütfen eğitmen Ad Soyad bilgisini doldurun.");
      return;
    }
    const newId = Date.now();
    const newInstructor = {
      ...newData,
      id: newId
    };
    setInstructors([newInstructor, ...instructors]);
    setSchedules({
      ...schedules,
      [newId]: [] // Initialize empty schedule
    });
    setIsAddingNew(false);
    displayToast('Yeni eğitmen kadroya başarıyla eklendi!');
    setNewData({
      ad: '', brans: 'Direksiyon Usta Öğreticiliği', telefon: '', durum: 'Aktif'
    });
  };

  // Add Lesson Slot Handler
  const handleAddScheduleSlot = (e) => {
    e.preventDefault();
    if (!selectedInstructorForSchedule) return;

    const instId = selectedInstructorForSchedule.id;
    const currentInstSchedules = schedules[instId] || [];

    const newSlot = {
      id: Date.now(),
      tarih: newScheduleData.tarih,
      gun: new Date(newScheduleData.tarih).toLocaleDateString('tr-TR', { weekday: 'long' }),
      baslangic: newScheduleData.baslangic,
      bitis: newScheduleData.bitis,
      ogrenci: newScheduleData.ogrenci,
      ders: newScheduleData.ders || selectedInstructorForSchedule.brans,
      durum: 'Bekliyor'
    };

    setSchedules({
      ...schedules,
      [instId]: [...currentInstSchedules, newSlot]
    });

    displayToast('Haftalık ders programına yeni seans başarıyla eklendi!');
    setNewScheduleData({
      tarih: new Date().toISOString().split('T')[0], 
      baslangic: '09:00', 
      bitis: '11:00', 
      ogrenci: MOCK_STUDENTS[0]?.ad || '', 
      ders: selectedInstructorForSchedule.brans
    });
  };

  // Update Lesson Status Handler
  const handleUpdateScheduleStatus = (slotId, newStatus) => {
    if (!selectedInstructorForSchedule) return;
    const instId = selectedInstructorForSchedule.id;
    const currentInstSchedules = schedules[instId] || [];

    setSchedules({
      ...schedules,
      [instId]: currentInstSchedules.map(s => s.id === slotId ? { ...s, durum: newStatus } : s)
    });
    displayToast('Ders durumu başarıyla güncellendi.');
  };

  // Delete Lesson Slot Handler
  const handleDeleteScheduleSlot = (slotId) => {
    if (!selectedInstructorForSchedule) return;
    const instId = selectedInstructorForSchedule.id;
    const currentInstSchedules = schedules[instId] || [];

    setSchedules({
      ...schedules,
      [instId]: currentInstSchedules.filter(s => s.id !== slotId)
    });
    displayToast('Ders programından seans kaldırıldı.');
  };

  const saveAll = () => {
    displayToast('Tüm eğitmen ve ders programı değişiklikleri başarıyla kaydedildi!');
  };

  const exportToExcel = () => {
    const headers = ['Ad Soyad', 'Brans', 'Telefon', 'Planli Ders Sayisi', 'Durum'];
    const rows = instructors.map(i => [i.ad, i.brans, i.telefon, schedules[i.id]?.length || 0, i.durum]);
    
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + headers.join(";") + "\n" 
      + rows.map(e => e.join(";")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Egitmenler_Listesi.csv");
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
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split('\n').filter(line => line.trim() !== '');
      if (lines.length <= 1) {
         displayToast('Dosya boş veya format hatalı!');
         return;
      }
      
      const newInstructors = lines.slice(1).map((line, idx) => {
        const cols = line.split(/[;,]/); 
        return {
          id: Date.now() + idx,
          ad: cols[0] ? cols[0].trim() : '',
          brans: cols[1] ? cols[1].trim() : 'Direksiyon Usta Öğreticiliği',
          telefon: cols[2] ? cols[2].trim() : '',
          durum: cols[3] ? cols[3].trim() : 'Aktif'
        };
      });
      
      setInstructors(newInstructors);
      displayToast('Eğitmen listesi başarıyla içeri aktarıldı!');
    };
    reader.readAsText(file);
    e.target.value = null; // reset input
  };

  const getStatusColor = (status) => {
    if (status === 'Aktif') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
  };

  const getBranchColor = (branch) => {
    if (branch === 'Direksiyon Usta Öğreticiliği') return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    if (branch === 'Trafik') return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
    if (branch === 'İlk Yardım') return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    if (branch === 'Araç Tekniği') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'; // Trafik Adabı
  };

  const filteredInstructors = instructors.filter(i => 
    i.ad.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.brans.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden print:p-0" onClick={() => setShowExportMenu(false)}>
      
      {/* Toast Notification */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckCircle className="text-xl" /> {showToast.message}
        </div>
      )}

      {/* Page Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <FaUserTie className="text-cyan-400" />
            <span>Eğitmenler <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">& Kadromuz</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm flex items-center gap-1.5 font-medium">
            <FaInfoCircle className="text-indigo-400"/>
            Eğitmenlerin ders programlarını "Ders Programı" sütunundaki butonlardan yönetebilirsiniz.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
          {/* Mock Role Toggle */}
          <div className="bg-white/5 p-1 rounded-xl flex items-center gap-1 border border-white/10 mr-2">
            <button 
              onClick={() => setUserRole('admin')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${userRole === 'admin' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Yönetici
            </button>
            <button 
              onClick={() => setUserRole('teacher')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${userRole === 'teacher' ? 'bg-cyan-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Eğitmen
            </button>
          </div>
          {/* Search Inputs */}
          <div className="relative w-full sm:w-64">
            <FaSearch className="absolute left-3.5 top-3.5 text-slate-500 text-xs" />
            <input 
              type="text" 
              placeholder="Ad veya Branş Ara..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 bg-white/5 border border-white/5 rounded-xl outline-none focus:border-cyan-500/30 transition-all font-sans"
            />
          </div>

          {/* Import CSV */}
          <input type="file" accept=".csv" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
          <button 
            onClick={() => fileInputRef.current.click()} 
            className="bg-white/5 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <FaFileUpload /> İçe Aktar
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button 
              onClick={(e) => { e.stopPropagation(); setShowExportMenu(!showExportMenu); }} 
              className="bg-white/5 text-slate-300 border border-white/5 hover:bg-white/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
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

          <button 
            onClick={() => setIsAddingNew(true)} 
            className="bg-white/5 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/10 font-bold py-2 px-4 text-xs rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <FaUserTie /> Yeni Eğitmen
          </button>
          <button 
            onClick={saveAll} 
            className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-2 px-4 text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <FaSave /> Değişiklikleri Kaydet
          </button>
        </div>
      </header>

      {/* PDF Print Header */}
      <div className="hidden print:block mb-8 text-center text-black">
        <h1 className="text-3xl font-bold">Eğitmen ve Kadro Listesi</h1>
        <p className="text-gray-500 mt-2">{new Date().toLocaleDateString('tr-TR')}</p>
      </div>

      {/* Main Glass Grid Table */}
      <div className="card-glass rounded-3xl shadow-antigravity overflow-hidden flex-1 relative print:shadow-none print:border-black print:rounded-none">
        <div className="overflow-x-auto h-full">
          <table className="w-full min-w-[900px] text-left border-collapse whitespace-nowrap table-fixed text-sm">
            <thead>
              <tr className="bg-white/2 border-b border-white/5 text-slate-400 text-xs uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4 pl-5 w-[25%]"><div className="flex items-center gap-2"><FaUserTie/> Ad Soyad</div></th>
                <th className="py-3.5 px-4 w-[30%]"><div className="flex items-center gap-2"><FaGraduationCap/> Eğitmen Branşı</div></th>
                <th className="py-3.5 px-4 w-[20%]"><div className="flex items-center gap-2"><FaPhoneAlt/> Telefon</div></th>
                <th className="py-3.5 px-4 text-center w-[15%]"><div className="flex items-center justify-center gap-2"><FaCalendarAlt/> Ders Programı</div></th>
                <th className="py-3.5 px-4 text-center w-[7%]">Durum</th>
                <th className="py-3.5 px-4 text-center w-[3%] print:hidden">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredInstructors.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500 font-medium">Arama kriterinize uygun eğitmen bulunamadı.</td>
                </tr>
              )}
              {filteredInstructors.map((inst) => (
                <tr 
                  key={inst.id} 
                  onMouseEnter={() => setHoveredRow(inst.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className="hover:bg-white/2 transition-colors duration-700 group print:border-b print:border-gray-200"
                >
                  <td className="p-0 border-r border-white/5 pl-4">
                    <input 
                      type="text" 
                      value={inst.ad} 
                      onChange={e => handleInputChange(inst.id, 'ad', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent border-0 hover:bg-white/5 focus:bg-white/5 outline-none font-bold text-white placeholder-slate-600 print:p-0 print:border-none print:font-normal" 
                      placeholder="Ad Soyad" 
                    />
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <select 
                      value={inst.brans} 
                      onChange={e => handleInputChange(inst.id, 'brans', e.target.value)} 
                      className={`w-full h-8 px-2 bg-transparent border-0 hover:bg-white/5 focus:bg-white/5 outline-none cursor-pointer font-bold print:bg-transparent print:font-normal print:appearance-none ${getBranchColor(inst.brans)}`}
                    >
                      {INSTRUCTOR_BRANCHES.map((b) => (
                        <option key={b} value={b} className="bg-[#0c0c16] text-slate-300 font-bold">{b}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-0 border-r border-white/5">
                    <input 
                      type="text" 
                      value={inst.telefon} 
                      onChange={e => handleInputChange(inst.id, 'telefon', e.target.value)} 
                      className="w-full h-8 px-2 bg-transparent border-0 hover:bg-white/5 focus:bg-white/5 outline-none font-medium text-slate-300 placeholder-slate-600 print:p-0 print:border-none" 
                      placeholder="Girilmedi" 
                    />
                  </td>
                  <td className="p-1 border-r border-white/5 text-center">
                    <button 
                      onClick={() => {
                        setSelectedInstructorForSchedule(inst);
                        setNewScheduleData({
                          gun: 'Pazartesi',
                          baslangic: '09:00',
                          bitis: '11:00',
                          ogrenci: inst.brans === 'Direksiyon Usta Öğreticiliği' ? (MOCK_STUDENTS[0]?.ad || '') : 'Tüm Sınıflar',
                          ders: inst.brans
                        });
                      }}
                      className="px-3.5 py-1 bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20 text-cyan-400 text-xs rounded-xl font-bold cursor-pointer transition-all duration-200 active:scale-95 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      title="Ders Programını Yönet"
                    >
                      Programı Yönet ({schedules[inst.id]?.length || 0} Ders)
                    </button>
                  </td>
                  <td className="p-1.5 border-r border-white/5 text-center">
                    <select 
                      value={inst.durum} 
                      onChange={e => handleInputChange(inst.id, 'durum', e.target.value)} 
                      className={`h-7 px-2.5 border rounded-xl outline-none cursor-pointer font-bold print:ring-0 print:bg-transparent print:text-black print:appearance-none ${getStatusColor(inst.durum)}`}
                    >
                      <option value="Aktif" className="bg-[#0c0c16] text-emerald-400">Aktif</option>
                      <option value="Pasif" className="bg-[#0c0c16] text-slate-500">Pasif</option>
                    </select>
                  </td>
                  <td className="p-0 text-center print:hidden">
                    <button 
                      onClick={() => handleDelete(inst.id)} 
                      className={`w-full h-8 flex items-center justify-center transition-all duration-200 ${hoveredRow === inst.id ? 'bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white' : 'text-slate-600'}`}
                      title="Eğitmeni Kaldır"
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

      {/* Add New Instructor Modal */}
      {isAddingNew && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden" onClick={(e) => { if(e.target === e.currentTarget) setIsAddingNew(false); }}>
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 font-display">
                <FaUserTie className="text-cyan-400" /> Yeni Eğitmen Kaydı Ekle
              </h2>
              <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 cursor-pointer"><FaTimes /></button>
            </div>
            
            <form onSubmit={handleAddSave} className="p-6 overflow-y-auto space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Ad Soyad *</label>
                <input 
                  type="text" 
                  placeholder="Eğitmen Adı Soyadı" 
                  value={newData.ad} 
                  onChange={(e) => setNewData({...newData, ad: e.target.value})} 
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/30 transition-all font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Uzmanlık Branşı</label>
                  <select 
                    value={newData.brans} 
                    onChange={(e) => setNewData({...newData, brans: e.target.value})} 
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 outline-none focus:border-cyan-500/30 transition-all font-sans cursor-pointer appearance-none animate-none"
                  >
                    {INSTRUCTOR_BRANCHES.map((b) => (
                      <option key={b} value={b} className="bg-[#0c0c16] text-slate-300">{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">İrtibat Telefonu</label>
                  <input 
                    type="text" 
                    placeholder="5xx xxx xx xx" 
                    value={newData.telefon} 
                    onChange={(e) => setNewData({...newData, telefon: e.target.value})} 
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/30 transition-all font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Görev Durumu</label>
                <select 
                  value={newData.durum} 
                  onChange={(e) => setNewData({...newData, durum: e.target.value})} 
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 outline-none focus:border-cyan-500/30 transition-all font-sans cursor-pointer appearance-none animate-none"
                >
                  <option value="Aktif" className="bg-[#0c0c16] text-emerald-400">Aktif Görevde</option>
                  <option value="Pasif" className="bg-[#0c0c16] text-slate-500">Pasif / İzinli</option>
                </select>
              </div>

              <div className="px-6 py-4 border-t border-white/5 bg-white/2 -mx-6 -mb-6 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsAddingNew(false)} 
                  className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:bg-white/5 text-xs transition-colors cursor-pointer"
                >
                  İptal
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Eğitmeni Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Instructor Lesson Schedule (Haftalık Ders Programı) Modal */}
      {selectedInstructorForSchedule && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden" onClick={(e) => { if(e.target === e.currentTarget) setSelectedInstructorForSchedule(null); }}>
          <div className="bg-[#0c0c16] border border-white/10 rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                  <FaCalendarAlt className="text-base animate-pulse" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-display">Ders Programı Yönetimi</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Eğitmen: <span className="font-bold text-white">{selectedInstructorForSchedule.ad}</span> ({selectedInstructorForSchedule.brans})</p>
                </div>
              </div>
              <button onClick={() => setSelectedInstructorForSchedule(null)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 cursor-pointer"><FaTimes /></button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Current Lesson Slots List */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <FaClock className="text-cyan-400" /> Haftalık Planlı Seanslar
                </h3>
                <div className="border border-white/5 rounded-2xl overflow-hidden bg-white/2 max-h-56 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-white/2 border-b border-white/5 text-slate-400 font-bold uppercase tracking-wider">
                        <th className="py-2.5 px-4">Gün</th>
                        <th className="py-2.5 px-4">Saat Aralığı</th>
                        <th className="py-2.5 px-4">Aday / Sınıf</th>
                        <th className="py-2.5 px-4">Ders Konusu</th>
                        <th className="py-2.5 px-4 text-center">Durum</th>
                        <th className="py-2.5 px-4 text-center">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {(!schedules[selectedInstructorForSchedule.id] || schedules[selectedInstructorForSchedule.id].length === 0) ? (
                        <tr>
                          <td colSpan="6" className="py-6 text-center text-slate-500 italic">Eğitmene ait planlanmış aktif bir ders bulunmamaktadır.</td>
                        </tr>
                      ) : (
                        schedules[selectedInstructorForSchedule.id].map((slot) => (
                          <tr key={slot.id} className="hover:bg-white/1">
                            <td className="py-2.5 px-4 font-semibold text-white">
                              {slot.tarih ? new Date(slot.tarih).toLocaleDateString('tr-TR') : ''}
                              <div className="text-[10px] text-slate-400 font-normal">{slot.gun}</div>
                            </td>
                            <td className="py-2.5 px-4 font-mono text-cyan-400 font-bold">{slot.baslangic} - {slot.bitis}</td>
                            <td className="py-2.5 px-4">{slot.ogrenci}</td>
                            <td className="py-2.5 px-4 text-slate-400">{slot.ders}</td>
                            <td className="py-2.5 px-4 text-center">
                              <select 
                                value={slot.durum}
                                onChange={(e) => handleUpdateScheduleStatus(slot.id, e.target.value)}
                                className={`text-[10px] font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer bg-[#0c0c16] appearance-none text-center ${
                                  slot.durum === 'Tamamlandı' ? 'border-emerald-500/20 text-emerald-400' : 
                                  slot.durum.includes('İptal') ? 'border-red-500/20 text-red-400' :
                                  'border-cyan-500/20 text-cyan-400'
                                }`}
                              >
                                <option value="Bekliyor">Bekliyor</option>
                                <option value="Tamamlandı">Tamamlandı</option>
                                <option value="İptal (Öğretmen Kaynaklı)">İptal (Öğretmen Kaynaklı)</option>
                                <option value="İptal (Öğrenci Kaynaklı)">İptal (Öğrenci Kaynaklı)</option>
                                <option value="İptal (Diğer Kaynaklı)">İptal (Diğer Kaynaklı)</option>
                              </select>
                            </td>
                            <td className="py-2.5 px-4 text-center">
                              {userRole === 'admin' && (
                                <button 
                                  onClick={() => handleDeleteScheduleSlot(slot.id)}
                                  className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
                                  title="Seansı İptal Et / Sil"
                                >
                                  <FaTrash size={10} />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add New Lesson Form - Only visible to Admins */}
              {userRole === 'admin' && (
              <div className="border-t border-white/5 pt-5">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <FaBookReader className="text-indigo-400" /> Programa Yeni Ders Saati Ekle
                </h3>
                <form onSubmit={handleAddScheduleSlot} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end bg-white/2 p-4 rounded-2xl border border-white/5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Tarih</label>
                    <input 
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={newScheduleData.tarih} 
                      onChange={(e) => setNewScheduleData({...newScheduleData, tarih: e.target.value})} 
                      className="w-full bg-[#0c0c16] border border-white/10 rounded-xl p-2.5 text-xs text-white cursor-pointer"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Başlangıç</label>
                    <select 
                      value={newScheduleData.baslangic} 
                      onChange={(e) => setNewScheduleData({...newScheduleData, baslangic: e.target.value})} 
                      className="w-full bg-[#0c0c16] border border-white/10 rounded-xl p-2.5 text-xs text-white cursor-pointer font-mono"
                    >
                      {["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"].map(t => (
                        <option key={t} value={t} className="bg-[#0c0c16] text-white font-mono">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Bitiş</label>
                    <select 
                      value={newScheduleData.bitis} 
                      onChange={(e) => setNewScheduleData({...newScheduleData, bitis: e.target.value})} 
                      className="w-full bg-[#0c0c16] border border-white/10 rounded-xl p-2.5 text-xs text-white cursor-pointer font-mono"
                    >
                      {["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map(t => (
                        <option key={t} value={t} className="bg-[#0c0c16] text-white font-mono">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    {selectedInstructorForSchedule.brans === 'Direksiyon Usta Öğreticiliği' ? (
                      <>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Aday Öğrenci</label>
                        <select 
                          value={newScheduleData.ogrenci} 
                          onChange={(e) => setNewScheduleData({...newScheduleData, ogrenci: e.target.value})} 
                          className="w-full bg-[#0c0c16] border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 cursor-pointer animate-none"
                        >
                          {MOCK_STUDENTS.map(s => (
                            <option key={s.id} value={s.ad} className="bg-[#0c0c16] text-slate-300">{s.ad} ({s.sinif})</option>
                          ))}
                        </select>
                      </>
                    ) : (
                      <>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sınıf Grubu</label>
                        <select 
                          value={newScheduleData.ogrenci} 
                          onChange={(e) => setNewScheduleData({...newScheduleData, ogrenci: e.target.value})} 
                          className="w-full bg-[#0c0c16] border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 cursor-pointer animate-none"
                        >
                          <option value="Tüm Sınıflar" className="bg-[#0c0c16] text-slate-300">Tüm Sınıflar</option>
                          <option value="A & B Sınıfları" className="bg-[#0c0c16] text-slate-300">A & B Sınıfları</option>
                          <option value="B & C Sınıfları" className="bg-[#0c0c16] text-slate-300">B & C Sınıfları</option>
                          <option value="A2 & D Sınıfları" className="bg-[#0c0c16] text-slate-300">A2 & D Sınıfları</option>
                          <option value="A Sınıfı" className="bg-[#0c0c16] text-slate-300">A Sınıfı</option>
                          <option value="B Sınıfı" className="bg-[#0c0c16] text-slate-300">B Sınıfı</option>
                          <option value="C Sınıfı" className="bg-[#0c0c16] text-slate-300">C Sınıfı</option>
                          <option value="D Sınıfı" className="bg-[#0c0c16] text-slate-300">D Sınıfı</option>
                        </select>
                      </>
                    )}
                  </div>
                  <div>
                    <button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95 text-center inline-block"
                    >
                      Ders Ekle
                    </button>
                  </div>
                </form>
              </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-white/5 bg-white/2 flex justify-end">
              <button 
                type="button" 
                onClick={() => setSelectedInstructorForSchedule(null)} 
                className="px-6 py-2.5 rounded-xl font-bold bg-white/5 border border-white/5 text-slate-300 hover:bg-white/10 text-xs transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Instructors;
