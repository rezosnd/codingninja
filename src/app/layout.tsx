import './globals.css';
import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import AuthGuard from '../components/AuthGuard';

export const metadata = {
  title: 'CampusLife',
  description: 'Campus portal prototype',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <Header />
          <div className="layout">
            <Sidebar />
            <main className="app-main">
              <AuthGuard>
                <section className="projects-section">{children}</section>
              </AuthGuard>
              <aside className="messages-section">
                <div style={{fontWeight:700, marginBottom:8}}>Client Messages</div>
                <div style={{opacity:.7}}>Messages and quick actions appear here.</div>
              </aside>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
