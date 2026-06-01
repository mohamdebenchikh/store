import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

const Navbar = () => {
  const scrollPosition = useScrollPosition();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toggleCart, totalItems } = useCart();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t('nav.collection'), path: '/shop' },
    { name: t('nav.jalaba'), path: '/shop?category=jalaba' },
    { name: t('nav.jabador'), path: '/shop?category=jabador' },
    { name: t('nav.sarwal'), path: '/shop?category=sarwal' },
    { name: t('nav.balgha'), path: '/shop?category=balgha' },
    { name: t('nav.about'), path: '/about' }
  ];

  const isScrolled = scrollPosition > 50;
  const isHomePage = location.pathname === '/';

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? 'bg-ivory py-4 border-b border-sand/30 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
      dir="ltr"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Left: Logo */}
        <Link to="/" className="flex flex-col items-start group">
          <span className={`font-arabic text-2xl leading-none transition-colors duration-500 ${
            isScrolled || !isHomePage ? 'text-charcoal' : 'text-ivory group-hover:text-gold'
          }`}>دار الأصالة</span>
          <span className={`font-sans text-[10px] tracking-[0.3em] font-medium uppercase mt-1 transition-colors duration-500 ${
            isScrolled || !isHomePage ? 'text-umber' : 'text-gold'
          }`}>
            Dar Al Asala
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative group py-2"
            >
              <span className={`text-xs tracking-widest uppercase transition-all duration-500 ${
                isScrolled || !isHomePage 
                  ? 'text-charcoal/60 hover:text-charcoal' 
                  : 'text-ivory/70 hover:text-ivory'
              }`}>
                {link.name}
              </span>
              <span className="absolute bottom-0 left-0 h-[1.5px] bg-gold w-0 group-hover:w-full transition-all duration-500"></span>
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <div className={`hidden sm:flex items-center gap-2 text-[10px] font-bold tracking-widest transition-colors duration-500 ${
            isScrolled || !isHomePage ? 'text-charcoal/60' : 'text-ivory/60'
          }`}>
            <button 
              onClick={() => setLanguage('ar')}
              className={`hover:text-gold transition-colors ${language === 'ar' ? 'text-gold' : ''}`}
            >
              AR
            </button>
            <span className="opacity-30">|</span>
            <button 
              onClick={() => setLanguage('fr')}
              className={`hover:text-gold transition-colors ${language === 'fr' ? 'text-gold' : ''}`}
            >
              FR
            </button>
          </div>

          <button className={`transition-colors duration-500 ${
            isScrolled || !isHomePage ? 'text-charcoal hover:text-gold' : 'text-ivory hover:text-gold'
          }`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <button 
            onClick={toggleCart}
            className={`relative transition-colors duration-500 ${
              isScrolled || !isHomePage ? 'text-charcoal hover:text-gold' : 'text-ivory hover:text-gold'
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4Z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 01-8 0"></path>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold text-charcoal text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-ivory">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className={`lg:hidden transition-colors duration-500 ${
              isScrolled || !isHomePage ? 'text-charcoal' : 'text-ivory'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isMenuOpen ? <path d="M18 6L6 18M6 6l12 12"></path> : <path d="M4 8h16M4 16h16"></path>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-charcoal z-90 transition-transform duration-700 ease-in-out ${
        isMenuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="h-full flex flex-col justify-center items-center gap-8 p-6 text-center">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-4xl font-display text-ivory transition-all duration-700 delay-[${i * 100}ms] ${
                isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
