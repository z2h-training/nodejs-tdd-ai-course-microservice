import { validateCreateCourseInput } from '../modules/courses/course.validation';

describe('validateCreateCourseInput', () => {
  const validInput = {
    title: 'TypeScript Basics',
    description: 'Learn TypeScript fundamentals.',
    level: 'beginner',
    durationHours: 4
  };

  it('passes for valid course input', () => {
    const result = validateCreateCourseInput(validInput);

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('fails when title is missing', () => {
    const { title: _title, ...input } = validInput;

    const result = validateCreateCourseInput(input);

    expect(result.valid).toBe(false);
  });

  it('fails when title is shorter than 3 characters', () => {
    const result = validateCreateCourseInput({
      ...validInput,
      title: 'TS'
    });

    expect(result.valid).toBe(false);
  });

  it('fails when description is missing', () => {
    const { description: _description, ...input } = validInput;

    const result = validateCreateCourseInput(input);

    expect(result.valid).toBe(false);
  });

  it('fails when level is invalid', () => {
    const result = validateCreateCourseInput({
      ...validInput,
      level: 'expert'
    });

    expect(result.valid).toBe(false);
  });

  it('fails when durationHours is less than 1', () => {
    const result = validateCreateCourseInput({
      ...validInput,
      durationHours: 0
    });

    expect(result.valid).toBe(false);
  });
});
