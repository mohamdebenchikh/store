import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const CartSidebar = () => {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, totalPrice } = useCart();
  const { t, dir } = useLanguage();
  const shippingThreshold = 500;
  const shippingCost = totalPrice >= shippingThreshold ? 0 : 40;
  const total = totalPrice + shippingCost;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-100 transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleCart}
      />

      {/* Sidebar */}
      <aside className={`fixed top-0 right-0 h-full w-full max-w-md bg-ivory z-101 shadow-2xl transition-transform duration-500 ease-in-out border-l border-sand/30 flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="p-6 border-b border-sand/20 flex justify-between items-center bg-white/50">
          <div className="space-y-1">
            <h2 className="text-xl font-display text-charcoal">Mon Panier</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">
              {items.length} article{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button 
            onClick={toggleCart}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-charcoal/5 transition-colors text-charcoal/40 hover:text-charcoal"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-32 h-32 opacity-20">
                {/* Simple Moroccan Lantern SVG */}
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 5 L40 25 L60 25 Z" />
                  <rect x="35" y="25" width="30" height="50" rx="2" />
                  <path d="M35 75 L30 95 L70 95 L65 75 Z" />
                  <line x1="40" y1="35" x2="60" y2="35" stroke="white" strokeWidth="1" />
                  <line x1="40" y1="50" x2="60" y2="50" stroke="white" strokeWidth="1" />
                  <line x1="40" y1="65" x2="60" y2="65" stroke="white" strokeWidth="1" />
                </svg>
              </div>
              <div className="space-y-2">
                <p className="text-charcoal font-display text-lg">Votre panier est vide</p>
                <p className="text-charcoal/40 text-[10px] uppercase tracking-widest leading-loose">
                  Découvrez nos collections traditionnelles<br />artisanales de Fès.
                </p>
              </div>
              <button 
                onClick={toggleCart}
                className="px-8 py-3 bg-charcoal text-ivory text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-gold transition-colors"
              >
                Continuer mes achats
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor.name}`} className="flex gap-4 group">
                <div className="w-24 aspect-3/4 bg-sand/10 overflow-hidden border border-sand/20">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-sm font-display text-charcoal leading-tight">{item.name}</h3>
                    <button 
                      onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor.name)}
                      className="text-charcoal/30 hover:text-red-800 transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <p className="font-arabic text-[10px] text-umber/60 -mt-1">{item.nameAr}</p>
                  <p className="text-[9px] uppercase tracking-widest text-charcoal/40 font-bold">
                    {item.selectedSize} | {item.selectedColor.name}
                  </p>
                  
                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center border border-charcoal/5 bg-white">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor.name, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-charcoal hover:text-ivory transition-all text-xs"
                      >-</button>
                      <span className="w-8 text-center font-bold text-[10px]">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor.name, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-charcoal hover:text-ivory transition-all text-xs"
                      >+</button>
                    </div>
                    <span className="text-sm font-bold text-gold">{item.price * item.quantity} MAD</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-sand/20 space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-charcoal/40">
                <span>Sous-total</span>
                <span>{totalPrice} MAD</span>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-charcoal/40">
                <span>Livraison</span>
                <span className={shippingCost === 0 ? 'text-deep-green' : ''}>
                  {shippingCost === 0 ? 'GRATUITE' : `${shippingCost} MAD`}
                </span>
              </div>
              {shippingCost > 0 && (
                <p className="text-[9px] text-gold font-bold uppercase tracking-widest text-center bg-gold/5 py-2">
                  Plus que {shippingThreshold - totalPrice} MAD pour la livraison gratuite
                </p>
              )}
              <div className="h-px bg-sand/30 my-4" />
              <div className="flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-charcoal">Total</span>
                <div className="text-right">
                  <p className="text-2xl font-bold text-charcoal">{total} MAD</p>
                  <p className="text-[9px] text-charcoal/30 font-bold uppercase tracking-widest italic">TVA incluse (TTC)</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link 
                to="/checkout" 
                onClick={toggleCart}
                className="w-full h-14 bg-charcoal text-ivory flex items-center justify-center text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-colors"
              >
                Passer la Commande
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;
