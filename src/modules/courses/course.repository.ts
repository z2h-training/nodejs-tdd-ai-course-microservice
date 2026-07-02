import { pool } from '../../db/pool';
import type { Course, CreateCourseInput } from './course.types';

type CourseRow = {
  id: string;
  title: string;
  description: string;
  level: Course['level'];
  duration_hours: number;
  created_at: Date;
};

const mapCourseRow = (row: CourseRow): Course => ({
  id: row.id,
  title: row.title,
  description: row.description,
  level: row.level,
  durationHours: row.duration_hours,
  createdAt: row.created_at
});

export async function createCourse(input: CreateCourseInput): Promise<Course> {
  const result = await pool.query<CourseRow>(
    `
      INSERT INTO courses (title, description, level, duration_hours)
      VALUES ($1, $2, $3, $4)
      RETURNING id, title, description, level, duration_hours, created_at
    `,
    [input.title, input.description, input.level, input.durationHours]
  );

  return mapCourseRow(result.rows[0]);
}

export async function findAllCourses(): Promise<Course[]> {
  const result = await pool.query<CourseRow>(`
    SELECT id, title, description, level, duration_hours, created_at
    FROM courses
    ORDER BY created_at DESC
  `);

  return result.rows.map(mapCourseRow);
}

export async function findCourseById(id: string): Promise<Course | null> {
  const result = await pool.query<CourseRow>(
    `
      SELECT id, title, description, level, duration_hours, created_at
      FROM courses
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0] ? mapCourseRow(result.rows[0]) : null;
}

export async function deleteCourseById(id: string): Promise<boolean> {
  const result = await pool.query(
    `
      DELETE FROM courses
      WHERE id = $1
    `,
    [id]
  );

  return (result.rowCount ?? 0) > 0;
}
