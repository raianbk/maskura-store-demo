'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, ShoppingCart, Star } from 'lucide-react';
import { ShopifyProduct } from '@/app/api/products/route';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setQuickViewProduct } = useCart();

  // Price calculations
  const defaultVariant = product.variants?.[0];
  const price = defaultVariant ? parseFloat(defaultVariant.price) : 0;
  const compareAtPrice = defaultVariant?.compare_at_price 
    ? parseFloat(defaultVariant.compare_at_price) 
    : null;

  const savings = compareAtPrice && compareAtPrice > price ? compareAtPrice - price : 0;
  const discountPercent = compareAtPrice && compareAtPrice > price 
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) 
    : 0;

  // Fallback image
  const imageSrc = product.images?.length > 0 
    ? product.images[0].src 
    : '/placeholder-product.png';

  // Dynamic tags (e.g. Best Seller, Trending, Hot, Sale)
  const isSale = savings > 0;
  const isNew = product.tags.some(t => t.toLowerCase() === 'new');
  const isBestSeller = product.tags.some(t => t.toLowerCase() === 'best seller' || t.toLowerCase() === 'popular');

  // Stars: Use product.id to seed a consistent mock star count & reviews count
  const mockRating = (3.8 + (product.id % 13) / 10).toFixed(1);
  const mockReviewsCount = 12 + (product.id % 87);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (defaultVariant) {
      addToCart(product, defaultVariant, 1);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col h-full">
      
      {/* BADGES LAYER */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {isSale && (
          <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm shadow-red-500/10">
            Sale -{discountPercent}%
          </span>
        )}
        {isBestSeller && (
          <span className="bg-slate-900 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Best Seller
          </span>
        )}
        {isNew && (
          <span className="bg-red-50 text-red-600 border border-red-200 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
            New
          </span>
        )}
      </div>

      {/* MEDIA CONTAINER WITH HOVER TRANSLATE */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden shrink-0 group">
        <Link href={`/products/${product.handle}`} className="block w-full h-full">
          <img
            src={imageSrc}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* OVERLAY ACTIONS (DESKTOP HOVER / MOBILE ALWAYS ON VISUAL SIBLING) */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5 z-2">
          <button
            type="button"
            onClick={handleQuickView}
            className="p-3 bg-white text-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-colors duration-200 shadow-lg cursor-pointer transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            aria-label="Quick view"
          >
            <Eye className="w-5 h-5" />
          </button>
          {defaultVariant && (
            <button
              type="button"
              onClick={handleAddToCart}
              className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors duration-200 shadow-lg cursor-pointer transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-[40ms]"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* DENSE TEXT SUMMARY DATA */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {product.vendor}
          </span>
          <Link href={`/products/${product.handle}`} className="block">
            <h3 className="text-sm font-bold text-slate-900 hover:text-red-600 transition-colors line-clamp-2 leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* STAR RATINGS */}
          <div className="flex items-center gap-1 mt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(parseFloat(mockRating))
                      ? 'fill-current'
                      : 'text-slate-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-800 ml-1">{mockRating}</span>
            <span className="text-[10px] text-slate-400 font-semibold">({mockReviewsCount})</span>
          </div>
        </div>

        {/* PRICING & CTA BLOCK */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-slate-900">
                £{price.toFixed(2)}
              </span>
              {compareAtPrice && compareAtPrice > price && (
                <span className="text-xs font-semibold text-red-500 line-through">
                  £{compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 self-start mt-0.5">
                Save £{savings.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quick-Buy Icon on Mobile (since Hover is desktop-only) */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="lg:hidden p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all shadow-md shadow-red-500/10 cursor-pointer"
            aria-label="Quick Add to Cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
