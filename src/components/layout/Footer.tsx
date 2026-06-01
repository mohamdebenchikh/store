import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t, dir } = useLanguage();
  return (
    <footer className="bg-charcoal text-ivory/60 relative overflow-hidden">
      {/* Decorative Gradient Border */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-to-r from-gold via-umber to-gold" />
      
      {/* Geometric Banner Strip */}
      <div className="h-8 bg-gold/5 flex items-center justify-center overflow-hidden opacity-20 select-none pointer-events-none">
        <div className="flex gap-12 whitespace-nowrap animate-marquee">
          {[...Array(20)].map((_, i) => (
            <svg key={i} width="24" height="24" viewBox="0 0 100 100" className="text-gold">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="3" transform="rotate(45 50 50)" />
            </svg>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-left">
        {/* Brand Column */}
        <div className="space-y-8">
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-arabic text-3xl leading-none text-gold">دار الأصالة</span>
            <span className="font-sans text-[10px] tracking-[0.4em] font-medium uppercase mt-1 text-ivory/40">
              Dar Al Asala
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs italic font-arabic text-ivory/40">
            {t('footer.tagline')}
          </p>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-deep-green bg-deep-green/5 py-2 px-4 shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            {t('footer.shipping_badge')}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h5 className="text-ivory uppercase tracking-[0.3em] text-[10px] font-bold mb-8">{t('footer.navigation')}</h5>
          <ul className="space-y-4 text-[10px] tracking-[0.2em] font-bold uppercase transition-all">
            {['Collection', 'À Propos', 'Contact', 'FAQ', 'Politique de retour'].map((link) => (
              <li key={link}>
                <Link to={link === 'À Propos' ? '/about' : '/shop'} className="hover:text-gold transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-gold group-hover:w-4 transition-all duration-300" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h5 className="text-ivory uppercase tracking-[0.3em] text-[10px] font-bold mb-8">{t('footer.categories')}</h5>
          <ul className="space-y-4 text-[10px] tracking-[0.2em] font-bold uppercase">
            {['Jalaba Fo9iya', 'Jabador', 'Sarwal Qandrissi', 'Balgha', 'Ensembles'].map((cat) => (
              <li key={cat}>
                <Link to="/shop" className="hover:text-gold transition-colors">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-8">
          <div>
            <h5 className="text-ivory uppercase tracking-[0.3em] text-[10px] font-bold mb-8">{t('footer.contact')}</h5>
            <ul className="space-y-4 text-[11px] font-medium font-sans">
              <li className="flex gap-4">
                <span className="text-gold"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                Derb Seffarine, Médina de Fès
              </li>
              <li className="flex gap-4">
                <span className="text-gold"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg></span>
                +212 535 000 000
              </li>
              <li className="flex gap-4">
                <span className="text-gold"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></span>
                Lun–Sam 9h–20h
              </li>
            </ul>
          </div>
          
          {/* Social Icons */}
          <div className="flex gap-4">
            {['instagram', 'facebook', 'message-circle'].map((icon) => (
              <a key={icon} href="#" className="w-10 h-10 rounded-full border border-ivory/10 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-ivory/5 py-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-ivory/20">
          &copy; {new Date().getFullYear()} DAR AL ASALA. All rights reserved.
        </p>
        
        {/* Payment Icons */}
        <div className="flex items-center gap-6 opacity-20 grayscale">
          {['CMI', 'VISA', 'MASTERCARD', 'CASH'].map(p => (
            <span key={p} className="text-[10px] font-bold tracking-widest">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
