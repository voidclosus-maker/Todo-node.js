const express = require('express');
const router = express.Router();

let todos = [];

router.get('/todos', (req, res) => {
  res.json(todos);
});

router.post('/todos', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title wajib diisi' });
  }

  const todo = {
    id: Date.now(),
    title
  };

  todos.push(todo);
  res.status(201).json(todo);
});

router.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ success: true });
});

module.exports = router;
