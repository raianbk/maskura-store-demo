'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  Search, 
  ShoppingBag, 
  User, 
  X, 
  ChevronRight, 
  Flame, 
  Heart, 
  Smartphone, 
  Activity, 
  Sparkles, 
  Gift 
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { AnnouncementBar } from './AnnouncementBar';

export const Header: React.FC = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  // Close drawers when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Trending', href: '/products?tag=trending', icon: <Flame className="w-4 h-4 text-red-500" /> },
    { name: 'Fitness & Gym', href: '/products?category=fitness', icon: <Activity className="w-4 h-4 text-slate-600" /> },
    { name: 'Wellness', href: '/products?category=wellness', icon: <Sparkles className="w-4 h-4 text-slate-600" /> },
    { name: 'Gadgets', href: '/products?category=gadgets', icon: <Smartphone className="w-4 h-4 text-slate-600" /> },
    { name: 'All Products', href: '/products', icon: <ShoppingBag className="w-4 h-4 text-slate-600" /> },
  ];

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* MOBILE LAYOUT HEADER ELEMENTS */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>

            {/* LOGO */}
            <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
              <Link href="/" className="flex items-center gap-1 group">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  MASK<span className="text-red-600 group-hover:text-red-700 transition-colors">URA</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              </Link>
            </div>

            {/* DESKTOP NAVIGATION LINKS */}
            <nav className="hidden lg:flex lg:gap-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors py-2 relative group ${
                    pathname === link.href ? 'text-red-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.name}
                  </span>
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                    pathname === link.href ? 'scale-x-100' : ''
                  }`} />
                </Link>
              ))}
            </nav>

            {/* DESKTOP SEARCH BAR */}
            <form 
              onSubmit={handleSearchSubmit} 
              className="hidden lg:flex flex-1 max-w-md mx-6 relative"
            >
              <input
                type="text"
                placeholder="Search premium equipment, devices, gadgets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 pl-4 pr-10 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
              />
              <button
                type="submit"
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-900 transition-colors"
                aria-label="Submit search"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* UTILITY ICONS (Cart & User) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Mobile Search Button */}
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(true)}
                className="lg:hidden rounded-full p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Open search drawer"
              >
                <Search className="h-5 w-5" />
              </button>

              <Link
                href="/products?tag=featured"
                className="hidden sm:inline-flex rounded-full p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="View favorites"
              >
                <Heart className="h-5 w-5" />
              </Link>

              <button
                type="button"
                className="hidden sm:inline-flex rounded-full p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="User account details"
              >
                <User className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Open cart drawer"
              >
                <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-slate-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-red-600 text-[10px] sm:text-xs font-bold text-white ring-2 ring-white animate-fade-in">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE HAMBURGER MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sliding panel */}
          <div className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between animate-slide-in-right [animation-direction:reverse]">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <Link href="/" className="flex items-center gap-1">
                  <span className="text-xl font-black text-slate-900">
                    MASK<span className="text-red-600">URA</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Shop Categories
                </p>
                <div className="divide-y divide-slate-100">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex items-center justify-between py-3.5 text-sm font-semibold text-slate-700 hover:text-red-600 transition-colors group"
                    >
                      <span className="flex items-center gap-3">
                        {link.icon}
                        {link.name}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-red-500 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile drawer footer */}
            <div className="border-t border-slate-100 pt-6 mt-auto">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Welcome Customer</h4>
                  <p className="text-xs text-slate-400">Save up to 50% today</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/products?tag=best-sellers"
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 text-center"
                >
                  <Gift className="w-3.5 h-3.5" />
                  Free Gifts
                </Link>
                <Link
                  href="/products?tag=trending"
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-red-50 text-xs font-bold text-red-600 hover:bg-red-100 text-center"
                >
                  <Flame className="w-3.5 h-3.5" />
                  Flash Deals
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE SEARCH DRAWER (Sliding from Top/Dropdown) */}
      {isMobileSearchOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileSearchOpen(false)}
          />

          {/* Search container */}
          <div className="fixed top-0 inset-x-0 z-50 bg-white p-4 shadow-xl animate-slide-up [animation-direction:reverse] border-b border-slate-200">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search premium items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 border border-slate-200 pl-9 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="bg-red-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors"
              >
                Search
              </button>
            </form>
            <div className="mt-3 flex items-center gap-2 overflow-x-auto py-1 text-xs">
              <span className="text-slate-400 font-medium whitespace-nowrap">Popular:</span>
              <button
                type="button"
                onClick={() => { setSearchQuery('Massager'); router.push('/products?search=Massager'); setIsMobileSearchOpen(false); }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full font-medium"
              >
                Massagers
              </button>
              <button
                type="button"
                onClick={() => { setSearchQuery('Gym'); router.push('/products?search=Gym'); setIsMobileSearchOpen(false); }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full font-medium"
              >
                Gym Equipments
              </button>
              <button
                type="button"
                onClick={() => { setSearchQuery('Gun'); router.push('/products?search=Gun'); setIsMobileSearchOpen(false); }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full font-medium"
              >
                Massage Gun
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
