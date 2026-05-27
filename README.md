# NoteMaker

A complete full-stack MERN note-taking application built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and JWT authentication.

## Features

- User registration and login with JWT authentication
- Create, update, delete, pin, and search notes
- Category filters and pagination
- Markdown preview for note content
- Dashboard statistics with recently updated notes
- Dark/Light mode and responsive UI
- Profile page with local profile image upload
- Clean API structure and production-ready deployment setup

## Project Structure

- `backend/` - Express API, MongoDB models, authentication, and note endpoints
- `frontend/` - Vite React app with routing, Tailwind styling, and API integration

## Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`.
4. Run the backend server:
   ```bash
   npm run dev
   ```

### Backend Structure

- `server.js` - Application entry point
- `config/db.js` - MongoDB connection logic
- `controllers/` - Request handlers for auth and notes
- `routes/` - API routing definitions
- `middleware/` - Auth, validation, and error handling
- `models/` - Mongoose schemas for User and Note
- `utils/response.js` - Standardized API responses

## Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`.
4. Start the frontend app:
   ```bash
   npm run dev
   ```

### Frontend Structure

- `src/main.jsx` - React app bootstrap
- `src/App.jsx` - Top-level app and route layout
- `src/routes.jsx` - Page component map
- `src/context/` - Auth, theme, and toast providers
- `src/services/` - Axios API clients and endpoint wrappers
- `src/components/` - Reusable UI components
- `src/pages/` - App pages for login, register, dashboard, notes, and profile

## API Endpoints

### Auth

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login with email and password
- `GET /api/auth/profile` - Get the authenticated user's profile

### Notes

- `GET /api/notes` - List notes, supports search, category, pinned, pagination
- `GET /api/notes/:id` - Retrieve a note by ID
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/search?q=` - Search notes by query
- `PATCH /api/notes/pin/:id` - Toggle pin state for a note

## Deployment Guide

### Backend

- Use Render, Heroku, or any Node.js host.
- Set `MONGO_URI`, `JWT_SECRET`, `PORT`, and `NODE_ENV` in your service environment.
- Build and run the backend service with `npm start`.

### Frontend

- Use Vercel for deployment.
- Set `VITE_API_BASE_URL` to your backend URL in deploy environment variables.
- Build the app with `npm run build`.

## Database Schema

### Users

- `name` - String
- `email` - String (unique)
- `password` - String (hashed)
- `profileImage` - String (optional)
- `createdAt` - Date
- `updatedAt` - Date

### Notes

- `title` - String
- `content` - String
- `category` - String
- `tags` - [String]
- `pinned` - Boolean
- `userId` - ObjectId reference to User
- `createdAt` - Date
- `updatedAt` - Date

## Postman Collection

A sample Postman collection is included in `postman_collection.json` to help you test the API.
