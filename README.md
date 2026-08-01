# Buyora Dockerized Production Setup

Buyora is a full-stack e-commerce app with a React storefront, an admin dashboard, an Express backend, MongoDB, and Redis. The project is now wired to run locally with Docker Compose using a single command.

## Requirements

- Docker Desktop or Docker Engine
- Docker Compose v2
- Node.js 20+ for local development

## Quick Start

```bash
docker compose up --build
```

Once the containers are running, visit:

- Storefront: http://localhost:5173
- Admin panel: http://localhost:5174
- Backend API: http://localhost:4000

## Services

The compose stack includes:

- backend: Express API on port 4000
- frontend: React storefront served by Nginx on port 5173
- admin: React admin app served by Nginx on port 5174
- mongo: MongoDB 7 with a persistent volume
- redis: Redis 7 for rate limiting and caching

## Environment Files

The repository now contains ready-to-use env templates:

- backend/.env.example
- frontend/.env.example
- admin/.env.example

The Docker Compose setup uses the defaults in those files and falls back to sensible local defaults when needed.

## Development Mode

Run the services outside Docker:

```bash
cd backend
npm install
npm run server

cd ../frontend
npm install
npm run dev

cd ../admin
npm install
npm run dev
```

## Production Build

Build the production images manually:

```bash
docker compose build
```

## Troubleshooting

- If the backend exits immediately, confirm the required environment variables are present.
- If the frontend cannot reach the API, ensure the backend container is healthy and the browser is using the correct host.
- If MongoDB is slow to start, wait a few seconds and rerun the compose command.

## Common Docker Errors

- `port is already allocated`: stop the existing process using the port or change the host mapping.
- `Cannot connect to the Docker daemon`: start Docker Desktop.
- `module not found`: rebuild the image with `docker compose build --no-cache`.
