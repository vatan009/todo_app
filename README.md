# Todo App

A full-stack Todo application with a Node.js/Express backend and a React frontend, designed for efficient task management.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Scripts](#scripts)
- [License](#license)

## Features

- Add, edit, and delete todos
- Mark tasks as completed
- Responsive UI built with React and Vite
- RESTful API with Node.js and Express

## Project Structure

```
backend_projects/
│
├── backend/         # Node.js/Express backend
│   ├── package.json
│   └── server.js
│
├── frontend/        # React frontend (Vite)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── package.json     # Root package file
└── README.md        # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
   The backend will run on [http://localhost:3000](http://localhost:3000) by default.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will run on [http://localhost:5173](http://localhost:5173) by default.

## Scripts

### Backend

- `npm start` — Starts the backend server

### Frontend

- `npm run dev` — Starts the frontend development server
- `npm run build` — Builds the frontend for production
- `npm run preview` — Previews the production build

## License

This project is licensed under the