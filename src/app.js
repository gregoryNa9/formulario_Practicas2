const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

// Importar modelos para que Sequelize los registre
require("./models/Evento");
require("./models/Formulario");

// Importar rutas
const formularioRoutes = require("./routes/formulario.routes");
const eventoRoutes = require("./routes/evento.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/api/formularios", formularioRoutes);
app.use("/api/eventos", eventoRoutes);

// Verificar conexión a la base de datos
sequelize.authenticate()
    .then(() => console.log("✅ Conectado a MySQL"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Sincronizar modelos
sequelize.sync({ alter: true })
    .then(() => console.log("✅ Modelos sincronizados"))
    .catch(err => console.error("❌ Error al sincronizar modelos:", err));

// Iniciar servidor
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
