import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import Post from '../models/Post.js';

const router = express.Router();

// Get all posts (newest first)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 }) // newest first
      .populate('author', 'username')
      .select('-comments'); // don't include comments in list view

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single post with comments
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Populate comments and author
    await post.populate({
      path: 'comments',
      populate: {
        path: 'author',
        select: 'username'
      },
      options: { sort: { createdAt: -1 } } // newest first
    }).populate('author', 'username');

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new post
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, content } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    if (title.length > 200) {
      return res.status(400).json({ message: 'Title is too long (max 200 characters)' });
    }

    // Create new post
    const post = new Post({
      title,
      content,
      author: req.user._id
    });

    await post.save();

    // Populate author for response
    const populatedPost = await Post.findById(post._id).populate('author', 'username');

    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add comment to post
router.post('/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { content } = req.body;

    // Validation
    if (!content) {
      return res.status(400).json({ message: 'Comment content is required' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Add comment
    const newComment = {
      content,
      author: req.user._id,
      createdAt: new Date() // explicitly set the date
    };
    
    post.comments.push(newComment);

    await post.save();

    // Populate the author for the response
    const populatedComment = await Post.populate(newComment, {
      path: 'author',
      select: 'username'
    });
    
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;