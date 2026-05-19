'use client';

import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { Product } from '@prisma/client';
import { useCart } from '@/context/CartContext';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`).then((r) => r.json()).then(setProduct);
  }, [id]);

  if (!product) {
    return (
      <main className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="text-stone-400 text-sm">Loading…</p>
      </main>
    );
  }

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <Link
        href="/products"
        className="text-[10px] tracking-[0.25em] uppercase text-stone-400 hover:text-stone-700 transition-colors mb-12 inline-block"
      >
        ← Back
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div className="aspect-square w-full overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full" style={{ backgroundColor: product.color }} />
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2">{product.category}</p>
          <h1 className="font-serif text-4xl text-stone-900 mb-3">{product.name}</h1>
          <p className="font-serif text-2xl text-stone-700 mb-6">${product.price}</p>
          <p className="text-sm text-stone-500 leading-relaxed mb-8">{product.longDescription}</p>

          <dl className="space-y-3 text-sm border-t border-stone-200 pt-6 mb-8">
            {product.dimensions && (
              <div className="flex gap-4">
                <dt className="text-stone-400 w-24 shrink-0 text-xs uppercase tracking-wider">Dimensions</dt>
                <dd className="text-stone-700">{product.dimensions}</dd>
              </div>
            )}
            <div className="flex gap-4">
              <dt className="text-stone-400 w-24 shrink-0 text-xs uppercase tracking-wider">Material</dt>
              <dd className="text-stone-700">{product.material}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-stone-400 w-24 shrink-0 text-xs uppercase tracking-wider">In stock</dt>
              <dd className={product.stock === 0 ? 'text-red-400' : 'text-stone-700'}>
                {product.stock === 0 ? 'Sold out' : `${product.stock} available`}
              </dd>
            </div>
          </dl>

          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className={`w-full py-3.5 text-[10px] tracking-[0.25em] uppercase transition-colors ${
              product.stock === 0
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                : added
                ? 'bg-stone-600 text-white'
                : 'bg-stone-900 text-white hover:bg-stone-700'
            }`}
          >
            {product.stock === 0 ? 'Sold Out' : added ? 'Added' : 'Add to Cart'}
          </button>

          {added && (
            <Link href="/cart"
              className="mt-3 text-center text-[10px] tracking-[0.2em] uppercase text-stone-500 hover:text-stone-900 transition-colors"
            >
              View Cart →
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
