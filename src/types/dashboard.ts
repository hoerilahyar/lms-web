export interface Stat {
  label: string;
  value: number;
  unit?: string;
}

export interface CourseSummary {
  id: string;
  title: string;
  /** Instructor: total learner. Student: progress presentation. */
  metric: number;
}

export interface Dashboard {
  stats: Stat[];
  courses: CourseSummary[];
}
