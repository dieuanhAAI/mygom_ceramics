'use client';

import { useEffect, useState } from 'react';
import { Product } from '@prisma/client';
import ProductForm from '@/components/admin/ProductForm';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null | 'new'>(null);

  const load = () =>
    fetch('/api/products').then((r) => r.json()).then(setProducts);

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    load();
  };

  const handleSave = () => {
    setEditing(null);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-stone-900">Products</h1>
        {editing === null && (
          <button
            onClick={() => setEditing('new')}
            className="text-[10px] tracking-[0.2em] uppercase bg-stone-900 text-white px-6 py-2.5 hover:bg-stone-700 transition-colors"
          >
            + Add Product
          </button>
        )}
      </div>

      {editing === 'new' && (
        <ProductForm onSave={handleSave} onCancel={() => setEditing(null)} />
      )}

      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-200">
              {['Image', 'Name', 'Category', 'Price', 'Stock', 'Featured', ''].map((h) => (
                <th key={h} className="text-left text-[10px] tracking-[0.2em] uppercase text-stone-400 pb-3 pr-4 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map((p) => (
              <>
                <tr key={p.id} className="hover:bg-stone-50">
                  <td className="py-3 pr-4">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover" />
                    ) : (
                      <div className="w-10 h-10" style={{ backgroundColor: p.color }} />
                    )}
                  </td>
                  <td className="py-3 pr-4 text-stone-900 font-medium">{p.name}</td>
                  <td className="py-3 pr-4 text-stone-500 capitalize">{p.category}</td>
                  <td className="py-3 pr-4 text-stone-700">${p.price}</td>
                  <td className="py-3 pr-4 text-stone-700">{p.stock}</td>
                  <td className="py-3 pr-4 text-stone-500">{p.featured ? '✓' : '—'}</td>
                  <td className="py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => setEditing(editing !== null && editing !== 'new' && editing.id === p.id ? null : p)}
                        className="text-[10px] tracking-wider uppercase text-stone-600 hover:text-stone-900 underline underline-offset-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-[10px] tracking-wider uppercase text-red-400 hover:text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                {editing !== null && editing !== 'new' && editing.id === p.id && (
                  <tr key={`${p.id}-edit`}>
                    <td colSpan={7} className="pb-4">
                      <ProductForm
                        product={p}
                        onSave={handleSave}
                        onCancel={() => setEditing(null)}
                      />
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="text-stone-400 text-sm py-8 text-center">No products yet.</p>
        )}
      </div>
    </div>
  );
}
