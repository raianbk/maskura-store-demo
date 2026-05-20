"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Lock,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  HelpCircle,
  Truck,
  TrendingDown,
} from "lucide-react";
import { useCart, getMultiBuyDiscountPercentage } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartTotal,
    cartSavings,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<
    "idle" | "loading" | "success"
  >("idle");

  const handleCheckout = () => {
    setCheckoutStep("loading");
    setTimeout(() => {
      setCheckoutStep("success");
    }, 2000);
  };

  const handleCloseSuccess = () => {
    clearCart();
    setCheckoutStep("idle");
  };

  // CHECKOUT STATE: LOADING
  if (checkoutStep === "loading") {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 flex-1 flex flex-col items-center justify-center text-center">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-red-600 animate-spin" />
          <Lock className="w-6 h-6 text-red-600 absolute inset-0 m-auto animate-pulse" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">
          CONNECTING SECURE GATEWAY
        </h1>
        <p className="text-sm text-slate-500 max-w-md leading-relaxed">
          Routing to our secure checkout terminal. Please do not close this
          browser or reload the page...
        </p>
      </div>
    );
  }

  // CHECKOUT STATE: SUCCESS
  if (checkoutStep === "success") {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 flex-1 flex flex-col items-center justify-center text-center bg-emerald-50/20 border border-emerald-100 rounded-3xl my-10 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 animate-pulse">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-sm font-bold text-red-650 uppercase tracking-widest mb-4">
          Mock Invoice ID #MSK-{Math.floor(100000 + Math.random() * 900000)}
        </p>
        <p className="text-base text-slate-650 max-w-md leading-relaxed mb-8">
          Thank you for exploring the **Maskura** headless prototype. We have
          successfully logged your mock order! A delivery confirmation estimate
          will follow.
        </p>
        <button
          onClick={handleCloseSuccess}
          className="bg-slate-900 hover:bg-slate-950 text-white font-extrabold py-3.5 px-8 rounded-xl transition-colors text-sm shadow-md"
        >
          Continue Exploring Shop
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-1 flex flex-col">
      {/* HEADER ROW */}
      <div className="border-b border-slate-200 pb-6 mb-10">
        <span className="text-red-600 font-bold text-xs uppercase tracking-widest block mb-1">
          Review Your Selections
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          SHOPPING CART
        </h1>
        <p className="text-sm text-slate-400 font-semibold mt-1">
          Currently managing {cartCount} dynamic items
        </p>
      </div>

      {cart.length === 0 ? (
        // EMPTY STATE
        <div className="text-center py-20 bg-slate-50 border border-slate-200 rounded-3xl p-8 max-w-lg mx-auto my-6">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-base font-extrabold text-slate-900 mb-2">
            Your Shopping Cart is Empty
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-8">
            You haven't added any products to your catalog bucket yet. Browse
            our premium wellness and gym recoveries to get started!
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs transition-colors shadow-md shadow-red-500/10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Explore All Catalog Products
          </Link>
        </div>
      ) : (
        // SPLIT DUAL COLUMN LAYOUT
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: ITEM LIST TABLE */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border border-slate-200 rounded-3xl overflow-hidden bg-white shadow-sm">
              <div className="hidden md:grid grid-cols-12 gap-4 bg-slate-50 p-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200">
                <div className="col-span-6">Product Details</div>
                <div className="col-span-2 text-center">Unit Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total Price</div>
              </div>

              <div className="divide-y divide-slate-150">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    {/* MEDIA & INFO DESCRIPTION */}
                    <div className="col-span-12 md:col-span-6 flex gap-4 min-w-0">
                      <div className="w-20 h-20 bg-slate-50 border border-slate-150 rounded-xl overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.productTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                            {item.vendor}
                          </span>
                          <Link
                            href={`/products/${item.productHandle}`}
                            className="text-sm font-bold text-slate-900 hover:text-red-600 transition-colors line-clamp-2 mt-0.5"
                          >
                            {item.productTitle}
                          </Link>
                          {item.variantTitle && (
                            <span className="inline-block bg-slate-100 text-slate-650 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1.5 border border-slate-200">
                              Option: {item.variantTitle}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs font-bold text-slate-400 hover:text-red-650 flex items-center gap-1 mt-2 transition-colors duration-200 self-start"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove Item
                        </button>
                      </div>
                    </div>

                    {/* UNIT PRICE */}
                    <div className="col-span-4 md:col-span-2 text-left md:text-center flex md:block items-baseline justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase md:hidden">
                        Unit Price:
                      </span>
                      <div className="flex flex-col md:items-center">
                        <span className="text-sm font-extrabold text-slate-950">
                          £{item.price.toFixed(2)}
                        </span>
                        {getMultiBuyDiscountPercentage(item.quantity) > 0 && (
                          <span className="ml-2 text-xs font-medium text-red-600">
                            -{getMultiBuyDiscountPercentage(item.quantity)}% OFF
                          </span>
                        )}
                        {item.compareAtPrice &&
                          item.compareAtPrice > item.price && (
                            <span className="text-[10px] text-red-500 font-bold line-through">
                              £{item.compareAtPrice.toFixed(2)}
                            </span>
                          )}
                      </div>
                    </div>

                    {/* QUANTITY MODIFIER */}
                    <div className="col-span-4 md:col-span-2 flex justify-between md:justify-center items-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase md:hidden">
                        Qty:
                      </span>
                      <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 shadow-sm">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1.5 px-3 text-slate-500 hover:text-slate-900 hover:bg-slate-150 rounded-l-xl transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-bold text-xs text-slate-800 select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1.5 px-3 text-slate-500 hover:text-slate-900 hover:bg-slate-150 rounded-r-xl transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* TOTAL PRICE */}
                    <div className="col-span-4 md:col-span-2 text-right flex md:block items-baseline justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase md:hidden">
                        Total:
                      </span>
                      <span className="text-sm font-black text-slate-900">
                        £{(item.price * item.quantity).toFixed(2)}
                      </span>
                      {getMultiBuyDiscountPercentage(item.quantity) > 0 && (
                        <span className="ml-2 text-xs font-medium text-red-600">
                          -{getMultiBuyDiscountPercentage(item.quantity)}% OFF
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Back button */}
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-450 hover:text-red-600 transition-colors uppercase tracking-widest pl-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping Catalog
            </Link>
          </div>

          {/* RIGHT COLUMN: STICKY CHECKOUT CARD */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">
                Order Summary
              </h3>

              {cartSavings > 0 && (
                <div className="bg-emerald-50 border border-emerald-150 p-3.5 rounded-2xl text-emerald-800 text-xs font-bold flex items-center gap-2.5 animate-pulse">
                  <TrendingDown className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span>
                    Brilliant recovery pricing! You save £
                    {cartSavings.toFixed(2)} today.
                  </span>
                </div>
              )}

              {/* Subtotal table details */}
              <div className="space-y-3.5 text-xs font-bold text-slate-500">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-slate-900 font-extrabold">
                    £{cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>UK Mainland Shipping</span>
                  <span className="text-emerald-600 font-black uppercase">
                    FREE DELIVERY
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated VAT</span>
                  <span className="text-slate-900 font-semibold">Included</span>
                </div>
                <div className="border-t border-slate-200 pt-4 flex justify-between items-baseline">
                  <span className="text-sm font-black text-slate-900">
                    Total Price
                  </span>
                  <span className="text-xl font-black text-slate-900">
                    £{cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Convert Secure Checkout CTA */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleCheckout}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-4 px-6 rounded-2xl transition-all duration-200 text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-500/10 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  PROCEED TO SECURE CHECKOUT
                </button>
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Stripe SSL Secure Encrypted Payment Gateway
                </div>
              </div>
            </div>

            {/* TRUST SIGNALS VALUE */}
            <div className="border border-slate-200 rounded-3xl p-5 bg-white space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase">
                    Fast Delivery Service
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                    DPD, DHL, Royal Mail next-day premium tracked packages.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-slate-100 pt-3">
                <HelpCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase">
                    Need assistance?
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                    Get in touch with support at support@maskura.co.uk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
