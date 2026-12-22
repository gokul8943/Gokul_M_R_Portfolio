# Database Design

## Schema Overview

PostgreSQL database with Prisma ORM. Normalized schema with 9 models, proper relations, and appropriate indexes.

## Models

### Admin
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| email | String | @unique | Admin email (login) |
| passwordHash | String | — | bcrypt hashed password |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| updatedAt | DateTime | @updatedAt | Last update timestamp |
| refreshTokens | RefreshToken[] | — | Relation to refresh tokens |

### RefreshToken
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| token | String | @unique | Refresh token value |
| adminId | String | — | Foreign key to Admin |
| expiresAt | DateTime | — | Token expiration |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| revokedAt | DateTime? | — | Revocation timestamp |
| admin | Admin | @relation | Relation to Admin |

### Project
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| title | String | — | Project title |
| slug | String | @unique | URL-friendly slug |
| shortDescription | String | — | Brief description |
| fullDescription | String? | — | Full description |
| thumbnail | String? | — | Thumbnail image URL |
| githubUrl | String? | — | GitHub repository URL |
| liveDemoUrl | String? | — | Live demo URL |
| category | String? | — | Project category |
| featured | Boolean | @default(false) | Featured project flag |
| published | Boolean | @default(false) | Public visibility flag |
| displayOrder | Int | @default(0) | Sort order |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| updatedAt | DateTime | @updatedAt | Last update timestamp |
| images | ProjectImage[] | — | Related images |
| technologies | ProjectTechnology[] | — | Related technologies |

### ProjectImage
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| projectId | String | — | Foreign key to Project |
| url | String | — | Image URL |
| alt | String? | — | Alt text |
| displayOrder | Int | @default(0) | Sort order |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| project | Project | @relation | Relation to Project |

### Technology
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| name | String | @unique | Technology name |
| category | String | — | Category (Frontend, Backend, Database, DevOps, Tools, AI & Integration) |
| icon | String? | — | Icon component name |
| experienceLevel | String? | — | Optional experience level |
| displayOrder | Int | @default(0) | Sort order |
| isVisible | Boolean | @default(true) | Public visibility flag |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| updatedAt | DateTime | @updatedAt | Last update timestamp |
| projects | ProjectTechnology[] | — | Related projects |
| experiences | ExperienceTechnology[] | — | Related experiences |

### ProjectTechnology (Join Table)
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| projectId | String | — | Foreign key to Project |
| technologyId | String | — | Foreign key to Technology |
| @@id([projectId, technologyId]) | — | Composite primary key |

### Experience
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String | @id @default(uuid()) | Primary key |
| company | String | — | Company name |
| role | String | — | Job title |
| employmentType | String? | — | Full-time, Part-time, Contract, Freelance, Internship |
| location | String? | — | Job location |
| startDate | DateTime | — | Start date |
| endDate | DateTime? | — | End date (null if current) |
| isCurrent | Boolean | @default(false) | Current employment flag |
| description | String? | — | Role description |
| responsibilities | Json? | — | List of responsibilities |
| achievements | Json? | — | List of achievements |
| displayOrder | Int | @default(0) | Sort order |
| isVisible | Boolean | @default(true) | Public visibility flag |
| createdAt | DateTime | @default(now()) | Creation timestamp |
| updatedAt | DateTime | @updatedAt | Last update timestamp |
| technologies | ExperienceTechnology[] | — | Related technologies |

### ExperienceTechnology (Join Table)
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| experienceId | String | — | Foreign key to Experience |
| technologyId | String | — | Foreign key to Technology |
| @@id([experienceId, technologyId]) | — | Composite primary key |

## Indexes & Constraints

- `Admin.email` — UNIQUE
- `Project.slug` — UNIQUE
- `Technology.name` — UNIQUE
- `RefreshToken.token` — UNIQUE
- Foreign keys with `ON DELETE CASCADE` on all relations
- Composite primary keys on join tables

## Categories Supported

Technology categories: Frontend, Backend, Database, DevOps, Tools, AI & Integration

Employment types: Full-time, Part-time, Contract, Freelance, Internship

## Seed Script

`backend/prisma/seed.ts` — Idempotent seed script that:
- Creates initial admin (admin@portfolio.com)
- Seeds 16 technologies with categories and icons
- Seeds 3 projects with technology associations
- Seeds 2 experience records with technology associations
- Safe to run multiple times (uses find-then-create/update pattern)

## Migrations

Initial migration: `backend/prisma/migrations/20261221163429_init/migration.sql`

**Do not modify or delete existing migrations.** Prisma tracks migration history; modifying them will break `prisma migrate deploy`.
