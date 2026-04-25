# SaruSensei Interactive Learning Platform

SaruSensei is an intelligent, adaptive learning platform powered by Google Gemini and Firebase. It transitions from traditional chat-based interactions into structured, interactive learning sessions with dynamic progress tracking, multiple-choice challenges, and real-time feedback.

## Architecture

The project is structured as a full-stack monorepo:

### Backend
A Node.js/Express server that interfaces with Google Gemini to generate learning content and handles Firebase Admin token verification.

### Frontend
A React application built with Vite and Tailwind CSS. It provides a highly interactive, responsive "bento box" dashboard, robust authentication flows, and dynamic learning classroom environments.

## Folder Structure

```
SaruSensei/
|-- backend/                       # Node.js Express server
|   |-- config/                    # Configuration (Firebase Admin, etc.)
|   |-- controllers/               # Route logic (Auth, Progress, Learning)
|   |-- middleware/                # Express middleware (Auth verification)
|   |-- prompts/                   # System prompts for Google Gemini
|   |-- routes/                    # API route definitions
|   |-- services/                  # Business logic (Gemini API calls, Firestore)
|   |-- utils/                     # Helper functions
|   |-- Dockerfile                 # Container definition for the backend
|   |-- server.js                  # Main server entry point
|
|-- frontend/                      # React SPA
|   |-- public/                    # Static assets
|   |-- src/                       
|   |   |-- components/            # Reusable UI components (Navbar, Avatars)
|   |   |-- config/                # Frontend configuration (Firebase SDK)
|   |   |-- context/               # React Context providers (AuthContext)
|   |   |-- pages/                 # Page components (Auth, Dashboard, LearningSession)
|   |   |-- services/              # API clients for backend communication
|   |   |-- App.jsx                # Main application router
|   |   |-- index.css              # Global styles and Tailwind configuration
|   |   |-- main.jsx               # React DOM entry point
|   |-- index.html                 # Main HTML template
|   |-- tailwind.config.js         # Tailwind styling definitions
|   |-- vite.config.js             # Vite build configuration
|
|-- tests/                         # Unit and integration tests
```

## Setup Instructions

### Environment Variables

You will need to provide environment variables for both the frontend and backend.

1. **Backend**
   - Place a `serviceAccountKey.json` file in the root of the `backend/` directory. This is retrieved from the Firebase Console (Project Settings > Service Accounts).
   - Create a `.env` file containing required backend secrets.

2. **Frontend**
   - Create a `.env` file in the `frontend/` directory with your Firebase configuration variables (e.g., `VITE_FIREBASE_API_KEY`).

### Running Locally

1. Install dependencies for both environments:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Start the development servers:
   ```bash
   # In terminal 1
   cd backend && npm run start
   
   # In terminal 2
   cd frontend && npm run dev
   ```

## Deployment

This application is containerized and designed to be deployed to Google Cloud Run. Both the frontend (served via Nginx) and the backend (Node.js) are packaged as standalone Docker images.
