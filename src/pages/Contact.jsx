const Contact = () => {
  return (
    <div className="container space-y-10">
      <section className="glass-panel space-y-3 p-8">
        <p className="section-title text-3xl">تواصل معنا</p>
        <p className="section-subtitle">
          فريق خدمة العملاء يجيب خلال 30 دقيقة في أوقات الدوام الرسمية.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <form
          className="glass-panel space-y-4 p-6"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <input
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
            placeholder="الاسم الكامل"
            required
          />
          <input
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
            placeholder="البريد الإلكتروني"
            type="email"
            required
          />
          <input
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
            placeholder="رقم الهاتف"
            type="tel"
          />
          <textarea
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
            placeholder="رسالتك"
            rows={5}
            required
          />
          <button type="submit" className="primary-button w-full justify-center">
            إرسال الطلب
          </button>
        </form>
        <div className="glass-panel space-y-4 p-6">
          <p className="text-lg font-semibold text-slate-900">معلومات التواصل</p>
          <div className="text-sm text-slate-600">
            <p>العنوان: المنطقة الجمركية، الرياض</p>
            <p>البريد: contact@el3bor-co.com</p>
            <p>الهاتف: 00966 50 123 4567</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            ساعات العمل: الأحد - الخميس (8 ص - 10 م)
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-slate-100 shadow">
        <iframe
          title="موقع الشركة"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.548262675896!2d46.712!3d24.774265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f04f2c0c6d4b7%3A0xa5df535b1862f08!2z2KfZhNmD2YTZhdmG2Kkg2KfZhNmC2KfZhNij2YUg2KzYr9mK2Kcg2KfZhNmF2YrZhtmK2KfYrw!5e0!3m2!1sar!2ssa!4v1700000000000!5m2!1sar!2ssa"
          width="100%"
          height="380"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  )
}

export default Contact

