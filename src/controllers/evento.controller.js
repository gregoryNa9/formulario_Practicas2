const { Op } = require("sequelize");
const Evento = require("../models/Evento");

// Obtener solo eventos disponibles (futuros)
exports.obtenerEventosDisponibles = async (req, res) => {
    try {
        const hoy = new Date();
        const eventos = await Evento.findAll({
            where: {
                fecha: {
                    [Op.gt]: hoy // solo eventos después de hoy
                }
            },
            order: [["fecha", "ASC"]] // opcional: ordenados por fecha
        });

        res.json(eventos);
    } catch (error) {
        console.error("Error al obtener eventos disponibles:", error);
        res.status(500).json({ error: "Error al obtener eventos disponibles" });
    }
};
