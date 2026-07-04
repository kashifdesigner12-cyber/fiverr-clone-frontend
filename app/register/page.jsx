import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join DevMarket and start buying or selling services."
    >
      <RegisterForm />
    </AuthLayout>
  );
}