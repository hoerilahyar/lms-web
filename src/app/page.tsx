import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { ROLE_HOME, ROUTES } from "@/lib/constants";

// Entry point: redirect to the dashboard for the user's role, or to login.
export default async function RootPage() {
  const session = await getSession();
  redirect(session ? ROLE_HOME[session.user.role] : ROUTES.login);
}
