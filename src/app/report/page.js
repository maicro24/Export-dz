'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ReportBody from '@/components/report/ReportBody';
import { useDemo } from '@/context/DemoContext';
import {
  getProducts,
  getTargetMarkets,
  getMarketOpportunities,
  getComplianceRequirements,
} from '@/lib/supabase';

export default function ReportPage() {
  const { selectedProduct, selectedMarket } = useDemo();

  const [product, setProduct] = useState(selectedProduct);
  const [market, setMarket] = useState(selectedMarket);
  const [opportunity, setOpportunity] = useState(null);
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReportData() {
      setLoading(true);
      const prods = await getProducts();
      const mrkts = await getTargetMarkets();

      const currentProduct = selectedProduct || prods[0];
      const currentMarket = selectedMarket || mrkts[0];

      setProduct(currentProduct);
      setMarket(currentMarket);

      if (currentProduct) {
        const opps = await getMarketOpportunities(currentProduct.id);
        const matchedOpp = opps.find((o) => o.market_id === currentMarket?.id) || opps[0];
        setOpportunity(matchedOpp);

        if (currentMarket) {
          const reqs = await getComplianceRequirements(
            currentProduct.id,
            currentMarket.id
          );
          setRequirements(reqs);
        }
      }
      setLoading(false);
    }

    loadReportData();
  }, [selectedProduct, selectedMarket]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/70">
      <Navbar />

      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            جاري إعداد بيانات التقرير...
          </div>
        ) : (
          <ReportBody
            product={product}
            market={market}
            opportunity={opportunity}
            requirements={requirements}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
