const express = require('express');
const path = require('path');
const PORT = 3000;
const app = express();


const listViewRouter = require('./list-view-router');
const listEditRouter = require('./list-edit-router');

app.use(listViewRouter);
app.use(listEditRouter);


// Instancia del servidor
const server = app.listen(PORT, () => {
    console.log(`listening on port http://localhost:${PORT}`);
  });
  
  // Exportación del servidor
  module.exports = server;