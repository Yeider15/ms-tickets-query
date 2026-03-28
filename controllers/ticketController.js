const ticketService = require('../services/ticketService');

const ticketController = {
  getTicket: async (req, res) => {
    try {
      const ticket = await ticketService.consultar(req.params.id);
      ticket ? res.json(ticket) : res.status(404).json({ error: "Ticket no encontrado" });
    } catch (err) {
      res.status(500).json({ error: "Error al consultar la base de datos" });
    }
  }
};
module.exports = ticketController;