'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface DashboardStats {
  totalUsers: number;
  totalAdmins: number;
  activeUsers: number;
  recentUsers: number;
  totalInvitations: number;
  totalTemplates: number;
  totalOrders: number;
  revenue: number;
  pendingOrders: number;
}

interface RecentActivity {
  id: number;
  user: string;
  action: string;
  time: string;
  type: 'user' | 'order' | 'template';
}

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    if (user && user.role !== 'admin' && user.role !== 'super_admin') {
      router.push('/dashboard');
      return;
    }

    // Simulate fetching stats
    const fetchDashboardData = async () => {
      try {
        setTimeout(() => {
          setStats({
            totalUsers: 1542,
            totalAdmins: 8,
            activeUsers: 1345,
            recentUsers: 45,
            totalInvitations: 2897,
            totalTemplates: 24,
            totalOrders: 892,
            revenue: 45600000,
            pendingOrders: 23
          });

          setRecentActivity([
            { id: 1, user: 'Budi Santoso', action: 'Membeli template Premium', time: '2 menit lalu', type: 'order' },
            { id: 2, user: 'Sari Dewi', action: 'Membuat undangan baru', time: '5 menit lalu', type: 'user' },
            { id: 3, user: 'Admin', action: 'Menambah template baru', time: '10 menit lalu', type: 'template' },
            { id: 4, user: 'Rina Amelia', action: 'Registrasi akun baru', time: '15 menit lalu', type: 'user' },
            { id: 5, user: 'David Wijaya', action: 'Membeli template Wedding', time: '20 menit lalu', type: 'order' }
          ]);

          setStatsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setStatsLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user, loading, router]);

  if (loading || statsLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center min-h-96">
          <div className="text-lg">Loading Dashboard...</div>
        </div>
      </AdminLayout>
    );
  }

  if (!user || (user.role !== 'admin' && user.role !== 'super_admin')) {
    return null;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-[#9333ea] to-[#7c3aed] rounded-2xl p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                Selamat Datang, {user.name}! 👑
              </h1>
              <p className="text-purple-100">
                Kelola sistem UndanganDigital dengan mudah dan efisien
              </p>
            </div>
            <div className="text-4xl">🎯</div>
          </div>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Pengguna</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-green-600">+{stats.recentUsers} baru</p>
                </div>
                <div className="text-2xl text-blue-500">👥</div>
              </div>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Template</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalTemplates}</p>
                  <p className="text-xs text-gray-500">+5 premium</p>
                </div>
                <div className="text-2xl text-green-500">🎨</div>
              </div>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Pembelian</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                  <p className="text-xs text-orange-600">{stats.pendingOrders} pending</p>
                </div>
                <div className="text-2xl text-purple-500">💰</div>
              </div>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Pendapatan</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.revenue)}</p>
                  <p className="text-xs text-green-600">+12% bulan ini</p>
                </div>
                <div className="text-2xl text-orange-500">📈</div>
              </div>
            </Card>
          </div>
        )}

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card>
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full justify-center" variant="default">
                  👥 Kelola Pengguna
                </Button>
                <Button className="w-full justify-center" variant="secondary">
                  🎨 Tambah Template
                </Button>
                <Button className="w-full justify-center" variant="secondary">
                  📊 Lihat Laporan
                </Button>
                <Button className="w-full justify-center" variant="secondary">
                  ⚙️ Pengaturan Sistem
                </Button>
              </div>
            </Card>

            {/* System Overview */}
            <Card className="mt-6">
              <h2 className="text-xl font-semibold mb-4">System Overview</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Server Status</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                    Optimal
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Database</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                    Connected
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Storage Used</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                    2.4GB / 10GB
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Active Sessions</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                    247
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activity & Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Activity */}
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Aktivitas Terbaru</h2>
                <Button variant="secondary" size="sm">
                  Lihat Semua
                </Button>
              </div>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'user' ? 'bg-blue-100' : 
                      activity.type === 'order' ? 'bg-green-100' : 'bg-purple-100'
                    }`}>
                      <span className="text-lg">
                        {activity.type === 'user' ? '👤' : 
                         activity.type === 'order' ? '💰' : '🎨'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.user}</p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <h3 className="font-semibold mb-3">Distribusi Pengguna</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>User Regular</span>
                    <span className="font-medium">1,420</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>User Premium</span>
                    <span className="font-medium">122</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Admin</span>
                    <span className="font-medium">8</span>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="font-semibold mb-3">Statistik Template</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Template Gratis</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Template Premium</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Total Download</span>
                    <span className="font-medium">1,847</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}