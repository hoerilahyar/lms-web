export interface Stat {
  label: string;
  value: number;
  unit?: string;
}

export interface AdminDashboard {
  stats: Stat[];
  recentUsers: Array<{ id: string; name: string; email: string; isActive: boolean; createdAt: string }>;
}

export interface MemberDashboard {
  memberSince: string;
  lastLoginAt: string | null;
}
