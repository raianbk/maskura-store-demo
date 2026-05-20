"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Lock,
  CheckCircle2,
  ArrowRight,
  TrendingDown,
} from "lucide-react";
import { useCart, getMultiBuyDiscountPercentage } from "@/context/CartContext";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    cartSavings,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<
    "idle" | "loading" | "success"
  >("idle");

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckoutStep("loading");
    setTimeout(() => {
      setCheckoutStep("success");
    }, 2000);
  };

  const handleCloseSuccess = () => {
    clearCart();
    setCheckoutStep("idle");
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={() => checkoutStep !== "loading" && setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-slate-700" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Your Cart
              </h2>
              <span className="bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full text-xs">
                {cartCount} items
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-900 rounded-md transition-colors"
              aria-label="Close cart"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* SIMULATED CHECKOUT STEP: LOADING */}
          {checkoutStep === "loading" && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50">
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-red-600 animate-spin" />
                <Lock className="w-6 h-6 text-red-600 absolute inset-0 m-auto animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Connecting Secure Checkout
              </h3>
              <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                We are routing you to our secure payment gateway. Please do not
                refresh this window...
              </p>
            </div>
          )}

          {/* SIMULATED CHECKOUT STEP: SUCCESS */}
          {checkoutStep === "success" && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-emerald-50/50">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 animate-pulse">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                Order Placed Successfully!
              </h3>
              <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-4">
                Mock Order #MSK-{Math.floor(100000 + Math.random() * 900000)}
              </p>
              <p className="text-sm text-slate-600 max-w-xs leading-relaxed mb-8">
                Thank you for buying from the **Maskura** demo site! An email
                receipt containing shipping coordinates has been routed.
              </p>
              <button
                onClick={handleCloseSuccess}
                className="w-full max-w-xs bg-slate-900 hover:bg-slate-950 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {/* MAIN CART CONTENT */}
          {checkoutStep === "idle" && (
            <>
              {cart.length === 0 ? (
                // EMPTY STATE
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-6">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    Your Cart is Empty
                  </h3>
                  <p className="text-sm text-slate-500 max-w-xs mb-8 leading-relaxed">
                    Looks like you haven't added any products to your shopping
                    cart yet. Let's find some savings!
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full max-w-xs bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 px-6 rounded-lg transition-colors duration-200 text-sm shadow-md shadow-red-500/10 flex items-center justify-center gap-2"
                  >
                    Explore All Products
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                // LIST OF ITEMS
                <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-slate-100">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4">
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-slate-50 rounded-lg overflow-hidden border border-slate-150 shrink-0">
                        <img
                          src={item.image}
                          alt={item.productTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide truncate">
                              {item.vendor}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-400 hover:text-red-600 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <Link
                            href={`/products/${item.productHandle}`}
                            onClick={() => setIsCartOpen(false)}
                            className="text-sm font-bold text-slate-900 hover:text-red-600 transition-colors line-clamp-2 mt-0.5 leading-snug"
                          >
                            {item.productTitle}
                          </Link>
                          {item.variantTitle && (
                            <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1.5 border border-slate-200">
                              Variant: {item.variantTitle}
                            </span>
                          )}
                        </div>

                        {/* Price & Quantity Actions */}
                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="p-1 px-2 text-slate-500 hover:text-slate-900 hover:bg-slate-150 rounded-l-lg transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-slate-800 select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="p-1 px-2 text-slate-500 hover:text-slate-900 hover:bg-slate-150 rounded-r-lg transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Pricing */}
                          <div className="text-right shrink-0">
                            <span className="text-sm font-extrabold text-slate-900">
                              £{(item.price * item.quantity).toFixed(2)}
                            </span>
                            {getMultiBuyDiscountPercentage(item.quantity) >
                              0 && (
                              <span className="ml-2 text-xs font-medium text-red-600">
                                -{getMultiBuyDiscountPercentage(item.quantity)}%
                                OFF
                              </span>
                            )}
                            {item.compareAtPrice &&
                              item.compareAtPrice > item.price && (
                                <div className="text-[10px] font-semibold text-slate-400 line-through">
                                  £
                                  {(
                                    item.compareAtPrice * item.quantity
                                  ).toFixed(2)}
                                </div>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* FOOTER CHECKOUT AREA */}
              {cart.length > 0 && (
                <div className="border-t border-slate-200 bg-slate-50 px-6 py-6 space-y-4">
                  {cart.some(
                    (item) => getMultiBuyDiscountPercentage(item.quantity) > 0,
                  ) && (
                    <div className="bg-emerald-50 border border-emerald-150 p-3.5 rounded-2xl text-emerald-800 text-xs font-bold flex items-center gap-2.5 animate-pulse">
                      <TrendingDown className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                      <span>
                        Multi‑Buy discount applied! Savings reflected in your
                        total.
                      </span>
                    </div>
                  )}

                  {/* Summary Rows */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-500 font-semibold">
                      <span>Subtotal</span>
                      <span className="text-slate-700 font-bold">
                        £{cartTotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 font-semibold">
                      <span>Shipping</span>
                      <span className="text-emerald-600 font-extrabold uppercase">
                        FREE UK SHIPPING
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 font-semibold">
                      <span>Taxes & Duties</span>
                      <span className="text-slate-700">Included</span>
                    </div>
                    <div className="border-t border-slate-200 my-2 pt-2 flex justify-between items-baseline">
                      <span className="text-sm font-extrabold text-slate-900">
                        Total Price
                      </span>
                      <span className="text-lg font-black text-slate-900">
                        £{cartTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Actions */}
                  <div className="space-y-2 pt-1">
                    <button
                      onClick={handleCheckout}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-4 px-6 rounded-xl transition-all duration-200 text-sm shadow-lg shadow-red-500/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Lock className="w-4 h-4" />
                      PROCEED TO SECURE CHECKOUT
                    </button>
                    <Link
                      href="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="block text-center text-xs font-bold text-slate-500 hover:text-slate-900 py-1 transition-colors uppercase tracking-wider"
                    >
                      View Detailed Cart Page
                    </Link>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
