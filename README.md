# Assignment 2: Student Management System

Node.js + Express + PostgreSQL (`pg`) + React app with JWT auth and student CRUD. Raw SQL only (no ORMs).

## Stack

- Backend: Express on port `5000`
- Frontend: React (Vite) on port `5173`
- Database: PostgreSQL

## GitHub Pages (frontend only)

Live UI: https://faizanadeem06.github.io/student-management-system/

Pages hosts the React app only. Signup/login/CRUD need the Express API + PostgreSQL running locally or elsewhere (`VITE_API_URL`).

## Project structure

```text
assignment2/
  database.sql
  postman/Student-Management.postman_collection.json
  backend/          # Express API
  frontend/         # React UI
  README.md
```

## 1. Install PostgreSQL (required)

This machine needs PostgreSQL installed before the API can run.

1. Download: https://www.postgresql.org/download/windows/
2. During setup, remember the `postgres` user password.
3. Ensure `psql` is on PATH (or use pgAdmin).

Create the database:

```sql
CREATE DATABASE student_management;
```

Apply schema (from `assignment2/`):

```powershell
psql -U postgres -d student_management -f database.sql
```

Or open `database.sql` in pgAdmin and run it against `student_management`.

## 2. Backend setup

```powershell
cd assignment2\backend
copy .env.example .env
# Edit .env — set DATABASE_URL password to your postgres password
npm install
npm run dev
```

Example `.env`:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/student_management
JWT_SECRET=student_mgmt_dev_secret_change_me_32chars
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
```

API base: `http://localhost:5000`

### Auth

| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/auth/signup` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | Bearer JWT |

Logout: delete the JWT on the client (`localStorage`).

### Students (all require Bearer JWT)

| Method | Endpoint |
|--------|----------|
| POST | `/api/students` |
| GET | `/api/students` |
| GET | `/api/students/:id` |
| PUT | `/api/students/:id` |
| DELETE | `/api/students/:id` |

## 3. Frontend setup

```powershell
cd assignment2\frontend
npm install
npm run dev
```

Open `http://localhost:5173`

- Sign up / Log in
- Add, edit, delete students
- Log out

## 4. Postman

1. Open Postman → Import → `postman/Student-Management.postman_collection.json`
2. Run **Signup** or **Login** first (saves `token` automatically)
3. Run student CRUD requests

## Notes

- Passwords hashed with **bcrypt**
- Auth via **JWT** (`Authorization: Bearer <token>`)
- SQL uses parameterized queries (`$1`, `$2`, …)
- Input validation with **express-validator**
- No Prisma / Sequelize
