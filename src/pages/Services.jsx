import { Link } from 'react-router-dom'

const heroStats = [
  { label: 'طلبات منجزة شهرياً', value: '180+' },
  { label: 'نسبة الإغلاق في الوقت', value: '97%' },
  { label: 'منافذ ومطارات', value: '7' },
]

const focusAreas = [
  {
    title: 'فريق التمثيل الميداني',
    text: 'حضور فعلي في الموانئ والمطارات البرية والجوية لتنسيق عمليات التفتيش وحسم أي ملاحظات على الوثائق.',
    bullets: ['تغطية على مدار الساعة', 'شبكة علاقات مع الجهات الرسمية', 'تقارير تفتيش موحدة'],
    image:
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'منصة المراقبة الرقمية',
    text: 'لوحة تحكم تعرض حالة كل بيان جمركي، المستندات المطلوبة، والرسوم المتوقعة حتى لحظة الخروج من المنفذ.',
    bullets: ['تنبيهات فورية عبر البريد والواتساب', 'إرفاق المستندات إلكترونياً', 'مؤشرات أداء مخصصة'],
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'الاستشارة والتخطيط',
    text: 'فريق مختص يراجع مسارك اللوجستي ويقدم توصيات لتقليل التكاليف والحد من الغرامات عبر فهم الأنظمة المحلية.',
    bullets: ['تحليل الرسوم والضرائب', 'محاكاة سيناريوهات التخزين والشحن', 'خطط جاهزة للتوسع'],
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
  },
]

const serviceCards = [
  {
    name: 'تلخيص البضائع',
    description:
      'ندير جميع مراحل التخليص الجمركي بدءاً من تجهيز البيان وإدخاله في منصة فسح وحتى تسليم إذن التسليم للمستودع. يتم تعيين منسق عمليات لكل شحنة لضمان أن أي ملاحظة يتم التعامل معها خلال دقائق.',
    duration: '24 - 48 ساعة',
    requirements: ['تفويض إلكتروني', 'فاتورة تجارية', 'شهادة منشأ', 'قائمة تعبئة إن وجدت'],
    longNotes:
      'يمتد دورنا إلى مراجعة التصنيفات الجمركية والتأكد من مطابقتها لتفاصيل البضاعة وتحديث الجداول الضريبية إن لزم.',
    highlights: ['ممثل ميداني في كل منفذ', 'تدقيق مسبق للوثائق', 'تقارير إغلاق المعاملات'],
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'متابعة الشحنات',
    description:
      'ننشئ مسار متابعة منفصل لكل شحنة يمر عبر مراحل التحميل، الوصول، البدء في التخليص، دفع الرسوم، والخروج. يرسل النظام تقارير صباحية ومسائية تحتوي على موقع الشحنة وأي طلبات إضافية.',
    process:
      'مدير الحساب ينسق مع الناقل والوكيل الملاحي، ويرسل لقطات شاشة من المنصة الرسمية لضمان الشفافية الكاملة.',
    dailyReports:
      'التقارير تشمل أوقات الوصول والمغادرة، الوثائق العالقة، والرسوم المتوقعة مع تقدير الانحراف إن وجد.',
    longNotes: 'يمكن دمج التقارير مع نظام ERP الخاص بكم أو تصديرها بصيغة CSV للاطلاع الداخلي.',
    highlights: ['تنبيهات فورية', 'لوحة تحكم رقمية', 'تكامل مع أنظمة العملاء'],
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'استشارات جمركية',
    description:
      'نقدم جلسات تحليل معمّقة لمسار الاستيراد أو التصدير لتحديد المخاطر المحتملة وتقديم خطة تنفيذية واضحة تشمل المستندات والجداول الزمنية.',
    consultingInfo:
      'نراجع الاتفاقيات الجمركية، الأكواد التعريفية، والاتفاقيات الثنائية لنقترح الخيارات الأكثر كفاءة لعملياتك.',
    clientSupport:
      'دعم مخصص عبر فريق قانوني ومختصين في المعايير الجمركية يجيبون على الاستفسارات عبر البريد أو الهاتف.',
    longNotes:
      'نقدم تقارير شهرية تقيس الوفورات التي تحققت عبر تحسين التصنيف أو تقليل رسوم التخزين، مع توصيات محينة.',
    highlights: ['مراجعة مستندية كاملة', 'توصيات قابلة للتنفيذ', 'تقارير قياس العائد'],
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
  },
]

const processSteps = [
  {
    title: '01 • جلسة التعريف',
    subtitle: 'فهم النشاط والمنافذ المستخدمة',
    text: 'نراجع نوع البضائع، حجم التوريد، الشركاء الحاليين، ومتطلبات الجهات الرسمية لضبط نطاق الخدمة.',
  },
  {
    title: '02 • تصميم المسار',
    subtitle: 'تخطيط الدورة الجمركية',
    text: 'نبني خريطة زمنية لكل نقطة تفتيش ونحدد المستندات، الجهات المسؤولة، وأوقات الاستجابة المثالية.',
  },
  {
    title: '03 • التنفيذ والمتابعة',
    subtitle: 'فريق ميداني + رقمي',
    text: 'يعمل منسقونا في الميناء مع فريق المنصة لإدخال البيانات، متابعة الموافقات، وإرسال التنبيهات الفورية.',
  },
  {
    title: '04 • التقارير والتحسين',
    subtitle: 'مؤشرات أداء قابلة للقياس',
    text: 'نرسل تقارير أسبوعية وشهرية توضح زمن التخليص والوفورات وتوصيات للتحسين المستمر.',
  },
]

