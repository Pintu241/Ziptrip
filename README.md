# Ziptrip Todo App

A full-stack todo application built with React, Vite, Express, and MongoDB Atlas.

## Features

- Create, view, update, and delete todos
- Responsive modern UI
- Backend API with MVC structure
- MongoDB Atlas persistence with fallback support

## Project Structure

- frontend/ - Vite + React frontend
- backend/ - Express backend with routes, controllers, and models

## Tech Stack

- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB Atlas

## Setup

### 1. Install dependencies

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd backend
npm install
```

### 2. Configure environment

Create a `.env` file inside the backend folder with:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
DB_NAME=ziptrip
```

### 3. Run the app

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Then open:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## API Endpoints

- GET /health
- GET /api/todos
- GET /api/todos/:id
- POST /api/todos
- PUT /api/todos/:id
- DELETE /api/todos/:id

## Notes

If MongoDB connection details are not provided, the app will use a safe fallback mode for local development.
