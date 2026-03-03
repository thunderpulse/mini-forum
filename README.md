# Mini Forum - Reddit-like MERN Application

A minimal but clean Reddit-like forum application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- User registration and login with JWT authentication
- Create text posts (title + body)
- View all posts (newest first) with title, author, and content preview
- View detailed post pages with full content
- Add comments to posts
- View comments under posts (newest first)
- Protected routes using JWT
- Basic loading states and error messages
- Logout functionality
- Responsive layout with Tailwind CSS

## Tech Stack

- **Frontend**: React 18, React Router v6, Axios, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **State Management**: React Context API
- **Styling**: Tailwind CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd mini-forum/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string and JWT secret.

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000` by default.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd mini-forum/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional, for API URL):
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` by default.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Posts
- `GET /api/posts` - Get all posts (newest first)
- `GET /api/posts/:id` - Get a single post with comments
- `POST /api/posts` - Create a new post (requires authentication)
- `POST /api/posts/:id/comments` - Add a comment to a post (requires authentication)

## Folder Structure

```
mini-forum/
├─ backend/
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── posts.js
│   ├── middleware/
│   │   └── auth.js
│   └── .env.example
│
├─ frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── PostCard.jsx
│   │   │   ├── PostForm.jsx
│   │   │   ├── CommentForm.jsx
│   │   │   └── LoginForm.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── PostDetail.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
```

## Usage

1. Register a new account or login if you already have one
2. Create posts by clicking "Create Post" in the navigation bar
3. View posts on the homepage
4. Click on any post to view its details and comments
5. Add comments to posts using the comment form

## Security Features

- Passwords are hashed using bcrypt before storing in the database
- JWT tokens are used for authentication
- Protected routes that require valid JWT tokens
- Input validation on both frontend and backend

## Development Notes

- The application uses functional components with hooks in React
- Context API is used for simple authentication state management
- Tailwind CSS is used for styling
- Modern ES modules are used throughout the codebase
- Async/await is used for all asynchronous operations
- Error handling is implemented on both frontend and backend