const express = require('express');
const path = require('path');
const PORT = 3000;
const app = express();
app.use(express.json());

const listViewRouter = require('./list-view-router');
const listEditRouter = require('./list-edit-router');

 

//middleware metodos HTTP validos

const allowedMethods = ["GET", "POST", "PUT", "DELETE"];

app.use((req, res, next) => {
  if (!allowedMethods.includes(req.method)) {
    return res.status(400).json({
      message: "HTTP method not allowed"
    });
  }
  next();
});

// routers
app.use(listViewRouter);
app.use(listEditRouter);


// Instancia del servidor
const server = app.listen(PORT, () => {
    console.log(`listening on port http://localhost:${PORT}`);
  });
  
  // Exportación del servidor
  module.exports = server;