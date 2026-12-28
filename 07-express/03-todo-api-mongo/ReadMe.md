# Todo API

A REST API built with Node.js and Express. It supports full CRUD (create, read, update, delete), validates input, and saves todos to a JSON file, so data survives a server restart.

## Features

- Full CRUD with `GET`, `POST`, `PATCH`, and `DELETE`
- Input validation with clear error messages
- Correct HTTP status codes
- Layered structure: routes, controllers, services
- Custom middleware: request logger, 404 fallback, error handler
- File storage with `fs/promises`

## Tech

Node.js, Express 5, `fs/promises`, nodemon (dev)

## Getting Started

```bash
cd 07-express/02-todo-api
npm install
npm run dev
```

The server runs on `http://localhost:3000`.

| Script        | What it does                           |
| ------------- | -------------------------------------- |
| `npm run dev` | Starts with nodemon (restarts on save) |
| `npm start`   | Starts with plain Node                 |

## Endpoints

| Method | URL          | Description                                             | Success |
| ------ | ------------ | ------------------------------------------------------- | ------- |
| GET    | `/todos`     | List all todos (optional `?done=true` or `?done=false`) | 200     |
| GET    | `/todos/:id` | Get one todo                                            | 200     |
| POST   | `/todos`     | Create a todo                                           | 201     |
| PATCH  | `/todos/:id` | Update `text` and/or `done`                             | 200     |
| DELETE | `/todos/:id` | Delete a todo                                           | 204     |

## Examples

**Create a todo**

```http
POST /todos
Content-Type: application/json

{ "text": "Learn Express" }
```

Response `201`:

```json
{ "id": 1766870000000, "text": "Learn Express", "done": false }
```

**Mark it done**

```http
PATCH /todos/1766870000000
Content-Type: application/json

{ "done": true }
```

**Filter finished todos**

```http
GET /todos?done=true
```

## Status Codes

| Code | Meaning      | When                                            |
| ---- | ------------ | ----------------------------------------------- |
| 200  | OK           | Successful read or update                       |
| 201  | Created      | Todo created                                    |
| 204  | No Content   | Todo deleted                                    |
| 400  | Bad Request  | Missing or invalid `text` or `done`             |
| 404  | Not Found    | Todo or route doesn't exist                     |
| 500  | Server Error | Unexpected error (details are logged, not sent) |

## Project Structure

```
02-todo-api/
├── server.js                 # creates the app, connects middleware and routes
├── routes/
│   └── todos.js              # matches URL + method to a controller function
├── controllers/
│   └── todoController.js     # reads the request, validates, sends the response
├── services/
│   └── todoService.js        # reads and writes the data (the only file using fs)
├── middleware/
│   ├── logger.js             # logs each request
│   └── errorHandler.js       # catches errors and sends a clean response
└── data/
    └── todos.json            # created automatically (not committed)
```

## How a Request Flows

```
Client → server.js → middleware → routes → controller → service
                                              ↓
Client ← response ←────────────────── controller
```

| Layer      | Job                                                                    |
| ---------- | ---------------------------------------------------------------------- |
| Routes     | Match the URL and method to a function                                 |
| Middleware | Run on every request, then call `next()`                               |
| Controller | Read `req`, validate, call the service, choose the status code         |
| Service    | Work with the data and return plain values (never uses `req` or `res`) |

Because only the service touches the data, I can replace the JSON file with a database like MongoDB without changing the controller or routes.

## What I Practiced

- Express routing, route params (`req.params`), query strings (`req.query`), and JSON bodies (`req.body`)
- Writing and ordering middleware, including an error handler
- Separating code into routes, controllers, and services
- Async/await with `fs`, plus handling a missing file (`ENOENT`)
- Validating input and copying only allowed fields from `req.body`
- Testing an API with Thunder Client

## Next Steps

- [x] Replace the JSON file with MongoDB and Mongoose ([see 03-todo-api-mongo](../03-todo-api-mongo))
- [ ] Add search (`?search=milk`)
- [ ] Add user accounts and authentication (JWT)
- [ ] Deploy the API
