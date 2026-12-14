# Pet Poll

Vote for Cats or Dogs and store the running totals in MongoDB. Node.js serves the page and API on port 3000 inside the app container. Compose exposes it at http://localhost:3030 and keeps MongoDB on the project bridge network. The votes volume persists across container recreation.

## Local development
Use Node.js 22 or newer. Run `npm install`, `npm run build` and `npm test` in order. The tests use an in-memory collection. Run `docker compose up --build --wait` for the full application. Check /health and /api/results. Stop with `docker compose down` to retain data.

## CI
Every push and pull request installs dependencies, builds the page, tests request handlers, starts both services and verifies a stored vote after a database restart.

## Deployment
The default image is local/pet-poll-task3:1.0.0. Set DOCKERHUB_USER to your Docker Hub username to select your published image. Set IMAGE_TAG to change the version. Use `docker compose up -d --no-build --wait` after pulling the tagged image. Only the application publishes a host port. This is a local classroom demo with no database authentication.
