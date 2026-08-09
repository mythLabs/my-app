// models/Comment.js
let comments = [];
let nextId = 1;

function addComment(postId, author, text) {
  const comment = { id: nextId++, postId, author, text, createdAt: new Date() };
  comments.push(comment);
  return comment;
}

function getCommentsForPost(postId) {
  return comments.filter(c => c.postId === postId);
}

module.exports = { addComment, getCommentsForPost };