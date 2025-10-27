'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { authAPI } from '@/lib/api/auth';
import Link from 'next/link';

interface VerifyTokenResponse {
  success: boolean;
  message?: string;
  data?: {
    success?: boolean;
    email?: string;
    message?: string;
  };
  email?: string;
}

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [validToken, setValidToken] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Verify token on component mount
  useEffect(() => {
    const verifyToken = async () => {
      console.log('🔄 Starting token verification...');
      
      if (!token) {
        console.log('❌ No token found in props');
        setVerifying(false);
        setError('Token tidak ditemukan');
        return;
      }

      console.log('🔐 Token from props:', token);
      console.log('🔐 Token length:', token.length);

      try {
        console.log('📡 Calling verifyResetToken API...');
        const response = await authAPI.verifyResetToken(token) as VerifyTokenResponse;
        
        console.log('✅ API Response received:', response);

        // Handle response secara konsisten
        const isSuccess = response.success || response.data?.success;
        
        if (isSuccess) {
          console.log('✅ Token valid');
          setValidToken(true);
          
          // Extract email dari berbagai kemungkinan struktur
          let email = '';
          if (response.data?.email) {
            email = response.data.email;
          } else if (response.email) {
            email = response.email;
          } else if ((response.data as any)?.data?.email) {
            email = (response.data as any).data.email;
          }
          
          setUserEmail(email);
          console.log('📧 User email found:', email || 'No email in response');
        } else {
          console.log('❌ Token invalid');
          setError(response.message || response.data?.message || 'Token tidak valid atau sudah kedaluwarsa');
        }
      } catch (err: any) {
        console.error('❌ Error verifying token:', err);
        
        if (err.message === 'Failed to fetch') {
          setError('Koneksi ke server gagal. Periksa koneksi internet Anda.');
        } else {
          setError(err.message || 'Terjadi kesalahan saat memverifikasi token');
        }
      } finally {
        setVerifying(false);
        console.log('🏁 Token verification completed');
      }
    };

    verifyToken();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validasi
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok');
      setLoading(false);
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('Password minimal 6 karakter');
      setLoading(false);
      return;
    }

    if (!token) {
      setError('Token tidak ditemukan');
      setLoading(false);
      return;
    }

    try {
      console.log('🔄 Starting password reset...');
      
      const response = await authAPI.resetPassword({
        token: token,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword,
      });

      console.log('✅ Reset password response:', response);

      if (response.success || response.data?.success) {
        setMessage('Password berhasil direset! Mengarahkan ke login...');
        
        // Redirect ke login setelah 3 detik
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      } else {
        setError(response.message || response.data?.message || 'Terjadi kesalahan');
      }
    } catch (err: any) {
      console.error('❌ Error resetting password:', err);
      setError(err.message || err.response?.data?.message || 'Terjadi kesalahan saat reset password');
    } finally {
      setLoading(false);
    }
  };

  if (verifying) {
    return (
      <Card className="max-w-md w-full">
        <CardContent className="pt-6">
          <div className="text-center">
            <p>Memverifikasi token...</p>
            <p className="text-sm text-gray-500 mt-2">
              Token: {token ? `${token.substring(0, 20)}...` : 'tidak ditemukan'}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!validToken) {
    return (
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-red-600">
            Token Tidak Valid
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
            <p className="text-sm text-gray-600 mt-2">
              Token: {token ? `${token.substring(0, 50)}...` : 'tidak ditemukan'}
            </p>
          </div>
          <div className="text-center space-y-2">
            <Link 
              href="/forgot-password" 
              className="text-[#9333ea] hover:text-[#7c3aed] font-medium"
            >
              Minta link reset password baru
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Reset Password
        </CardTitle>
        {userEmail && (
          <p className="text-sm text-gray-600 text-center">
            Untuk: {userEmail}
          </p>
        )}
      </CardHeader>
      <CardContent>
        {message && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-600">{message}</p>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword">Password Baru</Label>
            <Input
              id="newPassword"
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Konfirmasi Password Baru</Label>
            <Input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="Ulangi password baru"
              disabled={loading}
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Memproses...' : 'Reset Password'}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <Link 
            href="/login" 
            className="text-[#9333ea] hover:text-[#7c3aed] font-medium"
          >
            Kembali ke login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}