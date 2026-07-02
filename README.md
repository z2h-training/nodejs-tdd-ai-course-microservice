# Training Course API

A beginner-friendly REST API for managing training courses.

## Project Creation Guide

See the [TDD prompt list](./prompt-list.md) for the step-by-step AI prompts used to create this project. It demonstrates how to build each feature through the Red, Green, Blue cycle instead of generating the entire application at once.

## Tech Stack

- Node.js
- TypeScript
- Express
- PostgreSQL
- Jest
- Supertest
- Docker

## API Endpoints

```text
GET    /health
POST   /courses
GET    /courses
GET    /courses/:id
DELETE /courses/:id
```

Swagger documentation is available at:

```text
http://localhost:3000/docs
```

The raw OpenAPI JSON is available at:

```text
http://localhost:3000/docs.json
```

## Run Locally Without Docker

Make sure PostgreSQL is running locally, then create the database once:

```bash
createdb -U postgres course_api
```

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Run database migrations:

```bash
npm run migrate
```

The migration command creates the `courses` table. It does not create the
`course_api` database itself.

Start the development server:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:3000
```

## Run With Docker

Start the app and PostgreSQL:

```bash
docker compose up --build
```

In another terminal, run migrations:

```bash
docker compose exec app npm run migrate
```

## Run Tests

```bash
npm test
```

## TDD Flow

TDD means Test-Driven Development.

The basic loop is:

1. Red: write a failing test first.
2. Green: write the minimum code needed to make the test pass.
3. Refactor: clean the code while keeping all tests green.

This project follows that flow by adding one small behavior at a time.

## Example Curl Requests

Health check:

```bash
curl http://localhost:3000/health
```

Create a course:

```bash
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Microservice Development with AI-Node.js",
    "description": "Learn how to build a tested Node.js microservice with PostgreSQL.",
    "level": "beginner",
    "durationHours": 6
  }'
```

List courses:

```bash
curl http://localhost:3000/courses
```

Get one course:

```bash
curl http://localhost:3000/courses/<course-id>
```

Delete one course:

```bash
curl -X DELETE http://localhost:3000/courses/<course-id>
```

## Useful Scripts

```bash
npm run dev
npm run build
npm start
npm test
npm run test:watch
npm run migrate
```
