export interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: 'user' | 'admin' | 'super_admin';
    isVerified: boolean;
    isActive: boolean;
    avatar?: string;
    createdAt: string;
    updatedAt?: string;
    lastLogin?: string;
  }
  
  export interface LoginData {
    email: string;
    password: string;
  }
  
  export interface RegisterData {
    name: string;
    email: string;
    password: string;
    phone: string;
  }
  
  export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
      token: string;
      user: User;
    };
  }
  
  export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    errors?: string[];
  }
  
  export interface ForgotPasswordData {
    email: string;
  }
  
  export interface ResetPasswordData {
    token: string;
    newPassword: string;
    confirmPassword: string;
  }
  
  export interface VerifyTokenResponse {
    email: string;
    name: string;
  }
  
  // Tambahkan types untuk response yang spesifik
  export interface ForgotPasswordResponse {
    success: boolean;
    message: string;
    data?: {
      message: string;
    };
  }
  
  export interface VerifyTokenResponse {
    success: boolean;
    message?: string;
    data?: {
      email: string;
      valid: boolean;
      expires_at?: string;
    };
  }
  
  export interface ResetPasswordResponse {
    success: boolean;
    message?: string;
    data?: {
      token: string;
      user: {
        id: string;
        email: string;
        name: string;
        role: string;
      };
    };
  }
  
  // Profile related types
  export interface UpdateProfileData {
    name?: string;
    phone?: string;
    avatar?: string;
  }
  
  export interface ChangePasswordData {
    currentPassword: string;
    newPassword: string;
  }