# Collaborative To-Do List REST API

A REST API for creating, viewing, updating, filtering, and deleting tasks using Node.js, Express, and MongoDB.

## Requirements
- Node.js (LTS)
- MongoDB Atlas account or a local MongoDB server
- Postman

## Setup
1. Extract this ZIP file.
2. Open the `collaborative-todo-api` folder in VS Code.
3. Open the VS Code terminal and run:

   ```bash
   npm install
   ```

4. Make a copy of `.env.example` and name the copy `.env`.
5. Open `.env` and replace the example URI with your MongoDB connection string:

   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/todo_list_db?retryWrites=true&w=majority
   ```

   Replace the placeholders with your own Atlas details. Do not share your `.env` file or upload it to GitHub.

6. Start the API:

   ```bash
   npm run dev
   ```

7. Visit `http://localhost:5000/` to confirm the server is running.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?completed=true` | Get completed tasks |
| GET | `/api/tasks?completed=false` | Get pending tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Update supplied task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

## Example POST/PUT JSON body

```json
{
  "title": "Complete REST API assignment",
  "description": "Test the API using Postman",
  "isCompleted": false,
  "dueDate": "2026-12-20"
}
```

A task title is required and must not exceed 100 characters. The API returns JSON responses and appropriate HTTP status codes for success and errors.

## Postman
Import `postman_collection.json` into Postman. Start the server before sending requests. After creating a task, copy its `_id` from the response and replace `PASTE_TASK_ID_HERE` in the Get One, Update, and Delete requests.

## Main project structure

- `config/db.js` — MongoDB connection
- `models/Task.js` — Task schema
- `routes/taskRoutes.js` — API routes and validation
- `middleware/errorHandler.js` — Central error handler
- `server.js` — Express app and server startup
