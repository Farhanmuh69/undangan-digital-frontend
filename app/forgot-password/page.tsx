import Layout from '@/components/layout/Layout';
import ForgotPasswordForm from '@/components/forms/ForgotPasswordForms';

export default function forgotPassword() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <ForgotPasswordForm/>
      </div>
    </Layout>
  );
}