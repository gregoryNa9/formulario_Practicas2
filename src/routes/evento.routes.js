const express = require("express");
const router = express.Router();
const eventoController = require("../controllers/evento.controller");

router.get("/disponibles", eventoController.obtenerEventosDisponibles);

module.exports = router;