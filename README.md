# Peblo AI Notes Workspace

Production-style MERN stack notes workspace with JWT authentication, markdown editing, autosave, public sharing, analytics, and OpenRouter AI features powered by `deepseek/deepseek-chat`.

## Features

- Signup, login, logout, persisted auth, protected routes, JWT bearer token and HTTP-only cookie support
- Notes CRUD with markdown content, tags, categories, pinning, archive/restore, timestamps and responsive sidebar
- Debounced autosave with optimistic Redux updates
- AI summary, action items, suggested title, writing improvement and bullet conversion
- Public note sharing with copyable share URLs
- Dashboard with total notes, archive counts, recent edits, tag usage, weekly activity chart and AI usage
- Modern dark responsive UI with Tailwind CSS, Framer Motion, React Hot Toast, Recharts and lazy-loaded routes
- Express API with Mongoose models, async controllers, auth middleware, central error handling, rate limiting, Helmet and CORS

## Architecture

```txt
Peblo-Assignment/
  backend/
    src/
      config/          MongoDB connection
      controllers/     Auth, notes, AI, dashboard, public handlers
      middleware/      Auth, not-found, error middleware
      models/          User and Note schemas
      routes/          API route modules
      services/        OpenRouter and AI orchestration
      utils/           JWT and API response helpers
      validators/      Request payload normalization
  frontend/
    src/
      api/             Axios instance
      app/             Redux store
      components/      Reusable layout, UI, notes, editor, dashboard components
      features/        Redux Toolkit slices and thunks
      hooks/           Autosave, debounce, theme
      layouts/         Shell layout
      pages/           Route pages
      routes/          Lazy routes and route guards
      services/        Browser storage helpers
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Start MongoDB locally or set `MONGO_URI` to a hosted MongoDB connection string.

4. Run the app:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

## Environment Variables

Backend:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/peblo_ai_notes
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
COOKIE_DOMAIN=localhost
OPENROUTER_API_KEY=sk-or-dummy-key
OPENROUTER_SITE_URL=http://localhost:5173
OPENROUTER_APP_NAME=Peblo AI Notes Workspace
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_URL=http://localhost:5173
```

## Scripts

- `npm run install:all` installs backend and frontend packages
- `npm run dev` runs both apps concurrently
- `npm run build` builds the frontend
- `npm run start` starts the backend in production mode
- `npm run dev --prefix backend` runs the API with Nodemon
- `npm run dev --prefix frontend` runs Vite

## API Documentation

Auth:

- `POST /api/auth/signup` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Notes:

- `GET /api/notes?search=&tag=&category=&archived=false&sort=latest`
- `POST /api/notes` `{ title, content, tags, category }`
- `PATCH /api/notes/:id` `{ title, content, tags, category }`
- `DELETE /api/notes/:id`
- `PATCH /api/notes/:id/archive` `{ archived }`
- `PATCH /api/notes/:id/pin` `{ pinned }`
- `POST /api/notes/:id/share` `{ isPublic }`

AI:

- `POST /api/ai/analyze/:id`
- `POST /api/ai/improve/:id`
- `POST /api/ai/bullets/:id`

Public:

- `GET /api/public/:shareId`

Dashboard:

- `GET /api/dashboard/stats`

## Deployment Guide

1. Deploy MongoDB using MongoDB Atlas.
2. Deploy `backend/` to Render, Railway, Fly.io or a Node-capable host.
3. Set backend environment variables, including production `CLIENT_URL`, `JWT_SECRET`, `MONGO_URI` and `OPENROUTER_API_KEY`.
4. Deploy `frontend/` to Vercel, Netlify or static hosting.
5. Set `VITE_API_URL` to the deployed backend `/api` URL and `VITE_APP_URL` to the frontend URL.
6. Ensure backend CORS `CLIENT_URL` matches the deployed frontend origin.

## Screenshots

Add screenshots for:

- Landing page
- Login/signup
- Notes workspace editor
- AI side panel
- Dashboard
- Public shared note
