'use client';

import React from 'react';
import { useDemo } from '@/context/DemoContext';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function PlanToggle() {
  const { plan, togglePlan } = useDemo();

  return (
    <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700 text-xs">
      <button
        type="button"
        onClick={() => plan !== 'free' && togglePlan()}
        className={`px-2.5 py-1 rounded-md transition-all font-medium ${
          plan === 'free'
            ? 'bg-slate-600 text-white shadow-sm'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        باقة تجريبية مجانية
      </button>

      <button
        type="button"
        onClick={() => plan !== 'pro' && togglePlan()}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-bold ${
          plan === 'pro'
            ? 'bg-emerald-500 text-[#0F2942] shadow-sm'
            : 'text-emerald-400 hover:text-emerald-300'
        }`}
      >
        <Sparkles className="w-3 h-3" />
        الباقة الاحترافية
      </button>
    </div>
  );
}
