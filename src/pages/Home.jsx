const heroImage =
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80'
const operationsImage =
  'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1000&q=80'
const teamImage =
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80'

const previewServices = [
  {
    title: 'تلخيص البضائع',
    text: 'تنفيذ جميع إجراءات التخليص الجمركي بسرعة لا تتجاوز 48 ساعة.',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
    tags: ['إجراءات', 'متابعة المنافذ'],
  },
  {
    title: 'متابعة الشحنات',
    text: 'تقارير يومية حول حركة الشحنات ومواعيد الوصول والمغادرة.',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    tags: ['تقارير يومية', 'تنبيهات'],
  },
  {
    title: 'استشارات جمركية',
    text: 'خطط مخصصة لتقليل التكاليف وتفادي الغرامات الجمركية.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=800&q=80',
    tags: ['حلول قانونية', 'دعم مخصص'],
  },
]

const aboutPoints = [
  { label: 'خبرة', value: '10+ سنوات' },
  { label: 'عملاء نشطون', value: '120 شركة' },
  { label: 'اعتمادات', value: '5 جهات رسمية' },
]

const whyPoints = [
  'نظام رقمي لتتبع الشحنات لحظة بلحظة',
  'فريق مختص في الأنظمة الجمركية السعودية والخليجية',
  'تقارير موحدة وشفافة لكل عملية',
]

const aboutHighlights = [
  {
    title: 'تمثيل ميداني',
    text: 'فريقنا الميداني يتواجد في الموانئ والمطارات لضمان إنهاء المعاملات بالساعات',
  },
  {
    title: 'مراسل رقمي',
    text: 'لوحة تقارير رقمية تقدم لك تحديثات فورية عن كل بيان جمركي وقناة تواصل واحدة',
  },
]

const aboutStats = [
  { label: 'بيانات منجزة', value: '18K+' },
  { label: 'متوسط زمن التخليص', value: '36 ساعة' },
  { label: 'نسبة التزام المواعيد', value: '97%' },
]

const testimonials = [
  {
    name: 'شركة خطوط الشرق',
    quote: 'التزام واضح بالمواعيد ومرونة في التعامل مع التغييرات الطارئة.',
  },
  {
    name: 'مجموعة السهول التجارية',
    quote: 'ساعدونا في تقليل تكاليف التخزين بنسبة 30٪ خلال ثلاثة أشهر.',
  },
]

const certifications = ['الهيئة العامة للجمارك', 'هيئة الزكاة والضريبة', 'مطار الملك خالد']

