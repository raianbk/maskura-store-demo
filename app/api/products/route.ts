import { NextResponse } from 'next/server';

export interface ShopifyVariant {
  id: number;
  title: string;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  sku: string;
  requires_shipping: boolean;
  taxable: boolean;
  featured_image: { src: string } | null;
  available: boolean;
  price: string;
  compare_at_price: string | null;
  position: number;
}

export interface ShopifyImage {
  id: number;
  position: number;
  src: string;
  variant_ids: number[];
}

export interface ShopifyOption {
  name: string;
  position: number;
  values: string[];
}

export interface ShopifyProduct {
  id: number;
  title: string;
  handle: string;
  body_html: string;
  published_at: string;
  created_at: string;
  updated_at: string;
  vendor: string;
  product_type: string;
  tags: string[];
  variants: ShopifyVariant[];
  images: ShopifyImage[];
  options: ShopifyOption[];
}

// Simple in-memory or standard fetch revalidation (1 hour)
export const revalidate = 3600;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const handle = searchParams.get('handle');
  const search = searchParams.get('search');
  const category = searchParams.get('category');

  try {
    const shopifyUrl = 'https://www.maskura.co.uk/products.json?limit=250';
    const res = await fetch(shopifyUrl, {
      next: { revalidate: 3600 },
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch from Shopify: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    const products: ShopifyProduct[] = data.products || [];

    // Filter by handle if specified
    if (handle) {
      const product = products.find((p) => p.handle === handle);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json({ product });
    }

    // Filter by search query if specified
    let filteredProducts = products;
    if (search) {
      const query = search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.vendor.toLowerCase().includes(query) ||
          p.product_type.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category if specified
    if (category) {
      const catQuery = category.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) => p.product_type.toLowerCase() === catQuery
      );
    }

    return NextResponse.json({ products: filteredProducts });
  } catch (error: any) {
    console.error('Error fetching Shopify products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products from backend API', details: error.message },
      { status: 500 }
    );
  }
}
