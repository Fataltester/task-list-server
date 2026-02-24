const express = require('express');
const router = express.Router();

// Base de datos temporal
let tasks = [
  { id: 1, isCompleted: false, description: "Walk the dog" },
  { id: 2, isCompleted: true, description: "Do homework" },
  { id: 3, isCompleted: false, description: "Buy groceries" }
];

router.use(express.json());

router.post('/tasks', (req, res) => {
  const { description, isCompleted } = req.body;

  const newTask = {
    id: Date.now(),
    description,
    isCompleted: isCompleted || false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

router.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id == id);
  if(!task){
    return res.status(404).json({ message: "Task not found" });
  }res.json({ message: "Task deleted successfully" });
  
  
});

router.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { description, isCompleted } = req.body;

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (description !== undefined) task.description = description;
  if (isCompleted !== undefined) task.isCompleted = isCompleted;

  res.json(task);
});

module.exports = router;