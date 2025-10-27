import Layout from "@/components/layout/Layout";
import ResetPasswordForm from "@/components/forms/ResetPasswordForm";

interface PageProps {
  params: Promise<{
    token: string;
  }>;
}

export default async function ResetPasswordTokenPage({ params }: PageProps) {
  // Await the params Promise
  const { token } = await params;

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <ResetPasswordForm token={token} />
      </div>
    </Layout>
  );
}