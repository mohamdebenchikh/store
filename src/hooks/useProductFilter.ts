import { useState, useMemo } from 'react';
import type { Product } from '../types/product';

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  sortBy: string;
}

export const useProductFilter = (initialProducts: Product[]) => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 1500],
    sizes: [],
    colors: [],
    sortBy: 'newest'
  });

  const [page, setPage] = useState(1);
  const itemsPerPage = 9;

  const filteredProducts = useMemo(() => {
    let result = initialProducts.filter((product) => {
      const matchCategory = filters.categories.length === 0 || filters.categories.includes(product.category);
      const matchPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      const matchSize = filters.sizes.length === 0 || product.sizes.some(s => filters.sizes.includes(s));
      const matchColor = filters.colors.length === 0 || product.colors.some(c => filters.colors.includes(c.name));
      
      return matchCategory && matchPrice && matchSize && matchColor;
    });

    // Sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'best-sellers':
        result = result.filter(p => p.badge === 'Best Seller').concat(result.filter(p => p.badge !== 'Best Seller'));
        break;
      case 'newest':
      default:
        // Mock newest by reversing or assuming order
        break;
    }

    return result;
  }, [initialProducts, filters]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, page * itemsPerPage);
  }, [filteredProducts, page]);

  const hasMore = displayedProducts.length < filteredProducts.length;

  const toggleCategory = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
    setPage(1);
  };

  const setSortBy = (sort: string) => {
    setFilters(prev => ({ ...prev, sortBy: sort }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, 1500],
      sizes: [],
      colors: [],
      sortBy: 'newest'
    });
    setPage(1);
  };

  return {
    filters,
    setFilters,
    displayedProducts,
    totalCount: filteredProducts.length,
    hasMore,
    loadMore: () => setPage(prev => prev + 1),
    toggleCategory,
    setSortBy,
    clearFilters
  };
};
