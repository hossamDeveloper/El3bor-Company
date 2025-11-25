const faqs = [
  {
    question: 'ما هي الوثائق الأساسية التي تحتاجونها لبدء التخليص؟',
    answer:
      'نحتاج إلى تفويض الكتروني، الفاتورة التجارية، شهادة المنشأ، وأي تراخيص خاصة بنوع البضاعة.',
  },
  {
    question: 'كم يستغرق إنهاء المعاملة؟',
    answer:
      'يعتمد على نوع البضاعة والمنفذ. غالبية الشحنات التجارية يتم إنهاؤها بين 24 إلى 48 ساعة.',
  },
  {
    question: 'هل يمكن متابعة شحنتي لحظياً؟',
    answer:
      'نعم، نقدم بوابة رقمية تعرض تحديثات لحظية حول حالة الشحنة وتنبهك في حال وجود طلبات إضافية.',
  },
]

const FAQ = () => {
  return (
    <div className="container space-y-8">
      <section className="glass-panel space-y-3 p-8">
        <p className="section-title text-3xl">الأسئلة الشائعة</p>
        <p className="section-subtitle text-base">
          إذا لم تجد إجابتك هنا، يسعدنا التواصل معك مباشرة على مدار الأسبوع.
        </p>
      </section>
      <section className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="glass-panel p-6">
            <summary className="cursor-pointer text-lg font-semibold text-slate-900">
              {faq.question}
            </summary>
            <p className="mt-3 text-sm text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </section>
    </div>
  )
}

export default FAQ

