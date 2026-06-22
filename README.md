# React TypeScript + Java Spring Boot Example

A small full-stack task board demonstrating a component-based React TypeScript frontend and a Java Spring Boot REST API.

## Stack

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Java 17, Spring Boot 3, Maven
- **API**: JSON REST over `/api/tasks`

## Project layout

```
react-java-tasks/
  backend/     Spring Boot API (port 8080)
  frontend/    React + TypeScript UI (port 5173)
```

## Run locally

### Backend

```bash
cd backend
mvn spring-boot:run
```

API available at `http://localhost:8080/api/tasks`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI available at `http://localhost:5173`. Vite proxies `/api` to the Java backend.

## Frontend components

| Component | Responsibility |
|-----------|----------------|
| `Header` | Title and task statistics |
| `TaskForm` | Create new tasks |
| `TaskList` | Renders the task collection |
| `TaskItem` | Toggle complete / delete a task |
| `EmptyState` | Placeholder when no tasks exist |
| `StatusMessage` | Loading and error feedback |

State and API calls live in the `useTasks` hook (`src/hooks/useTasks.ts`).

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create task `{ "title": "..." }` |
| `PATCH` | `/api/tasks/{id}/toggle` | Toggle completion |
| `DELETE` | `/api/tasks/{id}` | Delete task |

## Tests

```bash
cd backend && mvn test
cd frontend && npm run build
```