const Home = () => {
  return (
    <div className="space-y-0">
      <section className="section-wrapper hero-section overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="tag">
              <span aria-hidden="true">★</span> شركاء نجاحكم الجمركي
            </span>
            <h1 className="section-title leading-tight">
              العبور للتلخيص الجمركي
              <br />
              بوابتكم لاختصار إجراءات الحدود
            </h1>
            <p className="section-subtitle text-lg leading-8">
              ندير كامل دورة التخليص الجمركي والتنسيق مع الجهات الرسمية بأعلى
              درجات الشفافية. هدفنا تسريع تدفق بضائعكم وتقليل التكاليف
              التشغيلية.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services-preview" className="primary-button">
                اكتشف خدماتنا
              </a>
              <a
                href="#quick-contact"
                className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700"
              >
                تحدث مع مختص
              </a>
            </div>
            <div className="flex flex-wrap gap-5">
              {aboutPoints.map((point) => (
                <div key={point.label} className="glass-panel p-4 text-center">
                  <p className="text-xl font-bold text-blue-700">{point.value}</p>
                  <p className="text-sm text-slate-500">{point.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="media-frame">
              <img src={heroImage} alt="فريق لوجستي يعمل في الميناء" loading="lazy" />
              <div className="accent-pill" aria-hidden="true" />
            </div>
            <div className="glass-panel absolute -bottom-9 left-6 right-6 flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                  منصة المتابعة
                </p>
                <p className="text-base font-semibold text-slate-900">لوحة معلومات حيّة</p>
              </div>
              <ul className="text-xs text-slate-500">
                <li>زمن التخليص 36 ساعة</li>
                <li>التزام بالمواعيد 97%</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrapper about-preview">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-7">
            <div className="space-y-3">
              <p className="section-title">نبذة مختصرة</p>
              <p className="section-subtitle max-w-3xl text-base leading-8">
                نؤمن أن التخليص الجمركي الفعال يبدأ من فهم مسار عملكم التجاري. لذلك نخصص
                فرقاً ميدانية ورقمية تعمل بانسجام لتقديم استجابة فورية عند كل نقطة تفتيش،
                مع توحيد القنوات الرقمية لعرض مؤشرات الأداء لحظياً.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div key={item.title} className="about-card glass-panel border-none bg-white p-6">
                  <p className="text-sm font-semibold text-blue-600">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="stat-chip">
                  <span className="stat-chip__value">{stat.value}</span>
                  <span className="stat-chip__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-figure">
            <div className="about-figure__ring" aria-hidden="true" />
            <div className="about-figure__image">
              <img src={teamImage} alt="اجتماع فريق العبور" loading="lazy" />
            </div>
            <div className="about-figure__badge glass-panel">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">العمليات</p>
              <p className="text-base font-semibold text-slate-900">فريق بجاهزية 24/7</p>
              <p className="text-xs text-slate-500">فريق العمليات يتابع 62 شحنة يومياً</p>
            </div>
            <div className="about-figure__mini glass-panel">
              <p className="text-xs text-slate-500">نقاط تواجد</p>
              <p className="text-base font-semibold text-slate-900">7 منافذ</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services-preview" className="section-wrapper services-panel">
        <div className="container space-y-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-title">خدماتنا المختصرة</p>
              <p className="section-subtitle max-w-2xl">
                ثلاث مسارات أساسية تغطي دورة التوريد من لحظة وصول الشحنة وحتى تسليمها
                النهائي مع قنوات اتصال موحدة وتقارير واضحة.
              </p>
            </div>
            <a href="/services" className="primary-button">
              استعرض جميع الخدمات
            </a>
          </div>
          <div className="service-grid">
            {previewServices.map((service, index) => (
              <article key={service.title} className="service-card glass-panel">
                <div className="service-card__media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-card__index">0{index + 1}</span>
                </div>
                <div className="service-card__content">
                  <p className="text-sm font-semibold text-blue-600">{service.title}</p>
                  <p className="text-sm text-slate-600">{service.text}</p>
                  <div className="service-card__tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="glass-panel space-y-5 p-8">
            <p className="section-title text-2xl">لماذا يثق بنا الشركاء؟</p>
            <ul className="space-y-3 text-sm text-slate-600">
              {whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="text-blue-600">●</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <span key={cert} className="tag">
                  {cert}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-panel space-y-5 p-8">
            <p className="section-title text-2xl">شهادات عملائنا</p>
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-slate-600">“{testimonial.quote}”</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="quick-contact"
        className="section-wrapper"
        style={{
          paddingBottom: '5rem',
        }}
      >
        <div className="container grid gap-8 rounded-[2rem] bg-gradient-to-br from-slate-900 to-blue-900 p-10 text-white lg:grid-cols-2">
        <div className="space-y-4">
          <p className="section-title text-white">تواصل سريع</p>
          <p className="text-sm text-slate-200">
            فريق الاستجابة السريعة يجيب خلال 30 دقيقة يومياً من 8 صباحاً حتى 10
            مساءً.
          </p>
          <div className="space-y-2 text-sm text-slate-200">
            <p>الهاتف: 00966 50 123 4567</p>
            <p>البريد: hello@el3bor-co.com</p>
            <p>واتساب: 00966 55 987 6543</p>
          </div>
        </div>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <input
            className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white placeholder:text-white/60"
            placeholder="الاسم الكامل"
          />
          <input
            className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white placeholder:text-white/60"
            placeholder="البريد الإلكتروني"
            type="email"
          />
          <textarea
            className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white placeholder:text-white/60"
            placeholder="طلبك أو استفسارك"
            rows={4}
          />
          <button className="primary-button w-full justify-center bg-white text-blue-700">
            أرسل الآن
          </button>
        </form>
        </div>
      </section>
    </div>
  )
}

export default Home

