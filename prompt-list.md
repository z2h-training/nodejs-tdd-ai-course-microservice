# Training Course REST API - TDD Approach Prompt List

Tech stack: Node.js + TypeScript + Express + PostgreSQL + Jest + Supertest + Docker Compose

Jest supports TypeScript projects, and ts-jest is commonly used as a Jest transformer for TypeScript tests. node-postgres supports async/await and connection pooling, which keeps the database layer simple for a beginner-friendly REST API. Docker Compose can wait for PostgreSQL using a healthcheck such as pg_isready, which is useful when running the app and database locally together.

## Explanation for the Event

- Today we are not going to build a REST API by randomly asking AI to generate everything.
- We are going to control AI like a senior engineer.
- First, we describe one small behaviour.
- Then we write a failing test.
- Then we ask AI to write only enough code to pass that test.
- This is TDD with AI-assisted development: Red, Green, Refactor.
- The goal is not just to finish the app. The goal is to learn how to guide AI safely and professionally.

## Event Flow

The rule for students:

- Do not ask AI to build the full app first.
- Ask AI to write one failing test, then implement only enough code to make it pass.

Final API:

```text
GET    /health
POST   /courses
GET    /courses
GET    /courses/:id
DELETE /courses/:id
```

Course model:

```
{
  id: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  durationHours: number;
  createdAt: string;
}
```

## Prompt 1 — Create the Project Skeleton

{copy/paste}

```bash
You are a senior Node.js and TypeScript engineer.

Create a clean REST API project using:

- Node.js
- TypeScript
- Express
- PostgreSQL
- Jest
- Supertest
- Docker Compose

Important:
- Follow TDD principles.
- Do not implement business features yet.
- Only create the initial project structure, configs, package scripts, and empty files.
- Use a simple layered structure.

Project idea:
Training Course REST API.

Create this folder structure:

src/
  app.ts
  server.ts
  config/
    env.ts
  db/
    pool.ts
    migrations/
      001_create_courses_table.sql
  modules/
    courses/
      course.types.ts
      course.validation.ts
      course.repository.ts
      course.service.ts
      course.routes.ts
  tests/
    health.test.ts
    courses.validation.test.ts
    courses.api.test.ts

Also create:

.env.example
docker-compose.yml
Dockerfile
jest.config.ts
tsconfig.json
README.md

Package scripts should include:

npm run dev
npm run build
npm start
npm test
npm run test:watch
npm run migrate

Do not write the full app yet. Keep the first version minimal.
```

## Prompt 2 — First Failing Test: Health Check

{copy/paste}

```bash
Now follow TDD.

Write the first failing test for:

GET /health

Expected behaviour:
- Should return HTTP 200
- Should return JSON:
  {
    "status": "ok",
    "service": "course-api"
  }

Only write the test first.
Do not implement the endpoint yet.
Use Jest and Supertest.
```

## Prompt 3 — Make the Health Test Pass

```bash
Now implement only enough code to make the GET /health test pass.

Requirements:
- Create the Express app in src/app.ts
- Add the /health endpoint
- Export the app for testing
- Keep server startup separate in src/server.ts
- Do not add course features yet

After implementation, show me the command to run the test.

```

Expected command:

```bash
npm test
```

## Prompt 4 — TDD for Course Validation

```bash
Now write failing unit tests for course validation.

Create tests for a function called validateCreateCourseInput.

The input should require:

- title: required, string, minimum 3 characters
- description: required, string, minimum 10 characters
- level: required, must be one of beginner, intermediate, advanced
- durationHours: required, number, minimum 1

Test cases:
1. Valid course input should pass.
2. Missing title should fail.
3. Short title should fail.
4. Missing description should fail.
5. Invalid level should fail.
6. durationHours less than 1 should fail.

Only write the tests first.
Do not implement the validation function yet.
```

## Prompt 5 — Implement Course Validation

```bash
Now implement validateCreateCourseInput to make the validation tests pass.

Keep it simple.
Do not use a validation library yet.
Return a result object like:

{
  valid: boolean;
  errors: string[];
}

Rules:
- valid should be true only when there are no errors.
- errors should contain clear human-readable messages.
- Do not implement database or API routes yet.
```

## Prompt 6 — TDD for POST /courses

```bash
Now write failing API tests for:

POST /courses

Expected successful request:

POST /courses
Body:
{
  "title": "Microservice Development with AI-Node.js",
  "description": "Learn how to build a tested Node.js microservice with PostgreSQL.",
  "level": "beginner",
  "durationHours": 6
}

Expected response:
- HTTP 201
- JSON response should include:
  - id
  - title
  - description
  - level
  - durationHours
  - createdAt

Also write a failing test for invalid input:
- If title is missing, return HTTP 400
- Response should include validation errors

Use Supertest.

Important:
- Write the tests first.
- Do not implement the route yet.
```

## Prompt 7 — Add PostgreSQL Table and Repository

```bash
Now implement only enough code to make POST /courses pass.

Requirements:
- Create a PostgreSQL table called courses.
- Use the migration file:
  src/db/migrations/001_create_courses_table.sql

Table columns:
- id UUID primary key
- title text not null
- description text not null
- level text not null
- duration_hours integer not null
- created_at timestamptz not null default now()

Use node-postgres pg Pool.

Implement:
- db/pool.ts
- courses.repository.ts
- courses.service.ts
- courses.routes.ts

Rules:
- The route should call the validation function first.
- Invalid input returns 400.
- Valid input saves to PostgreSQL and returns 201.
- Keep the implementation simple and readable.
- Do not implement GET or DELETE yet.
```

