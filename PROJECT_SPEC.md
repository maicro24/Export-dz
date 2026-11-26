
## 0. Rules for the AI Builder

- This is a DEMO. Build a working front-end experience with sample data. No real payments, no real authentication, no real scraping.
- This file is the single source of truth. Do not add features that are not listed here.
- If anything is marked TBD or unclear, ask me before assuming.
- Work step by step and wait for my approval between steps.

## 1. What Is This Product (in plain words)

- One-sentence description a child can understand: This tool shows Algerian businesses which countries want to buy their products and what papers they need to ship them there safely.
- The problem it solves, with one concrete real-life example: Algerian producers struggle to find reliable export market data and entry rules on their own; for example, a producer of "تمور دقلة نور" in Biskra types the product name or HS code, sees that Mauritania and France have strong demand, and immediately checks which export and import documents are required instead of guessing from informal chat groups.
- What the product does, in 5 to 8 short sentences, written as "The user does X, then the system shows Y":
  - The user enters a product name or HS code in the search bar, then the system shows matching products and top target countries.
  - The user selects a target country, then the system shows import volume, demand growth, and a compliance checklist.
  - The user opens the readiness check, then the system shows a short questionnaire about production, packaging, certifications, and shipping.
  - The user submits the readiness answers, then the system shows a readiness score and a step-by-step action summary.
  - The user clicks the report action, then the system shows a structured summary report ready to view or print.
  - The user switches the demo plan toggle, then the system shows which items or sections are unlocked versus locked in the demo view.
- What this product is NOT (3 to 5 bullets to prevent wrong assumptions):
  - It is NOT a customs clearance or freight booking platform.
  - It is NOT a B2B marketplace where buyers and sellers chat or place orders.
  - It is NOT a legal or tax advisory service.
  - It is NOT a live scraping or live government API sync tool in this demo.

## 2. Who Uses It

- Main user (who, job, what they want to achieve): An Algerian SME owner or export manager who wants to find promising foreign markets, check required export/import papers, and verify whether their company is ready to export.
- Other users, if any: A business development or export coordinator inside an Algerian manufacturing company preparing market summaries for management.
- 2 short scenarios:
  - A user named كريم wants to export olive oil from Bejaia. He opens the site, clicks "دخول كمستخدم تجريبي", searches for "زيت الزيتون", selects "فرنسا", checks the required papers, and views the summary report.
  - A user named سارة wants to check if her company is ready to export building materials to Mauritania. She opens the site, completes the readiness questionnaire, sees her readiness score and gaps, and views the action summary.

## 3. Core Features (max 3)

### Feature 1: مستكشف الأسواق والفرص التصديرية (HS Code Market Explorer)

- Name: مستكشف الأسواق والفرص التصديرية
- What the user does, step by step:
  1. The user types a product keyword (for example "تمور") or HS code (for example "080410") into the search box.
  2. The user selects a product from the matching results.
  3. The user views the list of target countries and clicks a country card or row to inspect its details.
- What the system shows or returns (inputs and outputs, with a concrete example):
  - Input: Search query "تمور" or HS code "080410".
  - Output: Matching product "تمور دقلة نور (080410)" and target markets such as "فرنسا" (حجم الاستيراد: 42.5 مليون دولار، نمو سنوي: 6.4%، مستوى المنافسة: متوسط) and "موريتانيا" (حجم الاستيراد: 9.8 مليون دولار، نمو سنوي: 11.2%، مستوى المنافسة: منخفض).
- Rules and edge cases (empty results, errors, limits):
  - If no product matches the query, show the message "لا توجد منتجات مطابقة لبحثك حالياً" and display quick suggestion buttons for sample products.
  - If a user searches an unseeded product or exceeds the demo plan preview limit, show a clear notice "هذه المعاينة متاحة لمنتجات محددة في النسخة التجريبية" with an option to switch demo plan view.

### Feature 2: قائمة المتطلبات التنظيمية والامتثال (Regulatory & Compliance Checklist)

