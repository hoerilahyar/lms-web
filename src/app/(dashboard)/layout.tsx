import { Navbar } from "@/components/layout/Navbar";
import { requireSession } from "@/lib/auth/guard";
import { env } from "@/lib/config/env";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireSession();

  return (
    <>
      <Navbar appName={env.APP_NAME} user={user} />
      <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
    </>
  );
}
