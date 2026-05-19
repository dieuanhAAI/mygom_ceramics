'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { count } = useCart();
  const { data: session } = useSession();

  return (
    <header className="border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-[0.2em] uppercase text-stone-900">
          MyGom
        </Link>

        <nav className="flex items-center gap-6 text-xs tracking-[0.2em] uppercase text-stone-500">
          <Link href="/products" className="hover:text-stone-900 transition-colors">
            Shop
          </Link>

          <Link href="/cart" className="hover:text-stone-900 transition-colors flex items-center gap-1.5">
            Cart
            {count > 0 && (
              <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] bg-stone-800 text-white rounded-full">
                {count}
              </span>
            )}
          </Link>

          {session ? (
            <>
              {session.user?.role === 'admin' && (
                <Link href="/admin" className="hover:text-stone-900 transition-colors">
                  Admin
                </Link>
              )}
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="hover:text-stone-900 transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link href="/login" className="hover:text-stone-900 transition-colors">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
