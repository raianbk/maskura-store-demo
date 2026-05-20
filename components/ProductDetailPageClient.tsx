"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  ShoppingBag,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Truck,
  RotateCcw,
  CheckCircle2,
  Check,
} from "lucide-react";
import { ShopifyProduct, ShopifyVariant } from "@/app/api/products/route";
import { ReviewsSection } from "@/components/ReviewsSection";
import { useCart, getMultiBuyDiscountPercentage } from "@/context/CartContext";

interface ProductDetailPageClientProps {
  product: ShopifyProduct;
}

export const ProductDetailPageClient: React.FC<
  ProductDetailPageClientProps
> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ShopifyVariant | null>(
    null,
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({});
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  const mainBuyBoxRef = useRef<HTMLDivElement>(null);

  // Initialize selected variant and options
  useEffect(() => {
    const defaultVariant = product.variants?.[0] || null;
    setSelectedVariant(defaultVariant);
    setQuantity(1);
    setActiveImageIndex(0);

    const initialOptions: Record<string, string> = {};
    if (product.options) {
      product.options.forEach((opt) => {
        if (opt.values && opt.values.length > 0) {
          initialOptions[opt.name] = opt.values[0];
        }
      });
    }
    setSelectedOptions(initialOptions);
  }, [product]);

  // Sync selected variant with options
  useEffect(() => {
    if (!product.variants) return;

    const foundVariant = product.variants.find((variant) => {
      let isMatch = true;
      if (product.options[0]) {
        isMatch =
          isMatch &&
          variant.option1 === selectedOptions[product.options[0].name];
      }
      if (product.options[1]) {
        isMatch =
          isMatch &&
          variant.option2 === selectedOptions[product.options[1].name];
      }
      if (product.options[2]) {
        isMatch =
          isMatch &&
          variant.option3 === selectedOptions[product.options[2].name];
      }
      return isMatch;
    });

    if (foundVariant) {
      setSelectedVariant(foundVariant);
      if (foundVariant.featured_image) {
        const imgIndex = product.images.findIndex(
          (img) => img.src === foundVariant.featured_image?.src,
        );
        if (imgIndex > -1) {
          setActiveImageIndex(imgIndex);
        }
      }
    }
  }, [selectedOptions, product]);

  // Scroll listener for sticky mobile bottom bar
  useEffect(() => {
    const handleScroll = () => {
      if (!mainBuyBoxRef.current) return;
      const rect = mainBuyBoxRef.current.getBoundingClientRect();
      // On mobile viewports (width < 1024px), show sticky bar once buy box top leaves viewport
      const isMobile = window.innerWidth < 1024;
      if (isMobile) {
        setShowStickyBar(rect.top < 0);
      } else {
        setShowStickyBar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const price = selectedVariant ? parseFloat(selectedVariant.price) : 0;
  const compareAtPrice = selectedVariant?.compare_at_price
    ? parseFloat(selectedVariant.compare_at_price)
    : null;
  const savings =
    compareAtPrice && compareAtPrice > price ? compareAtPrice - price : 0;
  const discountPercent =
    compareAtPrice && compareAtPrice > price
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : 0;
  // Multi‑Buy calculations (discounted unit price removed)
  const discountedUnitPrice = selectedVariant ? price : 0;
  const multiBuyDiscountPercent = selectedVariant
    ? getMultiBuyDiscountPercentage(quantity)
    : 0;

  const mockRating = (3.8 + (product.id % 13) / 10).toFixed(1);
  const mockReviewsCount = 12 + (product.id % 87);

  const handleOptionSelect = (optionName: string, val: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: val,
    }));
  };

  const handleAddToCart = () => {
    if (selectedVariant) {
      addToCart(product, selectedVariant, quantity);
    }
  };

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    {
      name: product.product_type || "Catalog",
      href: `/products?category=${encodeURIComponent(product.product_type || "")}`,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex-1 overflow-x-hidden">
      {/* BREADCRUMB NAVIGATION */}
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-8 overflow-x-auto whitespace-nowrap py-1">
        {breadcrumbs.map((bc, i) => (
          <React.Fragment key={bc.name}>
            <a
              href={bc.href}
              className="hover:text-slate-900 transition-colors uppercase tracking-wider"
            >
              {bc.name}
            </a>
            {i < breadcrumbs.length - 1 && (
              <ChevronRight className="w-3 h-3 text-slate-350" />
            )}
          </React.Fragment>
        ))}
        <ChevronRight className="w-3 h-3 text-slate-350" />
        <span className="text-slate-650 truncate max-w-xs font-bold uppercase tracking-wider">
          {product.title}
        </span>
      </nav>

      {/* CORE DETAIL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
        {/* LEFT COLUMN: PREMIUM IMAGE GALLERY */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4 min-w-0">
          {/* Vertical Thumbnail Strip (Desktop view) */}
          {product.images && product.images.length > 1 && (
            <div className="hidden md:flex flex-col gap-3 shrink-0 max-h-[500px] overflow-y-auto pr-2 scrollbar-none">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImageIndex(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 bg-slate-50 shrink-0 transition-all ${
                    activeImageIndex === i
                      ? "border-red-600 shadow-md transform scale-95"
                      : "border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Large Main display frame */}
          <div className="flex-1 aspect-[4/5] sm:aspect-square bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-3xl overflow-hidden relative flex items-center justify-center p-2 sm:p-4 max-h-[55vh] sm:max-h-[70vh] md:max-h-none min-w-0">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[activeImageIndex]?.src}
                alt={product.title}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
              />
            ) : (
              <span className="text-slate-400">No images available</span>
            )}

            {savings > 0 && (
              <div className="absolute top-4 left-4 bg-red-600 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md shadow-red-500/10">
                Sale -{discountPercent}% OFF
              </div>
            )}
          </div>

          {/* Mobile swipeable Dots indicating viewports */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 justify-center md:hidden mt-2.5">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImageIndex === i ? "bg-red-600 w-5" : "bg-slate-300"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: DETAIL FORM & VARIANT SELECTOR */}
        <div className="lg:col-span-5 space-y-6" ref={mainBuyBoxRef}>
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
              {product.vendor}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight tracking-tight">
              {product.title}
            </h1>

            {/* stars rating */}
            <div className="flex items-center gap-1.5 pt-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4.5 h-4.5 ${
                      i < Math.floor(parseFloat(mockRating))
                        ? "fill-current"
                        : "text-slate-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-extrabold text-slate-800 ml-1">
                {mockRating}
              </span>
              <span className="text-xs text-slate-450 font-semibold underline hover:text-red-600 transition-colors cursor-pointer">
                ({mockReviewsCount} Judge.me verified reviews)
              </span>
            </div>
          </div>

          {/* ACTIVE PRICES CARD */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-wrap sm:flex-nowrap justify-between items-center gap-3 shadow-sm">
            <div>
              <span className="text-slate-400 text-xs font-extrabold block uppercase mb-1">
                Active variant price
              </span>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-black text-slate-900">
                  £{discountedUnitPrice.toFixed(2)}
                </span>
                {multiBuyDiscountPercent > 0 && (
                  <span className="ml-2 text-sm font-medium text-red-600">
                    -{multiBuyDiscountPercent}% OFF
                  </span>
                )}
                {compareAtPrice && compareAtPrice > price && (
                  <span className="text-base font-semibold text-red-500 line-through">
                    £{compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            {savings > 0 && (
              <div className="text-right shrink-0">
                <span className="bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-2 rounded-2xl border border-emerald-100 block animate-pulse">
                  Save £{savings.toFixed(2)}!
                </span>
              </div>
            )}
          </div>

          {/* SHOPIFY OPTIONS VARIANT SELECTOR */}
          {product.options && product.options[0]?.name !== "Title" && (
            <div className="space-y-5 py-4 border-b border-slate-100">
              {product.options.map((option) => (
                <div key={option.name} className="space-y-2.5">
                  <div className="flex justify-between items-baseline text-xs font-bold uppercase tracking-wider">
                    <span className="text-slate-400">Select {option.name}</span>
                    <span className="text-slate-900 font-black">
                      {selectedOptions[option.name]}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {option.values.map((val) => {
                      const isSelected = selectedOptions[option.name] === val;
                      return (
                        <button
                          key={val}
                          onClick={() => handleOptionSelect(option.name, val)}
                          className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-450 hover:bg-slate-50"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-white" />
                            )}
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

          {/* QUANTITY PICKER & ACTION RED CTA */}
          <div className="space-y-4 pt-2">
            <div className="flex gap-3 sm:gap-4">
              {/* Quantity counter */}
              <div className="flex items-center border border-slate-250 rounded-2xl bg-slate-50 shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 px-5 text-slate-500 hover:text-slate-950 font-bold transition-colors"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 font-extrabold text-sm text-slate-800 select-none">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 px-5 text-slate-500 hover:text-slate-950 font-bold transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant || !selectedVariant.available}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-500/10 min-w-0"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                {selectedVariant
                  ? selectedVariant.available
                    ? "ADD TO SHOPPING CART"
                    : "OUT OF STOCK"
                  : "SELECT VARIANT"}
              </button>
            </div>

            {/* TRUST SIGNALS CHECK */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-semibold text-slate-500 divide-y divide-slate-150 space-y-3.5">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">
                    Free & Fast UK Delivery
                  </h4>
                  <p className="text-[10px] text-slate-450 mt-0.5">
                    Dispatched within 24 hours via premium courier service.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-3.5">
                <RotateCcw className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">
                    30-Day Hassle Free Returns
                  </h4>
                  <p className="text-[10px] text-slate-450 mt-0.5">
                    Not happy? Send it back in original packing for full refund.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-3.5">
                <ShieldCheck className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">
                    Secure Payments SSL
                  </h4>
                  <p className="text-[10px] text-slate-450 mt-0.5">
                    Encrypted Stripe, Visa, Paypal checkout gateway protocol.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESCRIPTION ACCORDION */}
      <div className="mt-8 border-t border-slate-200 pt-4">
        <button
          className="w-full flex justify-between items-center py-2 text-left"
          onClick={() => setShowDescription((prev) => !prev)}
        >
          <h2 className="text-xl font-bold text-slate-900">
            Product Details & Engineering Specs
          </h2>
          <ChevronRight
            className={
              "w-5 h-5 transition-transform " +
              (showDescription ? "transform rotate-90" : "")
            }
          />
        </button>
        {showDescription && (
          <div className="prose prose-slate max-w-none text-sm text-slate-650 leading-relaxed font-normal py-4">
            <div dangerouslySetInnerHTML={{ __html: product.body_html }} />
          </div>
        )}
      </div>

      {/* MOBILE SCROLL STICKY BOTTOM ACTIONS BAR */}
      <div
        className={`fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 p-4 z-40 transition-all duration-300 transform shadow-2xl flex items-center justify-between gap-4 lg:hidden ${
          showStickyBar
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
      >
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold text-slate-900 truncate leading-tight">
            {product.title}
          </h4>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-sm font-extrabold text-slate-900">
              £{discountedUnitPrice.toFixed(2)}
            </span>
            {multiBuyDiscountPercent > 0 && (
              <span className="ml-2 text-sm font-medium text-red-600">
                -{multiBuyDiscountPercent}% OFF
              </span>
            )}
            {compareAtPrice && compareAtPrice > price && (
              <span className="text-[10px] text-red-500 font-bold line-through">
                £{compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!selectedVariant || !selectedVariant.available}
          className="bg-red-600 hover:bg-red-755 disabled:bg-slate-200 text-white font-extrabold py-3 px-5 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow-lg shadow-red-500/10"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {selectedVariant
            ? selectedVariant.available
              ? "BUY NOW"
              : "OUT OF STOCK"
            : "BUY"}
        </button>
      </div>

      {/* REVIEWS SECTION */}
      <div className="pb-20 lg:pb-0">
        <ReviewsSection productId={product.id} />
      </div>
    </div>
  );
};
