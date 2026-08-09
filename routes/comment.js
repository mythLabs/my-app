// routes/comments.js
const express = require('express');
const router = express.Router();
const { addComment, getCommentsForPost } = require('../models/Comment');

router.get('/posts/:postId/comments', (req, res) => {
  const postId = Number(req.params.postId);
  res.json(getCommentsForPost(postId));
});

router.post('/posts/:postId/comments', (req, res) => {
  const postId = Number(req.params.postId);
  const { author, text } = req.body;
  const comment = addComment(postId, author, text);
  res.status(201).json(comment);
});

module.exports = router;