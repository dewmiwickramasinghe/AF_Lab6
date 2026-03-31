# API Testing Guide

## Quick Start Testing

### 1. Start the Server
```bash
npm start
```
The server will start on `http://localhost:5000`

### 2. Register a New User
Using **cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice_wonder",
    "email": "alice@example.com",
    "password": "secure123",
    "confirmPassword": "secure123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 3,
    "username": "alice_wonder",
    "email": "alice@example.com"
  }
}
```

### 3. Login with Existing User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 4. Get All Posts
```bash
curl http://localhost:5000/api/posts
```

### 5. Create a New Post (Requires Token)
Replace `<TOKEN>` with your JWT token from login:

```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Amazing Adventure",
    "content": "Today was incredible! I explored new places and met amazing people."
  }'
```

### 6. Get a Specific Post
```bash
curl http://localhost:5000/api/posts/1
```

### 7. Update Your Post
```bash
curl -X PUT http://localhost:5000/api/posts/1 \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "content": "Updated content here"
  }'
```

### 8. Add a Comment
```bash
curl -X POST http://localhost:5000/api/posts/1/comments \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I love this post! Great content!"
  }'
```

### 9. Like a Post
```bash
curl -X POST http://localhost:5000/api/posts/1/like \
  -H "Authorization: Bearer <TOKEN>"
```

### 10. Delete a Post
```bash
curl -X DELETE http://localhost:5000/api/posts/1 \
  -H "Authorization: Bearer <TOKEN>"
```

## Complete Postman Collection

You can import this into Postman to test the API:

### Environment Variables (in Postman)
Create an environment with these variables:
- `base_url`: `http://localhost:5000`
- `token`: (will be filled after login)

### Requests

#### 1. Register
- **Method**: POST
- **URL**: `{{base_url}}/api/auth/register`
- **Headers**: Content-Type: application/json
- **Body**:
```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

#### 2. Login
- **Method**: POST
- **URL**: `{{base_url}}/api/auth/login`
- **Headers**: Content-Type: application/json
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Post-request Script** (to save token):
```javascript
var jsonData = pm.response.json();
pm.environment.set("token", jsonData.token);
```

#### 3. Get All Posts
- **Method**: GET
- **URL**: `{{base_url}}/api/posts?page=1&limit=3`

#### 4. Get Single Post
- **Method**: GET
- **URL**: `{{base_url}}/api/posts/1`

#### 5. Create Post
- **Method**: POST
- **URL**: `{{base_url}}/api/posts`
- **Headers**: 
  - Content-Type: multipart/form-data
  - Authorization: Bearer {{token}}
- **Body** (form-data):
  - title: "Test Post"
  - content: "This is a test post content"
  - image: (select image file)

#### 6. Update Post
- **Method**: PUT
- **URL**: `{{base_url}}/api/posts/1`
- **Headers**: Authorization: Bearer {{token}}
- **Body**:
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### 7. Add Comment
- **Method**: POST
- **URL**: `{{base_url}}/api/posts/1/comments`
- **Headers**: Authorization: Bearer {{token}}
- **Body**:
```json
{
  "text": "Great post!"
}
```

#### 8. Like Post
- **Method**: POST
- **URL**: `{{base_url}}/api/posts/1/like`
- **Headers**: Authorization: Bearer {{token}}

#### 9. Delete Post
- **Method**: DELETE
- **URL**: `{{base_url}}/api/posts/3`
- **Headers**: Authorization: Bearer {{token}}

## Common Error Responses

### 401 - Unauthorized (Missing Token)
```json
{
  "success": false,
  "message": "Access token required. Please login first."
}
```

### 403 - Forbidden (Invalid Token or No Permission)
```json
{
  "success": false,
  "message": "You can only update your own posts."
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Post not found."
}
```

### 400 - Bad Request (Validation Error)
```json
{
  "success": false,
  "message": "Title and content are required."
}
```

## Test Scenarios

### Scenario 1: Create and Manage Your Own Posts
1. Login with `john@example.com` / `password123`
2. Create a new post with title and content
3. Update the post
4. Add comments to the post
5. Like the post
6. Delete the post

### Scenario 2: Test Permission Errors
1. Login as User 1 (john_doe)
2. Try to update User 2's post (ID: 2)
3. Observe "You can only update your own posts" error

### Scenario 3: Test Pagination
1. Get posts with `?page=1&limit=3`
2. Get posts with `?page=2&limit=3`
3. Verify pagination metadata

### Scenario 4: Test Image Upload
1. Create a post with an image file
2. Verify image is saved in `/uploads` directory
3. Verify image URL is returned in response

### Scenario 5: Test Comment System
1. Create a post
2. Add multiple comments from different users
3. Verify comments array in post object

## Notes
- Tokens expire after 24 hours
- Default posts are pre-loaded in the system
- Default users: john_doe and jane_smith
- Images are stored in the `/uploads` directory
- Maximum file size: 5MB
