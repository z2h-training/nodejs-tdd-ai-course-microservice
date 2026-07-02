export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Training Course API',
    version: '1.0.0',
    description: 'REST API for managing training courses.'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Local development server'
    }
  ],
  tags: [
    {
      name: 'Health',
      description: 'Service health checks'
    },
    {
      name: 'Courses',
      description: 'Course management endpoints'
    }
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Check service health',
        responses: {
          '200': {
            description: 'Service is healthy',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['status', 'service'],
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    service: { type: 'string', example: 'course-api' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/courses': {
      post: {
        tags: ['Courses'],
        summary: 'Create a course',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateCourseInput'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Course created',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Course'
                }
              }
            }
          },
          '400': {
            description: 'Validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ValidationError'
                }
              }
            }
          }
        }
      },
      get: {
        tags: ['Courses'],
        summary: 'List courses',
        responses: {
          '200': {
            description: 'Courses ordered by creation date descending',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Course'
                  }
                }
              }
            }
          }
        }
      }
    },
    '/courses/{id}': {
      get: {
        tags: ['Courses'],
        summary: 'Get one course by id',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
              format: 'uuid'
            }
          }
        ],
        responses: {
          '200': {
            description: 'Course found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Course'
                }
              }
            }
          },
          '404': {
            description: 'Course not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/NotFoundError'
                }
              }
            }
          }
        }
      },
      delete: {
        tags: ['Courses'],
        summary: 'Delete one course by id',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
              format: 'uuid'
            }
          }
        ],
        responses: {
          '204': {
            description: 'Course deleted'
          },
          '404': {
            description: 'Course not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/NotFoundError'
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      CourseLevel: {
        type: 'string',
        enum: ['beginner', 'intermediate', 'advanced'],
        example: 'beginner'
      },
      CreateCourseInput: {
        type: 'object',
        required: ['title', 'description', 'level', 'durationHours'],
        properties: {
          title: {
            type: 'string',
            minLength: 3,
            example: 'Microservice Development with AI-Node.js'
          },
          description: {
            type: 'string',
            minLength: 10,
            example: 'Learn how to build a tested Node.js microservice with PostgreSQL.'
          },
          level: {
            $ref: '#/components/schemas/CourseLevel'
          },
          durationHours: {
            type: 'number',
            minimum: 1,
            example: 6
          }
        }
      },
      Course: {
        allOf: [
          {
            $ref: '#/components/schemas/CreateCourseInput'
          },
          {
            type: 'object',
            required: ['id', 'createdAt'],
            properties: {
              id: {
                type: 'string',
                format: 'uuid',
                example: '9d53b8e4-16b3-4f66-a51f-9dbb42df5a57'
              },
              createdAt: {
                type: 'string',
                format: 'date-time',
                example: '2026-06-30T10:00:00.000Z'
              }
            }
          }
        ]
      },
      ValidationError: {
        type: 'object',
        required: ['errors'],
        properties: {
          errors: {
            type: 'array',
            items: {
              type: 'string'
            },
            example: ['Title is required and must be a string.']
          }
        }
      },
      NotFoundError: {
        type: 'object',
        required: ['message'],
        properties: {
          message: {
            type: 'string',
            example: 'Course not found'
          }
        }
      }
    }
  }
};
