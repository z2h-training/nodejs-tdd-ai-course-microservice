const courseLevels = ['beginner', 'intermediate', 'advanced'] as const;

type CreateCourseInput = {
  title?: unknown;
  description?: unknown;
  level?: unknown;
  durationHours?: unknown;
};

type ValidationResult = {
  valid: boolean;
  errors: string[];
};

export function validateCreateCourseInput(input: CreateCourseInput): ValidationResult {
  const errors: string[] = [];

  if (typeof input.title !== 'string') {
    errors.push('Title is required and must be a string.');
  } else if (input.title.trim().length < 3) {
    errors.push('Title must be at least 3 characters long.');
  }

  if (typeof input.description !== 'string') {
    errors.push('Description is required and must be a string.');
  } else if (input.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long.');
  }

  if (typeof input.level !== 'string') {
    errors.push('Level is required and must be a string.');
  } else if (!courseLevels.includes(input.level as (typeof courseLevels)[number])) {
    errors.push('Level must be one of beginner, intermediate, advanced.');
  }

  if (typeof input.durationHours !== 'number') {
    errors.push('Duration hours is required and must be a number.');
  } else if (input.durationHours < 1) {
    errors.push('Duration hours must be at least 1.');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
