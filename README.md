# React TypeScript Task Board

Full-stack task manager with two runnable stacks:

| Stack | Folder | Auth | API |
|-------|--------|------|-----|
| **Next.js + Auth.js** (recommended) | `next/` | HttpOnly session cookie, CSRF on auth routes | Next.js API routes |
| React + Java Spring Boot (original) | `frontend/` + `backend/` | None | Java REST on `:8080` |

## Next.js + Auth.js (recommended)

Auth.js handles sign-in, **HttpOnly encrypted session cookies**, and route protection. You do not manage access/refresh tokens manually.

### Run

```bash
cd next
npm install
cp .env.example .env.local
# Set AUTH_SECRET (e.g. openssl rand -base64 32)
npm run dev
```

Open `http://localhost:3000`. You will be redirected to `/login`.

**Demo login:** `demo@example.com` / `password123`

### What Auth.js provides here

- **Session cookie** (HttpOnly, signed with `AUTH_SECRET`) instead of `localStorage` tokens
- **CSRF protection** on `/api/auth/*` routes (built into Auth.js)
- **Middleware** redirects unauthenticated users to `/login`
- **Protected API** (`/api/tasks`) checks `auth()` server-side per request

### Layout

```
next/
  src/auth.ts              Auth.js config (Credentials provider)
  src/auth.config.ts       Edge-safe config for middleware
  middleware.ts            Protects `/` and `/api/tasks`
  src/app/api/auth/        Auth.js handlers
  src/app/api/tasks/       Task CRUD (per-user, in-memory)
  src/components/          Task board UI
```

### API endpoints (session required)

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/tasks` | List tasks for signed-in user |
| `POST` | `/api/tasks` | Create task `{ "title": "..." }` |
| `PATCH` | `/api/tasks/{id}/toggle` | Toggle completion |
| `DELETE` | `/api/tasks/{id}` | Delete task |

---

## Original: React + Java Spring Boot

### Backend

```bash
cd backend
mvn spring-boot:run
```

API at `http://localhost:8080/api/tasks` (no auth).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI at `http://localhost:5173`. Vite proxies `/api` to Java.

---

## Tests / build

```bash
cd next && npm run build
cd backend && mvn test
cd frontend && npm run build
```
