# TaskFlow — Full-Stack Task Management App

A full-stack task management application built with **React**, **Express**, **MongoDB**, and **JWT authentication**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Context API + useReducer, Axios |
| Backend | Node.js, Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |

---

## Project Structure

```
taskflow/
├── backend/
│   ├── controllers/
│   │   ├── authController.js    # register + login logic
│   │   └── taskController.js    # CRUD for tasks
│   ├── middleware/
│   │   └── auth.js              # JWT protect middleware
│   ├── models/
│   │   ├── User.js              # User schema (hashed password)
│   │   └── Task.js              # Task schema
│   ├── routes/
│   │   ├── auth.js              # POST /api/auth/register|login
│   │   └── tasks.js             # GET|POST|PUT|DELETE /api/tasks
│   ├── server.js                # Express app entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── context/
    │   │   ├── AuthContext.jsx  # Auth state (useReducer)
    │   │   └── TaskContext.jsx  # Task state (useReducer)
    │   ├── components/
    │   │   ├── Navbar.jsx/css
    │   │   ├── TaskCard.jsx/css
    │   │   ├── TaskModal.jsx/css
    │   │   ├── SkeletonCard.jsx/css
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx/css
    │   │   └── AuthPages.css
    │   ├── api.js               # Axios instance with interceptors
    │   ├── App.jsx              # Router + Providers
    │   ├── index.js
    │   └── index.css            # Global CSS / design tokens
    ├── .env.example
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

---

### 1. Clone / Unzip the project

```bash
cd taskflow
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Copy the environment file:

```bash
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The API will run at `http://localhost:5000`

---

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

Copy the environment file:

```bash
cp .env.example .env
```

Edit `.env` if your backend runs on a different port:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

The app will open at `http://localhost:3000`

---

## API Endpoints

### Auth

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Register a new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, returns JWT |

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks for logged-in user |
| GET | `/api/tasks?status=pending` | Filter tasks by status |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Body Schema

```json
{
  "title": "string (required, max 100)",
  "description": "string (optional, max 500)",
  "status": "pending | in_progress | done",
  "dueDate": "ISO date string or null"
}
```

---

## Features

- **JWT Auth** — Persisted in localStorage, attached via Axios interceptor
- **Protected Routes** — Unauthenticated users redirected to `/login`
- **Task CRUD** — Create, edit, delete without page reload
- **Status Filtering** — All / Pending / In Progress / Done
- **Due Date Urgency** — Overdue, due today, and due soon indicators
- **Skeleton Loading** — Shimmer cards during fetch
- **Empty State** — Helpful empty state with CTA
- **Toast Notifications** — Success/error feedback
- **Delete Confirmation** — Modal prevents accidental deletes
- **Form Validation** — Client-side inline errors on all forms
- **Global 401 Handling** — Auto-redirect to login on expired token
- **Responsive Design** — Works on mobile and desktop

---

## Design System

- **Font**: Syne (display) + DM Sans (body)
- **Theme**: Dark with indigo accent (`#4f6ef7`)
- **CSS Variables** — Consistent tokens for colors, radii, shadows
- **Animations** — Fade-in, slide-up, shimmer, spin via CSS keyframes
