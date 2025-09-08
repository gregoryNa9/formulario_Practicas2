const Formulario = require("../models/Formulario");

// Obtener todos los registros
exports.getAll = async (req, res) => {
    try {
        const data = await Formulario.findAll();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener formularios", error });
    }
};

// Crear un nuevo registro
exports.create = async (req, res) => {
    try {
        const data = await Formulario.create(req.body);
        res.status(201).json({ message: "Formulario registrado con éxito", data });
    } catch (error) {
        res.status(400).json({ message: "Error al registrar formulario", error });
    }
};

// Actualizar un registro
exports.update = async (req, res) => {
    try {
        await Formulario.update(req.body, { where: { id_formulario: req.params.id } });
        res.json({ message: "Formulario actualizado con éxito" });
    } catch (error) {
        res.status(400).json({ message: "Error al actualizar formulario", error });
    }
};

// Eliminar un registro
exports.delete = async (req, res) => {
    try {
        await Formulario.destroy({ where: { id_formulario: req.params.id } });
        res.json({ message: "Formulario eliminado con éxito" });
    } catch (error) {
        res.status(400).json({ message: "Error al eliminar formulario", error });
    }
};
