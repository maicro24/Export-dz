'use client';

import React from 'react';
import Link from 'next/link';
import { Award, AlertCircle, ArrowLeft, RotateCcw, FileText } from 'lucide-react';

export default function ScoreCard({ result, onReset }) {
  const { scorePct, level, gaps } = result;

  return (
    <div className="space-y-6">
      {/* Score Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm text-center">
        <div className="inline-flex p-4 rounded-full bg-slate-50 border border-slate-100 mb-4">
          <Award className="w-12 h-12 text-emerald-600" />
        </div>

        <div className="text-4xl md:text-5xl font-black text-slate-900 font-mono tracking-tight mb-2">
          {scorePct}%
        </div>

        <div
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border mb-4 ${
            scorePct >= 80
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : scorePct >= 50
              ? 'bg-amber-50 text-amber-800 border-amber-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {level}
        </div>

        <p className="max-w-md mx-auto text-xs text-slate-600 leading-relaxed mb-6">
          تم احتساب النتيجة بناءً على المعايير الثمانية المعتمدة في التقييم التجريبي للجاهزية التصديرية.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/report"
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
          >
            <FileText className="w-4 h-4" />
            إنشاء تقرير التصدير الملخص
          </Link>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            إعادة التقييم
          </button>
        </div>
      </div>

      {/* Gaps and Recommendations */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            الفجوات والتوصيات المباشرة ({gaps.length})
          </h3>
          <span className="text-xs text-slate-400">خطة العمل المقترحة</span>
        </div>

        {gaps.length === 0 ? (
          <div className="p-4 bg-emerald-50 rounded-xl text-emerald-800 text-xs font-medium">
            تهانينا! استوفيت جميع متطلبات الجاهزية الأساسية المحددة في هذا التقييم.
          </div>
        ) : (
          <div className="space-y-3">
            {gaps.map((gap) => (
              <div
                key={gap.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {gap.title}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        gap.status === 'غير مكتمل'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {gap.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {gap.recommendation}
                  </p>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0 font-medium">
                  مجال: {gap.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
