"use client";
import React, { useEffect, useState } from 'react';

type DemoUser = { name: string; email: string; role: 'student' | 'faculty' | 'club-admin' } | null;

export default function DemoAuth() {
  const [user, setUser] = useState<DemoUser>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('demoUser');
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      setUser(null);
    }
  }, []);

  function save(u: DemoUser) {
    setUser(u);
    if (u) localStorage.setItem('demoUser', JSON.stringify(u));
    else localStorage.removeItem('demoUser');
    // simple page refresh to let pages update
    window.location.reload();
  }

  if (!user) {
    return (
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button onClick={() => save({ name: 'Campus Admin', email: 'admin@demo', role: 'faculty' })} style={{padding:'6px 8px'}}>Demo Admin</button>
        <button onClick={() => save({ name: 'Demo Student', email: 'student@demo', role: 'student' })} style={{padding:'6px 8px'}}>Demo Student</button>
      </div>
    );
  }

  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <div style={{fontSize:13}}>{user.name} ({user.role})</div>
      <button onClick={() => save(null)} style={{padding:'6px 8px'}}>Sign out</button>
    </div>
  );
}
