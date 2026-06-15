import React, { useState, useEffect } from 'react';
import { 
  FaPlay, FaVideo, FaCheckCircle, FaUserGraduate, 
  FaCarSide, FaRoute, FaChartLine, FaExclamationCircle, 
  FaWhatsapp, FaPaperPlane, FaClock, FaSearch, FaUser, 
  FaCheckDouble, FaCalendarAlt, FaCogs, FaCircle, FaShieldAlt
} from 'react-icons/fa';
import StatCard from './ui/StatCard';
import MapWidget from './ui/MapWidget';
import { MOCK_VEHICLES, MOCK_STUDENTS } from '../constants/mockData';

const Dashboard = () => {
  const [selectedArac, setSelectedArac] = useState('');
  const [selectedParkur, setSelectedParkur] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Real-time Clock
  const [time, setTime] = useState(new Date().toLocaleTimeString('tr-TR'));
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('tr-TR'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // WhatsApp Interactive Bot Chat State
  const [chats, setChats] = useState([
    { id: 1, sender: "Ahmet Yılmaz", message: "Yarınki ders saatimi onaylıyorum. Teşekkürler!", time: "18:02", isBot: false },
    { id: 2, sender: "Asistan Yapay Zeka", message: "Onayınız alınmıştır Ahmet Bey, iyi dersler dileriz! 🚗", time: "18:02", isBot: true },
    { id: 3, sender: "Ayşe Demir", message: "Teorik sınav yerimi sorgulayabilir misiniz?", time: "18:10", isBot: false },
    { id: 4, sender: "Asistan Yapay Zeka", message: "Ayşe Hanım, sınav yeriniz 'Merkez Sınav Alanı' olarak tanımlanmıştır. Sınav giriş belgenizi Öğrenciler sekmesinden indirebilirsiniz.", time: "18:11", isBot: true },
    { id: 5, sender: "Burak Yücel", message: "Direksiyon dersi için ek seans alabilir miyim?", time: "18:14", isBot: false }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMsg = {
      id: chats.length + 1,
      sender: "Yönetici (Siz)",
      message: newMessage,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      isBot: false
    };

    setChats(prev => [...prev, userMsg]);
    setNewMessage('');
    setIsBotTyping(true);

    // Simulated Intelligent Bot Reply
    setTimeout(() => {
      const botResponses = [
        "SürücüPro Destek: Talebiniz kaydedildi, ilgili eğitmen bilgilendirildi.",
        "SürücüPro Destek: Öğrencinin gelişim dosyası güncellendi. Başarı skoru: %85.",
        "SürücüPro Destek: WhatsApp mesaj şablonu başarıyla adaya iletildi.",
        "SürücüPro Destek: İşlem onaylandı. Sistem veritabanı senkronize edildi."
      ];
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMsg = {
        id: chats.length + 2,
        sender: "Asistan Yapay Zeka",
        message: randomResponse,
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        isBot: true
      };
      
      setChats(prev => [...prev, botMsg]);
      setIsBotTyping(false);
    }, 1500);
  };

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
    { position: [41.0082, 28.9784], popupText: '34 ABC 001 (Otomobil) - Ahmet Yılmaz' },
    { position: [41.0182, 28.9884], popupText: '34 XYZ 999 (Motosiklet) - Burak Yücel' }
  ];

  // Sigortası yaklaşan veya bakımı gelen araçları bulma
  const warnings = MOCK_VEHICLES.map(v => {
    const diff = new Date(v.sigorta_bitis) - new Date('2026-06-15');
    const sigortaDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
    const isBakim = parseInt(v.guncel_km) >= parseInt(v.bakim_km);
    return { ...v, sigortaDays, isBakim };
  }).filter(v => v.sigortaDays <= 15 || v.isBakim);

  return (
    <div className="flex flex-col min-h-screen bg-transparent p-6 md:p-8 space-y-8 select-none">
      
      {/* Cinematic Header / System Telemetry Bar */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 card-glass rounded-3xl shadow-antigravity gap-4 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[100px] bg-gradient-to-l from-cyan-500/10 to-transparent blur-3xl pointer-events-none" />
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 font-display">
            Kontrol Paneli <span className="text-xs bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider font-sans">Canlı İzleme</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">SürücüPro Otonom CRM & Telemetri Yönetim Sistemi</p>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 border border-white/5 text-xs text-slate-300">
            <FaWhatsapp className="text-emerald-400 text-sm animate-pulse" />
            <span>AI WhatsApp Bot:</span>
            <span className="font-bold text-emerald-400">AKTİF</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-bold font-display shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <FaClock className="text-cyan-400 animate-spin-slow" />
            <span>{time}</span>
          </div>
        </div>
      </header>

      {/* Floating Levitating KPI Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard icon={FaUserGraduate} value="124" label="Aktif Aday" iconBgClass="bg-blue-100" iconColorClass="text-blue-600" />
        <StatCard icon={FaCarSide} value={MOCK_VEHICLES.length} label="Toplam Filo" iconBgClass="bg-purple-100" iconColorClass="text-purple-600" />
        <StatCard icon={FaRoute} value="32" label="Bugünkü Seans" iconBgClass="bg-emerald-100" iconColorClass="text-emerald-600" />
        <StatCard icon={FaChartLine} value="%85" label="Ortalama Başarı" iconBgClass="bg-amber-100" iconColorClass="text-amber-600" />
      </section>

      {/* Central Interactive CRM Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Central "Candidate Management" Widget (2 Cols) */}
        <div className="xl:col-span-2 flex flex-col space-y-6">
          <div className="card-glass rounded-3xl p-6 shadow-antigravity border border-white/5 flex flex-col flex-1">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Aday & Öğrenci Yönetimi</h2>
                <p className="text-xs text-slate-400 mt-0.5">Sürücü adaylarının güncel gelişim telemetrisi ve sınav durumları</p>
              </div>
              <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold px-2 py-1 rounded-lg uppercase">Gerçek Zamanlı</span>
            </div>

            {/* List of heavily rounded cards for students */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              {MOCK_STUDENTS.slice(0, 5).map((student) => {
                // Determine step & progress styling based on student's status
                let progressPercent = 75;
                let stepLabel = "Direksiyon Eğitimi";
                let badgeColor = "bg-cyan-500/10 border-cyan-500/20 text-cyan-400";
                
                if (student.durum === 'Mezun') {
                  progressPercent = 100;
                  stepLabel = "Ehliyet Alındı / Mezun";
                  badgeColor = "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
                } else if (student.sinav_tipi === 'Teorik') {
                  progressPercent = 35;
                  stepLabel = "Teorik Sınav Hazırlık";
                  badgeColor = "bg-purple-500/10 border-purple-500/20 text-purple-400";
                } else if (student.durum === 'Pasif') {
                  progressPercent = 10;
                  stepLabel = "Pasif / Beklemede";
                  badgeColor = "bg-red-500/10 border-red-500/20 text-red-400";
                }

                return (
                  <div key={student.id} className="card-glass-light p-5 rounded-2xl hover:border-cyan-500/20 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.15)] hover:-translate-y-0.5 transition-all duration-300 group flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500/10 to-indigo-500/15 border border-white/10 flex items-center justify-center text-cyan-400 font-bold font-display shadow-inner group-hover:scale-105 duration-300 transition-transform">
                        {student.ad.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-white text-base tracking-tight">{student.ad}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] bg-white/5 text-slate-300 border border-white/5 px-2 py-0.5 rounded-md font-mono">{student.tc}</span>
                          <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded-md font-semibold">{student.sinif} Sınıfı</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar & Stage Indicator */}
                    <div className="flex-1 md:max-w-xs flex flex-col">
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="text-slate-400 font-medium">{stepLabel}</span>
                        <span className="font-bold text-white font-mono">{progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-1000"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Quick Metadata Info */}
                    <div className="flex items-center gap-3">
                      <div className="text-right hidden sm:block">
                        <div className="text-xs text-slate-400">Sınav Tipi & Tarihi</div>
                        <div className="text-xs text-slate-200 font-bold mt-0.5 flex items-center justify-end gap-1.5">
                          <FaCalendarAlt className="text-[10px] text-cyan-400" />
                          {student.sinav_tipi} - {student.sinav_tarihi !== '-' ? student.sinav_tarihi : 'Girilmedi'}
                        </div>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${badgeColor} self-start md:self-auto`}>
                        {student.durum}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* WhatsApp Bot & Communications Activity Feed (Frosted Glass) */}
        <div className="card-glass rounded-3xl p-6 shadow-antigravity border border-white/5 flex flex-col h-[600px]">
          <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <FaWhatsapp className="text-lg animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white font-display leading-none">WhatsApp AI Asistanı</h2>
                <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase mt-1 inline-block">Müşteri Feed Akışı</span>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 glow-green animate-pulse" />
          </div>

          {/* Search Contacts */}
          <div className="relative mb-4">
            <FaSearch className="absolute left-3.5 top-3.5 text-slate-500 text-xs" />
            <input 
              type="text" 
              placeholder="Konuşmalarda ara..." 
              className="w-full bg-white/5 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/30 transition-all font-sans" 
            />
          </div>

          {/* Conversation Area */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1.5 scrollbar-thin">
            {chats.map((chat) => (
              <div 
                key={chat.id} 
                className={`flex flex-col max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed border transition-all ${
                  chat.isBot 
                    ? "bg-indigo-950/40 border-indigo-500/10 text-slate-200 self-start rounded-tl-none shadow-[0_4px_15px_rgba(99,102,241,0.05)]" 
                    : "bg-cyan-500/10 border-cyan-500/20 text-white self-end rounded-tr-none shadow-[0_4px_15px_rgba(6,182,212,0.05)]"
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1">
                  <span className={`font-bold ${chat.isBot ? "text-indigo-300" : "text-cyan-300"} text-[10px]`}>
                    {chat.sender}
                  </span>
                  <span className="text-[9px] text-slate-500">{chat.time}</span>
                </div>
                <p>{chat.message}</p>
              </div>
            ))}
            {isBotTyping && (
              <div className="bg-indigo-950/40 border border-indigo-500/10 text-slate-300 self-start rounded-2xl rounded-tl-none p-3 max-w-[80%] flex items-center gap-2 text-xs">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="text-[10px] text-slate-500 ml-1">AI Cevap Hazırlıyor...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSendMessage} className="mt-4 pt-3 border-t border-white/5 flex gap-2">
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Mesaj gönder (Yapay Zeka tetiklenir)..." 
              className="flex-1 bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/30 transition-all font-sans" 
            />
            <button 
              type="submit" 
              className="bg-gradient-to-tr from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white p-3 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer active:scale-95"
            >
              <FaPaperPlane className="text-xs" />
            </button>
          </form>
        </div>
      </div>

      {/* Cockpit / Hardware Control Panel Layout (Bottom Grid) */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Cockpit / Start Session Controls */}
        <div className="card-glass rounded-3xl p-6 shadow-antigravity border border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                <FaCogs className="text-lg animate-spin-slow" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-display">Hızlı Seans Başlatıcı</h2>
                <p className="text-xs text-slate-400 mt-0.5">Otomobil & Motosiklet cihaz bağlantısı ile anlık kayıt modülü</p>
              </div>
            </div>

            {showSuccess && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center gap-3 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                <FaCheckCircle className="text-xl shrink-0" />
                <span className="text-xs font-semibold">Araç telemetrisi aktifleşti. Saniyede 30 kare video kaydı ve sensör analiz motoru başlatıldı!</span>
              </div>
            )}

            <form onSubmit={handleStartSession} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Telemetrik Araç Seçimi</label>
                  <select 
                    value={selectedArac} 
                    onChange={(e) => setSelectedArac(e.target.value)} 
                    required 
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 outline-none focus:border-cyan-500/30 transition-all font-sans cursor-pointer appearance-none hover:bg-white/10"
                  >
                    <option value="" className="bg-[#0b0b14] text-slate-500">-- Araç Seçin --</option>
                    {MOCK_VEHICLES.map(v => (
                      <option key={v.id} value={v.id} className="bg-[#0b0b14] text-slate-300">{v.plaka} - {v.marka} ({v.kategori})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Akıllı Parkur Seçimi</label>
                  <select 
                    value={selectedParkur} 
                    onChange={(e) => setSelectedParkur(e.target.value)} 
                    required 
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 outline-none focus:border-cyan-500/30 transition-all font-sans cursor-pointer appearance-none hover:bg-white/10"
                  >
                    <option value="" className="bg-[#0b0b14] text-slate-500">-- Parkur Seçin --</option>
                    <option value="A1" className="bg-[#0b0b14] text-slate-300">Ana Sınav Güzergahı - A1</option>
                    <option value="A2" className="bg-[#0b0b14] text-slate-300">Alternatif Güzergah - B2</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl flex justify-center items-center gap-2.5 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.55)] cursor-pointer active:scale-98 disabled:opacity-50"
                >
                  <FaVideo className={isSubmitting ? "animate-pulse text-cyan-200" : "text-white"} /> 
                  <span className="font-display tracking-wider uppercase text-xs">{isSubmitting ? 'Bağlantı Kuruluyor...' : 'Otonom Seansı Başlat'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Maintenance Warnings System Panel */}
          <div className="mt-6 pt-5 border-t border-white/5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
              <FaExclamationCircle className="text-amber-400 text-sm" /> Telemetrik Bakım & Sigorta Uyarısı
            </h3>
            <div className="space-y-3.5 max-h-24 overflow-y-auto pr-1">
              {warnings.length === 0 ? (
                <p className="text-xs text-slate-500 italic">Sistem üzerinde herhangi bir kritik araç uyarısı bulunmamaktadır.</p>
              ) : (
                warnings.map(w => (
                  <div key={w.id} className="flex items-center justify-between p-3 rounded-xl border border-red-500/10 bg-red-500/5 hover:bg-red-500/10 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                      <span className="font-bold text-slate-200 text-xs font-mono">{w.plaka}</span>
                      <span className="text-[10px] text-slate-500">({w.marka})</span>
                    </div>
                    <div className="flex gap-2">
                      {w.sigortaDays <= 15 && (
                        <span className="text-[9px] font-bold px-2 py-0.5 bg-red-500/25 border border-red-500/40 text-red-300 rounded-lg">
                          Sigortaya {w.sigortaDays < 0 ? 'Geçti' : `${w.sigortaDays} Gün`}
                        </span>
                      )}
                      {w.isBakim && (
                        <span className="text-[9px] font-bold px-2 py-0.5 bg-amber-500/25 border border-amber-500/40 text-amber-300 rounded-lg">
                          Bakım Zamanı (Km Aşıldı)
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Live GPS Telemetry map component */}
        <div className="card-glass rounded-3xl p-6 shadow-antigravity border border-white/5 flex flex-col min-h-[350px]">
          <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5">
            <div>
              <h2 className="text-lg font-bold text-white font-display">Araç Konum & Canlı Harita</h2>
              <p className="text-xs text-slate-400 mt-0.5">Sinyal gücü yüksek aktif cihazların Leaflet harita önizlemesi</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-md font-bold">2 Aktif</span>
            </div>
          </div>
          <div className="flex-1 rounded-2xl overflow-hidden border border-white/5 shadow-inner relative">
            <MapWidget center={[41.0082, 28.9784]} markers={mapMarkers} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
