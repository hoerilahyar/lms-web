import "server-only";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants";
import { getSession } from "./session";

/** Call this on every page/action that requires a login. */
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect(ROUTES.login);
  return session;
}
