'use client';

import React from 'react';
import { User, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DemoAccountCard({ account, onSelect, isSelected }) {
  return (
    <div
      onClick={() => onSelect(account)}
      className={`cursor-pointer rounded-xl p-4 border transition-all ${
        isSelected
          ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20 shadow-md'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0F2942] text-white flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">{account.name}</h3>
            <span className="text-xs text-slate-500 font-mono block mt-0.5">
              {account.email}
            </span>
          </div>
        </div>
        <span
          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
            account.role === 'exporter'
              ? 'bg-blue-100 text-blue-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {account.role === 'exporter' ? 'مصدّر أغذية' : 'محللة تطوير'}
        </span>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>القطاع الافتراضي: {account.defaultSector}</span>
        <span className="font-bold text-emerald-600 flex items-center gap-1">
          {isSelected ? 'تم التحديد' : 'اختر الحساب'}
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </span>
      </div>
    </div>
  );
}
