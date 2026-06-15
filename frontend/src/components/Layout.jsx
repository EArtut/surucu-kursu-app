import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './layout/Sidebar';

const Layout = () => {
  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
