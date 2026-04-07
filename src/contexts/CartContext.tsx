import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  image: string;
  category: string;
  quantity: number;
  packageItems: string[];
  extras: string[];
  selectedItems: string[];
  customDishes: string[];
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity' | 'selectedItems' | 'customDishes'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleDish: (id: string, dish: string) => void;
  addCustomDish: (id: string, dish: string) => void;
  removeCustomDish: (id: string, dish: string) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, 'quantity' | 'selectedItems' | 'customDishes'>) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, selectedItems: [...item.packageItems], customDishes: [] }];
    });
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return removeItem(id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const toggleDish = (id: string, dish: string) => {
    setItems(prev => prev.map(i => {
      if (i.id !== id) return i;
      const selected = i.selectedItems.includes(dish)
        ? i.selectedItems.filter(d => d !== dish)
        : [...i.selectedItems, dish];
      return { ...i, selectedItems: selected };
    }));
  };

  const addCustomDish = (id: string, dish: string) => {
    setItems(prev => prev.map(i => {
      if (i.id !== id || i.customDishes.includes(dish)) return i;
      return { ...i, customDishes: [...i.customDishes, dish] };
    }));
  };

  const removeCustomDish = (id: string, dish: string) => {
    setItems(prev => prev.map(i => {
      if (i.id !== id) return i;
      return { ...i, customDishes: i.customDishes.filter(d => d !== dish) };
    }));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, toggleDish, addCustomDish, removeCustomDish, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
