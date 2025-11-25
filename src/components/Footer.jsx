import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'سياسة الخصوصية', to: '#' },
  { label: 'الشروط والأحكام', to: '#' },
  { label: 'فيسبوك', to: 'https://facebook.com', external: true },
  { label: 'لينكدإن', to: 'https://linkedin.com', external: true },
]

const Footer = () => {
  return (
    <footer className="mt-12 bg-slate-900 text-white">
      <div className="container grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="text-2xl font-bold">العبور للتلخيص الجمركي</p>
          <p className="mt-4 text-sm text-slate-200 leading-7">
            نرافقكم في كل خطوة من رحلتكم اللوجستية من خلال فريق متخصص وخبرة
            تمتد لعشر سنوات في إنهاء الإجراءات الجمركية وتبسيط عمليات التوريد.
          </p>
        </div>
        <div>
          <p className="mb-4 text-lg font-semibold">روابط هامة</p>
          <div className="flex flex-col gap-3 text-sm text-slate-200">
            {footerLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.to}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              ),
            )}
          </div>
        </div>
        <div>
          <p className="mb-4 text-lg font-semibold">تواصلوا معنا</p>
          <p className="text-sm text-slate-200">البريد: info@el3bor-co.com</p>
          <p className="text-sm text-slate-200">الهاتف: 00966 50 123 4567</p>
          <p className="text-sm text-slate-200">العنوان: المنطقة الجمركية - الرياض</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-300">
        © {new Date().getFullYear()} العبور للتلخيص الجمركي. جميع الحقوق محفوظة.
      </div>
    </footer>
  )
}

export default Footer

