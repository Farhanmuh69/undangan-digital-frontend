import Layout from '@/components/layout/Layout';
import LoginForm from '@/components/forms/RegisterForm';
import RegisterForm from '@/components/forms/RegisterForm';

export default function LoginPage() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <RegisterForm />
      </div>
    </Layout>
  );
}