import React from 'react';

const StatCard = ({ icon: Icon, value, label, iconColorClass, iconBgClass }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className={`p-4 rounded-xl ${iconBgClass} ${iconColorClass}`}>
        <Icon className="text-2xl" />
      </div>
      <div>
        <div className="text-3xl font-black text-slate-800">{value}</div>
        <div className="text-sm font-medium text-slate-500">{label}</div>
      </div>
    </div>
  );
};

export default StatCard;
