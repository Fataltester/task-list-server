const express = require('express');
const router = express.Router();

// bd global temporal
const tasks = require('./tasks');

//middleware gestion correcta de parametros

function validateIdParam(req, res, next) {
    const id = parseInt(req.params.id);
  
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID parameter" });
    }
  
    next();
  }
  
  function validateStatusParam(req, res, next) {
    const status = req.params.status;
  
    if (status !== "true" && status !== "false") {
      return res.status(400).json({
        message: "Status must be 'true' or 'false'"
      });
    }
  
    next();
  }


// rutas

router.get('/tasks', (req, res) => {
  res.json(tasks);
});

router.get('/tasks/:id', validateIdParam,(req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

router.get('/tasks/status/:status', validateStatusParam, (req, res) => {
  const status = req.params.status === 'true';

  const filteredTasks = tasks.filter(t => t.isCompleted === status);

  res.json(filteredTasks);
});

module.exports = router;