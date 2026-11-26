'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDemo, DEMO_ACCOUNTS } from '@/context/DemoContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DemoAccountCard from '@/components/login/DemoAccountCard';
import PlanToggle from '@/components/login/PlanToggle';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { loginAsDemo } = useDemo();
  const [selectedAccount, setSelectedAccount] = useState(DEMO_ACCOUNTS[0]);

  const handleQuickLogin = (account) => {
    loginAsDemo(account || selectedAccount);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-[#0F2942] flex items-center justify-center font-black text-xl mx-auto mb-3 shadow-md">
              DZ
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              الدخول إلى البيئة التجريبية (Demo)
            </h1>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              هذه نسخة عرض تجريبية تفاعلية لا تتطلب إنشاء حساب حقيقي أو كلمة مرور.
            </p>
          </div>

          {/* Single-Click Instant Entry Button */}
          <div className="mb-6">
            <button
              onClick={() => handleQuickLogin(selectedAccount)}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>دخول فوري كمستخدم تجريبي</span>
              <ArrowLeft className="w-4 h-4 rtl:rotate-0" />
            </button>
          </div>

          {/* Fixed Demo Accounts List */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-3">
              <span>أو اختر أحد الحسابين المحددين مسبقاً:</span>
              <span className="text-[11px] text-emerald-600 font-bold">حسابات جاهزة</span>
            </div>
            <div className="space-y-3">
              {DEMO_ACCOUNTS.map((account) => (
                <DemoAccountCard
                  key={account.id}
                  account={account}
                  isSelected={selectedAccount.id === account.id}
                  onSelect={(acc) => setSelectedAccount(acc)}
                />
              ))}
            </div>
          </div>

          {/* Demo Plan Switcher */}
          <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">
              نوع الباقة التجريبية الافتراضية:
            </div>
            <PlanToggle />
            <p className="text-[11px] text-slate-500 mt-2">
              يمكنك التبديل بين الباقة المجانية والاحترافية في أي وقت من الشريط العلوي لاختبار الميزات المقفلة.
            </p>
          </div>

          {/* Continue Button */}
          <button
            onClick={() => handleQuickLogin(selectedAccount)}
            className="w-full py-3 bg-[#0F2942] hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>المتابعة إلى لوحة التحكم بحساب {selectedAccount.name.split(' - ')[0]}</span>
            <ArrowLeft className="w-4 h-4 rtl:rotate-0" />
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