- Name: قائمة المتطلبات التنظيمية والامتثال
- What the user does, step by step:
  1. The user picks a product and a target market (for example "زيت الزيتون" and "فرنسا").
  2. The user reviews the two requirement groups: requirements from Algeria and requirements in the destination country.
  3. The user checks off items they already have as they review the list.
- What the system shows or returns (inputs and outputs, with a concrete example):
  - Input: Product "زيت الزيتون (150920)" + Target country "فرنسا".
  - Output: Two lists of items with source label and last-updated date, such as "شهادة المنشأ" and "شهادة المطابقة والتحليل المخبري" under متطلبات التصدير من الجزائر, and "بطاقة وسم وإلصاق مطابقة للمعايير الأوروبية" under متطلبات سوق الوصول, with note "المصدر: بيانات تجريبية محاكاة - آخر تحديث: 2026-01-15".
- Rules and edge cases (empty results, errors, limits):
  - If a product-country pair has no seeded checklist yet, display "لم تُضف متطلبات تفصيلية لهذا المسار في النسخة التجريبية بعد".
  - Toggling a checkbox updates local UI state only and does not alter official source metadata.

### Feature 3: تقييم الجاهزية للتصدير وتوليد التقرير (Export Readiness Assessment & Report)

- Name: تقييم الجاهزية للتصدير وتوليد التقرير
- What the user does, step by step:
  1. The user opens the readiness assessment screen and answers 8 to 10 short questions (production surplus, packaging readiness, quality/health certificates, shipping experience, documentation readiness).
  2. The user clicks "احسب درجة الجاهزية".
  3. The user reviews the score and recommendations, then clicks "إنشاء تقرير ملخص" to open a structured report view with a print/save button.
- What the system shows or returns (inputs and outputs, with a concrete example):
  - Input: Answers indicating surplus production exists, packaging is ready, and certificates are in progress.
  - Output: Readiness score such as "72% - جاهزية متوسطة للتصدير", key gaps such as "استكمال الشهادات الصحية المطلوبة للسوق المستهدف", and a structured report containing selected product, target market, score, checklist status, and next steps.
- Rules and edge cases (empty results, errors, limits):
  - If required questions are left unanswered, block submission and show "يرجى الإجابة على جميع الأسئلة المطلوبة لحساب الجاهزية".
  - Report generation in the demo uses deterministic rules and pre-written templates from sample data (no live external AI call required unless mocked cleanly).

## 4. Pages and Flow

- List of pages: route path and one-line purpose.
  - `/`: Landing page introducing the product in Arabic and starting the main flow.
  - `/login`: Demo login page with a single-click demo user entry, fixed demo accounts, and plan switcher.
  - `/dashboard`: Main workspace showing market explorer, compliance checklist, and quick access to readiness and reports.
  - `/readiness`: Interactive export readiness questionnaire and score breakdown.
  - `/report`: Formatted export summary report view with print/export action.
- Main flow from landing page to the first valuable result, step by step:
  1. User lands on `/` and clicks "ابدأ الآن" or "جرّب النسخة التجريبية".
  2. User enters demo mode from `/login` via "دخول كمستخدم تجريبي" and lands on `/dashboard`.
  3. User types "تمور" in the product search input, selects "تمور دقلة نور (080410)", and clicks a target country such as "موريتانيا".
  4. User immediately sees market figures and the required export/import checklist on `/dashboard` (first valuable result).
