const express = require("express");
const router = express.Router();
const formularioController = require("../controllers/formulario.controller");

// Endpoints
router.get("/", formularioController.getAll);
router.post("/", formularioController.create);

module.exports = router;
