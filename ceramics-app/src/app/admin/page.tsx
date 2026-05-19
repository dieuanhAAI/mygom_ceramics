import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [productCount, orderCount, orders] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.findMany({ select: { total: true } }),
  ]);

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <h1 className="font-serif text-3xl text-stone-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Products', value: productCount, href: '/admin/products' },
          { label: 'Orders', value: orderCount, href: '/admin/orders' },
          { label: 'Revenue', value: `$${revenue.toFixed(2)}`, href: '/admin/orders' },
        ].map(({ label, value, href }) => (
          <Link key={label} href={href}
            className="bg-white border border-stone-200 p-6 hover:border-stone-400 transition-colors"
          >
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400 mb-2">{label}</p>
            <p className="font-serif text-4xl text-stone-900">{value}</p>
          </Link>
        ))}
      </div>

      <div className="flex gap-4">
        <Link href="/admin/products"
          className="text-[10px] tracking-[0.2em] uppercase bg-stone-900 text-white px-6 py-3 hover:bg-stone-700 transition-colors"
        >
          Manage Products
        </Link>
        <Link href="/admin/orders"
          className="text-[10px] tracking-[0.2em] uppercase border border-stone-900 text-stone-900 px-6 py-3 hover:bg-stone-900 hover:text-white transition-colors"
        >
          View Orders
        </Link>
      </div>
    </div>
  );
}
