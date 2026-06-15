import React from 'react';
import { FaCarSide, FaChartPie, FaUsers, FaVideo, FaMapMarkedAlt, FaCar } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const getMenuClass = (path) => {
    return location.pathname === path
      ? "flex items-center gap-3 p-3 rounded-lg bg-blue-600 text-white cursor-pointer transition-colors w-full"
      : "flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 hover:text-white text-slate-300 cursor-pointer transition-colors w-full";
  };

  return (
    <aside className="w-64 bg-slate-900 flex flex-col h-full">
      <div className="p-6 text-2xl font-bold text-white flex items-center gap-2">
        <FaCarSide className="text-blue-500" />
        Sürücü<span className="text-blue-500">Pro</span>
        <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full align-top">BETA</span>
      </div>
      <nav className="flex-1 mt-6">
        <div className="space-y-2 px-4 flex flex-col">
          <Link to="/" className={getMenuClass('/')}>
            <FaChartPie /> Özet (Dashboard)
          </Link>
          <Link to="/live" className={getMenuClass('/live')}>
            <FaMapMarkedAlt /> Canlı Takip (Yönetim)
          </Link>
          <Link to="/students" className={getMenuClass('/students')}>
            <FaUsers /> Öğrenciler
          </Link>
          <Link to="/vehicles" className={getMenuClass('/vehicles')}>
            <FaCar /> Araçlar & Cihazlar
          </Link>
          <Link to="/videos" className={getMenuClass('/videos')}>
            <FaVideo /> Kayıtlar & Videolar
          </Link>
          <Link to="/review" className={getMenuClass('/review')}>
            <FaVideo className="text-amber-500" /> Hata İnceleme
          </Link>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
