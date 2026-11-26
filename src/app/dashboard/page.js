'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDemo } from '@/context/DemoContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductSearch from '@/components/dashboard/ProductSearch';
import MarketTable from '@/components/dashboard/MarketTable';
import ComplianceChecklist from '@/components/dashboard/ComplianceChecklist';
import {
  getProducts,
  getTargetMarkets,
  getMarketOpportunities,
  getComplianceRequirements,
} from '@/lib/supabase';
import { Sparkles, FileText, Award, ArrowLeft, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const {
    user,
    selectedProduct,
    setSelectedProduct,
    selectedMarket,
    setSelectedMarket,
    isLoaded,
  } = useDemo();

  // Data states
  const [products, setProducts] = useState([]);
  const [markets, setMarkets] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');

  // Load initial data
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const prods = await getProducts();
      const mrkts = await getTargetMarkets();
      setProducts(prods);
      setMarkets(mrkts);

      // Default selected product and market if none selected
      const defaultProd = prods[0];
      const defaultMrkt = mrkts[0];

      if (!selectedProduct && defaultProd) {
        setSelectedProduct(defaultProd);
      }
      if (!selectedMarket && defaultMrkt) {
        setSelectedMarket(defaultMrkt);
      }

      setIsLoading(false);
    }
    loadData();
  }, []);

  // Update opportunities & requirements when product or market changes
  useEffect(() => {
    async function updateOpportunitiesAndRequirements() {
      if (!selectedProduct) return;
      const opps = await getMarketOpportunities(selectedProduct.id);
      setOpportunities(opps);

      if (selectedMarket) {
        const reqs = await getComplianceRequirements(
          selectedProduct.id,
          selectedMarket.id
        );
        setRequirements(reqs);
      }
    }
    updateOpportunitiesAndRequirements();
  }, [selectedProduct, selectedMarket]);

  // Set default sector based on logged in role if not chosen
  useEffect(() => {
    if (user?.defaultSector && selectedSector === 'all') {
      // You can set the user's preferred sector or keep 'all'
    }
  }, [user]);

  const sectors = Array.from(new Set(products.map((p) => p.sector_ar)));

  const handleSelectProduct = (prod) => {
    setSelectedProduct(prod);
  };

  const handleSelectMarket = (mrkt) => {
    setSelectedMarket(mrkt);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome & Context Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <span>مستكشف الأسواق والفرص التصديرية</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                نسخة تجريبية
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {user ? (
                <span>
                  مرحباً بك، <strong>{user.name}</strong>. استعرض الفرص المتاحة وقوائم الامتثال للمنتجات الوطنية.
                </span>
              ) : (
                <span>تصفح الفرص المتاحة وقوائم الامتثال للمنتجات الجزائرية.</span>
              )}
            </p>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/readiness"
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              <Award className="w-4 h-4 text-emerald-600" />
              <span>تقييم الجاهزية</span>
            </Link>
            <Link
              href="/report"
              className="flex items-center gap-1.5 px-4 py-2 bg-[#0F2942] hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>عرض التقرير الملخص</span>
            </Link>
          </div>
        </div>

        {/* Feature 1: Product Search & Explorer */}
        <ProductSearch
          products={products}
          selectedProduct={selectedProduct}
          onSelectProduct={handleSelectProduct}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedSector={selectedSector}
          setSelectedSector={setSelectedSector}
          sectors={sectors}
        />

        {/* Target Markets Opportunities */}
        <MarketTable
          markets={markets}
          opportunities={opportunities}
          selectedMarket={selectedMarket}
          onSelectMarket={handleSelectMarket}
          selectedProduct={selectedProduct}
        />

        {/* Feature 2: Compliance Checklist */}
        <ComplianceChecklist
          requirements={requirements}
          selectedProduct={selectedProduct}
          selectedMarket={selectedMarket}
        />

        {/* Next Step Banner */}
        <div className="bg-gradient-to-r from-[#0F2942] to-slate-800 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div>
            <h3 className="font-bold text-base mb-1">
              هل ترغب في فحص جاهزية مؤسستك للتصدير؟
            </h3>
            <p className="text-xs text-slate-300">
              أجب عن استبيان الجاهزية المكون من 8 محاور واحصل على تقييم فوري شامل قابل للطباعة.
            </p>
          </div>
          <Link
            href="/readiness"
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-[#0F2942] font-black text-xs rounded-xl shadow-md transition-all shrink-0 flex items-center gap-1.5"
          >
            <span>بدء تقييم الجاهزية</span>
            <ArrowLeft className="w-4 h-4 rtl:rotate-0" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
