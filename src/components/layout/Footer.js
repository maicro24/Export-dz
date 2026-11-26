import React from 'react';

export default function Footer() {
  const whatsappUrl = 'https://wa.me/213546954695?text=' + encodeURIComponent('السلام عليكم، أرغب في استشارة حول التصدير والبدء في الأسواق الخارجية.');

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 no-print mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-slate-300">ExportEasy DZ (نسخة تجريبية محاكاة - DEMO)</span>
          <p className="mt-1 text-slate-500">
            أداة مصممة لدعم الشركات الجزائرية في اكتشاف فرص التصدير وقوائم الامتثال للمنتجات الوطنية.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-slate-500">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors flex items-center gap-1.5"
          >
            <span>للاستشارة والمساعدة عبر واتساب: 213546954695+</span>
          </a>
          <span>•</span>
          <span>جميع الحقوق محفوظة {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
