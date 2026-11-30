# DayFlow — Plan Better. Do More.

A full-stack MERN personal task planner with smart time suggestions, recurring weekday schedules, calendar views, task pinning, and per-task comments.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Install root and app dependencies:
   ```bash
   npm run install:all
   ```
2. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
3. Start both apps from the root:
   ```bash
   npm run dev
   ```
4. Frontend: http://localhost:5173 · API: http://localhost:5000

## Smart scheduling
The planner estimates task duration from priority/description defaults, places pinned and urgent work first, and proposes a time slot before the deadline inside the user's working hours. Suggestions are advisory; users can override them. Set working hours in the profile settings panel.

## Recurrence and rollover
Weekly rules create tasks for selected weekdays through the chosen end date. The server's rollover endpoint moves unfinished tasks whose deadline has passed to the next day and keeps their deadline at end-of-day. Call `POST /api/tasks/rollover/run` after login (the client does this on startup); in production, schedule this endpoint daily with a cron service for reliable rollover even when the user is offline.

## Main API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST /api/tasks`, `GET/PATCH/DELETE /api/tasks/:id`
- `POST /api/tasks/:id/comments`, `PATCH/DELETE /api/tasks/:id/comments/:commentId`
- `POST /api/tasks/:id/suggest-time`
- `POST /api/tasks/rollover/run`
- `GET/POST /api/recurrences`, `DELETE /api/recurrences/:id`

## Notes
- Each user's data is scoped by their authenticated user ID.
- Default deadline is 11:59 PM local time on the selected date.
- Weekly recurring tasks are generated ahead for the selected weekdays until the recurrence end date.
