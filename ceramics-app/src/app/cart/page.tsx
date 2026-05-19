'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, remove, update, total } = useCart();

  if (items.length === 0) {
    return (
      <main className="max-w-5xl mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-3xl text-stone-900 mb-3">Your cart is empty</h1>
        <p className="text-sm text-stone-400 mb-10">Each piece is made to be used and loved.</p>
        <Link
          href="/products"
          className="inline-block text-[10px] tracking-[0.25em] uppercase border border-stone-800 text-stone-800 px-10 py-3.5 hover:bg-stone-900 hover:text-white transition-colors"
        >
          Browse Pieces
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl text-stone-900 mb-12">Cart</h1>

      <div className="divide-y divide-stone-100">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="py-6 flex gap-5 items-start">
            <div
              className="w-20 h-20 shrink-0"
              style={{ backgroundColor: product.color }}
            />
            <div className="flex-1 min-w-0">
              <Link
                href={`/products/${product.id}`}
                className="text-sm font-medium text-stone-900 hover:text-stone-500 transition-colors"
              >
                {product.name}
              </Link>
              <p className="text-xs text-stone-400 mt-0.5">{product.material}</p>
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => update(product.id, quantity - 1)}
                  className="w-6 h-6 flex items-center justify-center border border-stone-200 text-stone-400 hover:text-stone-900 hover:border-stone-400 transition-colors text-sm"
                >
                  −
                </button>
                <span className="text-sm text-stone-900 w-4 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => update(product.id, quantity + 1)}
                  className="w-6 h-6 flex items-center justify-center border border-stone-200 text-stone-400 hover:text-stone-900 hover:border-stone-400 transition-colors text-sm"
                >
                  +
                </button>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm text-stone-900">${(product.price * quantity).toFixed(2)}</p>
              <button
                onClick={() => remove(product.id)}
                className="text-[10px] tracking-wider uppercase text-stone-400 hover:text-stone-700 mt-2 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-stone-200 pt-6 flex justify-between items-end">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1">Total</p>
          <p className="font-serif text-3xl text-stone-900">${total.toFixed(2)}</p>
        </div>
        <Link
          href="/checkout"
          className="text-[10px] tracking-[0.25em] uppercase bg-stone-900 text-white px-10 py-3.5 hover:bg-stone-700 transition-colors"
        >
          Checkout
        </Link>
      </div>
    </main>
  );
}
