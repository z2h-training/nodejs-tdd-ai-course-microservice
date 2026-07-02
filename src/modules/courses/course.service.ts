import {
  createCourse,
  deleteCourseById as deleteCourseByIdFromRepository,
  findAllCourses,
  findCourseById
} from './course.repository';
import type { Course, CreateCourseInput } from './course.types';

export async function createCourseService(input: CreateCourseInput): Promise<Course> {
  return createCourse(input);
}

export async function listCourses(): Promise<Course[]> {
  return findAllCourses();
}

export async function getCourseById(id: string): Promise<Course | null> {
  return findCourseById(id);
}

export async function deleteCourseById(id: string): Promise<boolean> {
  return deleteCourseByIdFromRepository(id);
}
