'use client';

import React from 'react';
import { Search, Filter, AlertCircle } from 'lucide-react';

export default function ProductSearch({
  products,
  selectedProduct,
  onSelectProduct,
  searchQuery,
  setSearchQuery,
  selectedSector,
  setSelectedSector,
  sectors,
}) {
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name_ar.includes(searchQuery) || p.hs_code.includes(searchQuery);
    const matchesSector =
      !selectedSector || selectedSector === 'all' || p.sector_ar === selectedSector;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم المنتج (مثال: تمور) أو رمز HS (مثال: 080410)..."
            className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Sector Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            القطاع:
          </span>
          <button
            type="button"
            onClick={() => setSelectedSector('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              !selectedSector || selectedSector === 'all'
                ? 'bg-[#0F2942] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            الكل
          </button>
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              onClick={() => setSelectedSector(sector)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedSector === sector
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>

      {/* Product Selection Pills */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="text-xs font-medium text-slate-500 mb-2">
          المنتجات المتوفرة في النسخة التجريبية:
        </div>
        {filteredProducts.length === 0 ? (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-sm">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>لا توجد منتجات مطابقة لبحثك حالياً. جرّب اختيار أحد النماذج المقترحة:</span>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSector('all');
              }}
              className="underline font-bold mr-1 hover:text-amber-950"
            >
              إعادة تعيين البحث
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {filteredProducts.map((p) => {
              const isSelected = selectedProduct?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-900 border-emerald-600 font-bold shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <span>{p.name_ar}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                      isSelected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {p.hs_code}
                  </span>
                  {p.is_restricted_dz && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-1 rounded">
                      تحقق مسبق
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
