import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from './docs/openapi';
import { courseRoutes } from './modules/courses/course.routes';

export const createApp = () => {
  const app = express();

  app.use(express.json());

  app.get('/docs.json', (_req, res) => {
    res.status(200).json(openApiSpec);
  });

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'course-api'
    });
  });

  app.use('/courses', courseRoutes);

  return app;
};

export const app = createApp();
