// 8 Readiness Questions based on Section 10 Question 2 Default
// Equal-weight (12.5 points each), 3 answers: Yes (100%), Partially (50%), No (0%)

export const readinessQuestions = [
  {
    id: 'q1',
    title: 'الطاقة الإنتاجية والفائض القابل للتصدير',
    question: 'هل تمتلك مؤسستك فائضاً إنتاجياً مستقراً يلبي طلبيات التصدير دون التأثير على السوق المحلي؟',
    category: 'الإنتاج',
  },
  {
    id: 'q2',
    title: 'التغليف والتعبئة الدولية',
    question: 'هل صممت عبوات وتغليفاً يلبي متطلبات النقل الدولي وحفظ المنتج وبيانات الوسم باللغات المطلوبة؟',
    category: 'التغليف',
  },
  {
    id: 'q3',
    title: 'شهادات الجودة والمطابقة الصحية',
    question: 'هل حصلت على شهادات الجودة (مثل ISO، HACCP، أو الشهادات الصحية/الفلاحية) المعترف بها في بلد المقصد؟',
    category: 'الجودة والشهادات',
  },
  {
    id: 'q4',
    title: 'الرمز الجمركي والتعرفة (HS Code)',
    question: 'هل حددت بدقة الرمز الجمركي السداسي أو الثماني لمنتجك وتأكدت من أي قيود أو اتفاقيات تفضيلية؟',
    category: 'الجمارك',
  },
  {
    id: 'q5',
    title: 'العلاقات التجارية والمشترين المستهدفين',
    question: 'هل لديك اتصالات أولية، مستورد معتمد، أو فهم واضح لقنوات التوزيع في البلد المستهدف؟',
    category: 'السوق والمبيعات',
  },
  {
    id: 'q6',
    title: 'اللوجستيات وشروط الشحن (Incoterms)',
    question: 'هل حددت شروط التسليم المعتمدة (FOB، CIF، إلخ) ووكلاء الشحن البري أو البحري أو الجوي؟',
    category: 'الشحن واللوجستيات',
  },
  {
    id: 'q7',
    title: 'الوثائق الإدارية والتراخيص المحلية',
    question: 'هل أتممت استخراج السجل التجاري الإلكتروني، شهادة المنشأ، والفواتير الشكلية وقائمة التعبئة؟',
    category: 'المستندات',
  },
  {
    id: 'q8',
    title: 'التسوية المالية وضمانات الدفع الدولية',
    question: 'هل فتحت حساباً بنكياً بالعملة الصعبة ولديك دراية بآليات الدفع والتوطين البنكي في الجزائر؟',
    category: 'المالية',
  },
];

export function calculateReadinessScore(answers) {
  // answers: { q1: 'yes'|'partial'|'no', ... }
  let totalPoints = 0;
  const gaps = [];

  readinessQuestions.forEach((q) => {
    const val = answers[q.id];
    if (val === 'yes') {
      totalPoints += 12.5;
    } else if (val === 'partial') {
      totalPoints += 6.25;
      gaps.push({
        id: q.id,
        category: q.category,
        title: q.title,
        status: 'بحاجة لاستكمال',
        recommendation: `تحسين جاهزية ${q.title} للانتقال من التطبيق الجزئي إلى الجاهزية التامة.`,
      });
    } else {
      gaps.push({
        id: q.id,
        category: q.category,
        title: q.title,
        status: 'غير مكتمل',
        recommendation: `الشروع العاجل في استيفاء متطلبات ${q.title} لضمان قبول الشحنة.`,
      });
    }
  });

  const roundedScore = Math.round(totalPoints);
  let level = '';
  let color = '';

  if (roundedScore >= 80) {
    level = 'جاهزية عالية للتصدير';
    color = 'text-emerald-600 bg-emerald-50 border-emerald-300';
  } else if (roundedScore >= 50) {
    level = 'جاهزية متوسطة للتصدير';
    color = 'text-amber-600 bg-amber-50 border-amber-300';
  } else {
    level = 'بحاجة إلى تأهيل إضافي';
    color = 'text-rose-600 bg-rose-50 border-rose-300';
  }

  return {
    scorePct: roundedScore,
    level,
    color,
    gaps,
  };
}
