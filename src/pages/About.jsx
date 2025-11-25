const leadershipTeam = [
  {
    name: 'مها الحربي',
    role: 'مديرة العمليات الجمركية',
    experience: '12 سنة',
    quote: 'نضمن أن كل بيان يعكس قصة عميلنا بالتفاصيل الدقيقة.',
  },
  {
    name: 'عبدالله الخالدي',
    role: 'رئيس قسم الشحن الجوي',
    experience: '9 سنوات',
    quote: 'نحوّل تحديات المواسم إلى فرص للوصول بسرعة أكبر.',
  },
  {
    name: 'ليان البقمي',
    role: 'قائدة تجربة العملاء',
    experience: '7 سنوات',
    quote: 'التواصل المستمر هو أهم وثيقة في ملف العميل.',
  },
]

const brandMetrics = [
  { label: 'منافذ ومطارات', value: '7', detail: 'تغطية ميدانية مباشرة' },
  { label: 'بيانات منجزة', value: '18k+', detail: 'منذ 2015' },
  { label: 'ساعات الاستجابة', value: '16', detail: 'يوم عمل' },
  { label: 'نسبة الغرامات', value: '1%', detail: 'متوسط مرصود' },
]

const dnaCards = [
  {
    title: 'الاستجابة',
    text: 'نلتزم بزمن استجابة لا يتجاوز 30 دقيقة لكل استفسار أو تحديث من الجمارك.',
    icon: '⚡',
    accent: '#2f5fff',
  },
  {
    title: 'الشفافية الرقمية',
    text: 'كل خطوة موثقة داخل منصتنا بحيث يمكن للعميل تتبع المستندات والتنبيهات في أي لحظة.',
    icon: '🛰️',
    accent: '#00bfa6',
  },
  {
    title: 'الشراكة الميدانية',
    text: 'نمثل عملاءنا أمام الجهات الرسمية بفريق يتابع الملاحظات مباشرة داخل الميناء أو المطار.',
    icon: '🤝',
    accent: '#f97316',
  },
]

const cultureHighlights = [
  {
    title: 'اجتماعات حالة يومية',
    text: 'نعقد لقاءً صباحياً لمراجعة كل بيان والتأكد من أن كل خطوة مرتبطة بمسؤول واضح.',
    icon: '🗂️',
  },
  {
    title: 'أكاديمية العبور',
    text: 'منصة داخلية لتدريب المنسقين الجدد على الأنظمة الحكومية والتواصل مع الجهات.',
    icon: '🎓',
  },
  {
    title: 'مختبر الابتكار',
    text: 'فريق صغير يجرب أدوات مراقبة جديدة ويختبر تكامل الأنظمة مع عملائنا.',
    icon: '🧪',
  },
]

const partnerLogos = [
  { name: 'اللوجستية المتحدة', type: 'بحري' },
  { name: 'عالم الملاحة', type: 'جوي' },
  { name: 'سلاسل الأولى', type: 'تخزين' },
  { name: 'مسار الخليج', type: 'بري' },
  { name: 'نخبة التوريد', type: 'توزيع' },
]

const About = () => {
  return (
    <div className="about-page space-y-20">
      <section className="about-panorama">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-6">
            <span className="tag w-fit">من نحن</span>
            <h1 className="about-panorama__title">
              العبور للتلخيص الجمركي.. فريق لا يغادر المنفذ حتى تمر بضاعتك بسلاسة.
            </h1>
            <p className="about-panorama__text">
              بدأنا عام 2015 برؤية واضحة: دمج خبرة التعامل مع الجهات الرسمية مع منصة رقمية
              تضع عملاءنا في صورة ما يحدث لحظة بلحظة. اليوم نخدم شركات تجارية وصناعية في
              المملكة والخليج عبر فرق ميدانية وتقنية مترابطة.
            </p>
            <div className="metric-mosaic">
              {brandMetrics.map((metric) => (
                <div key={metric.label} className="metric-mosaic__cell">
                  <span className="metric-mosaic__value">{metric.value}</span>
                  <span className="metric-mosaic__label">{metric.label}</span>
                  <span className="metric-mosaic__detail">{metric.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panorama-media">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
              alt="فريق العبور"
              loading="lazy"
            />
            <div className="panorama-media__card glass-panel">
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">التواجد</p>
              <p className="text-lg font-semibold text-slate-900">35 متخصصاً</p>
              <p className="text-xs text-slate-500">فريق موزع على الموانئ والمطارات</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="container grid gap-8 lg:grid-cols-[1fr,0.9fr]">
          <div className="about-story__text space-y-4">
            <p className="section-title text-2xl">قصتنا السريعة</p>
            <p className="leading-8 text-sm text-slate-600">
              بدأنا في الرياض بفريق مكون من ثلاثة أشخاص، ثم توسعنا لنغطي المنافذ البحرية
              والجوية والبرية. نعتمد في كل محطة على شراكات محلية قوية ونستثمر باستمرار في
              تدريب الفرق على أحدث الأنظمة الحكومية والتقنيات اللوجستية.
            </p>
            <p className="text-sm text-slate-600">
              خلال عشر سنوات أنجزنا أكثر من 18 ألف بيان جمركي وساعدنا عملاءنا على خفض
              تكاليف الغرامات والتخزين عبر الاستجابة السريعة والشفافية الكاملة.
            </p>
          </div>
          <div className="about-collage">
            <div className="about-collage__item">
              <img
                src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=800&q=80"
                alt="اجتماع قيادة"
                loading="lazy"
              />
            </div>
            <div className="about-collage__item about-collage__item--small">
              <img
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=500&q=80"
                alt="عمل ميداني"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="about-dna">
        <div className="container space-y-6">
          <p className="section-title text-2xl">جوهر العبور</p>
          <div className="dna-grid">
            {dnaCards.map((item) => (
              <article key={item.title} className="dna-card">
                <span
                  className="dna-card__icon"
                  style={{ background: item.accent }}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div>
                  <p className="dna-card__title">{item.title}</p>
                  <p className="dna-card__text">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-leadership">
        <div className="container space-y-6">
          <div className="flex flex-col gap-2">
            <p className="section-title text-2xl">فريق القيادة</p>
            <p className="text-sm text-slate-600 max-w-3xl">
              تكامل بين خبرات العمليات الجمركية، الشحن الدولي، وتجربة العملاء لضمان رؤية واحدة
              لكل ملف.
            </p>
          </div>
          <div className="leadership-roll">
            {leadershipTeam.map((member) => (
              <article key={member.name} className="leadership-card glass-panel">
                <div className="leadership-card__avatar">{member.name[0]}</div>
                <div className="leadership-card__body">
                  <p className="text-lg font-bold text-slate-900">{member.name}</p>
                  <p className="text-sm text-slate-600">{member.role}</p>
                  <p className="text-xs text-slate-500">خبرة: {member.experience}</p>
                  <p className="text-xs text-slate-500">{member.quote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-culture-tiles">
        <div className="container grid gap-6 lg:grid-cols-3">
          {cultureHighlights.map((item) => (
            <article key={item.title} className="culture-tile glass-panel">
              <span className="culture-tile__icon" aria-hidden="true">
                {item.icon}
              </span>
              <p className="text-sm font-semibold text-slate-800">{item.title}</p>
              <p className="text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-partners-marquee">
        <div className="container space-y-4">
          <p className="section-title text-2xl">شركاؤنا</p>
          <div className="partner-marquee">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="partner-marquee__card">
                <p className="text-sm font-semibold text-slate-900">{partner.name}</p>
                <p className="text-xs text-slate-500">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

