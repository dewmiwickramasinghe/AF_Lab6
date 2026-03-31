const express = require('express');
const multer = require('multer');
const path = require('path');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'post-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images are allowed.'));
    }
  }
});

// GET all posts with pagination
router.get('/', (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const startIndex = (page - 1) * limit;

    const total = global.posts.length;
    const posts = global.posts
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(startIndex, startIndex + parseInt(limit));

    res.json({
      success: true,
      data: posts,
      pagination: {
        current: parseInt(page),
        limit: parseInt(limit),
        total: total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET a specific post
router.get('/:id', (req, res) => {
  try {
    const post = global.posts.find(p => p.id === parseInt(req.params.id));
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CREATE a new post (requires authentication)
router.post('/', authenticateToken, upload.single('image'), (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and content are required.' 
      });
    }

    const newPost = {
      id: global.nextPostId++,
      userId: req.user.id,
      author: req.user.username,
      title: title,
      content: content,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      createdAt: new Date(),
      likes: 0,
      comments: []
    };

    global.posts.push(newPost);

    res.status(201).json({
      success: true,
      message: 'Post created successfully!',
      data: newPost
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE a post (requires authentication and authorization)
router.put('/:id', authenticateToken, upload.single('image'), (req, res) => {
  try {
    const post = global.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    if (post.userId !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'You can only update your own posts.' 
      });
    }

    const { title, content } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (req.file) post.image = `/uploads/${req.file.filename}`;

    res.json({
      success: true,
      message: 'Post updated successfully!',
      data: post
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE a post (requires authentication and authorization)
router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const postIndex = global.posts.findIndex(p => p.id === parseInt(req.params.id));

    if (postIndex === -1) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const post = global.posts[postIndex];

    if (post.userId !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'You can only delete your own posts.' 
      });
    }

    const deletedPost = global.posts.splice(postIndex, 1)[0];

    res.json({
      success: true,
      message: 'Post deleted successfully!',
      data: deletedPost
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ADD a comment to a post
router.post('/:id/comments', authenticateToken, (req, res) => {
  try {
    const post = global.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ 
        success: false, 
        message: 'Comment text is required.' 
      });
    }

    const comment = {
      id: Date.now(),
      userId: req.user.id,
      author: req.user.username,
      text: text,
      createdAt: new Date()
    };

    post.comments.push(comment);

    res.status(201).json({
      success: true,
      message: 'Comment added successfully!',
      data: comment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// LIKE a post
router.post('/:id/like', authenticateToken, (req, res) => {
  try {
    const post = global.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    post.likes++;

    res.json({
      success: true,
      message: 'Post liked!',
      data: { id: post.id, likes: post.likes }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
