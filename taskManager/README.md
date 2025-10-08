# Task Manager Application

A full-stack task management web application built with React.js, Node.js, Express.js, and PostgreSQL. Users can register, log in, and manage their personal tasks with features like priority levels, due dates, and task completion tracking.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Priority System**: High, Medium, and Low priority levels with visual highlighting
- **Due Dates**: Set and track task due dates with overdue indicators
- **Task Completion**: Mark tasks as complete/incomplete
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Instant UI updates for all operations

## Technology Stack

### Frontend
- **React.js** with Vite for fast development
- **React Router** for navigation
- **CSS** for styling with responsive design
- **Context API** for state management

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled for cross-origin requests

## Project Structure

```
taskManager/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection configuration
│   ├── database/
│   │   └── schema.sql           # Database schema
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── tasks.js             # Task management routes
│   ├── server.js                # Express server setup
│   ├── package.json
│   └── env.example              # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthPage.jsx     # Login/Register page
│   │   │   ├── Dashboard.jsx    # Main dashboard
│   │   │   ├── TaskList.jsx     # Task list component
│   │   │   ├── TaskCard.jsx     # Individual task card
│   │   │   └── TaskModal.jsx    # Add/Edit task modal
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.jsx              # Main app component
│   │   ├── main.jsx             # App entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## Database Schema

### Users Table
- `id` (Primary Key, SERIAL)
- `username` (VARCHAR, unique, not null)
- `password_hash` (VARCHAR, not null)
- `created_at` (TIMESTAMP with time zone, default NOW())

### Tasks Table
- `id` (Primary Key, SERIAL)
- `user_id` (INTEGER, Foreign Key referencing users.id, not null)
- `title` (VARCHAR, not null)
- `description` (TEXT)
- `due_date` (DATE, nullable)
- `priority` (VARCHAR, can be 'High', 'Medium', 'Low')
- `is_completed` (BOOLEAN, default false)
- `created_at` (TIMESTAMP with time zone, default NOW())

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Log in a user
- `DELETE /api/auth/users/me` - Delete user account

### Tasks (Protected Routes)
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Database Setup

1. Install PostgreSQL on your system
2. Create a database named `taskdb`:
   ```sql
   CREATE DATABASE taskdb;
   ```
3. Run the schema file to create tables:
   ```bash
   psql -d taskdb -f backend/database/schema.sql
   ```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp env.example .env
   ```

4. Update the `.env` file with your database credentials:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=taskdb
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret_key_here
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:3000`

## Usage

1. **Registration**: Create a new account with a username and password (minimum 6 characters)
2. **Login**: Sign in with your credentials
3. **Dashboard**: View all your tasks organized by status (pending/completed)
4. **Add Task**: Click the "+" button to add a new task with title, description, due date, and priority
5. **Edit Task**: Click the "Edit" button on any task to modify it
6. **Complete Task**: Check the checkbox to mark a task as complete
7. **Delete Task**: Click the "Delete" button to remove a task
8. **Priority Highlighting**: High priority tasks have red borders, medium priority has yellow, and low priority has green

## Key Features

- **Priority Visual Indicators**: Tasks are color-coded by priority level
- **Overdue Detection**: Tasks past their due date are highlighted in red
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Secure Authentication**: Passwords are hashed using bcrypt
- **JWT Tokens**: Secure session management
- **Real-time Updates**: UI updates immediately after operations
- **Account Management**: Users can delete their accounts and all associated data

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration
- SQL injection protection with parameterized queries

## Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Vite development server
```

### Building for Production

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
