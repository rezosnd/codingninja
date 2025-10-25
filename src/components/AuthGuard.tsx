"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // quick token check in localStorage
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.replace('/login');
        return;
      }
      // token exists — allow
      setChecking(false);
    } catch (e) {
      router.replace('/login');
    }
  }, [router]);

  if (checking) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <div className="spinner" aria-hidden />
        <div style={{ marginTop: 8 }}>Checking authentication…</div>
      </div>
    );
  }

  return <>{children}</>;
}
