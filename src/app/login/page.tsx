import { LoginForm } from "@/features/auth/LoginForm";
import { env } from "@/lib/config/env";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-sm space-y-4 px-4 py-16">
      <h1 className="text-2xl font-bold">Login to {env.APP_NAME}</h1>
      <LoginForm />
    </main>
  );
}
