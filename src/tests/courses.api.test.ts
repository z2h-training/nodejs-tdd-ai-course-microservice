import request from 'supertest';

type MockCourse = {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  durationHours: number;
  createdAt: Date;
};

const mockCourses: MockCourse[] = [];

jest.mock('../modules/courses/course.repository', () => ({
  createCourse: jest.fn(async (input) => {
    const course = {
      id: `course-${mockCourses.length + 1}`,
      ...input,
      createdAt: new Date()
    };

    mockCourses.push(course);

    return course;
  }),
  findAllCourses: jest.fn(async () =>
    [...mockCourses].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  ),
  findCourseById: jest.fn(async (id: string) =>
    mockCourses.find((course) => course.id === id) ?? null
  ),
  deleteCourseById: jest.fn(async (id: string) => {
    const courseIndex = mockCourses.findIndex((course) => course.id === id);

    if (courseIndex === -1) {
      return false;
    }

    mockCourses.splice(courseIndex, 1);

    return true;
  })
}));

import { app } from '../app';

beforeEach(() => {
  mockCourses.length = 0;
});

describe('POST /courses', () => {
  const validCourseInput = {
    title: 'Microservice Development with AI-Node.js',
    description: 'Learn how to build a tested Node.js microservice with PostgreSQL.',
    level: 'beginner',
    durationHours: 6
  };

  it('creates a course with valid input', async () => {
    const response = await request(app)
      .post('/courses')
      .send(validCourseInput)
      .expect(201);

    expect(response.body).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        title: validCourseInput.title,
        description: validCourseInput.description,
        level: validCourseInput.level,
        durationHours: validCourseInput.durationHours,
        createdAt: expect.any(String)
      })
    );
  });

  it('returns validation errors when title is missing', async () => {
    const { title: _title, ...invalidInput } = validCourseInput;

    const response = await request(app)
      .post('/courses')
      .send(invalidInput)
      .expect(400);

    expect(response.body).toEqual(
      expect.objectContaining({
        errors: expect.any(Array)
      })
    );
    expect(response.body.errors.length).toBeGreaterThan(0);
  });
});

describe('GET /courses', () => {
  const courseInput = {
    title: 'Microservice Development with AI-Node.js',
    description: 'Learn how to build a tested Node.js microservice with PostgreSQL.',
    level: 'beginner',
    durationHours: 6
  };

  it('returns an array of courses', async () => {
    await request(app).post('/courses').send(courseInput).expect(201);

    const response = await request(app).get('/courses').expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        title: expect.any(String),
        description: expect.any(String),
        level: expect.any(String),
        durationHours: expect.any(Number),
        createdAt: expect.any(String)
      })
    );
  });
});

describe('GET /courses/:id', () => {
  const courseInput = {
    title: 'Microservice Development with AI-Node.js',
    description: 'Learn how to build a tested Node.js microservice with PostgreSQL.',
    level: 'beginner',
    durationHours: 6
  };

  it('returns a course when it exists', async () => {
    const createdCourse = await request(app).post('/courses').send(courseInput).expect(201);

    const response = await request(app).get(`/courses/${createdCourse.body.id}`).expect(200);

    expect(response.body).toEqual(
      expect.objectContaining({
        id: createdCourse.body.id,
        title: courseInput.title,
        description: courseInput.description,
        level: courseInput.level,
        durationHours: courseInput.durationHours,
        createdAt: expect.any(String)
      })
    );
  });

  it('returns 404 when the course does not exist', async () => {
    const response = await request(app).get('/courses/missing-course-id').expect(404);

    expect(response.body).toEqual({
      message: 'Course not found'
    });
  });
});

describe('DELETE /courses/:id', () => {
  const courseInput = {
    title: 'Microservice Development with AI-Node.js',
    description: 'Learn how to build a tested Node.js microservice with PostgreSQL.',
    level: 'beginner',
    durationHours: 6
  };

  it('deletes a course when it exists', async () => {
    const createdCourse = await request(app).post('/courses').send(courseInput).expect(201);

    const response = await request(app).delete(`/courses/${createdCourse.body.id}`).expect(204);

    expect(response.text).toBe('');
  });

  it('returns 404 for a deleted course', async () => {
    const createdCourse = await request(app).post('/courses').send(courseInput).expect(201);

    await request(app).delete(`/courses/${createdCourse.body.id}`).expect(204);

    const response = await request(app).get(`/courses/${createdCourse.body.id}`).expect(404);

    expect(response.body).toEqual({
      message: 'Course not found'
    });
  });

  it('returns 404 when the course does not exist', async () => {
    const response = await request(app).delete('/courses/missing-course-id').expect(404);

    expect(response.body).toEqual({
      message: 'Course not found'
    });
  });
});
