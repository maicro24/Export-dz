'use client';

import React from 'react';
import Link from 'next/link';
import { useDemo } from '@/context/DemoContext';
import { Printer, ArrowRight, ShieldCheck, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ReportBody({
  product,
  market,
  opportunity,
  requirements,
}) {
  const { readinessResult, checkedItems } = useDemo();

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const dzRequirements = requirements.filter(
    (r) => r.stage_ar === 'تصدير من الجزائر'
  );
  const destRequirements = requirements.filter(
    (r) => r.stage_ar === 'دخول سوق الوصول'
  );

  const completedDzCount = dzRequirements.filter((r) => !!checkedItems[r.id]).length;
  const completedDestCount = destRequirements.filter((r) => !!checkedItems[r.id]).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top action bar (hidden during print) */}
      <div className="no-print flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          العودة إلى لوحة التحكم
        </Link>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-[#0F2942] hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow-sm transition-colors"
        >
          <Printer className="w-4 h-4" />
          طباعة التقرير / حفظ PDF
        </button>
      </div>

      {/* Main Printable Document */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-10 shadow-sm card-print">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-8 rounded bg-[#0F2942] text-white flex items-center justify-center font-black text-sm">
                DZ
              </span>
              <span className="font-black text-lg text-slate-900">
                ExportEasy DZ
              </span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              تقرير ملخص الجاهزية والفرص التصديرية
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              وثيقة استرشادية مبنية على البيانات التجريبية المحاكاة لعام 2026
            </p>
          </div>

          <div className="text-left sm:text-right text-xs text-slate-500 space-y-1">
            <div>تاريخ الإصدار: {new Date().toLocaleDateString('ar-DZ')}</div>
            <div className="text-emerald-700 font-bold">الحالة: تقرير جاهز للمعاينة</div>
            <div className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              نسخة تجريبية (DEMO)
            </div>
          </div>
        </div>

        {/* Product & Route Meta */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <div>
            <span className="text-slate-400 block mb-1">المنتج الوطني:</span>
            <span className="font-bold text-slate-900">{product?.name_ar || 'تمور دقلة نور'}</span>
          </div>
          <div>
            <span className="text-slate-400 block mb-1">الرمز الجمركي (HS):</span>
            <span className="font-mono font-bold text-slate-900">{product?.hs_code || '080410'}</span>
          </div>
          <div>
            <span className="text-slate-400 block mb-1">سوق الوصول:</span>
            <span className="font-bold text-emerald-700">{market?.country_ar || 'موريتانيا'}</span>
          </div>
          <div>
            <span className="text-slate-400 block mb-1">الاتفاقية التجارية:</span>
            <span className="font-semibold text-slate-700">{market?.agreement_ar || 'تعاون ثنائي'}</span>
          </div>
        </div>

        {/* Section 1: Market Demand Snapshot */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-600" />
            1. مؤشرات الطلب بالسوق المستهدف
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 rounded-lg border border-slate-200 bg-white">
              <span className="text-slate-500 block mb-1">حجم الاستيراد السنوي:</span>
              <span className="text-base font-bold text-slate-900">
                {opportunity?.import_volume_musd || '9.8'} مليون دولار
              </span>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 bg-white">
              <span className="text-slate-500 block mb-1">معدل النمو السنوي:</span>
              <span className="text-base font-bold text-emerald-600">
                +{opportunity?.growth_rate_pct || '11.2'}%
              </span>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 bg-white">
              <span className="text-slate-500 block mb-1">مستوى المنافسة:</span>
              <span className="text-base font-bold text-slate-800">
                {opportunity?.competition_level_ar || 'منخفضة'}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Readiness Evaluation Result */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            2. نتيجة تقييم الجاهزية للتصدير
          </h2>
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">معدل الجاهزية المحسوب:</div>
              <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                {readinessResult?.scorePct ?? 72}%
              </div>
              <div className="text-xs font-bold text-emerald-700 mt-0.5">
                {readinessResult?.level || 'جاهزية متوسطة للتصدير'}
              </div>
            </div>
            <div className="text-xs text-slate-600 max-w-sm">
              {readinessResult?.gaps?.length ? (
                <span>
                  تم تحديد <strong>{readinessResult.gaps.length} فجوات</strong> ينصح باستكمالها قبل الشحن (خاصة المتعلقة بالشهادات والتغليف الدولي).
                </span>
              ) : (
                <span>الشركة مؤهلة ومستوفية لجميع محاور التقييم الأساسية.</span>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Compliance Checklist Summary */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            3. حالة المستندات والامتثال التنظيمي
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <div className="flex justify-between font-bold text-slate-900 mb-2">
                <span>متطلبات الجزائر:</span>
                <span className="text-emerald-700">{completedDzCount} من {dzRequirements.length} منجزة</span>
              </div>
              <ul className="space-y-1.5 text-slate-600">
                {dzRequirements.map((r) => (
                  <li key={r.id} className="flex items-center gap-2">
                    <span className={checkedItems[r.id] ? 'text-emerald-600' : 'text-slate-300'}>
                      ●
                    </span>
                    <span className={checkedItems[r.id] ? 'line-through text-slate-400' : ''}>
                      {r.title_ar}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <div className="flex justify-between font-bold text-slate-900 mb-2">
                <span>متطلبات {market?.country_ar || 'سوق الوصول'}:</span>
                <span className="text-blue-700">{completedDestCount} من {destRequirements.length} منجزة</span>
              </div>
              <ul className="space-y-1.5 text-slate-600">
                {destRequirements.map((r) => (
                  <li key={r.id} className="flex items-center gap-2">
                    <span className={checkedItems[r.id] ? 'text-emerald-600' : 'text-slate-300'}>
                      ●
                    </span>
                    <span className={checkedItems[r.id] ? 'line-through text-slate-400' : ''}>
                      {r.title_ar}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Section 4: Recommended Next Steps */}
        <div className="border-t border-slate-200 pt-6">
          <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            4. الخطوات العملية الموصى بها
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700 leading-relaxed">
            <li>التواصل مع الغرفة الجزائرية للتجارة والصناعة (CACI) لاستخراج شهادة المنشأ الرسمية.</li>
            <li>إجراء تحاليل الجودة والمطابقة بالمخابر المعتمدة واستصدار الشهادة الصحية النباتية.</li>
            <li>التأكد من مطابقة بطاقة البيانات والوسم للغة وقوانين البلد المستورد.</li>
            <li>تنسيق عقد الشحن مع وكيل نقل معتمد وتحديد شروط الدفع والتوطين البنكي.</li>
          </ol>
        </div>

        {/* Disclaimer Footer in Print */}
        <div className="mt-10 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400">
          هذا التقرير هو نموذج تجريبي محاكاة صادر عن منصة ExportEasy DZ — لا يعد وثيقة إدارية أو جمركية رسمية.
        </div>
      </div>
    </div>
  );
}
