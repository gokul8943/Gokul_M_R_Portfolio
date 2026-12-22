# Portfolio CMS Architecture

## Overview

The Portfolio CMS is a **modular monolith** consisting of two separate applications:

1. **Frontend** — Next.js 15 + React 19 + TypeScript + Tailwind CSS (public portfolio + admin dashboard)
2. **Backend** — Node.js + Express + TypeScript + PostgreSQL + Prisma ORM (REST APIs, authentication, business logic)

The two applications communicate exclusively through REST APIs. No backend business logic exists inside Next.js API routes.

## Monorepo Structure

```
Portfolio/
├── frontend/          # Next.js application (port 3000)
├── backend/           # Express application (port 5000)
├── docs/              # Documentation
├── package.json       # Root npm workspace
└── .gitignore         # Root-level gitignore
```

## Frontend Architecture

### Routing (App Router)

| Route | Purpose | Auth Required |
|-------|---------|---------------|
| `/` | Public portfolio home | No |
| `/admin/login` | Admin login page | No (redirects if authenticated) |
| `/admin/dashboard` | Admin dashboard overview | Yes |
| `/admin/dashboard/projects` | Project listing | Yes |
| `/admin/dashboard/projects/new` | Create project | Yes |
| `/admin/dashboard/projects/[id]/edit` | Edit project | Yes |
| `/admin/dashboard/tech-stack` | Technology management | Yes |
| `/admin/dashboard/experience` | Experience management | Yes |

### Key Files

- `frontend/app/page.tsx` — Server component, fetches dynamic content from backend
- `frontend/app/layout.tsx` — Root layout with ThemeProvider and Navbar
- `frontend/app/middleware.ts` — Next.js middleware protecting `/admin/*` routes
- `frontend/app/admin/layout.tsx` — Admin layout with sidebar navigation
- `frontend/components/Projects.tsx` — Public projects section (dynamic)
- `frontend/components/TechStack.tsx` — Public tech stack section (dynamic)
- `frontend/components/WorkExperience.tsx` — Public experience section (dynamic)
- `frontend/lib/api.ts` — Centralized API client with `credentials: 'include'`
- `frontend/lib/server-api.ts` — Server-side fetch helpers
- `frontend/lib/auth-context.tsx` — Auth context provider (HttpOnly cookies)

### Data Flow

1. Server components fetch data from Express backend at build/render time
2. Client components use `apiClient` with `credentials: 'include'` for cookie-based auth
3. Admin routes are protected by Next.js middleware checking for `accessToken` cookie

## Backend Architecture

### Modular Monolith

Each backend module follows separation of concerns:

```
backend/src/modules/<module>/
├── routes.ts          # HTTP route definitions
├── adminRoutes.ts     # Auth-protected admin routes
├── controller.ts      # Request/Response handling
├── service.ts         # Business logic
├── repository.ts      # Prisma database operations
├── validation.ts      # Zod validation schemas
└── types.ts           # TypeScript interfaces
```

### Layer Responsibilities

| Layer | Responsibility |
|-------|---------------|
| Routes | Define endpoints, apply middleware, delegate to controllers |
| Controllers | Parse request, call service, send HTTP response |
| Services | Business logic, orchestrate repository calls, Prisma transactions |
| Repositories | Prisma CRUD operations only |
| Validation | Zod schemas for request validation |

### Modules

| Module | Public Endpoints | Admin Endpoints |
|--------|-----------------|-----------------|
| `auth` | — | POST /login, /refresh, /logout, GET /me |
| `projects` | GET /, /featured, /:slug | GET /:id, POST, PATCH /:id, DELETE /:id |
| `technologies` | GET / | POST, PATCH /:id, DELETE /:id |
| `experience` | GET / | POST, PATCH /:id, DELETE /:id |

### Middleware

- `auth.ts` — JWT verification from HttpOnly cookie, admin lookup
- `errorHandler.ts` — Centralized error handling (Zod, Prisma, generic)
- `notFound.ts` — 404 handler
- `validation.ts` — Zod body/param validation middleware

### Configuration

- `config/env.ts` — Zod-validated environment variables, exits on invalid config
- `config/prisma.ts` — Prisma Client singleton with dev logging
- `config/cloudinary.ts` — Cloudinary SDK configuration
- `config/swagger.ts` — OpenAPI/Swagger specification

## Authentication

- **JWT access tokens** — Short-lived (15 min), HttpOnly cookie
- **JWT refresh tokens** — Long-lived (7 days), HttpOnly cookie, stored in database
- **Refresh token rotation** — New refresh token issued on each refresh, old one revoked
- **Password hashing** — bcrypt with salt factor 12
- **No public registration** — Admin created via seed script only
- **Rate limiting** — Applied to login endpoint
- **CORS** — Credentials enabled, restricted to `CLIENT_URL`
- **Cookie security** — `secure` in production, `sameSite: lax`, `httpOnly: true`

## Database

- **PostgreSQL** + **Prisma ORM**
- 9 models: Admin, RefreshToken, Project, ProjectImage, Technology, ProjectTechnology, Experience, ExperienceTechnology
- Normalized schema with proper relations (many-to-many via join tables)
- Unique constraints: Admin.email, Project.slug, Technology.name, RefreshToken.token
- Indexes on published, featured, isVisible, displayOrder columns

## Image Storage

- **Cloudinary** for project thumbnails and screenshots
- File validation: allowed mime types (jpeg, jpg, png, webp, gif), max 5 MB
- Upload failures handled with cleanup where appropriate

## API Documentation

- **Swagger/OpenAPI** at `http://localhost:5000/api-docs`
- Cookie-based authentication documented via `cookieAuth` security scheme

## Communication

Frontend communicates with Express backend through a centralized API client (`frontend/lib/api.ts`). All requests include `credentials: 'include'` to send HttpOnly cookies. No backend logic in Next.js API routes.

## Ports

| Service | Port | Env Var |
|---------|------|---------|
| Frontend (Next.js) | 3000 | Default |
| Backend (Express) | 5000 | `PORT` |
| PostgreSQL | 5433 | `DATABASE_URL` |
