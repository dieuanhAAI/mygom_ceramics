'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface Form {
  name: string;
  email: string;
  address: string;
  city: string;
  country: string;
  notes: string;
}

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [form, setForm] = useState<Form>({
    name: '', email: '', address: '', city: '', country: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [orderRef, setOrderRef] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        total,
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
        })),
      }),
    });
    const data = await res.json();
    setLoading(false);
    clear();
    setOrderRef(data.reference);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="max-w-5xl mx-auto px-6 py-28 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-stone-400 mb-5">
          Order received
        </p>
        <h1 className="font-serif text-5xl text-stone-900 mb-4">
          Thank you, {form.name.split(' ')[0]}.
        </h1>
        <p className="text-sm text-stone-500 mb-2">
          We&apos;ll be in touch at <span className="text-stone-700">{form.email}</span>.
        </p>
        <p className="text-xs text-stone-400 mb-12">Reference: {orderRef}</p>
        <Link
          href="/"
          className="inline-block text-[10px] tracking-[0.25em] uppercase border border-stone-800 text-stone-800 px-10 py-3.5 hover:bg-stone-900 hover:text-white transition-colors"
        >
          Return Home
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-stone-900 mb-4">Nothing to check out</h1>
        <Link href="/products" className="text-xs text-stone-500 underline underline-offset-4">
          Browse pieces
        </Link>
      </main>
    );
  }

  const field = (
    name: keyof Form,
    label: string,
    type: string = 'text',
    required: boolean = true
  ) => (
    <div>
      <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
        {label}{required && ' *'}
      </label>
      <input
        name={name}
        type={type}
        value={form[name]}
        onChange={handle}
        required={required}
        className="w-full border border-stone-200 bg-transparent px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500 transition-colors"
      />
    </div>
  );

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl text-stone-900 mb-12">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Form */}
        <form onSubmit={submit} className="space-y-5">
          {field('name', 'Full Name')}
          {field('email', 'Email', 'email')}
          {field('address', 'Street Address')}
          <div className="grid grid-cols-2 gap-4">
            {field('city', 'City')}
            {field('country', 'Country')}
          </div>
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
              Notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handle}
              rows={3}
              className="w-full border border-stone-200 bg-transparent px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500 transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-900 text-white py-3.5 text-[10px] tracking-[0.25em] uppercase hover:bg-stone-700 disabled:opacity-50 transition-colors mt-2"
          >
            {loading ? 'Placing order…' : 'Place Order'}
          </button>
          <p className="text-[10px] text-stone-400 text-center leading-relaxed">
            We&apos;ll contact you with payment details after confirming availability.
          </p>
        </form>

        {/* Order summary */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400 mb-6">
            Order Summary
          </p>
          <div className="space-y-5">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 items-start">
                <div
                  className="w-14 h-14 shrink-0"
                  style={{ backgroundColor: product.color }}
                />
                <div className="flex-1">
                  <p className="text-sm text-stone-900">{product.name}</p>
                  <p className="text-xs text-stone-400">× {quantity}</p>
                </div>
                <p className="text-sm text-stone-700 shrink-0">
                  ${(product.price * quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-stone-200 flex justify-between items-end">
            <span className="text-xs text-stone-400 uppercase tracking-wider">Total</span>
            <span className="font-serif text-2xl text-stone-900">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
