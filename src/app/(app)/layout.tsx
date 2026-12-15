import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { requireSession } from "@/lib/auth/guard";
import { env } from "@/lib/config/env";
import { FALLBACK_MENU, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/errors";
import { logger } from "@/lib/logger";
import { menuService } from "@/services/menu.service";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, token } = await requireSession();

  const menu = await menuService.get(token).catch((error) => {
    if (error instanceof ApiError && error.status === 401) redirect(ROUTES.sessionExpired);
    logger.warn("Menu unavailable, using fallback", { role: user.role });
    return FALLBACK_MENU[user.role];
  });

  return (
    <AppShell user={user} appName={env.APP_NAME} menu={menu}>
      {children}
    </AppShell>
  );
}