- What each page shows (key sections, buttons, forms, filters, tables):
  - `/`: Hero section, 3-step explanation, sample product preview cards, primary CTA button "ابدأ الآن", and secondary CTA "تسجيل الدخول التجريبي".
  - `/login`: "دخول كمستخدم تجريبي" button, 2 fixed demo accounts with copy/select buttons, demo plan toggle ("الباقة المجانية" / "الباقة الاحترافية"), and button "المتابعة إلى لوحة التحكم".
  - `/dashboard`: Top bar with active demo user, plan badge, plan toggle, and "تسجيل الخروج"; search bar + sector/region filter; market opportunities table/cards; two-column compliance checklist; buttons "تقييم الجاهزية" and "عرض التقرير".
  - `/readiness`: Progress bar, readiness questions form, "احسب درجة الجاهزية" button, score card, gaps list, and "إنشاء تقرير ملخص" button.
  - `/report`: Report header (product, target country, date, demo disclaimer), readiness summary, market snapshot, checklist summary, "طباعة التقرير" button, and "العودة إلى لوحة التحكم" button.

## 5. Demo Login

- No real authentication. The login page has a "Continue as Demo User" button ("دخول كمستخدم تجريبي"), plus fixed demo accounts listed here:
  - Account 1: Email `kamel.demo@exporteasydz.local`, Password `DemoPass123!`, Role `exporter`, Name `كريم بن علي - مدير التصدير`
  - Account 2: Email `sarah.demo@exporteasydz.local`, Password `DemoPass123!`, Role `analyst`, Name `سارة منصور - مسؤولة تطوير الأعمال`
- Roles and what each role can see or do in the demo:
  - Both `exporter` and `analyst` can search sample products, view target markets and checklists, run readiness assessments, and view reports; `exporter` defaults to food/agricultural sample items first, while `analyst` defaults to industrial/building sample items first in the filter.
- Login state is stored on the client side only (for example in `localStorage` or React state). Clicking "تسجيل الخروج" clears demo session state and returns to `/login`.
- Plan switch in the demo: A toggle between "الباقة المجانية" and "الباقة الاحترافية" with no real payment. In "الباقة المجانية", only the first 2 target countries per product and basic checklist items are shown with a prompt "متاح بالكامل في الباقة الاحترافية التجريبية"; in "الباقة الاحترافية", all seeded target countries, full checklist items, and report view are unlocked.

## 6. Data Model and Sample Data

- Main entities with key fields and relationships (plain list):

  - `Product` (`id`, `hs_code`, `name_ar`, `sector_ar`, `is_restricted_dz`): represents an exportable product item.
  - `TargetMarket` (`id`, `country_ar`, `region_ar`, `agreement_ar`): represents a destination market.
  - `MarketOpportunity` (`id`, `product_id` -> `Product.id`, `market_id` -> `TargetMarket.id`, `import_volume_musd`, `growth_rate_pct`, `competition_level_ar`, `source_label_ar`, `updated_at`): links a product to a target market with demand metrics.
  - `ComplianceRequirement` (`id`, `product_id` -> `Product.id`, `market_id` -> `TargetMarket.id`, `stage_ar` ["تصدير من الجزائر" | "دخول سوق الوصول"], `title_ar`, `details_ar`, `source_label_ar`, `updated_at`): represents a required document or standard.
  - `ReadinessSubmission` (`id`, `product_id` -> `Product.id`, `market_id` -> `TargetMarket.id`, `score_pct`, `level_ar`, `gaps_json`, `created_at`): stores a completed readiness check in demo state.
