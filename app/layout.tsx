import './globals.css';
import { ReactNode } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata = {
  title: 'UndanganDigital - Platform Undangan Digital Terbaik',
  description: 'Buat undangan digital yang elegan dan mudah dalam hitungan menit',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}