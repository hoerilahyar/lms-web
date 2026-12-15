import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { ROLE_HOME, ROUTES } from "@/lib/constants";

// Pintu masuk: arahkan ke dashboard sesuai peran, atau ke login.
export default async function RootPage() {
  const session = await getSession();
  redirect(session ? ROLE_HOME[session.user.role] : ROUTES.login);
}
