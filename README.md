<div align="center">
  <a href="https://zero2hero.training">
    <img
      src="https://www.zero2hero.training/training-assets/zero2hero-logo.png"
      alt="zero2hero.training"
      width="320"
    />
  </a>

  <h1>Training Course API</h1>

  <p>
    <strong>Learn. Build. Get hired.</strong>
  </p>

  <p>
    A beginner-friendly REST API for managing training courses, built as a
    practical Test-Driven Development learning project.
  </p>

  <p>
    <a href="https://zero2hero.training"><strong>Website</strong></a>
    ·
    <a href="./prompt-list.md"><strong>TDD Guide</strong></a>
    ·
    <a href="https://www.youtube.com/c/zero2hero-meta"><strong>YouTube</strong></a>
    ·
    <a href="https://www.meetup.com/zero2hero"><strong>Events</strong></a>
    ·
    <a href="mailto:hello@zero2hero.training"><strong>Contact</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Node.js-REST_API-339933?logo=node.js&logoColor=white" alt="Node.js REST API" />
    <img src="https://img.shields.io/badge/TypeScript-ready-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TDD-Red_Green_Refactor-E34F26" alt="Test-Driven Development" />
    <img src="https://img.shields.io/badge/Training-zero2hero.training-6C3CE1" alt="zero2hero.training" />
  </p>
</div>

---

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

---

<div align="center">
  <a href="https://zero2hero.training">
    <img
      src="https://www.zero2hero.training/training-assets/zero2hero-logo.png"
      alt="zero2hero.training"
      width="220"
    />
  </a>

  <h2>Go from zero to your first IT role</h2>

  <p>
    Helping beginners and career changers land their first IT job through
    <strong>Vibe Coding, Generative AI, bootcamps, hands-on training,</strong>
    and <strong>mock interviews</strong>.
  </p>

  <p>
    <a href="https://zero2hero.training"><strong>Explore training at zero2hero.training →</strong></a>
  </p>
</div>

### Learn with zero2hero.training

| Workshops | Training | Bootcamps |
| --- | --- | --- |
| Vibe Coding for Beginners | Git, GitHub, Jira & Agile Starter Pack | ⭐ **First IT Job Bootcamp (Recommended)** |
| Prompt Engineering for Builders | First IT Job Preparation with AI | Complete SDLC, Scrum, Agile, Git & Jira |
| AEO, GEO & AI Search Optimization | PostgreSQL & Database Design | Confluence, Slack & Code Review |
| Instagram & LinkedIn AI Automation | MongoDB & Database Design | Release Management & CI/CD |
| Mobile App Development with Vibe Coding | Node.js for REST APIs & Microservices | Full-Stack Development Intensive |
| Web Development with Vibe Coding | TypeScript & JavaScript | Frontend Development Intensive |
| Microservice Development with Vibe Coding | ReactJS | Backend Development Intensive |
| Database Design with Vibe Coding | Java & Spring Boot | DevOps & Cloud Engineering Path |
| Arduino & IoT for Beginners | Testing: Jest, Postman & API Quality | |
| | JavaScript for AI & Automation | |

<details>
<summary><strong>Events, career support, and consultation</strong></summary>

#### Events

- **Silicon Valley Trends** — current technology and industry direction
- **AI-First Approach** — practical AI adoption and implementation
- **Career Changers** — guidance for moving into technology
- **Real-World Skills** — hands-on, job-relevant learning

#### Consultation

- Career coaching and mentorship
- CV optimisation and mock interviews
- Upskilling and career-change planning
- Career-ladder planning

</details>

### Connect with us

<div align="center">

[![Website](https://img.shields.io/badge/Website-zero2hero.training-6C3CE1?style=for-the-badge&logo=googlechrome&logoColor=white)](https://zero2hero.training)
[![YouTube](https://img.shields.io/badge/YouTube-zero2hero--meta-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/c/zero2hero-meta)
[![Instagram](https://img.shields.io/badge/Instagram-zero2hero.training-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/zero2hero.training)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Rasim_Sen-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/senrasim)
[![X / Twitter](https://img.shields.io/badge/X-zero2hero__uk-000000?style=for-the-badge&logo=x&logoColor=white)](https://twitter.com/zero2hero_uk)
[![Meetup](https://img.shields.io/badge/Meetup-zero2hero-ED1C40?style=for-the-badge&logo=meetup&logoColor=white)](https://www.meetup.com/zero2hero)
[![Eventbrite](https://img.shields.io/badge/Eventbrite-zero2hero--meta-F05537?style=for-the-badge&logo=eventbrite&logoColor=white)](https://zero2hero-meta.eventbrite.com)

</div>

### Contact

- **Email:** [hello@zero2hero.training](mailto:hello@zero2hero.training)
- **WhatsApp:** [+44 (0) 7470 914266](https://wa.me/447470914266)
- **Founder:** [Rasim Sen](https://www.linkedin.com/in/senrasim)
- **Company:** ZERO2HERO LIMITED
- **Address:** Unit 15 Castle Square, 40 Elephant Road, London SE17 1EU, United Kingdom

<div align="center">
  <sub>
    Built for learners by
    <a href="https://zero2hero.training"><strong>zero2hero.training</strong></a>
    — practical skills for real-world technology careers.
  </sub>
</div>
