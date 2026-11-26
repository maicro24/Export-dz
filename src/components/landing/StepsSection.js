'use client';

import React from 'react';
import { Search, ListChecks, Award } from 'lucide-react';

export default function StepsSection({ benefits }) {
  const icons = [Search, ListChecks, Award];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            ميزات المنصة
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
            كيف تساعدك المنصة في رحلة التصدير؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            ثلاث خطوات متكاملة تختصر عليك أسابيع من البحث والتردد في الإجراءات.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b, i) => {
            const Icon = icons[i] || Search;
            return (
              <div
                key={i}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-8 hover:bg-white hover:border-slate-300 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0F2942] text-emerald-400 flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-emerald-600 mb-1">
                  الميزة 0{i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
