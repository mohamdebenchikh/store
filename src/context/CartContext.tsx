import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { CartItem, ColorOption } from '../types/product';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: any, selectedSize: string, selectedColor: ColorOption, quantity: number) => void;
  removeItem: (itemId: string, selectedSize: string, selectedColor: string) => void;
  updateQuantity: (itemId: string, selectedSize: string, selectedColor: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  totalItems: number;
  totalPrice: number;
  totalSavings: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('dar-al-asala-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('dar-al-asala-cart', JSON.stringify(items));
  }, [items]);

  const toggleCart = () => setIsOpen(!isOpen);

  const addItem = (product: any, selectedSize: string, selectedColor: ColorOption, quantity: number) => {
    setItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => 
          item.id === product.id && 
          item.selectedSize === selectedSize && 
          item.selectedColor.name === selectedColor.name
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      }

      return [...prevItems, { ...product, selectedSize, selectedColor, quantity }];
    });
    setIsOpen(true);
  };

  const removeItem = (itemId: string, selectedSize: string, selectedColor: string) => {
    setItems((prevItems) => 
      prevItems.filter(
        (item) => !(item.id === itemId && item.selectedSize === selectedSize && item.selectedColor.name === selectedColor)
      )
    );
  };

  const updateQuantity = (itemId: string, selectedSize: string, selectedColor: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prevItems) => 
      prevItems.map((item) => 
        item.id === itemId && item.selectedSize === selectedSize && item.selectedColor.name === selectedColor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);
  
  const totalPrice = useMemo(() => items.reduce((total, item) => total + (item.price * item.quantity), 0), [items]);

  const totalSavings = useMemo(() => items.reduce((total, item) => {
    if (item.salePrice) {
      return total + ((item.price - item.salePrice) * item.quantity);
    }
    return total;
  }, 0), [items]);

  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleCart,
      totalItems,
      totalPrice,
      totalSavings
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
