const express = require('express');
const ticketController = require('./controllers/ticketController');
const app = express();

app.use(express.json());

// Endpoint público para el usuario
app.get('/api/tickets/:id', ticketController.getTicket);

app.listen(3002, () => console.log('MS Query activo en puerto 3002'));