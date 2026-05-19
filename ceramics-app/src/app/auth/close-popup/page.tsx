'use client';
import { useEffect } from 'react';

export default function ClosePopupPage() {
  useEffect(() => {
    if (window.opener && !window.opener.closed) {
      window.opener.postMessage({ type: 'google-auth-success' }, window.location.origin);
    }
    window.close();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-sm text-stone-500">Sign-in successful. You can close this window.</p>
    </div>
  );
}
