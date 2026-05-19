'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@prisma/client';
import ProductCard from '@/components/ProductCard';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'tea', label: 'Tea' },
  { id: 'vase', label: 'Vases' },
  { id: 'bowl', label: 'Bowls' },
  { id: 'set', label: 'Sets' },
];

function ProductsList() {
  const searchParams = useSearchParams();
  const [active, setActive] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActive(cat);
  }, [searchParams]);

  useEffect(() => {
    const url = active === 'all' ? '/api/products' : `/api/products?category=${active}`;
    fetch(url).then((r) => r.json()).then(setProducts);
  }, [active]);

  return (
    <>
      <div className="flex flex-wrap gap-6 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={`text-[10px] tracking-[0.25em] uppercase pb-1 transition-colors ${
              active === cat.id
                ? 'text-stone-900 border-b border-stone-900'
                : 'text-stone-400 hover:text-stone-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl text-stone-900 mb-10">All Pieces</h1>
      <Suspense fallback={<div className="text-stone-400 text-sm">Loading…</div>}>
        <ProductsList />
      </Suspense>
    </main>
  );
}
