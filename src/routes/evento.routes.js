const express = require("express");
const router = express.Router();
const eventoController = require("../controllers/evento.controller");

router.post("/", eventoController.crearEvento);
router.get("/", eventoController.obtenerEventos);

module.exports = router;
