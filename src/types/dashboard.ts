import type { Role } from "./auth";

export interface Stat {
  label: string;
  value: number;
  unit?: string;
}

export interface AdminDashboard {
  stats: Stat[];
  recentUsers: Array<{ id: string; name: string; email: string; role: Role; createdAt: string }>;
}

export interface InstructorDashboard {
  stats: Stat[];
  courses: Array<{ id: string; title: string; students: number; lessons: number }>;
}

export interface StudentDashboard {
  stats: Stat[];
  courses: Array<{ id: string; title: string; instructor: string; progress: number }>;
}
