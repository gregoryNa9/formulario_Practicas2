const express = require("express");
const router = express.Router();
const formularioController = require("../controllers/formulario.controller");

router.get("/", formularioController.getAll);
router.post("/", formularioController.create);
router.put("/:id", formularioController.update);
router.delete("/:id", formularioController.delete);

module.exports = router;
