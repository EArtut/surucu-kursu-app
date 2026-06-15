import React from 'react';
import { FaCarSide, FaChartPie, FaUsers, FaVideo, FaMapMarkedAlt, FaCar, FaExclamationTriangle, FaUserTie, FaWhatsapp } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const getMenuClass = (path) => {
    const isActive = location.pathname === path;
    return isActive
      ? "flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500/15 to-indigo-500/10 text-white border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 relative group cursor-pointer w-full font-medium"
      : "flex items-center gap-3 px-4 py-3 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/3 hover:text-white text-slate-400 transition-all duration-200 cursor-pointer w-full";
  };

  const getSubMenuClass = (path) => {
    const isActive = location.pathname === path;
    return isActive
      ? "flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/5 text-white border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300 relative group cursor-pointer w-[calc(100%-1.5rem)] text-xs ml-6 font-medium"
      : "flex items-center gap-2 px-3 py-2 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/2 hover:text-white text-slate-500 transition-all duration-200 cursor-pointer w-[calc(100%-1.5rem)] text-xs ml-6";
  };

  return (
    <aside className="w-72 flex flex-col h-[calc(100vh-2rem)] m-4 mr-2 card-glass rounded-3xl overflow-hidden shadow-antigravity select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-white/5 flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-pulse">
            <FaCarSide className="text-xl text-white" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5 font-display">
              Sürücü<span className="text-cyan-400">Pro</span>
            </div>
            <div className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">CRM & TELEMETRİ</div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 mt-6 px-4 space-y-2.5 overflow-y-auto">
        <Link to="/" className={getMenuClass('/')}>
          <FaChartPie className={`${location.pathname === '/' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>Özet (Dashboard)</span>
          {location.pathname === '/'}
        </Link>

        <Link to="/live" className={getMenuClass('/live')}>
          <FaMapMarkedAlt className={`${location.pathname === '/live' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>Canlı Takip (Yönetim)</span>
          {location.pathname === '/live'}
        </Link>

        <Link to="/students" className={getMenuClass('/students')}>
          <FaUsers className={`${location.pathname === '/students' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>Öğrenciler</span>
          {location.pathname === '/students'}
        </Link>

        <Link to="/instructors" className={getMenuClass('/instructors')}>
          <FaUserTie className={`${location.pathname === '/instructors' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>Eğitmenler</span>
          {location.pathname === '/instructors'}
        </Link>

        <Link to="/vehicles" className={getMenuClass('/vehicles')}>
          <FaCar className={`${location.pathname === '/vehicles' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>Araçlar & Cihazlar</span>
          {location.pathname === '/vehicles'}
        </Link>

        <div className="flex flex-col gap-1.5">
          <Link to="/videos" className={getMenuClass('/videos')}>
            <FaVideo className={`${location.pathname === '/videos' ? 'text-cyan-400' : 'text-slate-400'}`} />
            <span>Kayıtlar & Videolar</span>
            {location.pathname === '/videos'}
          </Link>
        </div>

        <Link to="/communications" className={getMenuClass('/communications')}>
          <FaWhatsapp className={`${location.pathname === '/communications' ? 'text-cyan-400' : 'text-slate-400'}`} />
          <span>İletişim & Bot</span>
          {location.pathname === '/communications'}
        </Link>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/5 text-center">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 glow-green animate-pulse" />
            <span className="text-xs font-semibold text-slate-300">Sistem Çevrimiçi</span>
          </div>
          <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-md font-bold font-display">v2.4</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
