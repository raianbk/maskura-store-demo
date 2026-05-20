'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  SlidersHorizontal, 
  X, 
  ChevronDown, 
  Trash2, 
  ShoppingBag,
  ArrowUpDown,
  Search,
  Grid
} from 'lucide-react';
import { ShopifyProduct } from '@/app/api/products/route';
import { ProductCard } from '@/components/ProductCard';

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL state helpers
  const initialCategory = searchParams.get('category');
  const initialSearch = searchParams.get('search');
  const initialTag = searchParams.get('tag');
  const initialFilter = searchParams.get('filter');

  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Fetch products database
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to retrieve items database');
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err: any) {
        setError(err.message || 'An error occurred while loading products');
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // Sync URL search params to states
  useEffect(() => {
    if (initialSearch) {
      setLocalSearch(initialSearch);
    }
    if (initialCategory) {
      // Map fitness / wellness / gadgets collections
      const cat = initialCategory.toLowerCase();
      setSelectedTypes([cat]);
    } else {
      setSelectedTypes([]);
    }
    if (initialFilter === 'on-sale') {
      setOnSaleOnly(true);
    } else {
      setOnSaleOnly(false);
    }
  }, [initialSearch, initialCategory, initialFilter, initialTag]);

  // Extract unique filters from loaded products list
  const uniqueTypes = useMemo(() => {
    const typesSet = new Set<string>();
    products.forEach((p) => {
      if (p.product_type) {
        typesSet.add(p.product_type.trim());
      }
    });
    return Array.from(typesSet);
  }, [products]);

  const uniqueVendors = useMemo(() => {
    const vendorsSet = new Set<string>();
    products.forEach((p) => {
      if (p.vendor) {
        vendorsSet.add(p.vendor.trim());
      }
    });
    return Array.from(vendorsSet);
  }, [products]);

  // Handle category toggle
  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Handle vendor toggle
  const handleVendorToggle = (vendor: string) => {
    setSelectedVendors((prev) =>
      prev.includes(vendor) ? prev.filter((v) => v !== vendor) : [...prev, vendor]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedTypes([]);
    setSelectedVendors([]);
    setOnSaleOnly(false);
    setLocalSearch('');
    router.push('/products');
  };

  // Apply search query, category, vendor, and sales check in memory
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Text Search query
    if (localSearch.trim()) {
      const q = localSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q) ||
          p.product_type.toLowerCase().includes(q)
      );
    }

    // 2. Product type filter (multi-select, OR logic inside, AND with other sections)
    if (selectedTypes.length > 0) {
      result = result.filter((p) => 
        p.product_type && selectedTypes.some(t => p.product_type.toLowerCase().includes(t.toLowerCase()))
      );
    }

    // 3. Vendor filter
    if (selectedVendors.length > 0) {
      result = result.filter((p) => p.vendor && selectedVendors.includes(p.vendor.trim()));
    }

    // 4. Sales check
    if (onSaleOnly) {
      result = result.filter((p) => {
        const v = p.variants?.[0];
        return v && v.compare_at_price && parseFloat(v.compare_at_price) > parseFloat(v.price);
      });
    }

    // 5. Apply sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => {
        const priceA = a.variants?.[0] ? parseFloat(a.variants[0].price) : 0;
        const priceB = b.variants?.[0] ? parseFloat(b.variants[0].price) : 0;
        return priceA - priceB;
      });
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => {
        const priceA = a.variants?.[0] ? parseFloat(a.variants[0].price) : 0;
        const priceB = b.variants?.[0] ? parseFloat(b.variants[0].price) : 0;
        return priceB - priceA;
      });
    } else if (sortBy === 'title-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [products, localSearch, selectedTypes, selectedVendors, onSaleOnly, sortBy]);

  const activeFiltersCount = selectedTypes.length + selectedVendors.length + (onSaleOnly ? 1 : 0) + (localSearch ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-1 flex flex-col">
      
      {/* HEADER META DATA */}
      <div className="border-b border-slate-200 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <span className="text-red-600 font-bold text-xs uppercase tracking-widest block mb-1">
            Browse All Items
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            MASKURA CATALOG
          </h1>
          <p className="text-sm text-slate-400 font-semibold mt-1">
            Showing {processedProducts.length} of {products.length} products
          </p>
        </div>

        {/* Desktop sorting select list */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Quick search input */}
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search catalog results..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-900 pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 w-48 sm:w-60 transition-all"
            />
            {localSearch && (
              <button 
                onClick={() => setLocalSearch('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700 text-[10px]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none focus:outline-none pr-6 cursor-pointer text-slate-950 font-bold"
            >
              <option value="featured">Featured / Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Alphabetical: A-Z</option>
              <option value="title-desc">Alphabetical: Z-A</option>
            </select>
          </div>
        </div>
      </div>

      {/* FILTER STICKY TOP CHIPS ROW */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Active filters:</span>
          {localSearch && (
            <span className="bg-red-50 border border-red-200 text-red-600 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
              Search: "{localSearch}"
              <button onClick={() => setLocalSearch('')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedTypes.map((t) => (
            <span key={t} className="bg-red-50 border border-red-200 text-red-600 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
              Type: {t}
              <button onClick={() => handleTypeToggle(t)}><X className="w-3 h-3" /></button>
            </span>
          ))}
          {selectedVendors.map((v) => (
            <span key={v} className="bg-red-50 border border-red-200 text-red-600 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
              Vendor: {v}
              <button onClick={() => handleVendorToggle(v)}><X className="w-3 h-3" /></button>
            </span>
          ))}
          {onSaleOnly && (
            <span className="bg-red-50 border border-red-200 text-red-600 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
              On Sale Only
              <button onClick={() => setOnSaleOnly(false)}><X className="w-3 h-3" /></button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="text-xs font-bold text-slate-450 hover:text-red-600 flex items-center gap-1 ml-2 transition-colors duration-200 uppercase tracking-widest border-b border-dashed border-slate-300"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All
          </button>
        </div>
      )}

      {/* CORE WORKSPACE GRID */}
      <div className="flex-1 flex gap-8 items-start">
        
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="w-64 bg-slate-50 border border-slate-200 rounded-2xl p-6 hidden lg:block shrink-0 sticky top-24 self-start max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
            <span className="text-sm font-black text-slate-900 tracking-wide uppercase flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-red-600" />
              Filter Catalog
            </span>
            {activeFiltersCount > 0 && (
              <span className="bg-red-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>

          <div className="space-y-6">
            
            {/* SALE SPECIAL ON/OFF TOGGLE */}
            <div className="border-b border-slate-200 pb-5">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onSaleOnly}
                  onChange={(e) => setOnSaleOnly(e.target.checked)}
                  className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4 h-4"
                />
                <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">
                  💥 Items On Sale Only
                </span>
              </label>
            </div>

            {/* PRODUCT TYPE FILTER GROUP */}
            {uniqueTypes.length > 0 && (
              <div className="border-b border-slate-200 pb-5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Product Category
                </h4>
                <div className="space-y-2.5 max-h-48 overflow-y-auto">
                  {uniqueTypes.map((type) => {
                    const isChecked = selectedTypes.includes(type);
                    return (
                      <label key={type} className="flex items-center gap-2.5 text-xs text-slate-600 font-semibold hover:text-slate-900 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleTypeToggle(type)}
                          className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4.5 h-4.5"
                        />
                        <span>{type}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* VENDORS FILTER GROUP */}
            {uniqueVendors.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Product Vendor
                </h4>
                <div className="space-y-2.5 max-h-48 overflow-y-auto">
                  {uniqueVendors.map((vendor) => {
                    const isChecked = selectedVendors.includes(vendor);
                    return (
                      <label key={vendor} className="flex items-center gap-2.5 text-xs text-slate-600 font-semibold hover:text-slate-900 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleVendorToggle(vendor)}
                          className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4.5 h-4.5"
                        />
                        <span>{vendor}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        </aside>

        {/* MAIN RESULTS PRODUCT GRID CONTAINER */}
        <div className="flex-1">
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border border-slate-200 rounded-2xl p-4 space-y-4 animate-pulse">
                  <div className="aspect-square bg-slate-100 rounded-xl w-full" />
                  <div className="h-4 bg-slate-100 rounded w-1/3" />
                  <div className="h-6 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-red-50/50 border border-red-100 rounded-3xl p-6">
              <span className="text-red-600 font-extrabold text-sm block mb-2">Error Fetching Product Catalog</span>
              <p className="text-xs text-slate-500">{error}</p>
            </div>
          ) : processedProducts.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 border border-slate-200 rounded-3xl p-8 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto mb-6">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">No Matching Products Found</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                We couldn't find any products matching your specific filters and keywords. Try adjusting your settings!
              </p>
              <button
                onClick={resetFilters}
                className="bg-slate-900 hover:bg-slate-950 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-colors"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {processedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* MOBILE STICKY BOTTOM ACTIONS BAR */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 p-4 flex gap-3 z-30 lg:hidden shadow-xl shadow-slate-900/10">
        <button
          onClick={() => setIsMobileDrawerOpen(true)}
          className="flex-1 bg-slate-900 hover:bg-slate-950 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <SlidersHorizontal className="w-4 h-4 text-red-500" />
          FILTER & SORT
          {activeFiltersCount > 0 && (
            <span className="bg-red-650 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* MOBILE FILTER/SORT DRAWER (SLIDING BOTTOM PANEL) */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileDrawerOpen(false)}
          />

          {/* Drawer Container */}
          <div className="fixed bottom-0 inset-x-0 bg-white rounded-t-[32px] p-6 max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col justify-between animate-slide-up border-t border-slate-200">
            
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 uppercase">Filter & Sort</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Maskura Headless Shop</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1 text-slate-400 hover:bg-slate-100 rounded-lg hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                
                {/* 1. SORTING IN DRAWER */}
                <div className="border-b border-slate-100 pb-5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                    Sort Results By
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { val: 'featured', label: 'Featured / Default' },
                      { val: 'price-asc', label: 'Price: Low to High' },
                      { val: 'price-desc', label: 'Price: High to Low' },
                      { val: 'title-asc', label: 'Alphabetical: A-Z' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => setSortBy(opt.val)}
                        className={`py-2 px-3 text-[11px] font-bold rounded-lg border text-center transition-all ${
                          sortBy === opt.val
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. ON SALE ONLY */}
                <div className="border-b border-slate-100 pb-5">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onSaleOnly}
                      onChange={(e) => setOnSaleOnly(e.target.checked)}
                      className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-5 h-5"
                    />
                    <span className="text-xs font-black text-slate-900 uppercase">
                      💥 Items On Sale Only
                    </span>
                  </label>
                </div>

                {/* 3. PRODUCT TYPE */}
                {uniqueTypes.length > 0 && (
                  <div className="border-b border-slate-100 pb-5">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                      Select Department
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {uniqueTypes.map((type) => {
                        const isChecked = selectedTypes.includes(type);
                        return (
                          <button
                            key={type}
                            onClick={() => handleTypeToggle(type)}
                            className={`py-2 px-3 text-[11px] font-bold rounded-lg border text-center transition-all ${
                              isChecked
                                ? 'bg-red-650 border-red-650 text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-350'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4. VENDOR */}
                {uniqueVendors.length > 0 && (
                  <div className="pb-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                      Select Vendor
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {uniqueVendors.map((vendor) => {
                        const isChecked = selectedVendors.includes(vendor);
                        return (
                          <button
                            key={vendor}
                            onClick={() => handleVendorToggle(vendor)}
                            className={`py-2 px-3 text-[11px] font-bold rounded-lg border text-center transition-all ${
                              isChecked
                                ? 'bg-red-650 border-red-650 text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-350'
                            }`}
                          >
                            {vendor}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Sticky Close in Drawer */}
            <div className="border-t border-slate-150 pt-4 mt-6 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-3 px-4 border border-slate-250 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 text-center"
              >
                CLEAR ALL
              </button>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="flex-1 bg-red-600 hover:bg-red-750 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs text-center cursor-pointer shadow-md shadow-red-500/10"
              >
                APPLY FILTERS
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="text-slate-400">Loading catalog pipeline...</span>
      </div>
    }>
      <ProductsCatalogContent />
    </Suspense>
  );
}
