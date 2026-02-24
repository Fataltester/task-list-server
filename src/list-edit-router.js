const express = require('express');
const router = express.Router();

router.use(express.json());

// bd global temporal
const tasks = require('./tasks');

// middleware por cuerpo vacio o informacion no valida o atributos faltantes
function validateTaskBody(req, res, next) {
    const { description, isCompleted } = req.body;
  
    // Cuerpo vacío
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Request body cannot be empty" });
    }
  
    // Atributos faltantes o inválidos
    if (
      typeof description !== "string" ||
      description.trim() === "" ||
      typeof isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "Invalid or missing attributes. Required: description (string) and isCompleted (boolean)"
      });
    }
  
    next();
  }

// rutas 
router.use(express.json());

router.post('/tasks', validateTaskBody,(req, res) => {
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

router.put('/tasks/:id', validateTaskBody,(req, res) => {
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