import request from 'supertest';
import { createApp } from '../app';

describe('GET /health', () => {
  it('returns service health status', async () => {
    const app = createApp();

    await request(app)
      .get('/health')
      .expect(200)
      .expect({
        status: 'ok',
        service: 'course-api'
      });
  });
});

describe('GET /docs.json', () => {
  it('returns the OpenAPI document', async () => {
    const app = createApp();

    const response = await request(app).get('/docs.json').expect(200);

    expect(response.body).toEqual(
      expect.objectContaining({
        openapi: expect.any(String),
        info: expect.objectContaining({
          title: 'Training Course API'
        }),
        paths: expect.objectContaining({
          '/health': expect.any(Object),
          '/courses': expect.any(Object),
          '/courses/{id}': expect.any(Object)
        })
      })
    );
  });
});
