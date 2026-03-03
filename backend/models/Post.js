import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  comments: [commentSchema]
}, {
  timestamps: true
});

// Sort comments by creation date (newest first)
postSchema.pre('findOne', function() {
  this.populate({
    path: 'comments',
    populate: {
      path: 'author',
      select: 'username'
    },
    options: { sort: { createdAt: -1 } } // newest first
  }).populate('author', 'username');
});

postSchema.pre('find', function() {
  this.populate('author', 'username');
});

export default mongoose.model('Post', postSchema);