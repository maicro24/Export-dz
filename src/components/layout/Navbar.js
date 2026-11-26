'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDemo } from '@/context/DemoContext';
import PlanToggle from '@/components/login/PlanToggle';
import { Globe, User, LogOut, FileText, CheckCircle2 } from 'lucide-react';

export default function Navbar() {
  const { user, logout, plan } = useDemo();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F2942] text-white shadow-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-xl text-[#0F2942] shadow-sm">
            DZ
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-wide group-hover:text-emerald-400 transition-colors">
              ExportEasy DZ
            </span>
            <span className="text-xs text-slate-300">بوابة التصدير الجزائرية</span>
          </div>
        </Link>

        {/* Navigation Links for Authenticated Users */}
        {user && (
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/dashboard"
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === '/dashboard'
                  ? 'bg-white/10 text-emerald-400'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              مستكشف الأسواق
            </Link>
            <Link
              href="/readiness"
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === '/readiness'
                  ? 'bg-white/10 text-emerald-400'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              تقييم الجاهزية
            </Link>
            <Link
              href="/report"
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === '/report'
                  ? 'bg-white/10 text-emerald-400'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              التقرير الملخص
            </Link>
          </nav>
        )}

        {/* User Status / Plan / Auth Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Plan Switcher Badge */}
              <div className="hidden sm:block">
                <PlanToggle />
              </div>

              {/* User Identity Chip */}
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 text-sm">
                <User className="w-4 h-4 text-emerald-400" />
                <span className="font-medium text-slate-100 max-w-[150px] truncate">
                  {user.name.split(' - ')[0]}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                title="تسجيل الخروج من الجلسة التجريبية"
                className="p-2 text-slate-300 hover:text-rose-400 hover:bg-white/10 rounded-full transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="text-sm font-medium text-slate-200 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/5 transition-colors"
              >
                دخول تجريبي
              </Link>
              <Link
                href="/login"
                className="text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-[#0F2942] px-4 py-2 rounded-lg transition-colors shadow-sm"
              >
                ابدأ الآن مجاناً
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
