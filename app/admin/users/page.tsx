'use client'
import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { adminAPI } from '@/lib/api/admin'
import { User } from '@/lib/types/auth'

export default function UsersManagementPage() {
  const router = useRouter()
  const { user: currentUser, loading: authLoading } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [usersLoading, setUsersLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !currentUser) {
      router.push('/login')
      return
    }

    if (currentUser && currentUser.role !== 'admin' && currentUser.role !== 'super_admin') {
      router.push('/dashboard')
      return
    }

    fetchUsers()
  }, [currentUser, authLoading, router])

  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm)
    )
    setFilteredUsers(filtered)
  }, [searchTerm, users])

  const fetchUsers = async () => {
    try {
      setUsersLoading(true)
      const response = await adminAPI.getUsers()
      
      if (response.success && response.data) {
        setUsers(response.data.users)
        setFilteredUsers(response.data.users)
      } else {
        throw new Error(response.message)
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      alert('Gagal memuat data users')
    } finally {
      setUsersLoading(false)
    }
  }

  const handleToggleActive = async (userId: string, currentStatus: boolean) => {
    try {
      setActionLoading(userId)
      const response = await adminAPI.toggleUserStatus(userId)
      
      if (response.success && response.data) {
        setUsers(users.map(user =>
          user._id === userId ? { ...user, isActive: !currentStatus } : user
        ))
      } else {
        throw new Error(response.message)
      }
    } catch (error) {
      console.error('Error toggling user status:', error)
      alert(error instanceof Error ? error.message : 'Gagal mengubah status user')
    } finally {
      setActionLoading(null)
    }
  }

  const handleMakeAdmin = async (userId: string) => {
    try {
      setActionLoading(userId)
      const response = await adminAPI.updateUserRole(userId, 'admin')
      
      if (response.success && response.data) {
        setUsers(users.map(user =>
          user._id === userId ? { ...user, role: 'admin' } : user
        ))
      } else {
        throw new Error(response.message)
      }
    } catch (error) {
      console.error('Error making user admin:', error)
      alert(error instanceof Error ? error.message : 'Gagal mengubah role user')
    } finally {
      setActionLoading(null)
    }
  }

  const handleRemoveAdmin = async (userId: string) => {
    try {
      setActionLoading(userId)
      const response = await adminAPI.updateUserRole(userId, 'user')
      
      if (response.success && response.data) {
        setUsers(users.map(user =>
          user._id === userId ? { ...user, role: 'user' } : user
        ))
      } else {
        throw new Error(response.message)
      }
    } catch (error) {
      console.error('Error removing admin role:', error)
      alert(error instanceof Error ? error.message : 'Gagal mengubah role user')
    } finally {
      setActionLoading(null)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus user ini? Tindakan ini tidak dapat dibatalkan.")) {
      return
    }

    try {
      setActionLoading(userId)
      const response = await adminAPI.deleteUser(userId)
      
      if (response.success) {
        setUsers(users.filter(user => user._id !== userId))
        alert('User berhasil dihapus')
      } else {
        throw new Error(response.message)
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      alert(error instanceof Error ? error.message : 'Gagal menghapus user')
    } finally {
      setActionLoading(null)
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(part => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  if (authLoading || usersLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Memuat data pengguna...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'super_admin')) {
    return null
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manajemen Pengguna</h1>
            <p className="text-muted-foreground mt-2">
              Kelola semua pengguna sistem Undangan Digital
            </p>
          </div>
          <Button onClick={fetchUsers} variant="outline">
            🔄 Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{users.length}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-lg">👥</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold">
                    {users.filter(u => u.isActive).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-lg">✅</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Admin Users</p>
                  <p className="text-2xl font-bold">
                    {users.filter(u => u.role === 'admin' || u.role === 'super_admin').length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-lg">👑</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verified Users</p>
                  <p className="text-2xl font-bold">
                    {users.filter(u => u.isVerified).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 text-lg">🔒</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Table */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pengguna</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-6">
              <Input
                placeholder="Cari pengguna berdasarkan nama, email, atau telepon"
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
              <div className="text-sm text-muted-foreground">
                Menampilkan {filteredUsers.length} dari {users.length} pengguna
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pengguna</TableHead>
                  <TableHead>Kontak</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Verifikasi</TableHead>
                  <TableHead>Bergabung</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex flex-col items-center justify-center">
                        <div className="text-4xl mb-4">👥</div>
                        <p className="text-lg font-medium text-muted-foreground">
                          Tidak ada pengguna ditemukan
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {searchTerm ? (
                            <>Coba ubah kata kunci pencarian</>
                          ) : (
                            "Belum ada pengguna yang terdaftar dalam sistem."
                          )}
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {getInitials(user.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">
                              ID: {user._id}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">{user.email}</div>
                          <div className="text-sm text-muted-foreground">{user.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.isActive ? "default" : "secondary"}>
                          {user.isActive ? "Aktif" : "Nonaktif"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.isVerified ? "default" : "outline"}>
                          {user.isVerified ? "Terverifikasi" : "Belum Verifikasi"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(user.createdAt)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            user.role === 'super_admin' ? 'default' :
                            user.role === 'admin' ? 'secondary' : 'outline'
                          }
                          className="capitalize"
                        >
                          {user.role.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              disabled={actionLoading === user._id}
                            >
                              {actionLoading === user._id ? (
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                              ) : (
                                <span>⋮</span>
                              )}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            {/* Toggle Active Status */}
                            <DropdownMenuItem
                              onClick={() => handleToggleActive(user._id, user.isActive)}
                              disabled={user._id === currentUser._id || actionLoading === user._id}
                              className="cursor-pointer"
                            >
                              {user.isActive ? (
                                <>🚫 Nonaktifkan User</>
                              ) : (
                                <>✅ Aktifkan User</>
                              )}
                            </DropdownMenuItem>

                            {/* Role Management - Only for super_admin */}
                            {currentUser.role === 'super_admin' && user._id !== currentUser._id && (
                              <>
                                <div className="px-2 py-1.5 text-sm font-semibold">Ubah Role</div>
                                {user.role !== 'admin' && (
                                  <DropdownMenuItem
                                    onClick={() => handleMakeAdmin(user._id)}
                                    disabled={actionLoading === user._id}
                                    className="cursor-pointer"
                                  >
                                    👑 Jadikan Admin
                                  </DropdownMenuItem>
                                )}
                                {user.role === 'admin' && (
                                  <DropdownMenuItem
                                    onClick={() => handleRemoveAdmin(user._id)}
                                    disabled={actionLoading === user._id}
                                    className="cursor-pointer"
                                  >
                                    👤 Jadikan User
                                  </DropdownMenuItem>
                                )}
                              </>
                            )}

                            {/* Delete User - Only for super_admin */}
                            {currentUser.role === 'super_admin' && user._id !== currentUser._id && (
                              <>
                                <div className="h-px bg-border my-1" />
                                <DropdownMenuItem
                                  onClick={() => handleDeleteUser(user._id)}
                                  disabled={actionLoading === user._id}
                                  className="cursor-pointer text-destructive focus:text-destructive"
                                >
                                  🗑️ Hapus User
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}