import React from 'react';

const StatCard = ({ icon: Icon, value, label, iconColorClass, iconBgClass }) => {
  // Map standard tailwind color inputs to modern glowing dark-mode indicators
  let darkIconBg = 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400';
  let darkGlow = 'group-hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]';
  
  if (iconColorClass?.includes('purple')) {
    darkIconBg = 'bg-purple-500/10 border-purple-500/20 text-purple-400';
    darkGlow = 'group-hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]';
  } else if (iconColorClass?.includes('emerald')) {
    darkIconBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    darkGlow = 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]';
  } else if (iconColorClass?.includes('amber')) {
    darkIconBg = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
    darkGlow = 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.25)]';
  }

  return (
    <div className="card-glass shadow-antigravity p-5 rounded-3xl flex items-center gap-5 hover:shadow-antigravity-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group">
      <div className={`p-4 rounded-2xl border ${darkIconBg} transition-all duration-300 ${darkGlow}`}>
        <Icon className="text-2xl" />
      </div>
      <div>
        <div className="text-3xl font-black text-white font-display leading-tight">{value}</div>
        <div className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-0.5">{label}</div>
      </div>
    </div>
  );
};

export default StatCard;
