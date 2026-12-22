# API Documentation

## Base URL

Development: `http://localhost:5000/api/v1`

Swagger UI: `http://localhost:5000/api-docs`

## Authentication

All admin endpoints require authentication via HttpOnly cookies:
- `accessToken` — Short-lived access token (15 min)
- `refreshToken` — Long-lived refresh token (7 days)

Cookies are sent automatically by the browser with `credentials: 'include'`.

## Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/login` | Admin login (email + password) | No |
| POST | `/api/v1/auth/refresh` | Rotate refresh token, issue new access token | No (cookie) |
| POST | `/api/v1/auth/logout` | Revoke refresh token, clear cookies | Yes |
| GET | `/api/v1/auth/me` | Get current admin profile | Yes |

### Projects

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/projects` | List published projects (admin sees all with `?admin=true`) | No |
| GET | `/api/v1/projects/featured` | List featured published projects | No |
| GET | `/api/v1/projects/:slug` | Get project by slug | No |
| GET | `/api/v1/admin/projects/:id` | Get project by ID (admin) | Yes |
| POST | `/api/v1/admin/projects` | Create project | Yes |
| PATCH | `/api/v1/admin/projects/:id` | Update project | Yes |
| DELETE | `/api/v1/admin/projects/:id` | Delete project | Yes |

### Technologies

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/technologies` | List visible technologies (admin sees all with `?admin=true`) | No |
| POST | `/api/v1/admin/technologies` | Create technology | Yes |
| PATCH | `/api/v1/admin/technologies/:id` | Update technology | Yes |
| DELETE | `/api/v1/admin/technologies/:id` | Delete technology | Yes |

### Experience

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/experience` | List visible experience (admin sees all with `?admin=true`) | No |
| POST | `/api/v1/admin/experience` | Create experience | Yes |
| PATCH | `/api/v1/admin/experience/:id` | Update experience | Yes |
| DELETE | `/api/v1/admin/experience/:id` | Delete experience | Yes |

## Query Parameters

### Projects (GET)
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | int | 1 | Page number |
| limit | int | 20 | Items per page (max 100) |
| sortBy | string | displayOrder | Sort field |
| sortOrder | asc\|desc | asc | Sort direction |
| featured | boolean | — | Filter by featured |
| published | boolean | — | Filter by published |
| category | string | — | Filter by category |
| search | string | — | Search title/description |
| admin | boolean | — | Admin mode (all records) |

### Technologies (GET)
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | int | 1 | Page number |
| limit | int | 50 | Items per page (max 100) |
| sortBy | string | displayOrder | Sort field |
| sortOrder | asc\|desc | asc | Sort direction |
| category | string | — | Filter by category |
| isVisible | boolean | — | Filter by visibility |
| search | string | — | Search by name |
| admin | boolean | — | Admin mode |

### Experience (GET)
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | int | 1 | Page number |
| limit | int | 20 | Items per page (max 100) |
| sortBy | string | startDate | Sort field |
| sortOrder | asc\|desc | desc | Sort direction |
| isVisible | boolean | — | Filter by visibility |
| search | string | — | Search company/role |
| admin | boolean | — | Admin mode |

## Response Format

### Success
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Error
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": [ ... ] // For validation errors only
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Validation error |
| 401 | Unauthorized |
| 404 | Not found |
| 409 | Duplicate record |
| 500 | Internal server error |

## Error Codes

| Code | Description |
|------|-------------|
| VALIDATION_ERROR | Zod validation failed |
| AUTH_REQUIRED | Authentication required |
| TOKEN_INVALID | Invalid or expired token |
| TOKEN_EXPIRED | Refresh token expired |
| TOKEN_MISSING | Refresh token not found |
| ADMIN_NOT_FOUND | Admin not found |
| INVALID_CREDENTIALS | Wrong email or password |
| PROJECT_NOT_FOUND | Project not found |
| RECORD_NOT_FOUND | Generic record not found |
| DUPLICATE_RECORD | Unique constraint violation |
| NOT_FOUND | Route not found |
| INTERNAL_SERVER_ERROR | Generic server error |

## Swagger

Interactive API documentation available at `http://localhost:5000/api-docs` when the backend is running.
