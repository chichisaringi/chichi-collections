import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import logo from '../assets/logo.png'

function Navbar() {
  const { t, i18n } = useTranslation()
  const user = localStorage.getItem('user')
  const [menuOpen, setMenuOpen] = useState(false)

  const changeLang = (lang) => {
    i18n.changeLanguage(lang)
    setMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 md:px-10 py-3">
      <div className="flex justify-between items-center">
        <Link to="/">
          <img src={logo} alt="Chichi Collections" className="h-14 md:h-16 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 text-sm tracking-widest items-center">
          <Link to="/products" className="hover:text-[#c9a84c] transition-all">{t('shop')}</Link>
          <Link to="/cart" className="hover:text-[#c9a84c] transition-all">{t('cart')}</Link>
          <Link to={user ? '/account' : '/login'} className="hover:text-[#c9a84c] transition-all">
            {user ? t('account') : t('login')}
          </Link>
          <div className="flex border border-gray-200">
            <button
              onClick={() => changeLang('en')}
              className={`px-3 py-1 text-xs tracking-widest transition-all ${
                i18n.language === 'en' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => changeLang('fr')}
              className={`px-3 py-1 text-xs tracking-widest transition-all ${
                i18n.language === 'fr' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => changeLang('sw')}
              className={`px-3 py-1 text-xs tracking-widest transition-all ${
                i18n.language === 'sw' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              SW
            </button>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-6 text-sm tracking-widest border-t border-gray-100 pt-6 pb-4">
          <Link to="/products" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">{t('shop')}</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">{t('cart')}</Link>
          <Link to={user ? '/account' : '/login'} onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">
            {user ? t('account') : t('login')}
          </Link>
          <div className="flex border border-gray-200 w-fit">
            <button
              onClick={() => changeLang('en')}
              className={`px-3 py-1 text-xs tracking-widest ${i18n.language === 'en' ? 'bg-black text-white' : ''}`}
            >
              EN
            </button>
            <button
              onClick={() => changeLang('fr')}
              className={`px-3 py-1 text-xs tracking-widest ${i18n.language === 'fr' ? 'bg-black text-white' : ''}`}
            >
              FR
            </button>
            <button
              onClick={() => changeLang('sw')}
              className={`px-3 py-1 text-xs tracking-widest ${i18n.language === 'sw' ? 'bg-black text-white' : ''}`}
            >
              SW
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar