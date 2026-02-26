import { createContext, useContext, useState, ReactNode } from "react";
import { BasketItem, Product } from "../types";
import { isOfferActive } from "../lib/utils";

interface BasketContextType {
  items: BasketItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearBasket: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getTotalSavings: () => number;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BasketItem[]>([]);

  const addItem = (product: Product, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearBasket = () => {
    setItems([]);
  };

  const getTotal = () => {
    return items.reduce((total, item) => {
      const activeOffer = item.product.offer && isOfferActive(item.product.offer);
      const discount = activeOffer 
        ? item.product.offer!.discount 
        : item.product.discount || 0;
      
      const price = discount > 0
        ? item.product.price * (1 - discount / 100)
        : item.product.price;
      
      return total + price * item.quantity;
    }, 0);
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  const getTotalSavings = () => {
    return items.reduce((savings, item) => {
      const activeOffer = item.product.offer && isOfferActive(item.product.offer);
      const discount = activeOffer 
        ? item.product.offer!.discount 
        : item.product.discount || 0;
      
      if (discount > 0) {
        const originalPrice = item.product.originalPrice || item.product.price;
        const finalPrice = item.product.price * (1 - discount / 100);
        return savings + (originalPrice - finalPrice) * item.quantity;
      }
      return savings;
    }, 0);
  };

  return (
    <BasketContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearBasket,
        getTotal,
        getItemCount,
        getTotalSavings,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const context = useContext(BasketContext);
  if (context === undefined) {
    throw new Error("useBasket must be used within a BasketProvider");
  }
  return context;
}
