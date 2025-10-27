'use client';
import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
  };

  const menuItems = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: '📊',
      active: pathname === '/admin'
    },
    {
      name: 'Manajemen User',
      href: '/admin/users',
      icon: '👥',
      active: pathname === '/admin/users'
    },
    {
      name: 'Manajemen Template',
      href: '/admin/templates',
      icon: '🎨',
      active: pathname === '/admin/templates'
    },
    {
      name: 'Manajemen Pembelian',
      href: '/admin/orders',
      icon: '💰',
      active: pathname === '/admin/orders'
    },
    {
      name: 'Laporan & Analytics',
      href: '/admin/reports',
      icon: '📈',
      active: pathname === '/admin/reports'
    },
    {
      name: 'Pengaturan Sistem',
      href: '/admin/settings',
      icon: '⚙️',
      active: pathname === '/admin/settings'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
  {/* Sidebar - Fixed */}
  <div className={`bg-white shadow-lg transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col fixed left-0 top-0 h-screen z-50`}>
    
    {/* Header Sidebar */}
    <div className="p-4 border-b flex-shrink-0">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-[#9333ea] rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">A</span>
        </div>
        {sidebarOpen && (
          <div>
            <h1 className="text-lg font-bold text-[#9333ea]">Admin Panel</h1>
            <p className="text-xs text-gray-500">UndanganDigital</p>
          </div>
        )}
      </div>
    </div>

    {/* Menu Items - Scrollable area */}
    <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
      {menuItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
            item.active
              ? 'bg-[#9333ea] text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="text-lg">{item.icon}</span>
          {sidebarOpen && <span className="font-medium">{item.name}</span>}
        </Link>
      ))}
    </nav>

    {/* User Info & Logout - Fixed bottom */}
    <div className="border-t bg-white flex-shrink-0">
      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-[#9333ea]">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <span>🚪</span>
          {sidebarOpen && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </div>
  </div>

  {/* Main Content - Offset for sidebar */}
  <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
    
    {/* Top Header */}
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="text-lg">☰</span>
          </button>
          <h1 className="text-xl font-semibold text-gray-900">
            {menuItems.find(item => item.active)?.name || 'Admin Dashboard'}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
          <Link 
            href="/" 
            className="bg-[#9333ea] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#7c3aed] transition-colors"
          >
            Landing Page
          </Link>
        </div>
      </div>
    </header>

    {/* Page Content */}
    <main className="flex-1 overflow-auto">
      <div className="p-6">
        {children}
      </div>
    </main>
  </div>
</div>
  );
}