'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Fixed Demo Accounts from PROJECT_SPEC.md Section 5
export const DEMO_ACCOUNTS = [
  {
    id: 'user-1',
    email: 'kamel.demo@exporteasydz.local',
    password: 'DemoPass123!',
    role: 'exporter',
    name: 'كريم بن علي - مدير التصدير',
    defaultSector: 'الصناعات الغذائية والفلاحية',
  },
  {
    id: 'user-2',
    email: 'sarah.demo@exporteasydz.local',
    password: 'DemoPass123!',
    role: 'analyst',
    name: 'سارة منصور - مسؤولة تطوير الأعمال',
    defaultSector: 'مواد البناء',
  },
];

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [user, setUser] = useState(null);
  // plan: 'free' or 'pro'
  const [plan, setPlan] = useState('free');
  // selected product and country for dashboard and report
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedMarket, setSelectedMarket] = useState(null);
  // local checklist checked state: { [reqId]: boolean }
  const [checkedItems, setCheckedItems] = useState({});
  // readiness results: { scorePct, level, gaps, answers }
  const [readinessResult, setReadinessResult] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('exportdz_user');
      const savedPlan = localStorage.getItem('exportdz_plan');
      const savedProduct = localStorage.getItem('exportdz_product');
      const savedMarket = localStorage.getItem('exportdz_market');
      const savedChecked = localStorage.getItem('exportdz_checked');
      const savedReadiness = localStorage.getItem('exportdz_readiness');

      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedPlan) setPlan(savedPlan);
      if (savedProduct) setSelectedProduct(JSON.parse(savedProduct));
      if (savedMarket) setSelectedMarket(JSON.parse(savedMarket));
      if (savedChecked) setCheckedItems(JSON.parse(savedChecked));
      if (savedReadiness) setReadinessResult(JSON.parse(savedReadiness));
    } catch (e) {
      console.warn('Could not load session from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (user) {
        localStorage.setItem('exportdz_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('exportdz_user');
      }
      localStorage.setItem('exportdz_plan', plan);
      if (selectedProduct) {
        localStorage.setItem('exportdz_product', JSON.stringify(selectedProduct));
      }
      if (selectedMarket) {
        localStorage.setItem('exportdz_market', JSON.stringify(selectedMarket));
      }
      localStorage.setItem('exportdz_checked', JSON.stringify(checkedItems));
      if (readinessResult) {
        localStorage.setItem('exportdz_readiness', JSON.stringify(readinessResult));
      }
    } catch (e) {
      console.warn('Could not save session to localStorage', e);
    }
  }, [user, plan, selectedProduct, selectedMarket, checkedItems, readinessResult, isLoaded]);

  const loginAsDemo = (account = DEMO_ACCOUNTS[0]) => {
    setUser(account);
  };

  const logout = () => {
    setUser(null);
    setSelectedProduct(null);
    setSelectedMarket(null);
    setCheckedItems({});
    setReadinessResult(null);
    localStorage.clear();
  };

  const togglePlan = () => {
    setPlan((prev) => (prev === 'free' ? 'pro' : 'free'));
  };

  const toggleCheckItem = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <DemoContext.Provider
      value={{
        user,
        plan,
        setPlan,
        togglePlan,
        loginAsDemo,
        logout,
        selectedProduct,
        setSelectedProduct,
        selectedMarket,
        setSelectedMarket,
        checkedItems,
        toggleCheckItem,
        readinessResult,
        setReadinessResult,
        isLoaded,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
}
