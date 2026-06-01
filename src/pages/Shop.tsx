import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { useProductFilter } from '../hooks/useProductFilter';
import ProductCard from '../components/ui/ProductCard';
import ProductSkeleton from '../components/ui/ProductSkeleton';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryQuery = searchParams.get('category');
  
  const {
    filters,
    setFilters,
    displayedProducts,
    totalCount,
    hasMore,
    loadMore,
    toggleCategory,
    setSortBy,
    clearFilters
  } = useProductFilter(products);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (categoryQuery) {
      setFilters(prev => ({ ...prev, categories: [categoryQuery] }));
    }
  }, [categoryQuery, setFilters]);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'Blanc', hex: '#FFFFFF' },
    { name: 'Marine', hex: '#000080' },
    { name: 'Noir', hex: '#000000' },
    { name: 'Sable', hex: '#C2B280' },
    { name: 'Vert Royal', hex: '#004225' }
  ];

  return (
    <div className="min-h-screen bg-ivory pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-left">
            <h1 className="text-4xl lg:text-5xl font-display text-charcoal mb-2">Collection Excellence</h1>
            <p className="text-charcoal/50 text-sm tracking-widest uppercase">{totalCount} articles trouvés</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex-1 md:flex-none border border-charcoal/10 bg-white px-6 py-3 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:border-gold transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"></path></svg>
              Filtres
            </button>
            <select 
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 md:flex-none border border-charcoal/10 bg-white px-6 py-3 text-xs uppercase tracking-widest font-semibold outline-none focus:border-gold transition-colors"
            >
              <option value="newest">Nouveautés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="best-sellers">Best Sellers</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar / Filters */}
          <aside className={`lg:w-64 space-y-10 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            {/* Active Filters */}
            {filters.categories.length > 0 && (
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal/40 mb-4">Filtres actifs</h4>
                <div className="flex flex-wrap gap-2">
                  {filters.categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className="bg-gold/10 text-gold border border-gold/20 px-3 py-1 text-[10px] uppercase font-bold flex items-center gap-2"
                    >
                      {cat} <span>×</span>
                    </button>
                  ))}
                  <button onClick={clearFilters} className="text-[10px] uppercase font-bold text-charcoal/40 hover:text-charcoal underline underline-offset-4">Tout effacer</button>
                </div>
              </div>
            )}

            {/* Category Filter */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal mb-6 border-b border-charcoal/10 pb-2">Catégories</h4>
              <div className="space-y-3">
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={filters.categories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      className="w-4 h-4 border-charcoal/20 accent-gold"
                    />
                    <span className="text-sm text-charcoal/70 group-hover:text-amber-900 transition-colors">{cat.name}</span>
                    <span className="ml-auto text-[10px] text-charcoal/30">{cat.productCount}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal mb-6 border-b border-charcoal/10 pb-2">Prix (MAD)</h4>
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="0" 
                  max="1500" 
                  step="50"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
                  className="w-full accent-gold"
                />
                <div className="flex justify-between text-xs font-semibold text-charcoal/50">
                  <span>0 MAD</span>
                  <span>{filters.priceRange[1]} MAD</span>
                </div>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal mb-6 border-b border-charcoal/10 pb-2">Tailles</h4>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setFilters(prev => ({
                      ...prev,
                      sizes: prev.sizes.includes(size) ? prev.sizes.filter(s => s !== size) : [...prev.sizes, size]
                    }))}
                    className={`py-2 text-[10px] font-bold border transition-all ${
                      filters.sizes.includes(size) ? 'bg-charcoal text-ivory border-charcoal' : 'border-charcoal/10 hover:border-gold'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal mb-6 border-b border-charcoal/10 pb-2">Couleurs</h4>
              <div className="flex flex-wrap gap-3">
                {colors.map(color => (
                  <button 
                    key={color.name}
                    onClick={() => setFilters(prev => ({
                      ...prev,
                      colors: prev.colors.includes(color.name) ? prev.colors.filter(c => c !== color.name) : [...prev.colors, color.name]
                    }))}
                    className={`w-6 h-6 rounded-full border border-charcoal/10 relative transition-transform ${
                      filters.colors.includes(color.name) ? 'scale-125 ring-2 ring-gold ring-offset-2' : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
                {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            ) : displayedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-40 text-center">
                <div className="mb-8 opacity-20">
                  <svg width="120" height="120" viewBox="0 0 100 100" className="text-umber">
                    <path d="M50 0L61.2 34.5H97.5L68 55.9L79.2 90.4L50 69L20.8 90.4L32 55.9L2.5 34.5H38.8L50 0Z" fill="currentColor" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display text-charcoal mb-4">Aucun article trouvé</h3>
                <p className="text-charcoal/60 max-w-xs mb-8">Essayez de modifier vos filtres pour trouver ce que vous cherchez.</p>
                <button 
                  onClick={clearFilters}
                  className="bg-umber text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-clay transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}

            {/* Load More */}
            {hasMore && (
              <div className="mt-20 flex justify-center">
                <button 
                  onClick={loadMore}
                  className="group flex flex-col items-center gap-4 transition-all"
                >
                  <span className="text-xs uppercase tracking-[0.4em] font-bold text-charcoal/40 group-hover:text-charcoal transition-colors">Charger plus</span>
                  <div className="w-px h-16 bg-linear-to-b from-gold to-transparent"></div>
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
