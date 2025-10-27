'use client';
import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface ClientLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function ClientLayout({ children, className = '' }: ClientLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className={`flex-1 ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}