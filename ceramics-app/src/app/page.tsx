import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const featured = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'asc' },
    take: 4,
  });

  return (
    <main>
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-stone-400 mb-6">
          Handmade in the studio
        </p>
        <h1 className="font-serif text-5xl md:text-7xl text-stone-900 leading-tight mb-10">
          Objects for<br />everyday stillness
        </h1>
        <Link
          href="/products"
          className="inline-block text-[10px] tracking-[0.25em] uppercase border border-stone-800 text-stone-800 px-10 py-3.5 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-colors"
        >
          View All Pieces
        </Link>
      </section>

      <div className="max-w-5xl mx-auto px-6"><hr className="border-stone-200" /></div>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-10">Selected pieces</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/products"
            className="text-xs tracking-[0.2em] uppercase text-stone-400 hover:text-stone-900 transition-colors underline underline-offset-4"
          >
            Browse all pieces
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6"><hr className="border-stone-200" /></div>

      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6">
            Made by hand,<br />shaped by intention
          </h2>
          <p className="text-sm text-stone-500 leading-relaxed">
            Each piece is formed from local clay, fired in a wood kiln, and finished by hand.
            The objects you use daily should carry beauty in their making.
            No two pieces are identical — this is their value.
          </p>
        </div>
      </section>
    </main>
  );
}
