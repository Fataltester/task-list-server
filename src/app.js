const express = require('express');
const path = require('path');
const PORT = 3000;
const app = express();


app.get('/tasks', (req, res) => {
    const tasks = [
      {
        id: 123456,
        isCompleted: false,
        description: "Walk the dog",
      },
      {
        id: 789101,
        isCompleted: true,
        description: "Do homework",
      },
      {
        id: 112131,
        isCompleted: false,
        description: "Buy groceries",
      }
    ];
  
    res.json(tasks);
  });

// Instancia del servidor
const server = app.listen(PORT, () => {
    console.log(`listening on port http://localhost:${PORT}`);
  });
  
  // Exportación del servidor
  module.exports = server;