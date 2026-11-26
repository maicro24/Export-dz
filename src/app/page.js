'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/landing/HeroSection';
import StepsSection from '@/components/landing/StepsSection';
import PreviewCards from '@/components/landing/PreviewCards';
import FaqSection from '@/components/landing/FaqSection';
import CtaSection from '@/components/landing/CtaSection';
import { copyVersions } from '@/lib/copyVersions';
import { Sparkles } from 'lucide-react';

export default function LandingPage() {
  // Toggle between Copy Version 1 and Version 2
  const [version, setVersion] = useState('v1');
  const copy = copyVersions[version];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Version Selector for the Reviewer/User */}
      <div className="bg-slate-900 text-white py-1.5 px-4 text-xs flex items-center justify-center gap-3 border-b border-slate-800 no-print">
        <span className="text-slate-400 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          نسخة النصوص (Website Copy):
        </span>
        <button
          onClick={() => setVersion('v1')}
          className={`px-2.5 py-0.5 rounded font-bold transition-all ${
            version === 'v1'
              ? 'bg-emerald-500 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          الإصدار 1 (مباشر ومحفّز)
        </button>
        <span className="text-slate-600">|</span>
        <button
          onClick={() => setVersion('v2')}
          className={`px-2.5 py-0.5 rounded font-bold transition-all ${
            version === 'v2'
              ? 'bg-emerald-500 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          الإصدار 2 (مؤسساتي واستراتيجي)
        </button>
      </div>

      <main className="flex-1">
        <HeroSection copy={copy} />
        <StepsSection benefits={copy.benefits} />
        <PreviewCards />
        <FaqSection faqs={copy.faqs} title={copy.faqTitle} />
        <CtaSection ctaBox={copy.ctaBox} />
      </main>

      <Footer />
    </div>
  );
}
