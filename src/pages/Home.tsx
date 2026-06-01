import Hero from '../components/sections/Hero'
import Categories from '../components/sections/Categories'

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      
      {/* Editorial Section */}
      <section className="py-32 bg-charcoal text-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-gold/20 animate-ken-burns"></div>
            <img 
              src="/images/products/jalaba_fassia_white_1780303464044.png" 
              alt="Artisanat" 
              className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 border border-ivory/10 transform translate-x-6 translate-y-6"></div>
          </div>
          
          <div className="space-y-8">
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">L'Art de Vivre Colonial</span>
            <h2 className="text-5xl lg:text-7xl font-display leading-[1.1]">Patrimoine & <br /><span className="text-gold italic">Modernité</span></h2>
            <p className="text-ivory/60 leading-relax max-w-lg font-light text-lg">
              Chaque pièce de Dar Al Asala est le fruit d'un savoir-faire ancestral transmis de génération en génération. Nous collaborons avec les meilleurs artisans de Fès et Marrakech pour vous offrir l'exception.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold text-ivory hover:text-gold transition-colors">
              Découvrir notre histoire
              <div className="w-12 h-px bg-gold group-hover:w-20 transition-all"></div>
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
