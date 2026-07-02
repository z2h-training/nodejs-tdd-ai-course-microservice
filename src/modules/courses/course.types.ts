export type Course = {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  durationHours: number;
  createdAt: Date;
};

export type CreateCourseInput = {
  title: string;
  description: string;
  level: Course['level'];
  durationHours: number;
};
