# University Student Support Platform

Production-ready full-stack system built with Node.js, Express.js, TypeORM, MySQL, TypeScript, and EJS server-side rendering.

## Tech Stack

- Node.js (LTS)
- Express.js
- TypeScript
- TypeORM (with `synchronize: true`, no migrations)
- MySQL
- JWT + bcrypt
- EJS + Bootstrap UI
- Clean architecture: MVC + Service + Repository

## Project Structure

```text
src/
  config/
  controllers/
  services/
  repositories/
  entities/
  routes/
  middlewares/
  views/
  public/
  utils/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Update `.env` values for your local MySQL.

4. Build project:

```bash
npm run build
```

5. Run in development:

```bash
npm run dev
```

## Seed Data

```bash
npm run seed
```

Seed users:
- admin@university.edu / Admin@123
- staff@university.edu / Staff@123
- student@university.edu / Student@123

## API Base URL

`/api`

## Web UI Routes

- `/auth/login`
- `/auth/register`
- `/dashboard`
- `/tickets`
- `/faq`
- `/appointments`
- `/requests`
- `/announcements`
- `/chatbot`
- `/notifications`
- `/admin/users`
- `/admin/management`

## Main Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Tickets
- `POST /api/tickets`
- `GET /api/tickets/my`
- `PATCH /api/tickets/:id`

### FAQ
- `GET /api/faq`
- `GET /api/faq/search?q=registration`
- `POST /api/faq`

### Appointments
- `POST /api/appointments`
- `GET /api/appointments/my`
- `PATCH /api/appointments/:id/status`

### Requests
- `POST /api/requests`
- `GET /api/requests/my`
- `PATCH /api/requests/:id/status`

### Announcements
- `GET /api/announcements`
- `POST /api/announcements`

### Notifications
- `GET /api/notifications/my`
- `PATCH /api/notifications/:id/read`

### Chatbot
- `POST /api/chatbot/query`

### Dashboard
- `GET /api/dashboard/stats`

## Security

- JWT authentication middleware
- Role-based access control (`STUDENT`, `STAFF`, `ADMIN`)
- Password hashing with bcrypt
- Centralized error handling
- Basic request rate limiting
- Helmet and CORS enabled