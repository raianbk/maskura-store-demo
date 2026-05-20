'use client';

import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { ShopifyVariant } from '@/app/api/products/route';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ShopifyVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  // Reset states when the product changes
  useEffect(() => {
    if (quickViewProduct) {
      const defaultVariant = quickViewProduct.variants?.[0] || null;
      setSelectedVariant(defaultVariant);
      setQuantity(1);
      setActiveImageIndex(0);

      // Initialize options
      const initialOptions: Record<string, string> = {};
      if (quickViewProduct.options) {
        quickViewProduct.options.forEach((opt) => {
          if (opt.values && opt.values.length > 0) {
            initialOptions[opt.name] = opt.values[0];
          }
        });
      }
      setSelectedOptions(initialOptions);
    } else {
      setSelectedVariant(null);
    }
  }, [quickViewProduct]);

  // Update selected variant when chosen options change
  useEffect(() => {
    if (!quickViewProduct || !quickViewProduct.variants) return;

    // Find variant matching selected options
    const foundVariant = quickViewProduct.variants.find((variant) => {
      // options match option1, option2, option3
      let isMatch = true;
      if (quickViewProduct.options[0]) {
        isMatch = isMatch && variant.option1 === selectedOptions[quickViewProduct.options[0].name];
      }
      if (quickViewProduct.options[1]) {
        isMatch = isMatch && variant.option2 === selectedOptions[quickViewProduct.options[1].name];
      }
      if (quickViewProduct.options[2]) {
        isMatch = isMatch && variant.option3 === selectedOptions[quickViewProduct.options[2].name];
      }
      return isMatch;
    });

    if (foundVariant) {
      setSelectedVariant(foundVariant);
      // Sync variant image index if possible
      if (foundVariant.featured_image) {
        const imgIndex = quickViewProduct.images.findIndex(
          (img) => img.src === foundVariant.featured_image?.src
        );
        if (imgIndex > -1) {
          setActiveImageIndex(imgIndex);
        }
      }
    }
  }, [selectedOptions, quickViewProduct]);

  if (!quickViewProduct) return null;

  const price = selectedVariant ? parseFloat(selectedVariant.price) : 0;
  const compareAtPrice = selectedVariant?.compare_at_price 
    ? parseFloat(selectedVariant.compare_at_price) 
    : null;
  const savings = compareAtPrice && compareAtPrice > price ? compareAtPrice - price : 0;
  const discountPercent = compareAtPrice && compareAtPrice > price 
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) 
    : 0;

  const mockRating = (3.8 + (quickViewProduct.id % 13) / 10).toFixed(1);
  const mockReviewsCount = 12 + (quickViewProduct.id % 87);

  const handleOptionSelect = (optionName: string, val: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: val,
    }));
  };

  const handleAdd = () => {
    if (selectedVariant) {
      addToCart(quickViewProduct, selectedVariant, quantity);
      setQuickViewProduct(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
        onClick={() => setQuickViewProduct(null)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT GALLERY PANEL */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center border-r border-slate-100 bg-slate-50">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-slate-150 flex items-center justify-center">
            {quickViewProduct.images && quickViewProduct.images.length > 0 ? (
              <img
                src={quickViewProduct.images[activeImageIndex]?.src}
                alt={quickViewProduct.title}
                className="max-h-full max-w-full object-contain p-2"
              />
            ) : (
              <span className="text-slate-400">No images available</span>
            )}

            {savings > 0 && (
              <div className="absolute top-3 left-3 bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                -{discountPercent}% OFF
              </div>
            )}
          </div>

          {/* GALLERY THUMBNAIL STRIP */}
          {quickViewProduct.images && quickViewProduct.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto mt-4 py-1.5 justify-center scrollbar-none">
              {quickViewProduct.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImageIndex(i)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 bg-white shrink-0 transition-colors ${
                    activeImageIndex === i ? 'border-red-600 shadow-md' : 'border-slate-200 hover:border-slate-450'
                  }`}
                >
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT DETAIL FORM PANEL */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
          
          <div>
            {/* VENDOR */}
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
              {quickViewProduct.vendor}
            </span>

            {/* TITLE */}
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {quickViewProduct.title}
            </h2>

            {/* REVIEW STARS */}
            <div className="flex items-center gap-1 mt-2.5 mb-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(parseFloat(mockRating))
                        ? 'fill-current'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-800 ml-1">{mockRating}</span>
              <span className="text-xs text-slate-400 font-semibold">({mockReviewsCount} product ratings)</span>
            </div>

            {/* PRICES AND SAVINGS BANNER */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5 flex justify-between items-center">
              <div>
                <span className="text-slate-400 text-xs font-bold block uppercase mb-1">Active variant price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">
                    £{price.toFixed(2)}
                  </span>
                  {compareAtPrice && compareAtPrice > price && (
                    <span className="text-sm font-bold text-red-500 line-through">
                      £{compareAtPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
              {savings > 0 && (
                <div className="text-right shrink-0">
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-1.5 rounded-xl border border-emerald-100 block animate-pulse">
                    You save £{savings.toFixed(2)}!
                  </span>
                </div>
              )}
            </div>

            {/* VARIANT SELECTOR */}
            {quickViewProduct.options && quickViewProduct.options[0]?.name !== 'Title' && (
              <div className="space-y-4 mb-6">
                {quickViewProduct.options.map((option) => (
                  <div key={option.name} className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Select {option.name}
                      </span>
                      <span className="text-xs font-semibold text-slate-700">
                        {selectedOptions[option.name]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((val) => {
                        const isSelected = selectedOptions[option.name] === val;
                        return (
                          <button
                            key={val}
                            onClick={() => handleOptionSelect(option.name, val)}
                            className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                              {val}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* BRIEF DESCRIPTION SNIPPET */}
            <div className="prose prose-slate max-w-none text-xs text-slate-500 line-clamp-3 leading-relaxed mb-6">
              <div dangerouslySetInnerHTML={{ __html: quickViewProduct.body_html }} />
            </div>

          </div>

          {/* QUANTITY & DIRECT ADD-TO-CART BLOCK */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex gap-4">
              {/* Quantity picker */}
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 px-4 text-slate-500 hover:text-slate-950 transition-colors"
                  aria-label="Decrease amount"
                >
                  -
                </button>
                <span className="px-3 font-extrabold text-sm text-slate-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 px-4 text-slate-500 hover:text-slate-950 transition-colors"
                  aria-label="Increase amount"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAdd}
                disabled={!selectedVariant || !selectedVariant.available}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold py-3.5 px-6 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-red-500/10"
              >
                <ShoppingBag className="w-4 h-4" />
                {selectedVariant 
                  ? (selectedVariant.available ? 'ADD TO SHOPPING CART' : 'OUT OF STOCK') 
                  : 'CHOOSE VARIANT'}
              </button>
            </div>

            {/* TRUST STAMPS */}
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold bg-slate-50 border border-slate-150 p-2.5 rounded-xl px-4">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Secure Payments
              </span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                24/7 UK Support
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
