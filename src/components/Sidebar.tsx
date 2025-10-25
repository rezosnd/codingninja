"use client";
import React from 'react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <nav className="app-sidebar">
      <Link href="/" className="app-sidebar-link">🏠</Link>
      <Link href="/events" className="app-sidebar-link">📅</Link>
      <Link href="/notices" className="app-sidebar-link">📢</Link>
      <Link href="/complaints" className="app-sidebar-link">🛠️</Link>
      <Link href="/attendance" className="app-sidebar-link">📋</Link>
      <Link href="/clubs" className="app-sidebar-link">🎯</Link>
      <Link href="/feedback" className="app-sidebar-link">✉️</Link>
    </nav>
  );
}
