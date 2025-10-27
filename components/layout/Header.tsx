'use client';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#9333ea] rounded-full"></div>
            <span className="text-xl font-bold text-[#9333ea]">
              UndanganDigital
            </span>
          </Link>
          
          {/* Navigation */}
          <nav className="flex items-center space-x-4">
            {user ? (
              // User is logged in
              <div className="flex items-center space-x-4">
                <Link 
                  href={user.role === 'admin' || user.role === 'super_admin' ? '/admin' : '/dashboard'} 
                  className="text-gray-700 hover:text-[#9333ea] transition-colors"
                >
                  Dashboard
                </Link>
                
                {/* User dropdown */}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 hover:text-[#9333ea] transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-[#9333ea]">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="hidden sm:block text-sm">
                      {user.name}
                    </span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Dropdown menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <Link 
                      href={user.role === 'admin' || user.role === 'super_admin' ? '/admin' : '/dashboard'} 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      📊 Dashboard
                    </Link>
                    <Link 
                      href="/profile" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      👤 Profil Saya
                    </Link>
                    {user.role === 'admin' || user.role === 'super_admin' ? (
                      <Link 
                        href="/admin" 
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        ⚙️ Admin Panel
                      </Link>
                    ) : null}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 border-t"
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // User is not logged in
              <div className="flex items-center space-x-3">
                <Link 
                  href="/login" 
                  className="text-gray-700 hover:text-[#9333ea] transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/register" 
                  className="bg-[#9333ea] text-white px-4 py-2 rounded-md hover:bg-[#7c3aed] transition-colors"
                >
                  Daftar Gratis
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}