# NEXUS - Futuristic 3D Startup Edition

A fully-functional, production-ready MERN stack productivity suite built for students, featuring a neon-dark aesthetic, glassmorphism UI, and 3D interactive elements.

## Features

- **Dynamic 3D Dashboard**: Features a Three.js floating orb that changes color (Red → Purple → Cyan) based on your overall computed "Life Score".
- **Finance Module**: Track income and expenses, set monthly budgets and savings goals. Includes Recharts pie/line charts.
- **Academic Module**: Track subjects, calculate attendance percentages, and manage assignments with countdowns.
- **Placement Module**: High-intensity Kanban-style tracker for company applications, DSA problems solved, mock interviews, and a daily streak counter.
- **Life Balance Module**: Log sleep, deep study hours, workouts, and mood check-ins (with a 7-day trend chart).
- **Authentication**: JWT-based secure authentication with encrypted passwords.

## Tech Stack

**Frontend**:
- React 18 (Vite)
- Tailwind CSS (Neon/Glassmorphism Theme)
- Framer Motion (Page Transitions & Animations)
- React Three Fiber / Drei (3D Graphics)
- Zustand (Global State Management)
- Recharts (Data Visualization)
- Axios (API Client)

**Backend**:
- Node.js & Express
- MongoDB & Mongoose
- JSON Web Tokens (JWT) & bcryptjs

---

## Installation & Setup

### 1. Prerequisites
- Node.js (v16+ recommended)
- MongoDB Database (Local or MongoDB Atlas)

### 2. Add Environment Variables
Navigate to the `server` directory and create a `.env` file (you can copy from `.env.example`):
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

### 3. Install Dependencies
Install dependencies for both the frontend and backend concurrently from the root directory:
```bash
npm install
npm run dev
```

### 4. Running the Application
To start both the Node server and the Vite React development server at the same time, run from the **root directory**:
```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## Production Build

To build the frontend for production:
```bash
cd client
npm run build
```
The output will be inside `client/dist`. You can serve this statically via Express (in `server.js`) if desired for deployment.
