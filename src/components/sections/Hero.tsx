import { useLanguage } from '../../context/LanguageContext';

const Hero = () => {
  const { t, dir } = useLanguage();
  return (
    <section className="relative w-full min-h-screen flex flex-col">
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Panel: 60% Editorial Photo */}
        <div className="relative w-full lg:w-[60%] h-[60vh] lg:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/products/hero_habille_marocain_1780303404688.png')] bg-cover bg-center animate-ken-burns"></div>
          <div className="absolute inset-0 bg-charcoal/30"></div>
          
          <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-16 text-ivory">
            {/* Moroccan Star SVG */}
            <div className="mb-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <svg width="40" height="40" viewBox="0 0 100 100" className="text-gold fill-current">
                <path d="M50 0L61.2 34.5H97.5L68 55.9L79.2 90.4L50 69L20.8 90.4L32 55.9L2.5 34.5H38.8L50 0Z" />
              </svg>
            </div>

            <h1 className="text-clamp-hero font-display leading-[0.9] mb-6 flex flex-col">
              <span className="animate-slide-up" style={{ animationDelay: '400ms' }}>{t('hero.title1')}</span>
              <span className="animate-slide-up" style={{ animationDelay: '600ms' }}>{t('hero.title2')}</span>
              <span className="animate-slide-up text-gold" style={{ animationDelay: '800ms' }}>{t('hero.title3')}</span>
            </h1>

            <p className="text-lg lg:text-xl font-sans italic opacity-90 mb-10 animate-slide-up" style={{ animationDelay: '1000ms' }}>
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: '1200ms' }}>
              <button className="border border-gold text-gold px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold hover:text-charcoal transition-all duration-500">
                {t('hero.cta')}
              </button>
              <button className="text-deep-green group relative py-4 text-xs uppercase tracking-[0.2em] font-semibold">
                {t('hero.newArrivals')}
                <span className={`absolute bottom-3 left-0 w-full h-px bg-deep-green transform scale-x-100 transition-transform ${dir === 'rtl' ? 'origin-right' : 'origin-left'}`}></span>
                <span className={`absolute bottom-3 left-0 w-full h-px bg-deep-green transform scale-x-0 group-hover:scale-x-100 transition-transform ${dir === 'rtl' ? 'origin-left' : 'origin-right'} duration-500`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: 40% Charcoal */}
        <div className="w-full lg:w-[40%] bg-charcoal p-8 lg:p-16 flex flex-col justify-center gap-8">
          {[
            { name: 'Jalaba', img: '/images/products/jalaba_fassia_white_1780303464044.png', color: 'sand' },
            { name: 'Jabador', img: '/images/products/jabador_royal_green_1780303614022.png', color: 'clay' },
            { name: 'Balgha', img: '/images/products/15_Babouche_ASALA_Black_Leather.png', color: 'gold' }
          ].map((item, i) => (
            <div 
              key={item.name}
              className="group flex items-center gap-6 cursor-pointer animate-slide-up"
              style={{ animationDelay: `${1400 + i * 200}ms` }}
            >
              <div className="relative w-24 h-24 overflow-hidden border border-white/10 group-hover:border-gold/50 transition-colors">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="flex flex-col">
                <span className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1">{item.name}</span>
                <h3 className="text-ivory text-xl font-display group-hover:translate-x-2 transition-transform duration-500">Collection Excellence</h3>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee strip */}
      <div className="w-full bg-charcoal border-y border-white/5 py-4 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee">
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase mx-4">
            جلابة · جبادور · سروال · بلغة · دار الأصالة · جلابة · جبادور · سروال · بلغة · دار الأصالة ·
          </span>
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase mx-4">
            جلابة · جبادور · سروال · بلغة · دار الأصالة · جلابة · جبادور · سروال · بلغة · دار الأصالة ·
          </span>
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase mx-4">
            جلابة · جبادور · سروال · بلغة · دار الأصالة · جلابة · جبادور · سروال · بلغة · دار الأصالة ·
          </span>
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase mx-4">
            جلابة · جبادور · سروال · بلغة · دار الأصالة · جلابة · جبادور · سروال · بلغة · دار الأصالة ·
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
