const Evento = require("../models/Evento");

// Crear un nuevo evento
exports.crearEvento = async (req, res) => {
    try {
        const { titulo, descripcion, fecha, hora, correo, telefono, direccion } = req.body;

        // Verificar si ya existe un evento con misma fecha, hora y dirección
        const existeEvento = await Evento.findOne({
            where: { fecha, hora, direccion }
        });

        if (existeEvento) {
            return res.status(400).json({
                error: "Ya existe un evento en esa fecha, hora y lugar."
            });
        }

        const nuevoEvento = await Evento.create({
            titulo,
            descripcion,
            fecha,
            hora,
            correo,
            telefono,
            direccion
        });

        res.status(201).json({ message: "Evento creado con éxito ✅", evento: nuevoEvento });
    } catch (error) {
        console.error("Error al crear evento:", error);
        res.status(500).json({ error: "Error interno al crear evento" });
    }
};

// Obtener todos los eventos
exports.obtenerEventos = async (req, res) => {
    try {
        const eventos = await Evento.findAll();
        res.json(eventos);
    } catch (error) {
        console.error("Error al obtener eventos:", error);
        res.status(500).json({ error: "Error al obtener eventos" });
    }
};
