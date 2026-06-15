import React, { useState } from 'react';
import { FaCloudUploadAlt, FaEdit, FaTrash, FaPlayCircle } from 'react-icons/fa';
import { MOCK_VIDEOS } from '../constants/mockData';

const Videos = () => {
  const [videos] = useState(MOCK_VIDEOS);

  return (
    <div className="flex flex-col h-full bg-slate-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Kayıtlar & Videolar</h1>
          <p className="text-slate-500 mt-1">S3 arşivindeki seans videolarını yönetin.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow transition-all flex items-center gap-2">
          <FaCloudUploadAlt /> Manuel Video Yükle
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {videos.map(vid => (
          <div key={vid.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
            <div className="h-40 bg-slate-800 relative flex items-center justify-center">
              <FaPlayCircle className="text-5xl text-white opacity-50 group-hover:opacity-100 transition-opacity cursor-pointer" />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {vid.sure}
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg">{vid.seans}</h3>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${vid.durum === 'İşlendi' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {vid.durum}
                </span>
              </div>
              <p className="text-slate-600 text-sm mb-1"><span className="font-medium text-slate-500">Öğrenci:</span> {vid.ogrenci}</p>
              <p className="text-slate-600 text-sm mb-4"><span className="font-medium text-slate-500">Tarih:</span> {vid.tarih}</p>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <span className="text-slate-400 text-sm">{vid.boyut}</span>
                <div className="flex gap-3">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors"><FaEdit /></button>
                  <button className="text-slate-400 hover:text-red-600 transition-colors"><FaTrash /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
