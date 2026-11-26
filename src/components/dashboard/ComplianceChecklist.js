'use client';

import React from 'react';
import { useDemo } from '@/context/DemoContext';
import { FileCheck, CheckSquare, Square, Building2, Flag, Lock, Info } from 'lucide-react';

export default function ComplianceChecklist({
  requirements,
  selectedProduct,
  selectedMarket,
}) {
  const { checkedItems, toggleCheckItem, plan, togglePlan } = useDemo();

  // Split requirements by stage
  const dzRequirements = requirements.filter(
    (r) => r.stage_ar === 'تصدير من الجزائر'
  );
  const destRequirements = requirements.filter(
    (r) => r.stage_ar === 'دخول سوق الوصول'
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-emerald-600" />
            قائمة المتطلبات التنظيمية والامتثال
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            مسار التصدير: من{' '}
            <span className="font-bold text-slate-800">الجزائر</span> إلى{' '}
            <span className="font-bold text-emerald-700">{selectedMarket?.country_ar || 'حدد سوقاً'}</span>{' '}
            — لمنتج <span className="font-bold text-slate-800">{selectedProduct?.name_ar}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
            بيانات تجريبية محاكاة - آخر تحديث: 2026-01-15
          </span>
        </div>
      </div>

      {requirements.length === 0 ? (
        <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl border border-slate-200 text-sm">
          لم تُضف متطلبات تفصيلية لهذا المسار في النسخة التجريبية بعد.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: Algerian Requirements */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Flag className="w-4 h-4 text-emerald-600" />
                متطلبات التصدير من الجزائر
              </h3>
              <span className="text-xs bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                {dzRequirements.length} وثائق
              </span>
            </div>

            <div className="space-y-2.5">
              {dzRequirements.map((req, idx) => {
                const isChecked = !!checkedItems[req.id];
                return (
                  <div
                    key={req.id}
                    onClick={() => toggleCheckItem(req.id)}
                    className={`cursor-pointer p-3 rounded-lg border transition-all flex items-start gap-3 bg-white ${
                      isChecked
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 text-slate-400 hover:text-emerald-600 focus:outline-none"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    <div className="flex-1">
                      <span
                        className={`text-sm font-semibold block ${
                          isChecked ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {req.title_ar}
                      </span>
                      {req.details_ar && (
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {req.details_ar}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Destination Market Requirements */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                متطلبات سوق الوصول ({selectedMarket?.country_ar})
              </h3>
              <span className="text-xs bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                {destRequirements.length} متطلبات
              </span>
            </div>

            <div className="space-y-2.5">
              {destRequirements.map((req, idx) => {
                const isChecked = !!checkedItems[req.id];
                const isLocked = plan === 'free' && idx >= 2;

                if (isLocked) {
                  return (
                    <div
                      key={req.id}
                      className="p-3 rounded-lg border border-dashed border-slate-300 bg-white/70 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Lock className="w-4 h-4 text-slate-400" />
                        <span>متطلب متقدم متاح في الباقة الاحترافية التجريبية</span>
                      </div>
                      <button
                        onClick={togglePlan}
                        className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 underline"
                      >
                        معاينة
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={req.id}
                    onClick={() => toggleCheckItem(req.id)}
                    className={`cursor-pointer p-3 rounded-lg border transition-all flex items-start gap-3 bg-white ${
                      isChecked
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 text-slate-400 hover:text-emerald-600 focus:outline-none"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    <div className="flex-1">
                      <span
                        className={`text-sm font-semibold block ${
                          isChecked ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {req.title_ar}
                      </span>
                      {req.details_ar && (
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {req.details_ar}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Checklist instructions note */}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <Info className="w-4 h-4 text-slate-400 shrink-0" />
        <span>
          تأشير المربعات هو لحفظ تقدمك محلياً أثناء إعداد ملف التصدير ولا يغير الوثائق الرسمية.
        </span>
      </div>
    </div>
  );
}
