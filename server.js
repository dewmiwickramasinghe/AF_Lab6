const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// In-memory storage for users and posts
global.users = [
  { id: 1, username: 'john_doe', email: 'john@example.com', password: 'password123' },
  { id: 2, username: 'jane_smith', email: 'jane@example.com', password: 'password456' }
];

global.posts = [
  { 
    id: 1, 
    userId: 1, 
    author: 'john_doe', 
    title: 'First Post', 
    content: 'Hello, this is my first post!', 
    image: null,
    createdAt: new Date('2025-01-01'),
    likes: 5,
    comments: []
  },
  { 
    id: 2, 
    userId: 2, 
    author: 'jane_smith', 
    title: 'Welcome to My Blog', 
    content: 'Excited to start sharing my thoughts here.', 
    image: null,
    createdAt: new Date('2025-01-02'),
    likes: 3,
    comments: []
  }
];

global.nextPostId = 3;
global.nextUserId = 3;

// Routes
const postRoutes = require('./routes/posts');
const authRoutes = require('./routes/auth');

app.use('/api/posts', postRoutes);
app.use('/api/auth', authRoutes);

// Home route - display posts
app.get('/', (req, res) => {
  // Pagination
  const page = req.query.page || 1;
  const postsPerPage = 3;
  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;

  const totalPosts = global.posts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const paginatedPosts = global.posts.slice(startIndex, endIndex);

  res.render('index', {
    posts: paginatedPosts,
    currentPage: parseInt(page),
    totalPages: totalPages,
    hasNextPage: parseInt(page) < totalPages,
    hasPrevPage: parseInt(page) > 1
  });
});

// Server start
app.listen(PORT, () => {
  console.log(`🚀 Social Media Platform Server running on http://localhost:${PORT}`);
  console.log(`📊 API Documentation:`);
  console.log(`   - GET  /api/posts              - Get all posts`);
  console.log(`   - POST /api/posts              - Create a new post (requires auth)`);
  console.log(`   - GET  /api/posts/:id          - Get a specific post`);
  console.log(`   - PUT  /api/posts/:id          - Update a post (requires auth)`);
  console.log(`   - DELETE /api/posts/:id        - Delete a post (requires auth)`);
  console.log(`   - POST /api/auth/login         - Login user`);
  console.log(`   - POST /api/auth/register      - Register new user`);
});

module.exports = app;
