'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { GoogleSignInButton } from '@/components/GoogleSignInButton';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      setLoading(false);
      return;
    }

    await signIn('credentials', { email: form.email, password: form.password, redirect: false });
    router.push('/');
    router.refresh();
  };

  const inputCls =
    'w-full border border-stone-200 bg-transparent px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500 transition-colors';

  return (
    <main className="max-w-sm mx-auto px-6 py-24">
      <h1 className="font-serif text-3xl text-stone-900 mb-8">Create account</h1>

      {error && (
        <p className="text-xs text-red-500 mb-4 border border-red-200 px-3 py-2 bg-red-50">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="space-y-4 mb-6">
        {(['name', 'email', 'password'] as const).map((field) => (
          <div key={field}>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
              {field === 'name' ? 'Name (optional)' : field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              name={field}
              type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
              value={form[field]}
              onChange={handle}
              required={field !== 'name'}
              className={inputCls}
            />
          </div>
        ))}
        <button
          type="submit" disabled={loading}
          className="w-full bg-stone-900 text-white py-3 text-[10px] tracking-[0.25em] uppercase hover:bg-stone-700 disabled:opacity-50 transition-colors mt-2"
        >
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
      </form>

      <div className="relative mb-6">
        <hr className="border-stone-200" />
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
          <span className="bg-cream px-3 text-[10px] text-stone-400 uppercase tracking-wider">or</span>
        </span>
      </div>

      <GoogleSignInButton callbackUrl="/" onError={setError} />

      <p className="text-xs text-stone-400 text-center mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-stone-700 underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </main>
  );
}
