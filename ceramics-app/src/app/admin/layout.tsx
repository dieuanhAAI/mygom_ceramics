import Link from 'next/link';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') redirect('/login');

  return (
    <div className="min-h-screen bg-stone-50">
      <nav className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-8">
          <Link href="/" className="font-serif text-lg tracking-widest">MyGom</Link>
          <span className="text-stone-500 text-xs">|</span>
          <Link href="/admin" className="text-xs tracking-wider uppercase hover:text-stone-300 transition-colors">
            Dashboard
          </Link>
          <Link href="/admin/products" className="text-xs tracking-wider uppercase hover:text-stone-300 transition-colors">
            Products
          </Link>
          <Link href="/admin/orders" className="text-xs tracking-wider uppercase hover:text-stone-300 transition-colors">
            Orders
          </Link>
          <span className="ml-auto text-xs text-stone-400">{session.user?.email}</span>
        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-6 py-10">{children}</div>
    </div>
  );
}
