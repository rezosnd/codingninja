"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      setLoggedIn(!!token);
      const storedEmail = localStorage.getItem('email');
      setEmail(storedEmail);
    } catch (e) {
      setLoggedIn(false);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    setLoggedIn(false);
    router.replace('/login');
  }

  return (
    <header className="app-header">
      <div className="app-header-left">
        <div className="app-icon" aria-hidden />
        <p className="app-name">CampusLife</p>
        <div className="search-wrapper">
          <input className="search-input" type="text" placeholder="Search" />
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
        </div>
      </div>

      <div className="app-header-right">
        <button className="mode-switch" title="Switch Theme">🌓</button>
        <Link href="/events"><button className="add-btn" title="Events">Events</button></Link>
        <button className="notification-btn" title="Notifications">🔔</button>
        {loggedIn ? (
          <div className="profile-area">
            <button className="profile-btn" title="Account">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=60" alt="profile" />
              <span>{email ?? 'Account'}</span>
            </button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link href="/login"><button className="login-btn">Sign in</button></Link>
        )}
      </div>
    </header>
  );
}
