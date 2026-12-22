# Deployment

## Prerequisites

- Node.js >= 20
- PostgreSQL database
- Cloudinary account (for image uploads)

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| DATABASE_URL | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| JWT_ACCESS_SECRET | Access token signing secret (min 32 chars) | `openssl rand -base64 64` |
| JWT_REFRESH_SECRET | Refresh token signing secret (min 32 chars) | `openssl rand -base64 64` |
| JWT_ACCESS_EXPIRATION | Access token TTL | `15m` |
| JWT_REFRESH_EXPIRATION | Refresh token TTL | `7d` |
| CLIENT_URL | Frontend URL for CORS/cookies | `https://yourdomain.com` |
| PORT | Backend server port | `5000` |
| NODE_ENV | Environment | `production` |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name | `your-cloud-name` |
| CLOUDINARY_API_KEY | Cloudinary API key | `your-api-key` |
| CLOUDINARY_API_SECRET | Cloudinary API secret | `your-api-secret` |

### Frontend (`frontend/.env.local`)

| Variable | Description | Example |
|----------|-------------|---------|
| NEXT_PUBLIC_API_URL | Backend API URL | `https://api.yourdomain.com` |

**Never commit actual `.env` files.** Use `.env.example` files as templates.

## Database Setup

1. Create PostgreSQL database
2. Copy `backend/.env.example` to `backend/.env` and fill in values
3. Generate Prisma client:
   ```bash
   cd backend
   npx prisma generate
   ```
4. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```
5. Seed the database:
   ```bash
   npm run prisma:seed
   ```

## Backend Deployment

```bash
cd backend
npm install
npm run build   # tsc && prisma generate
npm start       # node dist/server.js
```

The backend runs on the port specified by `PORT` (default 5000).

## Frontend Deployment

```bash
cd frontend
npm install
npm run build   # next build --turbopack
npm start       # next start
```

The frontend runs on port 3000 by default. Set `NEXT_PUBLIC_API_URL` to your backend URL.

## Docker (Optional)

### PostgreSQL
```bash
docker run --name portfolio-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_HOST_AUTH_METHOD=trust \
  -e POSTGRES_DB=portfolio_cms \
  -p 5433:5432 \
  -d postgres:15-alpine
```

## Health Check

Backend: `GET http://localhost:5000/health`
Returns: `{"status": "ok", "timestamp": "..."}`

## Production Considerations

1. Change default admin credentials after first login
2. Set `NODE_ENV=production` for secure cookies (`secure: true`)
3. Configure `CLIENT_URL` to your production frontend domain
4. Set Cloudinary credentials for image uploads
5. Use a managed PostgreSQL service in production
6. Set up reverse proxy (Nginx, etc.) with SSL termination
7. Configure CORS origin to match production frontend URL
8. Ensure `trust proxy` is set if behind a load balancer (already configured)

## Ports

| Service | Port |
|---------|------|
| Frontend | 3000 |
| Backend | 5000 |
| PostgreSQL | 5432 (or 5433 for Docker) |
