// auth.ts
import { apiClient } from './client';
import { LoginData, RegisterData, User } from '@/lib/types';

// Response interfaces
interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

interface ProfileResponse {
  success: boolean;
  message: string;
  data: User;
}

interface MessageResponse {
  success: boolean;
  message: string;
}

interface VerifyTokenResponse {
  success: boolean;
  message: string;
  data?: {
    email: string;
    name: string;
  };
}

interface ResetPasswordResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: User;
  };
}

export const authAPI = {
  login: (data: LoginData) => 
    apiClient.post<AuthResponse>('/auth/login', data),

  register: (data: RegisterData) => 
    apiClient.post<AuthResponse>('/auth/register', data),

  getProfile: () => 
    apiClient.get<ProfileResponse>('/auth/profile'),

  updateProfile: (data: Partial<User>) => 
    apiClient.put<ProfileResponse>('/auth/profile', data),

  changePassword: (data: { currentPassword: string; newPassword: string; confirmPassword: string }) => 
    apiClient.put<MessageResponse>('/auth/change-password', data),

  forgotPassword: (email: string) => 
    apiClient.post<MessageResponse>('/auth/forgot-password', { email }),

  verifyResetToken: (token: string) => 
    apiClient.get<VerifyTokenResponse>(`/auth/verify-reset-token/${token}`),

  resetPassword: (data: { token: string; newPassword: string; confirmPassword: string }) => 
    apiClient.post<ResetPasswordResponse>('/auth/reset-password', data),
};