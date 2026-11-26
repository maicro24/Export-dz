import './globals.css';
import { DemoProvider } from '@/context/DemoContext';
import WhatsAppButton from '@/components/layout/WhatsAppButton';

export const metadata = {
  title: 'ExportEasy DZ — منصة استكشاف الأسواق وفرص التصدير الجزائرية',
  description: 'أداة ذكية تمكّن المصدرين الجزائريين من استكشاف الأسواق الدولية الواعدة ومعرفة المتطلبات التنظيمية وقوائم الامتثال بدقة.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <DemoProvider>
          {children}
          <WhatsAppButton />
        </DemoProvider>
      </body>
    </html>
  );
}
