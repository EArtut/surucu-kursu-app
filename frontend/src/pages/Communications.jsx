import React, { useState } from 'react';
import { FaWhatsapp, FaRobot, FaPaperPlane, FaHistory, FaCheckDouble, FaClock, FaExclamationCircle } from 'react-icons/fa';

const Communications = () => {
  const [activeTab, setActiveTab] = useState('templates');
  const [showToast, setShowToast] = useState({ show: false, message: '' });

  const templates = [
    { id: 1, title: 'Ders Hatırlatma (1 Gün Önce)', content: 'Merhaba {ogrenci_adi}, yarın {saat} itibariyle {egitmen_adi} hocamız ile direksiyon dersiniz bulunmaktadır. Lütfen 15 dakika öncesinde kursumuzda olunuz.', active: true },
    { id: 2, title: 'Ders Hatırlatma (2 Saat Önce)', content: 'Hatırlatma: Sayın {ogrenci_adi}, direksiyon dersiniz 2 saat sonra ({saat}) başlayacaktır.', active: true },
    { id: 3, title: 'Sınav Sonucu (Tebrik)', content: 'Tebrikler {ogrenci_adi}! E-sınavdan {puan} puan alarak geçtiniz. Direksiyon eğitimleriniz için lütfen iletişime geçiniz.', active: true },
    { id: 4, title: 'Sınav Sonucu (Teselli)', content: 'Sayın {ogrenci_adi}, maalesef e-sınavdan {puan} aldınız. Üzülmeyin, bir sonraki sınav için hazırlıklarınıza hemen başlayabiliriz.', active: true },
    { id: 5, title: 'Ödeme Hatırlatma', content: 'Sayın {ogrenci_adi}, {tarih} son ödeme tarihli {tutar} TL tutarında taksitiniz bulunmaktadır. İyi günler dileriz.', active: false },
  ];

  const logs = [
    { id: 101, to: 'Ali Yılmaz', type: 'Ders Hatırlatma (1 Gün)', status: 'delivered', time: '10:30', date: 'Bugün' },
    { id: 102, to: 'Ayşe Kaya', type: 'Sınav Sonucu (Tebrik)', status: 'read', time: '09:15', date: 'Bugün' },
    { id: 103, to: 'Mehmet Demir', type: 'Ders Hatırlatma (2 Saat)', status: 'failed', time: '08:00', date: 'Bugün' },
    { id: 104, to: 'Fatma Şahin', type: 'Ödeme Hatırlatma', status: 'read', time: '16:45', date: 'Dün' },
  ];

  const displayToast = (msg) => {
    setShowToast({ show: true, message: msg });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  const handleManualSend = (e) => {
    e.preventDefault();
    displayToast('Mesaj WhatsApp kuyruğuna eklendi.');
  };

  return (
    <div className="flex flex-col h-full p-6 relative overflow-hidden">
      
      {/* Toast Notification */}
      {showToast.show && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 font-bold flex items-center gap-3 z-[9999] animate-[bounce_0.5s_ease-in-out]">
          <FaCheckDouble className="text-xl" /> {showToast.message}
        </div>
      )}

      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            <FaWhatsapp className="text-emerald-400" />
            <span>İletişim & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Bot Merkezi</span></span>
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-medium">WhatsApp üzerinden otomatik hatırlatmalar ve bildirimler yönetin.</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-500/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse glow-green"></span>
            WhatsApp Bot Aktif
          </div>
        </div>
      </header>

      <div className="flex gap-4 mb-6 border-b border-white/5 pb-2">
        <button 
          onClick={() => setActiveTab('templates')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'templates' ? 'bg-white/10 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <FaRobot /> Otomatik Şablonlar
        </button>
        <button 
          onClick={() => setActiveTab('manual')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'manual' ? 'bg-white/10 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <FaPaperPlane /> Manuel Gönderim
        </button>
        <button 
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'logs' ? 'bg-white/10 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <FaHistory /> Gönderim Geçmişi
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        
        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map(tpl => (
              <div key={tpl.id} className="card-glass rounded-3xl border border-white/5 p-5 shadow-antigravity relative group hover:border-emerald-500/30 transition-all flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-white font-display text-lg">{tpl.title}</h3>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={tpl.active} />
                    <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <div className="bg-[#05050a] p-4 rounded-xl border border-white/5 flex-1 relative overflow-hidden">
                  <FaWhatsapp className="absolute -bottom-4 -right-4 text-6xl text-white/5" />
                  <p className="text-slate-300 text-xs leading-relaxed italic">"{tpl.content}"</p>
                </div>
                <div className="mt-4 flex gap-2">
                  {['{ogrenci_adi}', '{saat}', '{tarih}', '{puan}'].map(tag => (
                    <span key={tag} className="text-[9px] px-2 py-1 bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20 font-mono">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'manual' && (
          <div className="card-glass max-w-2xl mx-auto rounded-3xl border border-white/5 p-8 shadow-antigravity">
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4 font-display flex items-center gap-2">
              <FaPaperPlane className="text-cyan-400" /> Manuel Mesaj Gönder
            </h2>
            <form onSubmit={handleManualSend} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Alıcı (Telefon veya Öğrenci Seçimi)</label>
                <input required type="text" placeholder="Örn: 05XX XXX XX XX veya Öğrenci Adı" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-sm text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Mesaj İçeriği</label>
                <textarea required placeholder="Mesajınızı buraya yazın..." rows="5" className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-sm text-white placeholder-slate-600 outline-none focus:border-cyan-500/30 transition-all font-sans resize-none custom-scrollbar"></textarea>
              </div>
              <div className="flex justify-end pt-4 border-t border-white/5">
                <button type="submit" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 text-sm">
                  <FaPaperPlane /> Gönder
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="card-glass rounded-3xl border border-white/5 overflow-hidden shadow-antigravity">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-white/2 border-b border-white/5 text-slate-400 uppercase tracking-wider font-bold text-xs">
                  <th className="py-3 px-6 w-1/4">Alıcı</th>
                  <th className="py-3 px-6 w-1/4">Mesaj Tipi</th>
                  <th className="py-3 px-6 w-1/4">Tarih / Saat</th>
                  <th className="py-3 px-6 w-1/4 text-center">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logs.map(log => (
                  <tr key={log.id} className="hover:bg-white/2 transition-colors">
                    <td className="py-4 px-6 font-bold text-white">{log.to}</td>
                    <td className="py-4 px-6 text-slate-300">{log.type}</td>
                    <td className="py-4 px-6 text-slate-400 text-xs">
                      <div className="flex items-center gap-1.5"><FaClock /> {log.date}, {log.time}</div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      {log.status === 'read' && <span className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg text-xs font-bold"><FaCheckDouble /> Okundu</span>}
                      {log.status === 'delivered' && <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-500/10 text-slate-400 border border-slate-500/20 rounded-lg text-xs font-bold"><FaCheckDouble className="text-slate-500" /> İletildi</span>}
                      {log.status === 'failed' && <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-bold"><FaExclamationCircle /> İletilemedi</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default Communications;
