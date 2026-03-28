const ticketRepository = require("../repositories/ticketRepository");

const ticketService = {
  consultar: async (id) => {
    return await ticketRepository.obtenerPorId(id);
  }
};
module.exports = ticketService;