const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

// Importar rutas
const formularioRoutes = require("./routes/formulario.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/formularios", formularioRoutes);

// Verificar conexión a la base de datos
sequelize.authenticate()
    .then(() => console.log("Conectado a MySQL"))
    .catch(err => console.error("Error de conexión:", err));

// Sincronizar modelos (cuidado: alter:true cambia la estructura si difiere)
sequelize.sync({ alter: true })
    .then(() => console.log("Modelos sincronizados"))
    .catch(err => console.error("Error al sincronizar modelos:", err));

// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
