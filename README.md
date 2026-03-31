# Social Media Platform with Express.js

A RESTful API for a social media platform built with Express.js, featuring user authentication, post management, comments, and image uploads.

## Features

✨ **Core Features:**
- ✅ RESTful API for CRUD operations on posts
- ✅ User authentication with JWT tokens
- ✅ User registration and login
- ✅ Image upload support for posts
- ✅ Comments and likes system
- ✅ Pagination for posts listing
- ✅ EJS template engine for dynamic HTML rendering
- ✅ In-memory data storage (for learning purposes)

## Project Structure

```
social-media-platform/
├── server.js              # Main Express server
├── package.json           # Project dependencies
├── .env                   # Environment variables
├── middleware/
│   └── auth.js           # JWT authentication middleware
├── routes/
│   ├── posts.js          # Post CRUD endpoints
│   └── auth.js           # Authentication endpoints (login/register)
├── views/
│   └── index.ejs         # Homepage template
├── public/
│   └── css/style.css     # Styling
└── uploads/              # Uploaded images (created at runtime)
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A text editor (VS Code recommended)

### Setup Instructions

1. **Navigate to the project directory:**
   ```bash
   cd /Users/sandunudayakantha/Desktop/AF
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Access the application:**
   - Homepage: `http://localhost:5000`
   - API Base URL: `http://localhost:5000/api`

## API Documentation

### Authentication Endpoints

#### Register a new user
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully!",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 3,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### Login user
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful!",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

### Posts Endpoints

#### Get all posts (with pagination)
```
GET /api/posts?page=1&limit=10
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "userId": 1,
      "author": "john_doe",
      "title": "First Post",
      "content": "Hello, this is my first post!",
      "image": null,
      "createdAt": "2025-01-01T00:00:00.000Z",
      "likes": 5,
      "comments": []
    }
  ],
  "pagination": {
    "current": 1,
    "limit": 10,
    "total": 2,
    "pages": 1
  }
}
```

#### Get a specific post
```
GET /api/posts/:id
```

#### Create a new post (requires authentication)
```
POST /api/posts
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "My New Post",
  "content": "This is the content of my post",
  "image": <file>  // Optional image file
}

Response (201):
{
  "success": true,
  "message": "Post created successfully!",
  "data": {
    "id": 3,
    "userId": 1,
    "author": "john_doe",
    "title": "My New Post",
    "content": "This is the content of my post",
    "image": "/uploads/post-1234567890-image.jpg",
    "createdAt": "2025-01-10T10:30:00.000Z",
    "likes": 0,
    "comments": []
  }
}
```

#### Update a post (requires authentication and authorization)
```
PUT /api/posts/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Updated Title",
  "content": "Updated content",
  "image": <file>  // Optional
}
```

#### Delete a post (requires authentication and authorization)
```
DELETE /api/posts/:id
Authorization: Bearer <token>
```

#### Add a comment to a post (requires authentication)
```
POST /api/posts/:id/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Great post!"
}

Response (201):
{
  "success": true,
  "message": "Comment added successfully!",
  "data": {
    "id": 1234567890,
    "userId": 2,
    "author": "jane_smith",
    "text": "Great post!",
    "createdAt": "2025-01-10T10:35:00.000Z"
  }
}
```

#### Like a post (requires authentication)
```
POST /api/posts/:id/like
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Post liked!",
  "data": {
    "id": 1,
    "likes": 6
  }
}
```

## Using Postman to Test the API

1. **Install Postman** from https://www.postman.com/downloads/

2. **Test Registration:**
   - Method: POST
   - URL: `http://localhost:5000/api/auth/register`
   - Headers: `Content-Type: application/json`
   - Body:
     ```json
     {
       "username": "testuser",
       "email": "test@example.com",
       "password": "password123",
       "confirmPassword": "password123"
     }
     ```
   - Copy the token from response

3. **Create a Post:**
   - Method: POST
   - URL: `http://localhost:5000/api/posts`
   - Headers: 
     - `Content-Type: multipart/form-data`
     - `Authorization: Bearer <paste_token_here>`
   - Body (form-data):
     - `title`: "My Test Post"
     - `content`: "This is a test post"
     - `image`: (select image file) - optional

4. **Get All Posts:**
   - Method: GET
   - URL: `http://localhost:5000/api/posts`

5. **Update a Post:**
   - Method: PUT
   - URL: `http://localhost:5000/api/posts/1`
   - Headers:
     - `Authorization: Bearer <your_token>`
   - Body: Updated data

6. **Delete a Post:**
   - Method: DELETE
   - URL: `http://localhost:5000/api/posts/1`
   - Headers: `Authorization: Bearer <your_token>`

## Default Test Credentials

### User 1
- Username: `john_doe`
- Email: `john@example.com`
- Password: `password123`

### User 2
- Username: `jane_smith`
- Email: `jane@example.com`
- Password: `password456`

## Key Concepts Implemented

### 1. Express Server Setup
- Basic server configuration with middleware
- Request body parsing with body-parser
- Static file serving

### 2. RESTful API
- GET (retrieve), POST (create), PUT (update), DELETE (delete) operations
- Proper HTTP status codes
- JSON responses

### 3. Middleware
- Custom authentication middleware for JWT verification
- File upload middleware with multer
- Body parsing middleware

### 4. User Authentication
- JWT (JSON Web Tokens) for secure authentication
- Token generation on login/registration
- Protected routes requiring valid tokens

### 5. Authorization
- Users can only update/delete their own posts
- User ID verification for post ownership

### 6. Pagination
- Posts listing with page and limit parameters
- Calculated pagination metadata

### 7. File Uploads
- Image upload support using multer
- File size and type validation
- Stored in `/uploads` directory

### 8. Template Engine
- EJS template engine for dynamic HTML
- Server-side rendering
- Pagination in views

## Project Enhancements

To extend this project, consider:

1. **Database Integration**
   - Replace in-memory storage with MongoDB or PostgreSQL
   - Use Mongoose or Sequelize ORM

2. **Security Improvements**
   - Use bcrypt for password hashing
   - Implement rate limiting
   - Add CORS configuration
   - Input validation with joi or yup

3. **Features**
   - User profiles
   - Follow/unfollow users
   - Like notifications
   - Real-time updates with Socket.io
   - Search functionality

4. **Testing**
   - Unit tests with Jest
   - API testing with Jest/Supertest

5. **Deployment**
   - Deploy to Heroku, AWS, or DigitalOcean
   - Use environment variables for configuration

## Troubleshooting

### Port already in use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Module not found error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### JWT token errors
- Ensure token is included in Authorization header as: `Bearer <token>`
- Tokens expire after 24 hours

## License

MIT License - Feel free to use this project for learning purposes.

## Support

For issues or questions, refer to the Express.js and Node.js documentation:
- [Express.js Docs](https://expressjs.com/)
- [Node.js Docs](https://nodejs.org/docs/)
- [JWT.io](https://jwt.io/)
