'use client';

import React from 'react';
import { useDemo } from '@/context/DemoContext';
import { TrendingUp, DollarSign, ShieldAlert, Lock, CheckCircle2, Globe2 } from 'lucide-react';

export default function MarketTable({
  markets,
  opportunities,
  selectedMarket,
  onSelectMarket,
  selectedProduct,
}) {
  const { plan, togglePlan } = useDemo();

  // Combine market info with opportunity metrics
  const marketCards = opportunities.map((opp) => {
    const market = markets.find((m) => m.id === opp.market_id) || {
      country_ar: 'سوق غير محدد',
      region_ar: '',
      agreement_ar: '',
    };
    return {
      ...opp,
      market,
    };
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-emerald-600" />
            الأسواق المستهدفة والفرص التصديرية
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            مؤشرات الطلب وحجم الاستيراد السنوي لمنتج: <span className="font-bold text-slate-800">{selectedProduct?.name_ar}</span>
          </p>
        </div>
        <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-mono">
          {opportunities.length} أسواق متاحة
        </span>
      </div>

      {marketCards.length === 0 ? (
        <div className="p-8 text-center text-slate-400 text-sm">
          لم يتم تحديد فرص تصديرية مسجلة لهذا المنتج بعد.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {marketCards.map((item, index) => {
            const isSelected = selectedMarket?.id === item.market_id;
            // Free plan limits to first 2 markets
            const isLocked = plan === 'free' && index >= 2;

            if (isLocked) {
              return (
                <div
                  key={item.id}
                  className="relative overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 flex flex-col justify-between"
                >
                  <div className="filter blur-sm select-none">
                    <h3 className="font-bold text-slate-700 text-sm">{item.market.country_ar}</h3>
                    <p className="text-xs text-slate-400 mt-1">حجم الاستيراد: $-- مليون</p>
                  </div>
                  <div className="my-3 text-center">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mx-auto mb-2 text-slate-600">
                      <Lock className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 block">
                      سوق إضافي مقفل
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      متاح بالكامل في الباقة الاحترافية
                    </span>
                  </div>
                  <button
                    onClick={togglePlan}
                    className="w-full py-1.5 bg-[#0F2942] hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    فتح في المعاينة التجريبية
                  </button>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                onClick={() => onSelectMarket(item.market)}
                className={`cursor-pointer rounded-xl p-4 transition-all border relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-500/20 shadow-md'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 left-3 text-emerald-600 bg-white rounded-full p-0.5 shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-slate-900 text-base">
                      {item.market.country_ar}
                    </h3>
                  </div>
                  <span className="text-[11px] inline-block bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium mb-3">
                    {item.market.region_ar} • {item.market.agreement_ar || 'علاقات عامة'}
                  </span>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                        حجم الاستيراد:
                      </span>
                      <span className="font-bold text-slate-900">
                        {item.import_volume_musd} مليون $
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        النمو السنوي:
                      </span>
                      <span className="font-bold text-emerald-600">
                        +{item.growth_rate_pct}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                      <span>المنافسة بالسوق:</span>
                      <span
                        className={`font-semibold px-2 py-0.5 rounded text-[10px] ${
                          item.competition_level_ar === 'منخفضة'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.competition_level_ar === 'متوسطة'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.competition_level_ar}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>المصدر: تجريبي</span>
                  <span className="font-semibold text-emerald-600">
                    {isSelected ? 'المحدد حالياً' : 'انقر للاختيار'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
