import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { label: 'الرئيسية', path: '/' },
  { label: 'خدماتنا', path: '/services' },
  { label: 'من نحن', path: '/about' },
  { label: 'الأسئلة الشائعة', path: '/faq' },
  { label: 'تواصل معنا', path: '/contact' },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/90 backdrop-blur-xl">
      <div className="container flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white font-bold text-xl">
            ع
          </div>
          <div>
            <p className="text-sm text-slate-500">العبور للتلخيص الجمركي</p>
            <p className="text-lg font-semibold text-slate-900">
              حلول احترافية للحركة التجارية
            </p>
          </div>
        </Link>

        <button
          className="flex items-center justify-between rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="القائمة الرئيسية"
        >
          القائمة
          <span className="text-lg">{isMenuOpen ? '−' : '≡'}</span>
        </button>

        <nav
          className={`flex flex-col gap-3 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-600 md:flex md:flex-row md:flex-wrap md:items-center md:gap-3 md:border-none md:pt-0 ${
            isMenuOpen ? 'flex' : 'hidden'
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow'
                    : 'hover:bg-slate-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="primary-button text-sm md:ml-2"
            onClick={closeMenu}
          >
            احجز استشارة
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header

