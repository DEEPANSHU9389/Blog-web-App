const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please add a title']
    },
    body: {
      type: String,
      required: [true, 'Please add post content']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Post', postSchema);
