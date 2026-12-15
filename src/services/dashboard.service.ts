import "server-only";
import { api } from "@/lib/api";
import type { AdminDashboard, MemberDashboard } from "@/types/dashboard";

// Shape of the Go API response.
interface UserDto {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
}

export const dashboardService = {
  /** Requires the user.read and role.read permissions. */
  admin: async (token: string): Promise<AdminDashboard> => {
    const [users, roles] = await Promise.all([
      api.get<UserDto[]>("/users", { token }),
      api.get<unknown[]>("/roles", { token }),
    ]);

    return {
      stats: [
        { label: "Total users", value: users.length },
        { label: "Active users", value: users.filter((u) => u.is_active).length },
        { label: "Roles", value: roles.length },
      ],
      recentUsers: [...users]
        .sort((a, b) => b.created_at.localeCompare(a.created_at))
        .slice(0, 5)
        .map((u) => ({ id: String(u.id), name: u.name, email: u.email, isActive: u.is_active, createdAt: u.created_at })),
    };
  },

  /** Instructor and student: the API has no course data yet, so this is only the account profile. */
  member: async (token: string): Promise<MemberDashboard> => {
    const profile = await api.get<UserDto>("/users/profile", { token });
    return { memberSince: profile.created_at, lastLoginAt: profile.last_login_at };
  },
};
