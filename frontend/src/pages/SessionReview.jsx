import React, { useState, useRef } from 'react';
import { FaPlay, FaExclamationTriangle } from 'react-icons/fa';
import { MOCK_ERRORS } from '../constants/mockData';

const SessionReview = () => {
  const videoRef = useRef(null);
  const [activeError, setActiveError] = useState(null);

  const jumpToTime = (saniye, id) => {
    if (videoRef.current) {
      videoRef.current.currentTime = saniye;
      videoRef.current.play();
    }
    setActiveError(id);
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Eğitmen Görünümü (Hata İnceleme)</h1>
        <p className="text-slate-500 mt-1">Sunucunun (Hata Motoru) tespit ettiği sensör bazlı hataları video arşivinden (S3) doğrulayın.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col">
          <div className="flex-1 bg-black rounded-xl overflow-hidden relative">
            <video ref={videoRef} controls className="w-full h-full object-cover" src="https://www.w3schools.com/html/mov_bbb.mp4">
              Tarayıcınız video desteklemiyor.
            </video>
          </div>
          <div className="mt-4 flex gap-4 items-center px-2">
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm font-semibold">Seans: #S-9942</div>
            <div className="px-3 py-1 bg-slate-100 text-slate-600 rounded text-sm">Öğrenci: Test Öğrencisi 1</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-[600px]">
          <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-4 flex items-center gap-2">
            <FaExclamationTriangle className="text-amber-500" /> Tespit Edilen Hatalar
          </h2>
          <div className="overflow-y-auto pr-2 space-y-3 flex-1">
            {MOCK_ERRORS.map(err => (
              <div 
                key={err.id}
                onClick={() => jumpToTime(err.saniye, err.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${activeError === err.id ? 'ring-2 ring-blue-500 shadow-md' : 'hover:bg-slate-50'} ${err.type === 'danger' ? 'border-red-200 bg-red-50/50' : 'border-amber-200 bg-amber-50/50'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-800">{err.tip}</span>
                  <span className="bg-slate-800 text-white text-xs px-2 py-1 rounded font-mono">{err.zaman}</span>
                </div>
                <p className="text-sm text-slate-600">{err.desc}</p>
                <button className="mt-3 text-xs font-semibold text-blue-600 flex items-center gap-1 hover:text-blue-800">
                  <FaPlay /> Bu anı izle
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
            * Beta sürümünde sadece sensör ve GPS (Haversine) tabanlı hatalar motor tarafından tespit edilmektedir. Davranışsal analizler ileriki sürümlerde eklenecektir.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionReview;
