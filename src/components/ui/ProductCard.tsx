import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product, ColorOption } from '../../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart, onQuickView }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [activeColor, setActiveColor] = useState<ColorOption>(product.colors[0]);

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Best Seller': return 'bg-gold';
      case 'New': return 'bg-deep-green';
      case 'Premium': return 'bg-clay';
      case 'Artisan': return 'bg-umber';
      default: return 'bg-charcoal';
    }
  };

  return (
    <div 
      className="group flex flex-col items-start w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Area */}
      <Link 
        to={`/product/${product.slug}`}
        className="relative w-full aspect-[3/4] overflow-hidden bg-sand/10 border border-sand/20 cursor-pointer"
      >
        {/* Main Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        
        {/* Alt Image (slide-in) */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alt view`}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? 'translate-x-0' : 'translate-x-full'
            }`}
          />
        )}

        {/* Badge Ribbon */}
        {product.badge && (
          <div className={`absolute top-0 left-0 ${getBadgeColor(product.badge)} text-ivory text-[10px] font-bold uppercase tracking-widest px-4 py-1 z-10 shadow-md`}>
            {product.badge}
          </div>
        )}

        {/* Wishlist Icon */}
        <button 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className="absolute top-4 right-4 z-10 text-ivory hover:text-gold transition-colors duration-300 drop-shadow-md"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 000-7.78v0z"></path>
          </svg>
        </button>

        {/* Quick View Button */}
        <button 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickView?.(product); }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ivory/90 backdrop-blur-sm text-charcoal px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-100' : ''}`}
        >
          Aperçu Rapide
        </button>

        {/* Add to Cart Slide-up */}
        <button 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart?.(product); }}
          className={`absolute bottom-0 left-0 right-0 bg-gold text-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-500 transform ${
            isHovered ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          Ajouter au Panier
        </button>
      </Link>

      {/* Product Info */}
      <div className="mt-6 flex flex-col items-start w-full">
        <div className="flex justify-between items-start w-full mb-1">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-display text-xl text-charcoal leading-tight hover:text-umber transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>
          <div className="flex flex-col items-end">
            <span className="font-sans font-bold text-charcoal">
              {product.price} MAD
            </span>
            {product.salePrice && (
              <span className="text-gold text-xs font-semibold line-through opacity-70">
                {product.salePrice} MAD
              </span>
            )}
          </div>
        </div>
        
        <span className="font-arabic text-amber-900/40 text-sm mb-3">
          {product.nameAr}
        </span>

        {/* Color Swatches */}
        <div className="flex gap-2">
          {product.colors.map((color) => (
            <div key={color.name} className="relative group/swatch">
              <button
                onClick={() => setActiveColor(color)}
                className={`w-3 h-3 rounded-full border border-charcoal/10 transition-transform ${
                  activeColor.name === color.name ? 'scale-150 ring-1 ring-gold ring-offset-2' : 'hover:scale-125'
                }`}
                style={{ backgroundColor: color.hex }}
              ></button>
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-charcoal text-ivory text-[10px] px-2 py-1 opacity-0 group-hover/swatch:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                {color.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
