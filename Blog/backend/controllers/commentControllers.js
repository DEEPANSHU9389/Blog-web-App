const asyncHandler = require('express-async-handler');
const Comment = require('../models/Comment');
const Post = require('../models/Post');

// @desc    Create a comment
// @route   POST /api/comments
// @access  Private
const addComment = asyncHandler(async (req, res) => {
  const { postId, text } = req.body;
  const post = await Post.findById(postId);

  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  const comment = await Comment.create({
    post: postId,
    user: req.user._id,
    text
  });
  res.status(201).json(comment);
});

// @desc    Get comments for a post
// @route   GET /api/comments/:postId
// @access  Public
const getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.json(comments);
});

module.exports = { addComment, getComments };
