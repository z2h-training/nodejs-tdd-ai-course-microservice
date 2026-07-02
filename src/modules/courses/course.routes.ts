import { Router } from 'express';
import {
  createCourseService,
  deleteCourseById,
  getCourseById,
  listCourses
} from './course.service';
import type { CreateCourseInput } from './course.types';
import { validateCreateCourseInput } from './course.validation';

export const courseRoutes = Router();

const serializeCourse = (course: Awaited<ReturnType<typeof createCourseService>>) => ({
  ...course,
  createdAt: course.createdAt.toISOString()
});

courseRoutes.get('/', async (_req, res, next) => {
  try {
    const courses = await listCourses();

    res.status(200).json(courses.map(serializeCourse));
  } catch (error) {
    next(error);
  }
});

courseRoutes.get('/:id', async (req, res, next) => {
  try {
    const course = await getCourseById(req.params.id);

    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    res.status(200).json(serializeCourse(course));
  } catch (error) {
    next(error);
  }
});

courseRoutes.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await deleteCourseById(req.params.id);

    if (!deleted) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

courseRoutes.post('/', async (req, res, next) => {
  try {
    const validation = validateCreateCourseInput(req.body);

    if (!validation.valid) {
      res.status(400).json({ errors: validation.errors });
      return;
    }

    const course = await createCourseService(req.body as CreateCourseInput);

    res.status(201).json(serializeCourse(course));
  } catch (error) {
    next(error);
  }
});
