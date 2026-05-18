---
name: Dockerize
description: Add Dockerfile and Compose support for reproducible local dev and CI.
---

## Skill: Dockerize a project

### Goal

Make the project runnable in Docker for local dev and CI with reproducible builds.

### When to use

- Add first-time Docker support.
- Fix a broken Docker build.
- Standardize local dev startup via `docker compose`.

### Assumptions (adjust as needed)

- Python project managed by `uv` (preferred in this repo).
- App can be started via a command (e.g. `python -m ...` or `uv run ...`).

### Checklist

- **Pick an entrypoint**: define one canonical command to run the app/tests.
- **Define runtime deps**: system packages (e.g. `build-essential`, `libpq-dev`) only if required.
- **Keep images small**: multi-stage build, cache dependencies, avoid copying `.venv` into image.
- **Don’t bake secrets**: read env vars at runtime; provide `.env.example` guidance.
- **Add health**: optional `HEALTHCHECK` for services with HTTP endpoints.

### Recommended artifacts

- `Dockerfile`
- `.dockerignore`
- `docker-compose.yml` (or `compose.yaml`)
- `Makefile` targets (optional): `make docker-build`, `make docker-up`, `make docker-test`

### Dockerfile patterns

- **Multi-stage**:
  - builder: install deps with `uv`, build wheels / install into a venv (or into a target dir)
  - runtime: copy only what’s needed
- **Cache-friendly order**:
  - copy `pyproject.toml` + lockfile (if any)
  - install deps
  - copy source last

### Compose patterns

- **One service per concern**: app, db, redis, etc.
- **Use named volumes** for databases.
- **Expose ports** only when needed for local dev.
- **Set env** from `.env` (never commit secrets).

### Quick commands

```bash
# Build
docker build -t di-claude-team:dev .

# Run
docker run --rm -it -p 8000:8000 di-claude-team:dev

# Compose
docker compose up --build
docker compose down -v
```

### Test plan

- `docker build .` succeeds from a clean checkout
- container starts and runs the expected command
- smoke test inside container (import / CLI command) passes
