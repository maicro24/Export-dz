'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function CtaSection({ ctaBox }) {
  return (
    <section className="py-20 bg-[#0F2942] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex p-3 rounded-2xl bg-white/10 text-emerald-400 mb-6">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4">
          {ctaBox.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 font-light">
          {ctaBox.desc}
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#0F2942] font-black text-sm rounded-xl shadow-lg transition-all"
        >
          <span>{ctaBox.button}</span>
          <ArrowLeft className="w-4 h-4 rtl:rotate-0" />
        </Link>
      </div>
    </section>
  );
}
