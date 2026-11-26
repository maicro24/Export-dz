import { createClient } from '@supabase/supabase-js';
import {
  mockProducts,
  mockMarkets,
  mockOpportunities,
  mockComplianceRequirements,
} from './mockData';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create Supabase client only if credentials exist
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Graceful fetchers with fallback to mock data
export async function getProducts() {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to mock products:', e);
    }
  }
  return mockProducts;
}

export async function getTargetMarkets() {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('target_markets').select('*');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to mock markets:', e);
    }
  }
  return mockMarkets;
}

export async function getMarketOpportunities(productId) {
  if (supabase) {
    try {
      let query = supabase.from('market_opportunities').select('*');
      if (productId) query = query.eq('product_id', productId);
      const { data, error } = await query;
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to mock opportunities:', e);
    }
  }
  if (!productId) return mockOpportunities;
  return mockOpportunities.filter((item) => item.product_id === productId);
}

export async function getComplianceRequirements(productId, marketId) {
  if (supabase) {
    try {
      let query = supabase.from('compliance_requirements').select('*');
      if (productId) query = query.eq('product_id', productId);
      if (marketId) query = query.eq('market_id', marketId);
      const { data, error } = await query;
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to mock requirements:', e);
    }
  }
  return mockComplianceRequirements.filter((req) => {
    const matchProduct = !productId || req.product_id === productId;
    const matchMarket = !marketId || req.market_id === marketId;
    return matchProduct && matchMarket;
  });
}
