# Notes API

Simple Notes Management API with JWT auth and role-based access (user/admin).

Prerequisites
- Node.js
- PostgreSQL

Setup
1. Copy `.env` with values for `DATABASE_URL` and `JWT_SECRET`.
2. Create the database and run the SQL in `server/mydb.sql` to create tables.
3. Install dependencies:

```bash
cd notes-api
npm install
```

Run

```bash
npm run dev
```

API Endpoints
- POST `/api/auth/register` { name, email, password, role? }
- POST `/api/auth/login` { email, password } => { token }
- Notes (must include header `Authorization: Bearer <token>`)
  - POST `/api/notes` { title, content }
  - GET `/api/notes` -> user's notes
  - GET `/api/notes/all` -> admin only, all notes
  - GET `/api/notes/:id`
  - PUT `/api/notes/:id` { title?, content? }
  - DELETE `/api/notes/:id`

Example curl (register/login):

```bash
curl -X POST http://localhost:5000/api/auth/register \
 -H "Content-Type: application/json" \
 -d '{"name":"Alice","email":"a@x.com","password":"pass123"}'

curl -X POST http://localhost:5000/api/auth/login \
 -H "Content-Type: application/json" \
 -d '{"email":"a@x.com","password":"pass123"}'
```

Example create note:

```bash
curl -X POST http://localhost:5000/api/notes \
 -H "Authorization: Bearer TOKEN" \
 -H "Content-Type: application/json" \
 -d '{"title":"My Note","content":"Hello"}'
```
