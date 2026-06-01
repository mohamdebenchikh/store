import { useEffect, useRef, useState } from 'react';
import type { Category } from '../../types/product';
import { categories } from '../../data/categories';

const Categories = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            if (id) {
              setVisibleItems((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll('.category-card');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-display text-charcoal mb-4">Notre Collection</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto"></div>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {categories.map((category, i) => {
            const isLarge = category.id === 'jalaba';
            return (
              <div
                key={category.id}
                data-id={category.id}
                className={`category-card relative group overflow-hidden cursor-pointer ${
                  isLarge ? 'md:row-span-2' : ''
                } ${visibleItems.has(category.id) ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>
                <div className="absolute inset-4 border border-ivory/20 pointer-events-none group-hover:inset-6 transition-all duration-500"></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-left" dir="ltr">
                  <div className="flex flex-col items-start">
                    <span className="font-arabic text-gold text-lg mb-1">{category.nameAr}</span>
                    <h3 className="font-display text-2xl lg:text-3xl text-ivory mb-1">
                      {category.name}
                    </h3>
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs uppercase tracking-[0.2em] text-ivory/60 font-sans">
                        {category.productCount} Produits
                      </span>
                      <span className="text-gold text-sm tracking-widest opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 font-semibold">
                        EXPLORER →
                      </span>
                    </div>
                  </div>
                </div>

                {/* Navigation Link (Mock) */}
                <a 
                  href={`/shop?category=${category.slug}`}
                  className="absolute inset-0 z-10"
                  onClick={(e) => e.preventDefault()}
                ></a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
