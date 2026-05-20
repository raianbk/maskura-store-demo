'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ShopifyProduct, ShopifyVariant } from '@/app/api/products/route';

export interface CartItem {
  id: string; // Unique string key (variantId)
  productId: number;
  productTitle: string;
  productHandle: string;
  variantId: number;
  variantTitle: string;
  price: number; // Base Variant Price
  compareAtPrice: number | null;
  image: string;
  quantity: number;
  vendor: string;
}

// Multi-Buy Pricing tier calculator helper
export const getMultiBuyDiscountedPrice = (basePrice: number, qty: number): number => {
  if (qty >= 10) return basePrice * 0.85; // 15% discount
  if (qty >= 5) return basePrice * 0.90;  // 10% discount
  if (qty >= 2) return basePrice * 0.95;  // 5% discount
  return basePrice;                       // 0% discount
};

// Helper to get active discount percentage label
export const getMultiBuyDiscountPercentage = (qty: number): number => {
  if (qty >= 10) return 15;
  if (qty >= 5) return 10;
  if (qty >= 2) return 5;
  return 0;
};

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartSavings: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (product: ShopifyProduct, selectedVariant: ShopifyVariant, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  quickViewProduct: ShopifyProduct | null;
  setQuickViewProduct: (product: ShopifyProduct | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopifyProduct | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('maskura_cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage', error);
    }
    setIsInitialized(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('maskura_cart', JSON.stringify(cart));
      } catch (error) {
        console.error('Failed to save cart to localStorage', error);
      }
    }
  }, [cart, isInitialized]);

  // Derived states incorporating dynamic multi-buy pricing
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  const cartTotal = cart.reduce((total, item) => {
    const discountedPrice = getMultiBuyDiscountedPrice(item.price, item.quantity);
    return total + discountedPrice * item.quantity;
  }, 0);

  const cartSavings = cart.reduce((total, item) => {
    const originalPrice = item.compareAtPrice && item.compareAtPrice > item.price 
      ? item.compareAtPrice 
      : item.price;
    const discountedPrice = getMultiBuyDiscountedPrice(item.price, item.quantity);
    
    // Total savings = original cost before any discount minus actual discounted cost paid
    const originalCost = originalPrice * item.quantity;
    const actualCost = discountedPrice * item.quantity;
    
    return total + Math.max(0, originalCost - actualCost);
  }, 0);

  const addToCart = useCallback((product: ShopifyProduct, selectedVariant: ShopifyVariant, quantity = 1) => {
    setCart((prevCart) => {
      const itemId = selectedVariant.id.toString();
      const existingItemIndex = prevCart.findIndex((item) => item.id === itemId);

      const price = parseFloat(selectedVariant.price);
      const compareAtPrice = selectedVariant.compare_at_price 
        ? parseFloat(selectedVariant.compare_at_price) 
        : null;

      const image = selectedVariant.featured_image?.src || 
                    (product.images && product.images.length > 0 ? product.images[0].src : '/placeholder-product.png');

      if (existingItemIndex > -1) {
        // Increment quantity of existing item
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        // Add new item
        const newItem: CartItem = {
          id: itemId,
          productId: product.id,
          productTitle: product.title,
          productHandle: product.handle,
          variantId: selectedVariant.id,
          variantTitle: selectedVariant.title === 'Default Title' ? '' : selectedVariant.title,
          price,
          compareAtPrice,
          image,
          quantity,
          vendor: product.vendor,
        };
        return [...prevCart, newItem];
      }
    });

    // Auto-open the cart drawer
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        cartSavings,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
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
