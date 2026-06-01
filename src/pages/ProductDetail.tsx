import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import SizeGuideModal from '../components/ui/SizeGuideModal';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  
  const [activeImage, setActiveImage] = useState(product?.images[0] || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('Description');

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="text-center">
          <h2 className="text-3xl font-display text-charcoal mb-4">Produit non trouvé</h2>
          <Link to="/shop" className="text-gold underline uppercase tracking-widest text-sm font-bold">Retour à la boutique</Link>
        </div>
      </div>
    );
  }

  const accordions = [
    { title: 'Description', content: product.description },
    { title: 'Guide des Tailles', content: 'Voir notre tableau de mesures détaillé pour trouver votre coupe idéale.' },
    { title: 'Livraison & Retours', content: 'Livraison standard gratuite au Maroc en 2-4 jours ouvrables. Retours possibles sous 14 jours.' },
    { title: 'Entretien', content: 'Lavage à la main recommandé. Repassage doux à l\'envers. Ne pas utiliser d\'eau de javel.' }
  ];

  return (
    <div className="min-h-screen bg-ivory pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-charcoal/40 mb-12">
          <Link to="/" className="hover:text-gold transition-colors">Accueil</Link>
          <span className="text-gold/30">&gt;</span>
          <Link to="/shop" className="hover:text-gold transition-colors">Collection</Link>
          <span className="text-gold/30">&gt;</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-gold transition-colors capitalize">{product.category}</Link>
          <span className="text-gold/30">&gt;</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Image Gallery (55%) */}
          <div className="w-full lg:w-[55%] space-y-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand/10 border border-sand/20 group">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 cursor-zoom-in"
              />
              {product.badge && (
                <div className="absolute top-0 left-0 bg-gold text-ivory text-[10px] font-bold uppercase tracking-widest px-6 py-2 z-10 shadow-lg">
                  {product.badge}
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square overflow-hidden border transition-all ${
                    activeImage === img ? 'border-gold' : 'border-sand/20 hover:border-gold/50'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info Panel (45%) */}
          <div className="w-full lg:w-[45%]">
            <div className="lg:sticky lg:top-32 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gold mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4].map((s) => (
                      <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <defs>
                        <linearGradient id="half">
                          <stop offset="50%" stopColor="currentColor" />
                          <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                        </linearGradient>
                      </defs>
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase">4.5/5 (28 Avis)</span>
                </div>
                
                <h1 className="text-[2.5rem] font-display text-charcoal leading-tight">
                  {product.name}
                </h1>
                
                <p className="font-arabic text-lg text-umber -mt-2">
                  {product.nameAr}
                </p>

                <div className="flex items-baseline gap-4 pt-2">
                  <span className="text-4xl font-bold text-gold tracking-tight">{product.price} MAD</span>
                  <span className="text-charcoal/30 text-[10px] font-bold tracking-[0.2em] uppercase">TTC</span>
                </div>
              </div>

              <div className="h-px bg-gold/20 w-full"></div>

              <div className="flex flex-wrap items-center gap-y-4 gap-x-6 text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60">
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                  <span>100% Coton | Broderie à la main | Origine: Fès, Maroc</span>
                </div>
              </div>

              {/* Selectors */}
              <div className="space-y-8">
                {/* Size Selector */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Taille</label>
                    <button 
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-[10px] font-bold uppercase tracking-widest text-gold underline underline-offset-4"
                    >
                      Guide des Tailles
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((size) => {
                      const isAvailable = product.sizes.includes(size);
                      return (
                        <button
                          key={size}
                          disabled={!isAvailable}
                          onClick={() => setSelectedSize(size)}
                          className={`py-3 text-[10px] font-bold border transition-all ${
                            selectedSize === size 
                              ? 'bg-charcoal text-ivory border-charcoal' 
                              : isAvailable 
                                ? 'border-charcoal/10 hover:border-gold text-charcoal' 
                                : 'border-charcoal/5 text-charcoal/20 line-through cursor-not-allowed'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color Selector */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Couleur</label>
                  <div className="flex gap-4">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`group relative flex flex-col items-center gap-2`}
                      >
                        <div 
                          className={`w-10 h-10 rounded-full border border-charcoal/10 transition-all ${
                            selectedColor?.name === color.name ? 'ring-2 ring-gold ring-offset-4' : 'hover:scale-110'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className={`text-[9px] uppercase tracking-widest font-bold transition-colors ${
                          selectedColor?.name === color.name ? 'text-gold' : 'text-charcoal/40'
                        }`}>
                          {color.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & CTAs */}
                <div className="space-y-4 pt-4">
                  <div className="flex gap-4 h-14">
                    <div className="flex items-center border border-charcoal/10 bg-ivory">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-full flex items-center justify-center hover:bg-charcoal hover:text-ivory transition-all text-lg"
                      >-</button>
                      <span className="w-12 text-center font-bold text-sm text-charcoal">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-full flex items-center justify-center hover:bg-charcoal hover:text-ivory transition-all text-lg"
                      >+</button>
                    </div>
                    <button className="flex-1 bg-deep-green text-ivory text-[10px] uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-3 hover:bg-charcoal transition-all group">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:scale-110 transition-transform">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4Z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                      </svg>
                      Ajouter au Panier
                    </button>
                  </div>
                  <button className="w-full h-14 bg-gold text-charcoal text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-charcoal hover:text-ivory transition-all">
                    Commander Maintenant
                  </button>
                </div>
              </div>

              {/* Accordions */}
              <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                {accordions.map((acc) => (
                  <div key={acc.title} className="py-2">
                    <button 
                      onClick={() => setActiveAccordion(activeAccordion === acc.title ? null : acc.title)}
                      className="w-full flex justify-between items-center py-4 text-xs uppercase tracking-[0.2em] font-bold text-charcoal group"
                    >
                      {acc.title}
                      <span className={`transition-transform duration-300 ${activeAccordion === acc.title ? 'rotate-180' : ''}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === acc.title ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                      <p className="text-sm text-charcoal/60 leading-relaxed">
                        {acc.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-40">
            <div className="flex flex-col items-start mb-12">
              <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-2">Suggestions</span>
              <h2 className="text-4xl font-display text-charcoal">Vous Aimerez Aussi</h2>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x">
              {relatedProducts.map((p) => (
                <div key={p.id} className="min-w-[280px] snap-start">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
};

export default ProductDetail;
