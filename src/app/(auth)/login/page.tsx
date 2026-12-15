import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { getSession } from "@/lib/auth/session";
import { env } from "@/lib/config/env";
import { ROLE_HOME } from "@/lib/constants";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect(ROLE_HOME[session.user.role]);

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">Sign in to {env.APP_NAME}</h1>
        <p className="mt-1 text-sm opacity-60">Use your account to continue.</p>
      </div>
      <LoginForm />
    </>
  );
}
