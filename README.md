# Assignment 2 - Backend APIs

Built with Node.js, Express, MongoDB (Mongoose) and JWT.

| Folder | What it does |
|---|---|
| `todo-api` | Add, list, update and delete tasks |
| `auth-api` | Register, login, bcrypt password hashing, JWT protected route |
| `notes-app-backend` | Mini project: notes CRUD secured with JWT (each user sees only their notes) |

## How to run
You need Node.js 20.6+ and MongoDB (local or MongoDB Atlas).

1. `cd` into a project folder
2. `npm install`
3. Copy `.env.example` to `.env` and set your values
4. `npm start`

## Testing with Postman
Import the folder's `postman_collection.json` and run the requests in order.
The token and id are saved automatically. Run one server at a time (all use port 3000).

## Endpoints
- Tasks: `GET/POST /api/tasks`, `GET/PUT/DELETE /api/tasks/:id`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Notes (token required): `GET/POST /api/notes`, `GET/PUT/DELETE /api/notes/:id`
