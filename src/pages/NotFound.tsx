import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <svg width="400" height="400" viewBox="0 0 100 100" className="text-charcoal scale-[2]">
          <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="text-center space-y-8 relative z-10">
        <div className="relative inline-block px-12 py-6 border border-gold/20">
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-ivory px-4 text-gold font-arabic text-xl">٤٠٤</span>
          <h1 className="text-8xl font-display text-charcoal">404</h1>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-4xl font-display text-charcoal">Page introuvable</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-charcoal/40 max-w-sm mx-auto leading-loose">
            Il semble que le chemin vers cette pièce artisanale ait été égaré dans la Médina.
          </p>
        </div>

        <div className="pt-8">
          <Link 
            to="/" 
            className="px-12 py-5 bg-charcoal text-ivory text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all"
          >
            Retour à l'Accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
