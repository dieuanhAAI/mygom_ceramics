import Link from 'next/link';
import { Product } from '@prisma/client';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="aspect-square w-full mb-4 overflow-hidden transition-opacity duration-300 group-hover:opacity-80">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: product.color }} />
        )}
      </div>
      <p className="text-xs uppercase tracking-[0.15em] text-stone-400 mb-1">{product.category}</p>
      <h3 className="text-sm text-stone-900 font-medium mb-1">{product.name}</h3>
      <p className="text-sm text-stone-600">${product.price}</p>
    </Link>
  );
}
