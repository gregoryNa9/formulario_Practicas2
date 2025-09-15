const express = require("express");
const router = express.Router();
const formularioController = require("../controllers/formulario.controller");

// Rutas de formularios
router.get("/", formularioController.getAll);             // Listar todos
router.post("/", formularioController.create);            // Crear nuevo
router.put("/:id", formularioController.update);          // Actualizar por id
router.delete("/:id", formularioController.delete);       // Eliminar por id

module.exports = router;