const Services = () => {
  return (
    <div className="services-page space-y-16">
      <section className="section-wrapper services-hero-block">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-6">
            <p className="tag w-fit">خدمات العبور</p>
            <h1 className="section-title text-4xl leading-tight">
              نصمم رحلة تخليص تحترم وقتك التجاري وتكشف لك كل تفصيلة.
            </h1>
            <p className="section-subtitle text-base leading-8">
              سواء كان نشاطك تجارياً أو صناعياً أو شركات ناشئة تحتاج إلى شريك يختصر عليك
              طريق الجهات الرسمية، فإن فريق العبور يجمع بين الحضور الميداني والتقنيات الرقمية
              لتقديم تجربة شفافة وقابلة للقياس.
            </p>
            <div className="hero-stats">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero-stats__chip">
                  <span className="hero-stats__value">{stat.value}</span>
                  <span className="hero-stats__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="services-hero-gallery">
            <img
              src="https://images.unsplash.com/photo-1516239323805-5ee48d63c9c2?auto=format&fit=crop&w=1000&q=80"
              alt="غرفة عمليات تراقب الشحنات"
              loading="lazy"
            />
            <div className="services-hero-gallery__card glass-panel">
              <p className="text-sm text-slate-500">لوحة المتابعة</p>
              <p className="text-lg font-semibold text-slate-900">62 تنبيه يومي</p>
              <p className="text-xs text-slate-500">إشعارات فورية للوثائق المطلوبة</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrapper focus-section">
        <div className="container space-y-8">
          <div className="space-y-3">
            <p className="section-title text-2xl">ركائز خدمتنا</p>
            <p className="section-subtitle max-w-3xl">
              ثلاث ركائز رئيسية تغطي دائرة التخليص كاملة من المستند وحتى خروج البضاعة، مع فريق
              متكامل وبنية تقنية موحدة.
            </p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article key={area.title} className="focus-card">
                <div className="focus-card__media">
                  <img src={area.image} alt={area.title} loading="lazy" />
                </div>
                <div className="focus-card__body">
                  <p className="text-lg font-bold text-slate-900">{area.title}</p>
                  <p className="text-sm text-slate-600">{area.text}</p>
                  <ul className="focus-card__list">
                    {area.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-title text-2xl">تفاصيل خدماتنا الأساسية</p>
              <p className="section-subtitle max-w-3xl">
                كل خدمة مصممة لتغطي مرحلة محددة من سلسلة التوريد، ومع ذلك يمكن الدمج بينها
                لتشكيل حزمة شاملة تناسب طبيعة عملك.
              </p>
            </div>
            <Link to="/contact" className="primary-button">
              احجز استشارة مجانية
            </Link>
          </div>
          <div className="service-detail-grid">
            {serviceCards.map((service) => (
              <article key={service.name} className="service-detail-card glass-panel">
                <div className="service-detail-card__media">
                  <img src={service.image} alt={service.name} loading="lazy" />
                  {service.duration && (
                    <span className="service-detail-card__pill">المدة {service.duration}</span>
                  )}
                </div>
                <div className="service-detail-card__body space-y-4">
                  <p className="text-xl font-bold text-slate-900">{service.name}</p>
                  <p className="text-sm text-slate-600">{service.description}</p>
                  {service.longNotes && (
                    <p className="text-sm text-slate-500">{service.longNotes}</p>
                  )}
                  {service.requirements && (
                    <div>
                      <p className="text-sm font-semibold text-slate-800">المتطلبات</p>
                      <ul className="mt-2 list-disc pr-5 text-sm text-slate-600">
                        {service.requirements.map((req) => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {service.process && (
                    <div>
                      <p className="text-sm font-semibold text-slate-800">آلية العمل</p>
                      <p className="mt-2 text-sm text-slate-600">{service.process}</p>
                    </div>
                  )}
                  {service.dailyReports && (
                    <div>
                      <p className="text-sm font-semibold text-slate-800">التقارير اليومية</p>
                      <p className="mt-2 text-sm text-slate-600">{service.dailyReports}</p>
                    </div>
                  )}
                  {service.consultingInfo && (
                    <div>
                      <p className="text-sm font-semibold text-slate-800">محتوى الاستشارة</p>
                      <p className="mt-2 text-sm text-slate-600">{service.consultingInfo}</p>
                    </div>
                  )}
                  {service.clientSupport && (
                    <div>
                      <p className="text-sm font-semibold text-slate-800">دعم العملاء</p>
                      <p className="mt-2 text-sm text-slate-600">{service.clientSupport}</p>
                    </div>
                  )}
                  <div className="service-detail-card__tags">
                    {service.highlights?.map((highlight) => (
                      <span key={highlight}>{highlight}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrapper process-section">
        <div className="container space-y-6">
          <p className="section-title text-2xl">رحلة الخدمة خطوة بخطوة</p>
          <div className="process-timeline">
            {processSteps.map((step) => (
              <article key={step.title} className="process-step glass-panel">
                <p className="process-step__title">{step.title}</p>
                <p className="process-step__subtitle">{step.subtitle}</p>
                <p className="process-step__text">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container glass-panel flex flex-col gap-4 p-8 text-center">
          <p className="section-title text-2xl">جاهزون لنبدأ؟</p>
          <p className="section-subtitle text-base">
            احجز موعداً مع فريق العمليات ليقوم بمراجعة مستنداتك خلال أقل من 24 ساعة وتستلم خطة
            عمل واضحة تتضمن الأدوار والجداول الزمنية.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="primary-button">
              اطلب الخدمة الآن
            </Link>
            <a href="tel:00966501234567" className="text-sm font-semibold text-blue-700 underline">
              تواصل هاتفياً
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

