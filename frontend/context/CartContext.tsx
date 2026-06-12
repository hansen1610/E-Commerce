"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Product, CartItem } from "@/lib/products";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "marketplace_cart_v2"; // Bumping version for migration
const OLD_STORAGE_KEY = "marketplace_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage & Migration
  useEffect(() => {
    // 1. Check for old storage
    if (localStorage.getItem(OLD_STORAGE_KEY)) {
      console.warn("[Cart] Legacy data detected. Migrating to v2 schema.");
      localStorage.removeItem(OLD_STORAGE_KEY); // Clear old data
    }

    // 2. Load current storage
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Extra validation: Ensure all have id and valid numbers
          const validated = parsed.filter(i => i.id && typeof i.price === 'number' && i.quantity >= 1);
          setItems(validated);
        }
      } catch (e) {
        console.error("[Cart] Failed to parse cart storage", e);
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sync with LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addItem = useCallback((product: Product) => {
    // 🛡️ STRICT VALIDATION (v5.2)
    const id = product._id || product.id;
    if (!id) {
        console.error("[Cart] Rejecting add: Product has no unique ID.");
        return;
    }
    if (typeof product.price !== 'number' || isNaN(product.price)) {
        console.error("[Cart] Rejecting add: Invalid price detected.");
        return;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        // Prevent exceeding stock
        if (existing.quantity >= product.stock) return prev;
        
        return prev.map((i) =>
          i.id === id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      
      const newItem: CartItem = {
        id: id,
        name: product.name,
        price: product.price,
        image: product.image || (product.images && product.images[0]) || "",
        quantity: 1,
        sellerId: typeof product.sellerId === 'object' ? product.sellerId._id : (product.sellerId || product.seller),
      };

      return [...prev, newItem];
    });
    
    setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isDrawerOpen,
        toggleDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
