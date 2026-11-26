'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import QuestionForm from '@/components/readiness/QuestionForm';
import ScoreCard from '@/components/readiness/ScoreCard';
import { useDemo } from '@/context/DemoContext';
import { calculateReadinessScore } from '@/lib/readinessEngine';
import { Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ReadinessPage() {
  const {
    readinessResult,
    setReadinessResult,
    selectedProduct,
    selectedMarket,
  } = useDemo();

  const handleCalculateScore = (answers) => {
    const result = calculateReadinessScore(answers);
    setReadinessResult({
      ...result,
      answers,
      timestamp: new Date().toISOString(),
    });
  };

  const handleReset = () => {
    setReadinessResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href="/dashboard"
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium"
              >
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                لوحة التحكم
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-xs font-bold text-emerald-700">تقييم الجاهزية</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-emerald-600" />
              <span>تقييم الجاهزية للتصدير</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              تقييم تشخيصي سريع لمؤسستك لمنتج{' '}
              <strong className="text-slate-800">{selectedProduct?.name_ar || 'تمور دقلة نور'}</strong>{' '}
              الموجه إلى سوق{' '}
              <strong className="text-emerald-700">{selectedMarket?.country_ar || 'موريتانيا'}</strong>.
            </p>
          </div>
        </div>

        {/* Conditional View: Questionnaire OR Score Card */}
        {readinessResult ? (
          <ScoreCard result={readinessResult} onReset={handleReset} />
        ) : (
          <QuestionForm onSubmit={handleCalculateScore} />
        )}
      </main>

      <Footer />
    </div>
  );
}
