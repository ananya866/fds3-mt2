# Campus Lost and Found Portal

A full-stack campus lost-and-found application built for the Full Stack Development MT2 practical.

## Technology
- Frontend: React + Vite, React Router, Fetch API
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Project structure
```text
fsd3-mt2/
├── frontend/
└── backend/
```

## 1. Backend setup
Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
```

For MongoDB Atlas, replace the URI with your Atlas connection string. Do not commit `.env`.

Start backend:
```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend uses `VITE_API_URL` from `.env`; the default is `http://localhost:5000/api`.
For a deployed backend, create `frontend/.env` with:
```env
VITE_API_URL=https://YOUR-BACKEND-URL/api
```

## API endpoints
- `POST /api/items` — create a report
- `GET /api/items` — list reports; supports `search`, `reportType`, `category`
- `GET /api/items/:id` — get one report
- `PUT /api/items/:id` — update report details/status
- `DELETE /api/items/:id` — delete report
- `GET /api/dashboard` — dashboard statistics
- `GET /api/health` — health check

Database: `CampusLostFoundDB`; collection: `items`.

## GitHub
Run these commands from the project root:
```bash
git add .
git commit -m "Build Campus Lost and Found Portal"
git push origin main
```

Ensure your name and roll number are entered in the footer in `frontend/src/App.jsx` before submission.
