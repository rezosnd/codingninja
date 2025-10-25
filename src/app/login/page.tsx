"use client";
import React, { useState } from 'react';
import { firebaseAuth } from '../../lib/firebaseClient';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        router.replace('/');
      }
    } catch (e) {
      // ignore
    }
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!firebaseAuth) {
      setError('Firebase not configured. Add Firebase env vars.');
      return;
    }

    try {
      const userCred = await signInWithEmailAndPassword(firebaseAuth, email, password);
      // store token in localStorage for demo purposes
      const token = await userCred.user.getIdToken();
      localStorage.setItem('token', token);
      // store email to show in header
      localStorage.setItem('email', userCred.user.email ?? '');
      // simple redirect
      router.replace('/');
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    }
  }

  return (
    <div style={{maxWidth:560, margin:'24px auto'}}>
      <h2>Sign in</h2>
      <form onSubmit={submit} style={{display:'flex', flexDirection:'column', gap:8}}>
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button type="submit">Sign in</button>
        {error && <div style={{color:'crimson'}}>{error}</div>}
      </form>
    </div>
  );
}
