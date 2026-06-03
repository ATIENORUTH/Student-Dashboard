export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export type CourseInsert = Omit<Course, 'id' | 'created_at'>;
export type CourseUpdate = Partial<CourseInsert>;
