import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { ShopifyProduct } from '@/app/api/products/route';
import { ProductDetailPageClient } from '@/components/ProductDetailPageClient';

interface PageProps {
  params: Promise<{
    handle: string;
  }>;
}

async function getProducts(): Promise<ShopifyProduct[]> {
  try {
    const res = await fetch('https://www.maskura.co.uk/products.json?limit=250', {
      next: { revalidate: 3600 },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    });
    if (!res.ok) throw new Error('Failed to retrieve catalog database');
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error('Server side product load failure:', error);
    return [];
  }
}

// DYNAMIC SEO METADATA GENERATOR (Next.js 15 Async Params)
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.handle === handle);

  if (!product) {
    return {
      title: 'Product Not Found | Maskura',
      description: 'The requested premium fitness or wellness recovery device could not be found. Discover other high-efficacy items in our catalog.',
    };
  }

  // Strip HTML tags from description for meta description
  const cleanDescription = product.body_html
    ? product.body_html.replace(/<[^>]*>/g, '').substring(0, 155) + '...'
    : 'Shop premium wellness equipment at Maskura.';

  return {
    title: `${product.title} | Buy Maskura UK`,
    description: cleanDescription,
    openGraph: {
      title: `${product.title} | Maskura Premium Store`,
      description: cleanDescription,
      images: product.images?.[0] ? [{ url: product.images[0].src }] : [],
    },
  };
}

// MAIN PAGE COMPONENT (Next.js 15 Async Params)
export default async function ProductDetailPage({ params }: PageProps) {
  const { handle } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.handle === handle);

  // FALLBACK SCREEN: NOT FOUND
  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-6">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">PRODUCT NOT FOUND</h1>
        <p className="text-sm text-slate-500 max-w-md mb-8 leading-relaxed">
          We couldn't find the product matching the handle `/products/{handle}`. It may have sold out or been removed from our listings.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 text-white font-bold py-3 px-6 rounded-xl text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Explore Other Products
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center py-3 px-6 border border-slate-200 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  // RENDER INTERACTIVE VIEW
  return <ProductDetailPageClient product={product} />;
}
