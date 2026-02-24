const express = require('express');
const router = express.Router();

// bd mockeada temporal
let tasks = [
  { id: 1, isCompleted: false, description: "Walk the dog" },
  { id: 2, isCompleted: true, description: "Do homework" },
  { id: 3, isCompleted: false, description: "Buy groceries" }
];

router.get('/tasks', (req, res) => {
  res.json(tasks);
});

router.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

router.get('/tasks/status/:status', (req, res) => {
  const status = req.params.status === 'true';

  const filteredTasks = tasks.filter(t => t.isCompleted === status);

  res.json(filteredTasks);
});

module.exports = router;