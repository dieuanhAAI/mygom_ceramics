'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { GoogleSignInButton } from '@/components/GoogleSignInButton';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await signIn('credentials', { email, password, redirect: false });
    setLoading(false);
    if (result?.error) {
      setError('Invalid email or password.');
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  const inputCls =
    'w-full border border-stone-200 bg-transparent px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500 transition-colors';

  return (
    <main className="max-w-sm mx-auto px-6 py-24">
      <h1 className="font-serif text-3xl text-stone-900 mb-8">Sign in</h1>

      {error && (
        <p className="text-xs text-red-500 mb-4 border border-red-200 px-3 py-2 bg-red-50">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="space-y-4 mb-6">
        <div>
          <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
            Email
          </label>
          <input
            type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            required className={inputCls}
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
            Password
          </label>
          <input
            type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            required className={inputCls}
          />
        </div>
        <button
          type="submit" disabled={loading}
          className="w-full bg-stone-900 text-white py-3 text-[10px] tracking-[0.25em] uppercase hover:bg-stone-700 disabled:opacity-50 transition-colors mt-2"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <div className="relative mb-6">
        <hr className="border-stone-200" />
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
          <span className="bg-cream px-3 text-[10px] text-stone-400 uppercase tracking-wider">or</span>
        </span>
      </div>

      <GoogleSignInButton callbackUrl={callbackUrl} onError={setError} />

      <p className="text-xs text-stone-400 text-center mt-6">
        No account?{' '}
        <Link href="/signup" className="text-stone-700 underline underline-offset-4">
          Sign up
        </Link>
      </p>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
