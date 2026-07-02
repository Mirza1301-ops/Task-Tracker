# Task Tracker (MERN Stack)

A full-stack task management web app built for the CollEdge Connect Full Stack Development
Internship assignment.

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)

## Features

- Create, view, update, and delete tasks (full CRUD)
- Server-side validation (`express-validator`) + client-side form validation
- REST API with clear resource routes and JSON responses
- Dynamic UI updates with no page refresh (React state, optimistic delete)
- Responsive layout (mobile → desktop)
- **Bonus:** filtering by status/priority, search by title, sorting by date/priority/title,
  reusable components, environment variables for config, overdue-task highlighting

---

## Project Structure

```
task-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── middleware/errorHandler.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/taskApi.js
    │   ├── components/{TaskForm,TaskList,TaskItem,FilterBar}.jsx
    │   ├── App.jsx / App.css / index.css
    │   └── main.jsx
    └── .env.example
```

---

## Running Locally

### 1. Backend

```bash
cd backend
cp .env.example .env      # edit MONGO_URI if needed
npm install
npm run dev                # starts on http://localhost:5000
```

You need a MongoDB instance. Either:
- Install MongoDB locally and use `mongodb://127.0.0.1:27017/task-tracker`, or
- Use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and paste its connection
  string into `MONGO_URI`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env      # points at your backend URL
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173` — the app talks to the backend at the URL in `VITE_API_URL`.

---

## REST API Reference

Base URL: `/api/tasks`

| Method | Route              | Description                                  |
|--------|---------------------|-----------------------------------------------|
| GET    | `/api/tasks`         | List tasks. Query params: `status`, `priority`, `search`, `sortBy`, `order` |
| GET    | `/api/tasks/:id`     | Get a single task                             |
| POST   | `/api/tasks`         | Create a task                                 |
| PUT    | `/api/tasks/:id`     | Update a task                                 |
| DELETE | `/api/tasks/:id`     | Delete a task                                 |

**Task fields:** `title` (required, 3–100 chars), `description` (optional, ≤500 chars),
`status` (`pending` | `in-progress` | `completed`), `priority` (`low` | `medium` | `high`),
`dueDate` (optional date).

---

## Deployment Guide (Free Tier)

You'll need your own accounts for these — I can't create them on your behalf.

### Step 1 — Database: MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with a password.
3. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`) for simplicity.
4. Copy the connection string (Drivers → Node.js) — this is your `MONGO_URI`.

### Step 2 — Backend: Render
1. Push this repo to GitHub.
2. Go to [render.com](https://render.com) → New → Web Service → connect your repo.
3. Set **Root Directory** to `backend`.
4. Build command: `npm install` — Start command: `npm start`.
5. Add environment variables: `MONGO_URI` (from Atlas), `CLIENT_ORIGIN` (your Vercel URL,
   added after Step 3 — you can update it later), `PORT` (Render sets this automatically).
6. Deploy. Note the public URL, e.g. `https://task-tracker-api.onrender.com`.

### Step 3 — Frontend: Vercel
1. Go to [vercel.com](https://vercel.com) → New Project → import the same repo.
2. Set **Root Directory** to `frontend`.
3. Add environment variable `VITE_API_URL` = `https://task-tracker-api.onrender.com/api/tasks`.
4. Deploy. Note the public URL, e.g. `https://task-tracker.vercel.app`.

### Step 4 — Close the loop
Go back to Render and set `CLIENT_ORIGIN` to your Vercel URL (e.g.
`https://task-tracker.vercel.app`) so CORS allows requests from the deployed frontend.
Redeploy the backend for the change to take effect.

You now have:
- **Deployed app:** the Vercel URL
- **GitHub repo:** your repo URL

Both are what the assignment asks you to submit.

---

## Notes for the Submission

- The backend's root route (`GET /`) returns a small JSON health check — useful to confirm
  Render deployed it correctly before wiring up the frontend.
- `.env` files are gitignored; only `.env.example` files are committed, which is standard
  practice and worth mentioning if asked about it.