Good expected SQL:

```bash
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  level TEXT NOT NULL,
  duration_hours INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Prompt 8 — TDD for GET /courses

```bash
Now write failing API tests for:

GET /courses

Expected behaviour:
- Should return HTTP 200
- Should return an array of courses
- If at least one course exists, it should include:
  - id
  - title
  - description
  - level
  - durationHours
  - createdAt

Test setup:
- Insert one course before the test or create it using POST /courses first.

Only write the tests.
Do not implement the endpoint yet.
```

## Prompt 9 — Implement GET /courses

```bash
Now implement only enough code to make GET /courses pass.

Requirements:
- Add repository function findAllCourses
- Add service function listCourses
- Add route GET /courses
- Return courses ordered by created_at descending
- Map database snake_case fields to API camelCase fields

Do not implement GET /courses/:id yet.
```

## Prompt 10 — TDD for GET /courses/:id

```bash
Now write failing API tests for:

GET /courses/:id

Expected behaviour:
1. If course exists:
   - Return HTTP 200
   - Return the course object

2. If course does not exist:
   - Return HTTP 404
   - Return:
     {
       "message": "Course not found"
     }

Only write the tests first.
Do not implement the endpoint yet.
```

## Prompt 11 — Implement GET /courses/:id

```bash
Now implement only enough code to make GET /courses/:id pass.

Requirements:
- Add repository function findCourseById
- Add service function getCourseById
- Add route GET /courses/:id
- Return 404 when the course does not exist
- Keep error handling simple
```

## Prompt 12 — TDD for DELETE /courses/:id

```bash
Now write failing API tests for:

DELETE /courses/:id

Expected behaviour:
1. If course exists:
   - Return HTTP 204
   - No response body

2. After deleting, GET /courses/:id should return 404

3. If course does not exist:
   - Return HTTP 404
   - Return:
     {
       "message": "Course not found"
     }

Only write the tests first.
Do not implement the endpoint yet.
```

## Prompt 13 — Implement DELETE /courses/:id

```bash
Now implement only enough code to make DELETE /courses/:id pass.

Requirements:
- Add repository function deleteCourseById
- Add service function deleteCourseById
- Add route DELETE /courses/:id
- Return 204 when deleted
- Return 404 when not found
```

## Prompt 14 — Add Docker Compose

```bash
Now add Docker support for local development.

Requirements:

docker-compose.yml should include:
- app service
- postgres service
- postgres volume
- environment variables
- database healthcheck using pg_isready
- app should depend on postgres being healthy

Use these default values:

POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=course_api
DATABASE_URL=postgres://postgres:postgres@postgres:5432/course_api
PORT=3000

Dockerfile should:
- Use a Node LTS image
- Install dependencies
- Build TypeScript
- Start the app

Also update README.md with local run commands.
```

## Prompt 15 — Add Migration Script

```bash
Now add a simple migration runner.

Requirements:
- Create src/db/migrate.ts
- It should connect to PostgreSQL
- It should execute SQL files from src/db/migrations in order
- It should log which migration file was executed
- It should exit successfully when migrations finish
- It should exit with error if migration fails

Add npm script:

"migrate": "tsx src/db/migrate.ts"

Keep it beginner friendly.
```

## Prompt 16 — Final README for Students

```bash
Now write a beginner-friendly README.md.

Include:

1. Project name:
Training Course API

2. Tech stack:
Node.js, TypeScript, Express, PostgreSQL, Jest, Supertest, Docker

3. API endpoints:
GET /health
POST /courses
GET /courses
GET /courses/:id
DELETE /courses/:id

4. How to run locally without Docker:
npm install
cp .env.example .env
npm run migrate
npm run dev

5. How to run with Docker:
docker compose up --build

6. How to run tests:
npm test

7. Explain the TDD flow:
Red: write failing test
Green: write minimum code to pass
Refactor: clean the code while tests stay green

8. Include example curl requests.
```

## Prompt 17 — Refactor Without Changing Behaviour

```bash
Now refactor the project.

Rules:
- Do not change API behaviour.
- Do not change test expectations.
- Keep all tests passing.
- Improve naming where needed.
- Remove duplication.
- Make error handling cleaner.
- Keep code beginner-friendly.

After refactoring, show:
- What changed
- Why it improved the design
- The command to run all tests
```

## Prompt 18 — Classroom Debugging Prompt

Use this when something breaks during the live event:

```bash
Act as a senior debugging mentor.

The project is a Node.js TypeScript REST API using Express, PostgreSQL, Jest, Supertest, and Docker.

I will paste the error below.

Your task:
1. Explain the error in simple terms.
2. Identify the most likely cause.
3. Tell me the exact file to check.
4. Suggest the smallest safe fix.
5. Do not rewrite the whole project.
6. Keep the TDD principle: fix the failing test first.

Error:
[paste error here]
```

## Final Student Commands

```bash
npm install
cp .env.example .env
docker compose up -d postgres
npm run migrate
npm test
npm run dev
```

Test the API:

```bash
curl http://localhost:3000/health
```

Create a course over cURL(Postman or Swagger docs can be used for testing):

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

Get all courses:

```bash
curl http://localhost:3000/courses
```

Get one course:

```bash
curl http://localhost:3000/courses/COURSE_ID_HERE
```

Delete one course:

```bash
curl -X DELETE http://localhost:3000/courses/COURSE_ID_HERE
```
