'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, TrendingUp, CheckCircle } from 'lucide-react';

export default function PreviewCards() {
  const sampleData = [
    {
      product: 'تمور دقلة نور الجزائرية',
      hs: '080410',
      market: 'موريتانيا',
      volume: '9.8 مليون $',
      growth: '+11.2%',
      tag: 'طلب إفريقي متسارع',
    },
    {
      product: 'زيت الزيتون البكر الممتاز',
      hs: '150920',
      market: 'فرنسا',
      volume: '38.7 مليون $',
      growth: '+5.1%',
      tag: 'اتفاق الشراكة الأوروبي',
    },
    {
      product: 'الإسمنت ومواد البناء',
      hs: '252329',
      market: 'السنغال',
      volume: '12.4 مليون $',
      growth: '+7.1%',
      tag: 'معابر برية وبحرية',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              عينات حية
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
              نماذج من الفرص التصديرية المسجلة
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              استكشف كيف تظهر بيانات الطلب والأسواق لعينات من أهم المنتجات الوطنية.
            </p>
          </div>
          <Link
            href="/login"
            className="mt-4 md:mt-0 text-xs font-bold text-emerald-700 hover:text-emerald-800 underline"
          >
            عرض كافة المنتجات في لوحة التحكم ←
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleData.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">
                  HS {item.hs}
                </span>
                <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-4">
                {item.product}
              </h3>

              <div className="space-y-2.5 text-xs border-t border-slate-100 pt-4">
                <div className="flex justify-between text-slate-600">
                  <span>السوق المستهدف:</span>
                  <span className="font-bold text-slate-900">{item.market}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>حجم الاستيراد السنوي:</span>
                  <span className="font-bold text-slate-900">{item.volume}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>معدل نمو الطلب:</span>
                  <span className="font-bold text-emerald-600">{item.growth}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">وثائق الامتثال: متاحة</span>
                <Link
                  href="/login"
                  className="text-xs font-bold text-[#0F2942] hover:text-emerald-600"
                >
                  فحص المسار ←
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
