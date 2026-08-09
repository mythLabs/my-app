// public/comments.js
async function loadComments(postId) {
    const res = await fetch(`/api/posts/${postId}/comments`);
    const comments = await res.json();
    const list = document.getElementById('comments-list');
    list.innerHTML = comments
      .map(c => `<li><strong>${c.author}</strong>: ${c.text}</li>`)
      .join('');
  }
  
  async function submitComment(postId, author, text) {
    await fetch(`/api/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author, text })
    });
    loadComments(postId);
  }