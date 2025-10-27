import { ApiResponse } from '@/lib/types/api';

class ApiClient {
  private baseURL: string;
  private requestQueue: Map<string, number> = new Map();
  private readonly RATE_LIMIT_DELAY = 60000; // 1 minute

  constructor() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    
    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL environment variable is required. ' +
        'Please check your .env.local file and make sure it contains: ' +
        'NEXT_PUBLIC_API_URL=http://localhost:5000/api'
      );
    }
    
    this.baseURL = apiUrl.replace(/\/$/, '');
  }

  private isRateLimited(endpoint: string): boolean {
    const lastRequestTime = this.requestQueue.get(endpoint);
    if (!lastRequestTime) return false;

    const timeSinceLastRequest = Date.now() - lastRequestTime;
    return timeSinceLastRequest < this.RATE_LIMIT_DELAY;
  }

  private updateRequestTime(endpoint: string): void {
    this.requestQueue.set(endpoint, Date.now());
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${this.baseURL}${normalizedEndpoint}`;
    
    // Check client-side rate limiting for sensitive endpoints
    if (this.isSensitiveEndpoint(normalizedEndpoint) && this.isRateLimited(normalizedEndpoint)) {
      throw new Error('Please wait a moment before making another request');
    }

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        // Handle specific HTTP status codes
        switch (response.status) {
          case 401:
            localStorage.removeItem('token');
            throw new Error('Unauthorized - Please login again');
          
          case 403:
            throw new Error('Forbidden - Access denied');
          
          case 404:
            throw new Error('Resource not found');
          
          case 429:
            const retryAfter = response.headers.get('Retry-After');
            const waitTime = retryAfter ? parseInt(retryAfter) * 1000 : 60000;
            throw new Error(`Too many requests. Please try again in ${Math.ceil(waitTime / 1000)} seconds`);
          
          default:
            let errorMessage = `HTTP error! status: ${response.status}`;
            try {
              const errorData = await response.json();
              errorMessage = errorData.message || errorMessage;
            } catch {
              // Jika response bukan JSON, gunakan status text
              errorMessage = response.statusText || errorMessage;
            }
            throw new Error(errorMessage);
        }
      }

      // Update request time for sensitive endpoints
      if (this.isSensitiveEndpoint(normalizedEndpoint)) {
        this.updateRequestTime(normalizedEndpoint);
      }

      const data: ApiResponse<T> = await response.json();
      return data;
    } catch (error) {
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new Error('Network error - Please check your connection and server status');
      }
      throw new Error(
        error instanceof Error ? error.message : 'An unexpected error occurred'
      );
    }
  }

  private isSensitiveEndpoint(endpoint: string): boolean {
    // Add endpoints that should have client-side rate limiting
    const sensitiveEndpoints = [
      '/auth/forgot-password',
      '/auth/login',
      '/auth/register',
      '/auth/verify-email',
      '/auth/reset-password'
    ];
    return sensitiveEndpoints.some(sensitive => endpoint.includes(sensitive));
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request<T>(url);
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  // Utility method to clear rate limit for testing
  clearRateLimit(endpoint?: string): void {
    if (endpoint) {
      this.requestQueue.delete(endpoint);
    } else {
      this.requestQueue.clear();
    }
  }
}

export const apiClient = new ApiClient();