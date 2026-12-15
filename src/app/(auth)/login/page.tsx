import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { getSession } from "@/lib/auth/session";
import { env } from "@/lib/config/env";
import { ROLE_HOME } from "@/lib/constants";

export const metadata: Metadata = { title: "Sign in" };

const DEMO_ACCOUNTS = ["admin@lms.test", "instructor@lms.test", "student@lms.test"];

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
      {process.env.NODE_ENV !== "production" && (
        <Card className="text-sm">
          <p className="font-medium">Demo accounts (mock API)</p>
          <p className="opacity-60">Password: password</p>
          <ul className="mt-2 space-y-1 opacity-80">
            {DEMO_ACCOUNTS.map((email) => (
              <li key={email}>{email}</li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
