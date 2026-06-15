import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './layout/Sidebar';

const Layout = () => {
  return (
    <div className="flex h-screen bg-[#050508] bg-dark-grid text-slate-100 antialiased overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
