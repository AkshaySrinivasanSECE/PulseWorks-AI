# PulseWorks AI

## Production deployment

The frontend is configured for Vercel; `render.yaml` configures the Node.js backend on Render.

1. Push this repository to GitHub.
2. In Render, create a Blueprint from this repository using `render.yaml`. Supply a MongoDB Atlas `MONGO_URL`, your frontend origin as `FRONTEND_URL`, and the Gemini and Cloudinary credentials when prompted. The blueprint generates `JWT_SECRET`. Review the service plan before creating it.
3. Wait for the API deployment and verify `https://YOUR-BACKEND/api/health`.
4. In Vercel, import this repository, select `frontend` as the Root Directory and Vite as the framework. Use `npm run build` and output directory `dist`.
5. Add `VITE_API_URL=https://YOUR-BACKEND` (without `/api`) to the Vercel production environment, then deploy. This variable is public; never place secrets in a `VITE_` variable.
6. Update Render's `FRONTEND_URL` to the exact Vercel origin, with no trailing slash, and redeploy the backend. This allows Socket.IO connections from the deployed frontend.
7. Verify registration, login, task creation, page refresh on a nested route, and real-time updates between two browser windows.

Local development continues to use `http://localhost:3000`. For a different local API, copy `frontend/.env.example` to `frontend/.env.local` and set `VITE_API_URL`. Changing this variable in Vercel requires a new frontend deployment.

The hosted backend starts with `node src/server.js`; secrets come from the host environment, so a deployed `.env` file is unnecessary.

## Requirements
- Node.js (LTS)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Start MongoDB
For local MongoDB, make sure the MongoDB service is running. The backend connects by default to:

`mongodb://127.0.0.1:27017/pulseworks`

The database and collections are created automatically when the first records are saved.

For MongoDB Atlas, set `MONGO_URL` in your terminal or `backend/.env` before starting the backend. Do not commit your Atlas password or connection string to Git.

## 2. Start the backend
Open a terminal:

```bash
cd backend
npm install
npm run dev
```

Set `MONGO_URL` and `JWT_SECRET` in `backend/.env` before starting the server.
Socket.IO accepts the Vite development origin `http://localhost:5173` by default;
set `FRONTEND_URL` in `backend/.env` if the frontend uses a different origin.
You should see `MongoDB connected to database: pulseworks` and the API at `http://localhost:3000`.

## 3. Start the frontend
Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

## API routes
- `GET/POST /api/tasks`
- `GET/PUT/DELETE /api/tasks/:id`
- `POST /api/uploads/image` (authenticated, multipart image upload)
- `POST /api/ai/analyse/:taskId` (authenticated, summarizes the task description; requires `GEMINI_API_KEY` in `backend/.env`)
- `GET/POST /api/users`
- `GET/PUT/DELETE /api/users/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/health`

## Database collections
- `users`: user profiles and hashed login passwords
- `tasks`: task records, including optional Cloudinary image metadata

## Cloudinary setup
The backend `.env` file uses these Cloudinary variables:

```text
CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
```

Keep `CLOUDINARY_API_SECRET` only in `backend/.env`; never add it to frontend environment variables or source files.

The code uses Promise `.then()` and `.catch()` for asynchronous operations. No `async`, `await`, or `.finally()` is used in the updated database and authentication flows.
