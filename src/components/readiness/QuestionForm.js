'use client';

import React, { useState } from 'react';
import { readinessQuestions } from '@/lib/readinessEngine';
import { HelpCircle, CheckCircle, AlertTriangle, XCircle, ArrowLeft } from 'lucide-react';

export default function QuestionForm({ onSubmit }) {
  // answers: { [qId]: 'yes' | 'partial' | 'no' }
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');

  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / readinessQuestions.length) * 100);

  const handleSelect = (qId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answeredCount < readinessQuestions.length) {
      setError('يرجى الإجابة على جميع الأسئلة المطلوبة (8 أسئلة) لحساب الجاهزية بدقة.');
      return;
    }
    onSubmit(answers);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Progress Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="font-bold text-slate-700">
            اكتمال الإجابات ({answeredCount} من {readinessQuestions.length})
          </span>
          <span className="font-mono font-bold text-emerald-600">{progressPct}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {readinessQuestions.map((q, index) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className={`p-5 rounded-xl border transition-all ${
                selected
                  ? 'bg-white border-slate-300 shadow-sm'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                  السؤال {index + 1}: {q.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">12.5 نقطة</span>
              </div>

              <h3 className="font-bold text-slate-900 text-sm mb-1">{q.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {q.question}
              </p>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelect(q.id, 'yes')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                    selected === 'yes'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  نعم، مكتمل بالكامل
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect(q.id, 'partial')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                    selected === 'partial'
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-700'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  جزئياً / قيد التنفيذ
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect(q.id, 'no')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                    selected === 'no'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50 hover:text-rose-700'
                  }`}
                >
                  <XCircle className="w-4 h-4" />
                  لا، غير متوفر حالياً
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3 bg-[#0F2942] hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md transition-all"
        >
          <span>احسب درجة الجاهزية</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
