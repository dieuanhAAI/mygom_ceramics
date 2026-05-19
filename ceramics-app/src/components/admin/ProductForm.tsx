'use client';

import { useState } from 'react';
import { Product } from '@prisma/client';

const CATEGORIES = ['tea', 'vase', 'bowl', 'set'];

interface Props {
  product?: Product;
  onSave: () => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSave, onCancel }: Props) {
  const isEdit = !!product;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.set('featured', formData.get('featured') === 'on' ? 'true' : 'false');

    const url = isEdit ? `/api/products/${product.id}` : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, { method, body: formData });
    setLoading(false);

    if (!res.ok) {
      const d = await res.json();
      setError(d.error || 'Something went wrong.');
      return;
    }
    onSave();
  };

  const inputCls =
    'w-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-500 transition-colors';
  const labelCls = 'block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1';

  return (
    <form onSubmit={submit} className="bg-stone-50 border border-stone-200 p-6 mt-4">
      <h2 className="font-serif text-xl text-stone-900 mb-6">
        {isEdit ? 'Edit Product' : 'New Product'}
      </h2>

      {error && (
        <p className="text-xs text-red-500 border border-red-200 bg-red-50 px-3 py-2 mb-4">{error}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className={labelCls}>Name *</label>
          <input name="name" defaultValue={product?.name} required className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>Price *</label>
          <input name="price" type="number" step="0.01" min="0" defaultValue={product?.price} required className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>Category *</label>
          <select name="category" defaultValue={product?.category ?? 'bowl'} required
            className={inputCls}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>Stock *</label>
          <input name="stock" type="number" min="0" defaultValue={product?.stock ?? 0} required className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>Color (hex fallback)</label>
          <input name="color" type="color" defaultValue={product?.color ?? '#C4A882'}
            className="border border-stone-200 h-9 w-16 cursor-pointer" />
        </div>

        <div className="md:col-span-2">
          <label className={labelCls}>Short Description *</label>
          <input name="description" defaultValue={product?.description} required className={inputCls} />
        </div>

        <div className="md:col-span-2">
          <label className={labelCls}>Long Description *</label>
          <textarea name="longDescription" defaultValue={product?.longDescription} required rows={3}
            className={inputCls + ' resize-none'} />
        </div>

        <div>
          <label className={labelCls}>Material *</label>
          <input name="material" defaultValue={product?.material} required className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>Dimensions</label>
          <input name="dimensions" defaultValue={product?.dimensions ?? ''} className={inputCls} />
        </div>

        <div className="md:col-span-2">
          <label className={labelCls}>Product Image</label>
          <input name="image" type="file" accept="image/*"
            className="text-sm text-stone-600 file:mr-3 file:border-0 file:bg-stone-900 file:text-white file:text-[10px] file:tracking-wider file:uppercase file:px-3 file:py-1.5 file:cursor-pointer" />
          {product?.image && (
            <p className="text-[10px] text-stone-400 mt-1">
              Current: {product.image} — upload a new file to replace
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input name="featured" id="featured" type="checkbox" defaultChecked={product?.featured}
            className="w-4 h-4 accent-stone-900" />
          <label htmlFor="featured" className="text-sm text-stone-700">Featured on homepage</label>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button type="submit" disabled={loading}
          className="text-[10px] tracking-[0.2em] uppercase bg-stone-900 text-white px-6 py-2.5 hover:bg-stone-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Product'}
        </button>
        <button type="button" onClick={onCancel}
          className="text-[10px] tracking-[0.2em] uppercase border border-stone-300 text-stone-600 px-6 py-2.5 hover:border-stone-500 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
