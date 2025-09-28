const Formulario = require("../models/Formulario");

// Listar formularios
exports.getAll = async (req, res) => {
    try {
        const data = await Formulario.findAll();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener formularios", error });
    }
};

// Crear formulario
exports.create = async (req, res) => {
    try {
        const { id_evento, nombre, empresa, correo, telefono, cargo, direccion, sector } = req.body;

        if (!id_evento) {
            return res.status(400).json({ message: "id_evento es obligatorio" });
        }

        const data = await Formulario.create({
            id_evento,
            nombre,
            empresa,
            correo,
            telefono,
            cargo,
            direccion,
            sector,
        });

        res.status(201).json({ message: "Formulario registrado con éxito", data });
    } catch (error) {
        res.status(400).json({ message: "Error al registrar formulario", error });
    }
};
