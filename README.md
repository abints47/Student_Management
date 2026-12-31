# Student Management System

A full-stack student management application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- User signup and login (passwords hashed with bcrypt)
- Redirect to the student management page after authentication
- Add, edit, delete, and search students

## Project Structure

```
.
├── server.js                        # Application entry point
├── src/
│   ├── app.js                       # Express app configuration
│   ├── config/db.js                 # MongoDB connection
│   ├── models/
│   │   ├── Student.js               # Student schema
│   │   └── User.js                  # User schema
│   ├── controllers/
│   │   ├── studentController.js     # Student request handlers
│   │   └── auth/
│   │       ├── loginController.js   # Login logic
│   │       └── signupController.js  # Signup logic
│   ├── routes/
│   │   ├── studentRoutes.js         # Student endpoints
│   │   └── auth/
│   │       ├── loginRoutes.js       # POST /api/auth/login
│   │       └── signupRoutes.js      # POST /api/auth/signup
│   └── middleware/errorHandler.js   # 404 and error handlers
└── public/
    ├── index.html                   # Student management page
    ├── auth/
    │   ├── login/index.html         # Login page
    │   └── signup/index.html        # Signup page
    ├── css/                         # Stylesheets
    └── js/                          # Client-side scripts
```

## Getting Started

1. Create a `.env` file in the project root:

   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   JWT_SECRET=<a long random secret string>
   JWT_EXPIRES_IN=7d
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the app:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser.

## API Endpoints

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/health`       | Health check         |
| POST   | `/api/auth/signup`  | Create an account    |
| POST   | `/api/auth/login`   | Log in               |
| GET    | `/api/students`     | List/search students |
| POST   | `/api/students`     | Add a student        |
| PUT    | `/api/students/:id` | Update a student     |
| DELETE | `/api/students/:id` | Delete a student     |
