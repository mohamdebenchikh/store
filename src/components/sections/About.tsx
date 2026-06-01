import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { t, dir } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <section id="about" className="overflow-hidden">
      {/* About Brand */}
      <div className="bg-sand py-24 relative">
        {/* Woven Texture SVG Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0h100v100H0z" fill="none" />
            <path d="M10 0v100M30 0v100M50 0v100M70 0v100M90 0v100M0 10h100M0 30h100M0 50h100M0 70h100M0 90h100" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Images */}
          <div className="relative">
            <div className="aspect-4/5 w-[80%] overflow-hidden shadow-2xl skew-y-2 border border-ivory/20">
              <img
                src="/images/products/06_Jabador_Malaki_White_Gold_Full_Set.png"
                alt="Artisanat"
                className="relative z-10 w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-80 overflow-hidden border-8 border-sand z-20 shadow-xl hidden lg:block">
                <img
                  src="/images/products/05_Jabador_Wedding_White_Gold_Embroidery.png"
                  alt="Détail Broderie"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">{t('about.label')}</span>
              <h2 className="text-5xl font-display text-charcoal leading-tight">
                {t('about.title')}
              </h2>
            </div>

            <div className="space-y-6 text-charcoal/70 leading-relaxed text-sm max-w-lg">
              <p>
                Dar Al Asala est née d'une passion pour l'héritage textile de Fès. Depuis plus de trois décennies, nous œuvrons à préserver les techniques de broderie ancestrale qui font la renommée de notre culture.
              </p>
              <p>
                Chaque pièce qui sort de notre atelier est le résultat d'un travail méticuleux, où chaque point est brodé à la main par des artisans passionnés, héritiers d'un art qui se transmet de génération en génération.
              </p>
              <p>
                Nous marions l'authenticité des coupes traditionnelles à une vision contemporaine de l'élégance marocaine, pour offrir à l'homme moderne des vêtements d'exception.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div>
                <p className="text-3xl font-display text-gold mb-1">37</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Ans d'expertise</p>
              </div>
              <div>
                <p className="text-3xl font-display text-gold mb-1">10k+</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Clients satisfaits</p>
              </div>
              <div>
                <p className="text-3xl font-display text-gold mb-1">100%</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Artisanal</p>
              </div>
            </div>

            <div className="pt-6">
              <button className="text-xs uppercase tracking-[0.3em] font-bold text-charcoal border-b border-charcoal/20 pb-2 hover:border-gold hover:text-gold transition-all">
                {t('about.cta')} {dir === 'rtl' ? '←' : '→'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-charcoal py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/30 to-transparent" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-display text-ivory">Rejoignez la Famille دار الأصالة</h2>
            <p className="text-ivory/40 text-[10px] uppercase tracking-[0.3em] font-bold">
              Recevez nos nouveautés et offres exclusives
            </p>
          </div>

          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto animate-fade-in text-left">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre email@exemple.com"
                  required
                  className="w-full h-14 bg-transparent border border-ivory/20 px-6 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <button
                type="submit"
                className="h-14 px-10 bg-gold text-charcoal text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-ivory transition-colors whitespace-nowrap"
              >
                S'inscrire
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-4 animate-fade-up">
              <div className="w-16 h-16 rounded-full bg-deep-green flex items-center justify-center text-ivory shadow-lg shadow-deep-green/20">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <p className="text-ivory font-display text-xl">Bienvenue au club, nous sommes ravis de vous avoir!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
