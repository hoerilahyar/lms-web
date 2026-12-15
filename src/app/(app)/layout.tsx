import { AppShell } from "@/components/layout/AppShell";
import { handleUnauthorized, requireSession } from "@/lib/auth/guard";
import { env } from "@/lib/config/env";
import { FALLBACK_MENU } from "@/lib/constants";
import { logger } from "@/lib/logger";
import { menuService } from "@/services/menu.service";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, accessToken } = await requireSession();

  const menu = await menuService.get(accessToken).catch(async (error) => {
    await handleUnauthorized(error);
    // Menu failed to load (API error or invalid shape): still render the page with the fallback menu.
    // logger.warn("Menu unavailable, using fallback", { role: user.role });
    logger.error("Failed to load menu", {
      role: user.role,
      error: error instanceof Error ? error.message : String(error),
    });
    return FALLBACK_MENU[user.role];
  });

  return (
    <AppShell user={user} appName={env.APP_NAME} menu={menu}>
      {children}
    </AppShell>
  );
}
