const db = require('../db/database');

const ticketRepository = {
    obtenerPorId: async (id) => {
        // MINIMIZACIÓN DE DATOS ÉTICOS: No exponemos PII (destino, metodo_notificacion)
        return await db('tickets')
            .select('id', 'titulo', 'descripcion', 'estado', 'fecha_creacion')
            .where({ id })
            .first();
    }
};
module.exports = ticketRepository;