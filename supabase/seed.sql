-- ============================================================
-- ExportEasyDZ Demo Schema
-- File: supabase/seed.sql
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor > New Query)
-- ============================================================

-- 1. Products
CREATE TABLE IF NOT EXISTS products (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hs_code       VARCHAR(10) NOT NULL,
  name_ar       TEXT NOT NULL,
  sector_ar     TEXT NOT NULL,
  is_restricted_dz BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- 2. Target Markets
CREATE TABLE IF NOT EXISTS target_markets (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  country_ar    TEXT NOT NULL,
  region_ar     TEXT NOT NULL,
  agreement_ar  TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- 3. Market Opportunities
CREATE TABLE IF NOT EXISTS market_opportunities (
  id                  UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  market_id           UUID NOT NULL REFERENCES target_markets(id) ON DELETE CASCADE,
  import_volume_musd  NUMERIC(10,2) NOT NULL,
  growth_rate_pct     NUMERIC(5,2) NOT NULL,
  competition_level_ar TEXT NOT NULL,
  source_label_ar     TEXT DEFAULT 'بيانات تجريبية محاكاة',
  updated_at          TIMESTAMPTZ DEFAULT now(),
  UNIQUE (product_id, market_id)
);

-- 4. Compliance Requirements
CREATE TABLE IF NOT EXISTS compliance_requirements (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id      UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  market_id       UUID NOT NULL REFERENCES target_markets(id) ON DELETE CASCADE,
  stage_ar        TEXT NOT NULL CHECK (stage_ar IN ('تصدير من الجزائر', 'دخول سوق الوصول')),
  title_ar        TEXT NOT NULL,
  details_ar      TEXT,
  source_label_ar TEXT DEFAULT 'بيانات تجريبية محاكاة - تحديث 2026-01-15',
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE target_markets ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE compliance_requirements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on products" ON products FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on target_markets" ON target_markets FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on market_opportunities" ON market_opportunities FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on compliance_requirements" ON compliance_requirements FOR SELECT TO anon USING (true);

-- Seed Products
INSERT INTO products (id, hs_code, name_ar, sector_ar, is_restricted_dz) VALUES
  ('a1000000-0000-0000-0000-000000000001', '080410', 'تمور دقلة نور', 'الصناعات الغذائية والفلاحية', FALSE),
  ('a1000000-0000-0000-0000-000000000002', '150920', 'زيت الزيتون البكر', 'الصناعات الغذائية والفلاحية', FALSE),
  ('a1000000-0000-0000-0000-000000000003', '200290', 'معجون الطماطم', 'الصناعات الغذائية والفلاحية', FALSE),
  ('a1000000-0000-0000-0000-000000000004', '190219', 'الكسكس والمعجنات الغذائية', 'الصناعات الغذائية والفلاحية', FALSE),
  ('a1000000-0000-0000-0000-000000000005', '252329', 'الإسمنت والجبس ومواد البناء', 'مواد البناء', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Seed Target Markets
INSERT INTO target_markets (id, country_ar, region_ar, agreement_ar) VALUES
  ('b2000000-0000-0000-0000-000000000001', 'موريتانيا', 'إفريقيا', 'تعاون ثنائي ومعابر برية'),
  ('b2000000-0000-0000-0000-000000000002', 'السنغال', 'غرب إفريقيا', 'توسع تجاري إقليمي'),
  ('b2000000-0000-0000-0000-000000000003', 'فرنسا', 'أوروبا', 'اتفاق الشراكة'),
  ('b2000000-0000-0000-0000-000000000004', 'الإمارات العربية المتحدة', 'الشرق الأوسط', 'تعاون اقتصادي عربي')
ON CONFLICT (id) DO NOTHING;

-- Seed Opportunities
INSERT INTO market_opportunities (product_id, market_id, import_volume_musd, growth_rate_pct, competition_level_ar) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 9.80, 11.20, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000003', 42.50, 6.40, 'متوسطة'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000002', 5.20, 8.50, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000004', 28.10, 4.80, 'عالية'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 38.70, 5.10, 'عالية'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000004', 15.30, 7.90, 'متوسطة'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000001', 3.40, 9.60, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000003', 'b2000000-0000-0000-0000-000000000001', 4.10, 13.50, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000003', 'b2000000-0000-0000-0000-000000000002', 6.70, 10.20, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000004', 'b2000000-0000-0000-0000-000000000003', 22.30, 3.80, 'عالية'),
  ('a1000000-0000-0000-0000-000000000004', 'b2000000-0000-0000-0000-000000000001', 2.90, 14.10, 'منخفضة'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000001', 18.60, 9.30, 'متوسطة'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000002', 12.40, 7.10, 'متوسطة')
ON CONFLICT (product_id, market_id) DO NOTHING;

-- Seed Compliance Requirements
INSERT INTO compliance_requirements (product_id, market_id, stage_ar, title_ar, details_ar) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'شهادة المنشأ', 'صادرة عن الغرفة التجارية الجزائرية تثبت بلد المنشأ'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'شهادة الصحة النباتية', 'صادرة عن المصالح الفلاحية تثبت خلو المنتج من الآفات'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'الفاتورة التجارية وقائمة التعبئة', 'وثائق تجارية أساسية مطلوبة لكل شحنة تصدير'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 'دخول سوق الوصول', 'شهادة المطابقة الموريتانية', 'مطابقة المنتج للمعايير الغذائية المحلية'),
  ('a1000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001', 'دخول سوق الوصول', 'بطاقة الوسم باللغة العربية', 'وسم المنتج بالعربية مع بيانات التغذية والصلاحية'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'تصدير من الجزائر', 'شهادة المنشأ', 'صادرة عن الغرفة التجارية الجزائرية'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'تصدير من الجزائر', 'شهادة المطابقة والتحليل المخبري', 'تحليل مخبري يثبت الجودة والمطابقة للمواصفات'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'تصدير من الجزائر', 'شهادة الصحة النباتية', 'صادرة عن المصالح الفلاحية المختصة'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'دخول سوق الوصول', 'بطاقة وسم مطابقة للمعايير الأوروبية', 'وسم بلغة البلد المستورد مع جدول القيم الغذائية'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'شهادة EUR.1 للإعفاء الجمركي', 'مطلوبة للاستفادة من الإعفاءات في إطار اتفاق الشراكة', 'دخول سوق الوصول'),
  ('a1000000-0000-0000-0000-000000000002', 'b2000000-0000-0000-0000-000000000003', 'دخول سوق الوصول', 'تسجيل في نظام TRACES الأوروبي', 'نظام تتبع المنتجات الغذائية المستوردة إلى أوروبا'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'رخصة تصدير مسبقة', 'مطلوبة لمواد البناء الخاضعة للتحقق المسبق'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'شهادة المنشأ', 'صادرة عن الغرفة التجارية الجزائرية'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000001', 'تصدير من الجزائر', 'شهادة المطابقة للمعايير الجزائرية', 'مطابقة المنتج لمعيار NA أو ما يعادله'),
  ('a1000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000001', 'دخول سوق الوصول', 'شهادة مطابقة المعايير الموريتانية', 'مطابقة لمواصفات البناء المحلية')
ON CONFLICT DO NOTHING;