- Sample/seed data (12 realistic examples in Arabic for user-facing text):

  - In the real product, data comes from official trade databases, customs schedules, and official gazettes; in the demo, it is seeded/mocked locally or in Supabase seed scripts.

  1. منتج: "تمور دقلة نور" | رمز HS: `080410` | القطاع: "الصناعات الغذائية والفلاحية" | قيد التصدير: "لا"
  2. منتج: "زيت الزيتون البكر" | رمز HS: `150920` | القطاع: "الصناعات الغذائية والفلاحية" | قيد التصدير: "لا"
  3. منتج: "معجون الطماطم" | رمز HS: `200290` | القطاع: "الصناعات الغذائية والفلاحية" | قيد التصدير: "لا"
  4. منتج: "الكسكس والمعجنات الغذائية" | رمز HS: `190219` | القطاع: "الصناعات الغذائية والفلاحية" | قيد التصدير: "لا"
  5. منتج: "الإسمنت والجبس ومواد البناء" | رمز HS: `252329` | القطاع: "مواد البناء" | قيد التصدير: "يتطلب تحققاً مسبقاً"
  6. سوق: "موريتانيا" | المنطقة: "إفريقيا" | الاتفاقية: "تعاون ثنائي ومعابر برية"
  7. سوق: "السنغال" | المنطقة: "غرب إفريقيا" | الاتفاقية: "توسع تجاري إقليمي"
  8. سوق: "فرنسا" | المنطقة: "أوروبا" | الاتفاقية: "اتفاق الشراكة"
  9. سوق: "الإمارات العربية المتحدة" | المنطقة: "الشرق الأوسط" | الاتفاقية: "تعاون اقتصادي عربي"
  10. فرصة سوقية: "تمور دقلة نور" -> "موريتانيا" | حجم الاستيراد: 9.8 مليون دولار | النمو السنوي: 11.2% | المنافسة: "منخفضة"
  11. متطلب: "شهادة المنشأ وشهادة الصحة النباتية" | المرحلة: "تصدير من الجزائر" | المصدر: "بيانات تجريبية محاكاة - تحديث 2026-01-15"
  12. متطلب: "مطابقة بطاقة البيانات والوسم باللغة المعتمدة" | المرحلة: "دخول سوق الوصول" | المصدر: "بيانات تجريبية محاكاة - تحديث 2026-01-15"

## 7. Design Direction

- Visual style in 2 to 3 sentences, color palette (hex codes), fonts for Arabic RTL: Clean, structured, institutional SaaS style designed for clarity, trust, and fast scanning of data cards and checklists. Avoids clutter and uses generous spacing and clear status badges. Palette: Primary Deep Navy `#0F2942`, Accent Emerald `#10B981`, Secondary Slate Blue `#1E40AF`, Background `#F8FAFC`, Surface `#FFFFFF`, Text Primary `#0F172A`, Text Muted `#475569`, Border `#E2E8F0`. Arabic RTL fonts: `Cairo` or `IBM Plex Sans Arabic` (with `Noto Sans Arabic` fallback).
- Layout feel: Landing page plus focused application workspace, desktop-first with responsive mobile support, using a clean top navigation bar, filter/search header, and two-column or card-grid workspace.

## 8. Language and Tech

- Interface language and direction: Arabic (`ar`) with `dir="rtl"` by default across all pages, buttons, labels, tables, and status messages. Code comments, variable names, file names, and this spec are in English.
- Next.js (App Router), Tailwind CSS, Supabase (PostgreSQL) for the data. Demo login does not use Supabase Auth (client-side demo session state only).

## 9. Out of Scope for the Demo

- Real payments: No Chargily, SATIM, bank card processing, or billing checkout in the demo.
- Real accounts: No real user registration, password hashing, email verification, or Supabase Auth sessions.
- Real data collection: No live web scraping, automated JORADP parsing, or live UN Comtrade API calls at runtime.
- Emails and notifications: No automated emails, SMS alerts, or push notifications.
- Admin panel: No back-office CMS or user management dashboard.

## 10. Open Questions

1. Should the demo persist custom readiness scores and checked compliance items in Supabase PostgreSQL (via a public/demo schema or client state) or keep them purely in client memory/localStorage? Suggested default: Keep demo session and readiness/checklist toggles in client state/localStorage, while reading seeded catalog/market/compliance data from Supabase (with a local mock fallback if env vars are not set).
2. What exact readiness questions and score weights should be used for the 8 to 10 readiness questions? Suggested default: 8 equal-weight yes/partially/no questions (12.5 points max each) covering production capacity, export surplus, packaging, quality/health certificates, HS code familiarity, target market contact, shipping/incoterms readiness, and required export documents.
3. Should the report page support browser print-to-PDF (`window.print()`) only, or also generate a downloadable `.txt`/`.json` summary? Suggested default: Clean print-styled layout triggered by `window.print()`.
