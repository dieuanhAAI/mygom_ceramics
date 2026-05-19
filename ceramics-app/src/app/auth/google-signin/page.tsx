'use client';
import { useEffect } from 'react';
import { signIn } from 'next-auth/react';

export default function GoogleSignInPage() {
  useEffect(() => {
    signIn('google', { callbackUrl: '/auth/close-popup' });
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-sm text-stone-500">Connecting to Google…</p>
    </div>
  );
}
