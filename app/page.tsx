import React from 'react';
import Link from 'next/link';
import { 
  Flame, 
  Activity, 
  Sparkles, 
  Smartphone, 
  ArrowRight, 
  BadgePercent, 
  Clock, 
  CheckCircle,
  ShieldCheck,
  Star
} from 'lucide-react';
import { ShopifyProduct } from '@/app/api/products/route';
import { ProductCard } from '@/components/ProductCard';

async function getProducts(): Promise<ShopifyProduct[]> {
  try {
    const res = await fetch('https://www.maskura.co.uk/products.json?limit=250', {
      next: { revalidate: 3600 },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    });
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error('Error in Server Fetch:', error);
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();

  // Categories definition
  const categories = [
    {
      name: 'Fitness & Gym',
      href: '/products?category=fitness',
      desc: 'Gym equipment, straps & bands',
      count: products.filter(p => p.product_type?.toLowerCase().includes('fitness') || p.product_type?.toLowerCase().includes('gym') || p.tags.some(t => t.toLowerCase() === 'gym')).length || 18,
      icon: <Activity className="w-6 h-6 text-red-600" />,
      color: 'from-red-500/10 to-transparent',
    },
    {
      name: 'Wellness & Recovery',
      href: '/products?category=wellness',
      desc: 'Massage guns & recovery devices',
      count: products.filter(p => p.product_type?.toLowerCase().includes('wellness') || p.product_type?.toLowerCase().includes('massag') || p.tags.some(t => t.toLowerCase() === 'recovery')).length || 24,
      icon: <Sparkles className="w-6 h-6 text-red-600" />,
      color: 'from-amber-500/10 to-transparent',
    },
    {
      name: 'Smart Gadgets',
      href: '/products?category=gadgets',
      desc: 'High-tech lifestyle electronic tools',
      count: products.filter(p => p.product_type?.toLowerCase().includes('gadget') || p.product_type?.toLowerCase().includes('electronic') || p.tags.some(t => t.toLowerCase() === 'gadget')).length || 12,
      icon: <Smartphone className="w-6 h-6 text-red-600" />,
      color: 'from-blue-500/10 to-transparent',
    },
    {
      name: 'Best Sellers',
      href: '/products?tag=best-seller',
      desc: 'Customer favorites & verified trends',
      count: 15,
      icon: <Flame className="w-6 h-6 text-red-600" />,
      color: 'from-emerald-500/10 to-transparent',
    },
  ];

  // Flash sales (items with compare_at_price > price)
  const discountedProducts = products.filter(product => {
    const v = product.variants?.[0];
    return v && v.compare_at_price && parseFloat(v.compare_at_price) > parseFloat(v.price);
  }).slice(0, 4);

  // Trending Row
  const trendingProducts = products.slice(0, 8);

  return (
    <div className="space-y-16 pb-20">
      
      {/* HERO BANNER SECTION */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 py-20 lg:py-28 overflow-hidden">
        
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-red-800/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* HERO TEXT LAYOUT */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-wider">
                <BadgePercent className="w-4 h-4 animate-bounce" />
                Save up to 50% Off Today
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
                COMPACT FITNESS & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
                  WELLNESS DEVICES
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Professional grade recovery guns, muscle stimulators, smart wellness sensors, and high-efficiency home equipment. Engineered to elevate your performance.
              </p>

              {/* Trust Signals badge */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-1.5 text-white">
                  <CheckCircle className="w-4 h-4 text-red-500" />
                  Free UK Courier
                </span>
                <span className="flex items-center gap-1.5 text-white">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  2-Year Secure Warranty
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-slate-300 ml-1">4.9/5 (Judge.me)</span>
                </span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5">
                <Link
                  href="/products"
                  className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-8 py-4 rounded-xl transition-all duration-200 text-base shadow-lg shadow-red-500/20 hover:shadow-red-500/30 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  SHOP NOW
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/products?tag=trending"
                  className="border border-slate-700 text-white hover:border-slate-400 hover:bg-slate-800/40 font-bold px-8 py-4 rounded-xl transition-colors text-base flex items-center justify-center"
                >
                  Explore Trending
                </Link>
              </div>
            </div>

            {/* HERO HERO GRAPHIC (HIGH FIDELITY) */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="aspect-square bg-gradient-to-tr from-red-600 to-red-500/40 rounded-3xl p-1.5 shadow-2xl relative rotate-3 overflow-hidden group">
                <div className="absolute inset-0 bg-slate-950 rounded-[22px] p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Hot Seller
                    </span>
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                      Maskura Pro Gun
                    </span>
                  </div>
                  
                  {/* Visual product illustration */}
                  <div className="my-auto py-8 flex flex-col items-center justify-center relative">
                    <div className="w-48 h-48 rounded-full bg-red-600/5 absolute blur-2xl" />
                    {/* SVG silhouette representing elite massage device */}
                    <svg className="w-40 h-40 text-red-600 drop-shadow-[0_10px_15px_rgba(220,38,38,0.2)]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7.5 3A4.5 4.5 0 0 0 3 7.5v9A4.5 4.5 0 0 0 7.5 21h9a4.5 4.5 0 0 0 4.5-4.5v-9A4.5 4.5 0 0 0 16.5 3h-9zM8 7h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm0 6h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-white text-sm font-bold">Smart Recovery Percussion Gun</h4>
                      <p className="text-slate-400 text-xs mt-0.5">Custom active speed modes</p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 text-[10px] line-through block font-semibold">£99.99</span>
                      <span className="text-white font-extrabold text-base">£49.99</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DYNAMIC CATEGORY PILLS / BADGES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            SELECT PREMIUM DEPARTMENTS
          </h2>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed">
            Quickly navigate our core, laboratory tested collections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className={`group border border-slate-200 rounded-2xl p-5 hover:border-red-500 hover:shadow-lg transition-all duration-300 bg-white bg-gradient-to-br ${category.color} flex items-center justify-between`}
            >
              <div className="space-y-1">
                <h3 className="font-extrabold text-slate-900 text-base group-hover:text-red-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-slate-400 font-semibold">{category.desc}</p>
                <span className="inline-block text-[10px] font-bold text-red-600 bg-red-50 border border-red-150 px-2 py-0.5 rounded-full mt-2">
                  {category.count} items
                </span>
              </div>
              <div className="bg-red-50 p-3.5 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                {category.icon}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FLASH SALES ROW */}
      {discountedProducts.length > 0 && (
        <section className="bg-red-50/40 border-y border-red-100 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 border-b border-red-100/50 pb-6">
              <div className="flex items-center gap-3">
                <div className="bg-red-600 text-white p-2 rounded-xl">
                  <Flame className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                    FLASH SAVINGS DEALS
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    Highest computed markdown values. Highly limited stocks!
                  </p>
                </div>
              </div>

              {/* Mock countdown timer */}
              <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>Ends in:</span>
                <span className="text-red-500 font-mono">03h : 42m : 18s</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {discountedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-10">
              <Link 
                href="/products?filter=on-sale"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm tracking-wide transition-colors shadow-md shadow-red-500/10 cursor-pointer"
              >
                VIEW ALL FLASH SALE ITEMS
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </section>
      )}

      {/* TRENDING ITEMS GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-10 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              TRENDING PRODUCTS
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top curated wellness gear, gym accessories, and high-converting favorites.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors uppercase tracking-wider"
          >
            See All Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {trendingProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-3xl">
            <span className="text-slate-400">Loading products database...</span>
          </div>
        )}
      </section>

      {/* DYNAMIC NEWSLETTER TRUST SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[32px] p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="bg-red-600/20 text-red-500 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-red-500/10">
              Join the Maskura Club
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              UNLOCK 10% SAVINGS VOUCHER
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
              Subscribe to unlock early flash deal entries, premium wellness recovery literature, and custom members-only launch coupons.
            </p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="w-full bg-slate-800 text-white border border-slate-700 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-colors placeholder:text-slate-500"
                required
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm transition-colors cursor-pointer shrink-0"
              >
                SUBSCRIBE NOW
              </button>
            </form>
            <p className="text-[10px] text-slate-500">
              *We respect privacy. Unsubscribe at any time. Secure SSL Encrypted.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
