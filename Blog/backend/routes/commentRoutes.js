const express = require('express');
const {
  addComment,
  getComments
} = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, addComment);

router.route('/:postId')
  .get(getComments);

module.exports = router;
