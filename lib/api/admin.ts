import { apiClient } from './client';
import { User } from '@/lib/types/auth';
import { PaginationResponse } from '@/lib/types/api';

export const adminAPI = {
  // Get all users dengan pagination
  getUsers: (params?: { page?: number; limit?: number; search?: string }) => 
    apiClient.get<{ users: User[]; pagination: PaginationResponse }>('/admin/users', params),

  // Get user by ID
  getUserById: (id: string) => 
    apiClient.get<User>(`/admin/users/${id}`),

  // Update user role
  updateUserRole: (id: string, role: User['role']) => 
    apiClient.put<User>(`/admin/users/${id}/role`, { role }),

  // Toggle user active status
  toggleUserStatus: (id: string) => 
    apiClient.put<User>(`/admin/users/${id}/toggle-status`),

  // Delete user
  deleteUser: (id: string) => 
    apiClient.delete(`/admin/users/${id}`),
};